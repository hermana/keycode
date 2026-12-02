import * as vscode from 'vscode';
import type { KeycropSection, ViewEvent } from './keycropSection';
import type { FromWebviewMessage, ToWebviewMessage } from './messages';

/** Envelope the sidebar webview sends to the extension. */
export type FromSidebarMessage =
  | { kind: 'section'; section: string; message: FromWebviewMessage }
  | { kind: 'clicked'; section: string };

/** Envelope the extension sends to the sidebar webview, which hands `message` to that section's iframe. */
export type ToSidebarMessage = { section: string; message: ToWebviewMessage };

/** What the sidebar page needs to lay itself out; embedded in the HTML as JSON. */
export type SidebarLayout = {
  sections: { id: string; title: string; html: string }[];
};

/**
 * The single webview view in the KeyCrop activity-bar container. It stacks every
 * section in its own iframe, each an equal, fixed share of the height, so the sections
 * are always visible (VS Code views can't be made non-collapsible or fixed-size).
 */
export class KeycropSidebarProvider implements vscode.WebviewViewProvider {

  public static readonly viewType = 'keycrop.sidebar';

  constructor(
    private readonly context: vscode.ExtensionContext,
    private readonly sections: KeycropSection[],
    /** Told when the sidebar as a whole is shown or hidden. */
    private readonly onViewEvent?: (event: ViewEvent) => void
  ) {}

  public resolveWebviewView(webviewView: vscode.WebviewView): void {
    const webview = webviewView.webview;
    webview.options = { enableScripts: true };

    for (const section of this.sections) {
      section.attach((message) => webview.postMessage({ section: section.id, message } satisfies ToSidebarMessage));
    }

    this.onViewEvent?.('opened');
    webviewView.onDidChangeVisibility(() => this.onViewEvent?.(webviewView.visible ? 'opened' : 'closed'));
    webviewView.onDidDispose(() => {
      this.onViewEvent?.('closed');
      this.sections.forEach(s => s.attach(undefined));
    });

    webview.onDidReceiveMessage((message: FromSidebarMessage) => {
      const section = this.sections.find(s => s.id === message.section);
      if (message.kind === 'section') {
        section?.onMessage(message.message);
      } else if (message.kind === 'clicked') {
        section?.notifyViewEvent('clicked');
      }
    });

    webview.html = this.getHtml(webview);
  }

  private getHtml(webview: vscode.Webview): string {
    const media = (file: string) => webview.asWebviewUri(vscode.Uri.joinPath(this.context.extensionUri, 'dist/media', file));

    // The sidebar script creates each section's iframe and writes this HTML into it.
    // (Not srcdoc: VS Code serves extension files through the webview's service worker,
    // and srcdoc frames aren't routed through it, so their CSS and images never load.)
    const layout: SidebarLayout = {
      sections: this.sections.map(s => ({ id: s.id, title: s.title, html: withBridge(s.getHtmlContent(webview), s.id) }))
    };

    const panes = this.sections.map((section) => `
      <section class="kc-section" data-section="${section.id}">
        <div class="kc-section-title">${section.title}</div>
      </section>`).join('');

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="${media('sidebar.css')}" rel="stylesheet">
        <title>KeyCrop</title>
      </head>
      <body>
        <div id="kc-sections">${panes}
        </div>
        <script id="kc-layout" type="application/json">${JSON.stringify(layout).replace(/</g, '\\u003c')}</script>
        <script src="${media('sidebar.js')}"></script>
      </body>
      </html>
    `;
  }
}

/**
 * Prepends a script to a section's HTML that stands in for the real VS Code webview API
 * inside its iframe: `acquireVsCodeApi()` posts through the parent page, clicks are
 * reported for the activity log, and key presses are re-dispatched on the parent so
 * VS Code still sees hotkeys pressed while a section has focus.
 */
function withBridge(html: string, sectionId: string): string {
  const bridge = `<script>
  (function () {
    var SECTION = ${JSON.stringify(sectionId)};
    window.acquireVsCodeApi = function () {
      return {
        postMessage: function (message) {
          window.parent.postMessage({ __keycropBridge: true, section: SECTION, message: message }, '*');
        },
        getState: function () { return undefined; },
        setState: function () {}
      };
    };
    window.addEventListener('click', function () {
      window.parent.postMessage({ __keycropBridge: true, section: SECTION, clicked: true }, '*');
    }, true);
    ['keydown', 'keyup'].forEach(function (type) {
      window.addEventListener(type, function (e) {
        var copy = new KeyboardEvent(type, {
          key: e.key, code: e.code, location: e.location, repeat: e.repeat,
          ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey,
          bubbles: true, cancelable: true
        });
        Object.defineProperty(copy, 'keyCode', { get: function () { return e.keyCode; } });
        Object.defineProperty(copy, 'which', { get: function () { return e.which; } });
        window.parent.dispatchEvent(copy);
        if (copy.defaultPrevented) { e.preventDefault(); }
      });
    });
  })();
  </script>`;
  return html.replace('<head>', `<head>${bridge}`);
}
