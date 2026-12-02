// Runs in the outer KeyCrop sidebar webview. Creates each section's iframe and relays
// messages between VS Code and those iframes. Section sizes are fixed by sidebar.css.
import type { FromSidebarMessage, SidebarLayout, ToSidebarMessage } from '../keycropSidebar';

declare function acquireVsCodeApi(): { postMessage(message: FromSidebarMessage): void };

/** From a section iframe: either a message for the extension, or a click to log. */
type BridgeMessage = { __keycropBridge: true; section: string; message?: unknown; clicked?: true };

const vscode = acquireVsCodeApi();
const layout: SidebarLayout = JSON.parse(document.getElementById('kc-layout')!.textContent!);

const container = document.getElementById('kc-sections')!;
const sectionEls = Array.from(container.querySelectorAll<HTMLElement>('.kc-section'));

// ---- Message relay -------------------------------------------------------

const frames = new Map<string, HTMLIFrameElement>();

/**
 * URL of the blank page each section frame starts on before its HTML is written in.
 *
 * Mirrors how VS Code builds its own webview frame: it loads `fake.html?id=<webview id>`
 * (an empty page next to the webview host) and writes the real HTML into it. A frame
 * loaded that way is served by the webview's service worker, which is what answers
 * requests for extension files (CSS, images, scripts), and the `id` tells the worker
 * which webview is asking. srcdoc frames, and frames on this page's own URL (which is
 * VS Code's host page, whose strict CSP blocks our styles and scripts), don't work.
 */
function blankFrameUrl(sectionId: string): string {
  const url = new URL('fake.html', location.href);
  const webviewId = new URLSearchParams(location.search).get('id');
  if (webviewId) { url.searchParams.set('id', webviewId); }
  // Not needed by VS Code; makes each frame's URL distinct and easy to spot in DevTools.
  url.searchParams.set('keycropSection', sectionId);
  return url.toString();
}

/** Gives each section an iframe on a blank webview page, then writes the section's HTML into it. */
function createFrame(sectionEl: HTMLElement, section: SidebarLayout['sections'][number]): HTMLIFrameElement {
  const frame = document.createElement('iframe');
  frame.className = 'kc-frame';
  frame.title = section.title;
  const url = blankFrameUrl(section.id);
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    if (!doc) { return; }
    doc.open();
    doc.write(section.html);
    doc.close();
    copyTheme(doc);
  }, { once: true });
  frame.src = url;
  sectionEl.appendChild(frame);
  return frame;
}

layout.sections.forEach((section, i) => {
  frames.set(section.id, createFrame(sectionEls[i], section));
});

// Clicks inside a section are reported by its iframe; its title bar lives on this page.
for (const el of sectionEls) {
  el.querySelector('.kc-section-title')?.addEventListener('click', () => {
    vscode.postMessage({ kind: 'clicked', section: el.dataset.section! });
  });
}

// ---- Theme ---------------------------------------------------------------

const DEFAULT_STYLES_ID = '_defaultStyles';

/**
 * VS Code sets up only this page with the theme: CSS variables (fonts, colours) on
 * <html>, theme classes and data attributes on <body>, and a default stylesheet
 * (font, text colour, scrollbars). Section frames are our own, so they get none of it
 * unless it's copied in, which is what gives them the editor font and theme colours.
 */
function copyTheme(doc: Document): void {
  const style = document.documentElement.getAttribute('style');
  if (style !== null) { doc.documentElement.setAttribute('style', style); }

  if (doc.body) {
    doc.body.className = document.body.className;
    for (const attr of Array.from(document.body.attributes)) {
      if (attr.name.startsWith('data-vscode')) { doc.body.setAttribute(attr.name, attr.value); }
    }
  }

  const defaults = document.getElementById(DEFAULT_STYLES_ID);
  if (defaults) {
    doc.getElementById(DEFAULT_STYLES_ID)?.remove();
    // First in <head>, as VS Code does, so the section's own stylesheet still wins.
    doc.head.prepend(defaults.cloneNode(true));
  }
}

// Keep sections in step when the user switches colour theme or font.
const themeObserver = new MutationObserver(() => {
  for (const frame of frames.values()) {
    if (frame.contentDocument?.body) { copyTheme(frame.contentDocument); }
  }
});
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
themeObserver.observe(document.body, { attributes: true });
themeObserver.observe(document.head, { childList: true, subtree: true, characterData: true });

// Messages for a section are held until its page has loaded and said hello,
// since the iframe can't receive them before its script is listening.
const readySections = new Set<string>();
const pending = new Map<string, unknown[]>();

function deliver(section: string, message: unknown): void {
  const frame = frames.get(section);
  if (!frame) { return; }
  if (readySections.has(section)) {
    frame.contentWindow?.postMessage(message, '*');
  } else {
    pending.set(section, [...(pending.get(section) ?? []), message]);
  }
}

function isBridgeMessage(data: unknown): data is BridgeMessage {
  return typeof data === 'object' && data !== null && (data as BridgeMessage).__keycropBridge === true;
}

window.addEventListener('message', (event: MessageEvent) => {
  const data = event.data;

  if (isBridgeMessage(data)) {
    const frame = frames.get(data.section);
    if (!frame || event.source !== frame.contentWindow) { return; }
    if (data.clicked) {
      vscode.postMessage({ kind: 'clicked', section: data.section });
      return;
    }
    if (!readySections.has(data.section)) {
      readySections.add(data.section);
      for (const queued of pending.get(data.section) ?? []) {
        frame.contentWindow?.postMessage(queued, '*');
      }
      pending.delete(data.section);
    }
    vscode.postMessage({ kind: 'section', section: data.section, message: data.message as never });
    return;
  }

  const fromExtension = data as ToSidebarMessage;
  if (fromExtension && typeof fromExtension.section === 'string') {
    deliver(fromExtension.section, fromExtension.message);
  }
});
