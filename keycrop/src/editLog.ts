import * as fs from 'fs';
import * as vscode from 'vscode';

/**
 * One burst of edits to a file. `outsideEditor` is a proxy for AI agents and other tools:
 * true when the file changed on disk without VS Code saving it (e.g. Claude Code, Aider,
 * Copilot agent writes, but also git checkouts or external formatters).
 */
export type EditEntry = {
  file: string;
  outsideEditor: boolean;
  /** When the first change in this burst happened. */
  timestamp: string;
  /** When the most recent change in this burst happened. */
  lastTimestamp: string;
  /** Number of change events merged into this entry. */
  changes: number;
};

/** Consecutive in-editor edits to the same file this close together are merged into one entry. */
const MERGE_WINDOW_MS = 60_000;
/** A disk change this soon after VS Code saved the same file is that save, not an outside edit. */
const SAVE_ECHO_MS = 2_000;
/** Typing fires constantly, so writes to disk are batched. */
const WRITE_DELAY_MS = 2_000;
/** Folders whose churn says nothing about the participant's work. */
const IGNORED_PATH = /[\\/](\.git|__pycache__|node_modules|\.venv|venv)([\\/]|$)/;

/** Records which files were edited, and whether each edit came from outside the editor, to edits.json. */
export class EditLog implements vscode.Disposable {
  private entries: EditEntry[] = [];
  private readonly lastSaved = new Map<string, number>();
  private readonly disposables: vscode.Disposable[] = [];
  private writeTimer: NodeJS.Timeout | undefined;

  constructor(private readonly filePath: string) {
    if (fs.existsSync(filePath)) {
      try { this.entries = JSON.parse(fs.readFileSync(filePath, 'utf8')); } catch { this.entries = []; }
    }

    this.disposables.push(
      vscode.workspace.onWillSaveTextDocument(e => this.markSaved(e.document.uri)),
      vscode.workspace.onDidSaveTextDocument(doc => this.markSaved(doc.uri)),
      vscode.workspace.onDidChangeTextDocument(e => this.onEditorChange(e))
    );

    const watcher = vscode.workspace.createFileSystemWatcher('**/*');
    this.disposables.push(
      watcher,
      watcher.onDidChange(uri => this.onDiskChange(uri)),
      watcher.onDidCreate(uri => this.onDiskChange(uri))
    );
  }

  private markSaved(uri: vscode.Uri): void {
    this.lastSaved.set(uri.fsPath, Date.now());
  }

  private onEditorChange(e: vscode.TextDocumentChangeEvent): void {
    if (e.document.uri.scheme !== 'file' || e.contentChanges.length === 0) { return; }
    // A clean document with no undo/redo reason was just reloaded from disk;
    // the file watcher records that change, so don't count it as typing.
    if (!e.document.isDirty && e.reason === undefined) { return; }
    this.record(e.document.uri.fsPath, false);
  }

  private onDiskChange(uri: vscode.Uri): void {
    if (uri.scheme !== 'file' || IGNORED_PATH.test(uri.fsPath)) { return; }
    const saved = this.lastSaved.get(uri.fsPath);
    if (saved !== undefined && Date.now() - saved < SAVE_ECHO_MS) { return; }
    // Directories also fire watcher events
    try { if (!fs.statSync(uri.fsPath).isFile()) { return; } } catch { return; }
    this.record(uri.fsPath, true);
  }

  private record(file: string, outsideEditor: boolean): void {
    const now = new Date();
    const last = this.entries[this.entries.length - 1];
    if (
      !outsideEditor && last && !last.outsideEditor && last.file === file &&
      now.getTime() - Date.parse(last.lastTimestamp) < MERGE_WINDOW_MS
    ) {
      last.lastTimestamp = now.toISOString();
      last.changes += 1;
    } else {
      this.entries.push({ file, outsideEditor, timestamp: now.toISOString(), lastTimestamp: now.toISOString(), changes: 1 });
    }
    this.scheduleWrite();
  }

  private scheduleWrite(): void {
    if (this.writeTimer) { return; }
    this.writeTimer = setTimeout(() => this.flush(), WRITE_DELAY_MS);
  }

  flush(): void {
    if (this.writeTimer) { clearTimeout(this.writeTimer); this.writeTimer = undefined; }
    fs.writeFileSync(this.filePath, JSON.stringify(this.entries, null, 2));
  }

  dispose(): void {
    this.flush();
    this.disposables.forEach(d => d.dispose());
  }
}
