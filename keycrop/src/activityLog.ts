import * as fs from 'fs';
import type { ViewEvent } from './keycropSection';

type ActivityEntry = { view: string; event: ViewEvent; timestamp: string };

/**
 * Records to plugin_data.json when VS Code and the KeyCrop sidebar ('keycrop') are opened
 * or closed, and each click in a sidebar section ('instructions', 'greenhouse', 'inventory').
 */
export class ActivityLog {
  private entries: ActivityEntry[] = [];

  constructor(private readonly filePath: string) {
    if (fs.existsSync(filePath)) {
      try { this.entries = JSON.parse(fs.readFileSync(filePath, 'utf8')); } catch { this.entries = []; }
    }
  }

  record(view: string, event: ViewEvent): void {
    this.entries.push({ view, event, timestamp: new Date().toISOString() });
    fs.writeFileSync(this.filePath, JSON.stringify(this.entries, null, 2));
  }
}
