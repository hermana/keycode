import * as vscode from 'vscode';
import type { FromWebviewMessage, ToWebviewMessage } from './messages';

/** 'opened'/'closed' are logged for the whole sidebar; 'clicked' for the section clicked in. */
export type ViewEvent = 'opened' | 'closed' | 'clicked';

/**
 * One section of the KeyCrop sidebar (Mappings, Greenhouse or Inventory).
 *
 * Sections are not VS Code views themselves: KeycropSidebarProvider hosts each one's
 * HTML in an iframe inside a single webview, and wires its messages through `attach`.
 */
export abstract class KeycropSection {

  private send?: (message: ToWebviewMessage) => void;

  /** Stable id used to route messages and save layout; also logged by ActivityLog. */
  public abstract readonly id: string;
  /** Heading shown above the section in the sidebar. */
  public abstract readonly title: string;

  constructor(
    protected readonly context: vscode.ExtensionContext,
    private readonly onViewEvent?: (event: ViewEvent) => void
  ) {}

  public postMessage(message: ToWebviewMessage): void {
    this.send?.(message);
  }

  /** Called by the sidebar when its webview is created (with a sender) or disposed (undefined). */
  public attach(send: ((message: ToWebviewMessage) => void) | undefined): void {
    this.send = send;
  }

  public notifyViewEvent(event: ViewEvent): void {
    this.onViewEvent?.(event);
  }

  public abstract getHtmlContent(webview: vscode.Webview): string;

  public abstract onMessage(message: FromWebviewMessage): void;
}
