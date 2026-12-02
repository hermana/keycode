"use strict";
(() => {
  // src/media/sidebar.ts
  var vscode = acquireVsCodeApi();
  var layout = JSON.parse(document.getElementById("kc-layout").textContent);
  var container = document.getElementById("kc-sections");
  var sectionEls = Array.from(container.querySelectorAll(".kc-section"));
  var frames = /* @__PURE__ */ new Map();
  function blankFrameUrl(sectionId) {
    const url = new URL("fake.html", location.href);
    const webviewId = new URLSearchParams(location.search).get("id");
    if (webviewId) {
      url.searchParams.set("id", webviewId);
    }
    url.searchParams.set("keycropSection", sectionId);
    return url.toString();
  }
  function createFrame(sectionEl, section) {
    const frame = document.createElement("iframe");
    frame.className = "kc-frame";
    frame.title = section.title;
    const url = blankFrameUrl(section.id);
    frame.addEventListener("load", () => {
      const doc = frame.contentDocument;
      if (!doc) {
        return;
      }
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
  for (const el of sectionEls) {
    el.querySelector(".kc-section-title")?.addEventListener("click", () => {
      vscode.postMessage({ kind: "clicked", section: el.dataset.section });
    });
  }
  var DEFAULT_STYLES_ID = "_defaultStyles";
  function copyTheme(doc) {
    const style = document.documentElement.getAttribute("style");
    if (style !== null) {
      doc.documentElement.setAttribute("style", style);
    }
    if (doc.body) {
      doc.body.className = document.body.className;
      for (const attr of Array.from(document.body.attributes)) {
        if (attr.name.startsWith("data-vscode")) {
          doc.body.setAttribute(attr.name, attr.value);
        }
      }
    }
    const defaults = document.getElementById(DEFAULT_STYLES_ID);
    if (defaults) {
      doc.getElementById(DEFAULT_STYLES_ID)?.remove();
      doc.head.prepend(defaults.cloneNode(true));
    }
  }
  var themeObserver = new MutationObserver(() => {
    for (const frame of frames.values()) {
      if (frame.contentDocument?.body) {
        copyTheme(frame.contentDocument);
      }
    }
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  themeObserver.observe(document.body, { attributes: true });
  themeObserver.observe(document.head, { childList: true, subtree: true, characterData: true });
  var readySections = /* @__PURE__ */ new Set();
  var pending = /* @__PURE__ */ new Map();
  function deliver(section, message) {
    const frame = frames.get(section);
    if (!frame) {
      return;
    }
    if (readySections.has(section)) {
      frame.contentWindow?.postMessage(message, "*");
    } else {
      pending.set(section, [...pending.get(section) ?? [], message]);
    }
  }
  function isBridgeMessage(data) {
    return typeof data === "object" && data !== null && data.__keycropBridge === true;
  }
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (isBridgeMessage(data)) {
      const frame = frames.get(data.section);
      if (!frame || event.source !== frame.contentWindow) {
        return;
      }
      if (data.clicked) {
        vscode.postMessage({ kind: "clicked", section: data.section });
        return;
      }
      if (!readySections.has(data.section)) {
        readySections.add(data.section);
        for (const queued of pending.get(data.section) ?? []) {
          frame.contentWindow?.postMessage(queued, "*");
        }
        pending.delete(data.section);
      }
      vscode.postMessage({ kind: "section", section: data.section, message: data.message });
      return;
    }
    const fromExtension = data;
    if (fromExtension && typeof fromExtension.section === "string") {
      deliver(fromExtension.section, fromExtension.message);
    }
  });
})();
//# sourceMappingURL=sidebar.js.map
