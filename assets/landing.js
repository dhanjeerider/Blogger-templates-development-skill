"use strict";

(function () {
  const storageKey = "widgetlab-draft-v1";
  const editor = document.getElementById("widget-code");
  const preview = document.getElementById("widget-preview");
  const frameStage = document.getElementById("frame-stage");
  const sampleSelect = document.getElementById("sample-select");
  const issueList = document.getElementById("issue-list");
  const summary = document.getElementById("results-summary");
  const runButton = document.getElementById("run-check");
  const samples = {
    accessible: `<style>
.reader-card { max-width: 340px; padding: 22px; border: 1px solid #e4e8e1; border-radius: 12px; font-family: system-ui, sans-serif; color: #26332b; }
.reader-card p { color: #68746b; line-height: 1.6; }
.reader-card button { padding: 10px 14px; border: 0; border-radius: 6px; color: #23331e; background: #d8fa76; cursor: pointer; font-weight: 700; }
</style>
<article class="reader-card">
  <p>YOUR NEXT READ · 5 MIN</p>
  <h2>A quieter corner of the internet.</h2>
  <p>A little room to think, learn something new, and enjoy the scroll.</p>
  <button type="button" onclick="this.textContent = 'Saved for later ✓'">Save this story</button>
</article>`,
    copy: `<style>
.copy-wrap { max-width: 440px; padding: 18px; border-radius: 9px; color: #e9f1e8; background: #202c24; font: 13px/1.7 ui-monospace, monospace; }
.copy-wrap pre { margin: 0 0 12px; overflow: auto; }
.copy-button { padding: 7px 11px; border: 1px solid #66796a; border-radius: 5px; color: white; background: transparent; cursor: pointer; }
</style>
<div class="copy-wrap">
  <pre><code>console.log("Hello, Blogger!");</code></pre>
  <button class="copy-button" type="button" aria-label="Copy code example" onclick="this.textContent = 'Copied ✓'">Copy code</button>
</div>`,
    links: `<style>
.related-links { max-width: 430px; padding: 20px; border: 1px solid #e4e9e2; border-radius: 9px; font-family: system-ui, sans-serif; }
.related-links a { color: #426a2b; font-weight: 600; }
</style>
<aside class="related-links" aria-label="Related reading">
  <h2>Keep exploring</h2>
  <ul>
    <li><a href="https://www.blogger.com/" target="_blank" rel="noopener noreferrer">Blogger, in a new tab</a></li>
    <li><a href="#more-reading">More thoughtful reading</a></li>
  </ul>
</aside>`,
    summary: `<style>
.summary-links { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font: 14px system-ui, sans-serif; }
.summary-links a { padding: 8px 12px; border-radius: 99px; color: #214634; background: #e8f2e8; text-decoration: none; }
</style>
<nav class="summary-links" aria-label="Summarize this article">
  <strong>Summarize with</strong>
  <a id="summarizeChatGPT" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a>
  <a id="summarizePerplexity" href="https://www.perplexity.ai/" target="_blank" rel="noopener noreferrer">Perplexity ↗</a>
</nav>`,
    blank: ""
  };

  function saveDraft() {
    try {
      window.localStorage.setItem(storageKey, editor.value);
    } catch (error) {
      document.getElementById("editor-hint").textContent = "Draft storage is unavailable in this browser; your code is still in the editor.";
    }
  }

  function updateCodeStats() {
    const lines = editor.value ? editor.value.split(/\r\n|\r|\n/).length : 0;
    document.getElementById("code-stats").textContent = lines + " lines · " + editor.value.length + " chars";
    const isXml = /<\?xml|xmlns:b\s*=|<b:(?:widget|section|skin)\b/i.test(editor.value);
    document.getElementById("file-pill").textContent = isXml ? "XML" : "HTML";
    document.getElementById("editor-hint").textContent = isXml
      ? "Blogger XML · static checks only, not the Blogger runtime"
      : "HTML widgets and Blogger XML · saved in this browser";
  }

  function makeXmlDocument(source) {
    const parser = new DOMParser();
    let documentNode = parser.parseFromString(source, "application/xml");
    let errorNode = documentNode.querySelector("parsererror");
    if (errorNode && /<b:|<data:|<expr:|xmlns:b\s*=/i.test(source)) {
      const wrapped = "<widgetlab xmlns:b=\"http://www.google.com/2005/gml/b\" xmlns:data=\"http://www.google.com/2005/gml/data\" xmlns:expr=\"http://www.google.com/2005/gml/expr\" xmlns=\"http://www.w3.org/1999/xhtml\">" + source + "</widgetlab>";
      documentNode = parser.parseFromString(wrapped, "application/xml");
      errorNode = documentNode.querySelector("parsererror");
    }
    return { documentNode, errorNode };
  }

  function addIssue(issues, level, message) {
    issues.push({ level, message });
  }

  function inspectSource(source) {
    const issues = [];
    const isXml = /<\?xml|xmlns:b\s*=|<b:(?:widget|section|skin)\b/i.test(source);
    if (!source.trim()) {
      addIssue(issues, "error", "Add some widget markup before running a check.");
      return { issues, isXml, fatal: true };
    }

    let documentNode;
    if (isXml) {
      const parsed = makeXmlDocument(source);
      documentNode = parsed.documentNode;
      if (parsed.errorNode) {
        addIssue(issues, "error", "XML could not be parsed. Check for unclosed tags, raw & characters, or undeclared prefixes.");
        return { issues, isXml, fatal: true };
      }
      addIssue(issues, "pass", "XML is well-formed.");
      const elements = Array.from(documentNode.getElementsByTagName("*"));
      const ids = new Set();
      let duplicateIds = 0;
      elements.forEach((element) => {
        if (!element.hasAttribute("id")) return;
        const id = element.getAttribute("id");
        if (ids.has(id)) duplicateIds += 1;
        ids.add(id);
      });
      if (duplicateIds) addIssue(issues, "error", duplicateIds + " duplicate id value" + (duplicateIds === 1 ? "" : "s") + " found.");
      else addIssue(issues, "pass", "No duplicate IDs found.");

      const sections = elements.filter((element) => element.localName === "section" && element.namespaceURI === "http://www.google.com/2005/gml/b");
      let invalidChildren = 0;
      sections.forEach((section) => {
        Array.from(section.children).forEach((child) => {
          if (child.localName !== "widget" || child.namespaceURI !== "http://www.google.com/2005/gml/b") invalidChildren += 1;
        });
      });
      if (invalidChildren) addIssue(issues, "error", "A Blogger b:section has " + invalidChildren + " direct child" + (invalidChildren === 1 ? "" : "ren") + " other than b:widget.");
      else if (sections.length) addIssue(issues, "pass", "Blogger sections contain only b:widget children.");

      const widgets = elements.filter((element) => element.localName === "widget" && element.namespaceURI === "http://www.google.com/2005/gml/b");
      const isFullTemplate = sections.length > 0 || elements.some((element) => element.localName === "skin" && element.namespaceURI === "http://www.google.com/2005/gml/b");
      if (isFullTemplate) {
        if (sections.length) addIssue(issues, "pass", sections.length + " Blogger section" + (sections.length === 1 ? "" : "s") + " found.");
        else addIssue(issues, "error", "Full template is missing a Blogger b:section.");
        if (widgets.some((widget) => widget.getAttribute("type") === "Blog")) addIssue(issues, "pass", "Native Blog widget found.");
        else addIssue(issues, "warning", "No native Blog widget found in this full-template markup.");
        if (elements.some((element) => element.localName === "skin" && element.namespaceURI === "http://www.google.com/2005/gml/b")) addIssue(issues, "pass", "Blogger b:skin found.");
        else addIssue(issues, "warning", "Full template has no Blogger b:skin element.");
      }
      if (/<(?:data|b):/i.test(source)) addIssue(issues, "warning", "Blogger data: and b: expressions need Blogger's runtime; they won't execute in this preview.");
    } else {
      const parser = new DOMParser();
      documentNode = parser.parseFromString(source, "text/html");
      const elements = Array.from(documentNode.querySelectorAll("*"));
      const idCounts = new Map();
      elements.forEach((element) => {
        const id = element.getAttribute("id");
        if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
      });
      const duplicates = Array.from(idCounts.values()).filter((count) => count > 1).length;
      if (duplicates) addIssue(issues, "error", duplicates + " duplicate ID" + (duplicates === 1 ? "" : " values") + " found.");
      else addIssue(issues, "pass", "No duplicate IDs found.");

      const missingAlt = elements.filter((element) => element.localName === "img" && !element.hasAttribute("alt"));
      if (missingAlt.length) addIssue(issues, "warning", missingAlt.length + " image" + (missingAlt.length === 1 ? " is" : "s are") + " missing an alt attribute.");
      else if (elements.some((element) => element.localName === "img")) addIssue(issues, "pass", "Images have alt attributes.");

      const unnamedButtons = elements.filter((element) => {
        if (element.localName !== "button" && !(element.localName === "input" && /^(button|submit|reset)$/i.test(element.type))) return false;
        return !(element.textContent.trim() || element.getAttribute("aria-label") || element.getAttribute("title") || element.querySelector("img[alt]"));
      });
      if (unnamedButtons.length) addIssue(issues, "warning", unnamedButtons.length + " button" + (unnamedButtons.length === 1 ? " has" : "s have") + " no accessible name.");
      else if (elements.some((element) => element.localName === "button")) addIssue(issues, "pass", "Buttons have accessible names.");

      const unlabeledControls = elements.filter((element) => {
        if (!["input", "select", "textarea"].includes(element.localName) || /^(hidden|submit|button|reset|image)$/i.test(element.type || "")) return false;
        const id = element.getAttribute("id");
        const matchingLabel = id && elements.some((candidate) => candidate.localName === "label" && candidate.getAttribute("for") === id);
        return !(matchingLabel || element.getAttribute("aria-label") || element.getAttribute("aria-labelledby") || element.closest("label"));
      });
      if (unlabeledControls.length) addIssue(issues, "warning", unlabeledControls.length + " form control" + (unlabeledControls.length === 1 ? " needs" : "s need") + " an accessible label.");

      const textlessLinks = elements.filter((element) => element.localName === "a" && !element.textContent.trim() && !element.getAttribute("aria-label") && !element.querySelector("img[alt]"));
      if (textlessLinks.length) addIssue(issues, "warning", textlessLinks.length + " link" + (textlessLinks.length === 1 ? " has" : "s have") + " no accessible name.");

      const unsafeBlankLinks = elements.filter((element) => element.localName === "a" && element.target === "_blank" && !/\bnoopener\b/i.test(element.rel));
      if (unsafeBlankLinks.length) addIssue(issues, "warning", unsafeBlankLinks.length + " new-tab link" + (unsafeBlankLinks.length === 1 ? " is" : "s are") + " missing rel=\"noopener\".");

      const externalScripts = elements.filter((element) => element.localName === "script" && element.src);
      if (externalScripts.length) addIssue(issues, "warning", externalScripts.length + " external script" + (externalScripts.length === 1 ? " is" : "s are") + " disabled in the sandbox preview.");
      if (/document\.write\s*\(/i.test(source)) addIssue(issues, "warning", "document.write() can replace the preview document.");
      if (/innerHTML\s*=/i.test(source)) addIssue(issues, "warning", "Review innerHTML usage when inserting untrusted text.");
      if (!issues.some((issue) => issue.level === "error" || issue.level === "warning")) addIssue(issues, "pass", "No obvious markup or accessibility issues found.");
    }
    return { issues, isXml, fatal: false, documentNode };
  }

  function renderIssues(issues) {
    issueList.replaceChildren();
    issues.forEach((issue) => {
      const row = document.createElement("div");
      row.className = "issue-row";
      const mark = document.createElement("span");
      mark.className = "issue-mark " + issue.level;
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = issue.level === "pass" ? "✓" : issue.level === "warning" ? "!" : "×";
      const text = document.createElement("span");
      text.textContent = issue.message;
      row.append(mark, text);
      issueList.append(row);
    });
  }

  function renderSummary(issues, fatal) {
    const errors = issues.filter((issue) => issue.level === "error").length;
    const warnings = issues.filter((issue) => issue.level === "warning").length;
    const state = errors ? "error" : warnings ? "warning" : "pass";
    summary.dataset.state = state;
    document.getElementById("summary-icon").textContent = errors ? "×" : warnings ? "!" : "✓";
    document.getElementById("summary-title").textContent = fatal ? "Needs a closer look" : errors ? errors + " issue" + (errors === 1 ? "" : "s") + " to fix" : warnings ? warnings + " thing" + (warnings === 1 ? " to review" : "s to review") : "Looking good";
    document.getElementById("summary-text").textContent = fatal ? "Add valid markup and run the check again." : "Static checks complete. Review each result before installing.";
    const count = document.getElementById("result-count");
    count.textContent = errors ? errors + " ERROR" + (errors === 1 ? "" : "S") : warnings ? warnings + " REVIEW" : issues.length + " CHECKS";
    count.style.color = errors ? "#a64d49" : warnings ? "#9b672b" : "";
    count.style.background = errors ? "#fce8e5" : warnings ? "#fff3e0" : "";
  }

  function previewMarkup(source, isXml) {
    let markup = source;
    let css = "";
    if (isXml) {
      const parsed = makeXmlDocument(source);
      if (!parsed.errorNode) {
        const body = parsed.documentNode.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "body")[0] || parsed.documentNode.getElementsByTagName("body")[0];
        const skin = parsed.documentNode.getElementsByTagNameNS("http://www.google.com/2005/gml/b", "skin")[0];
        if (body) markup = body.innerHTML;
        if (skin) css = "<style>" + skin.textContent.replace(/<\/style/gi, "<\\/style") + "</style>";
      }
    } else {
      const parsed = new DOMParser().parseFromString(source, "text/html");
      const body = parsed.body;
      if (/<(?:!doctype\s+html|html|head|body)\b/i.test(source)) {
        markup = body.innerHTML;
        css = Array.from(parsed.head.querySelectorAll("style")).map((style) => style.outerHTML).join("");
      }
    }
    const policy = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data: https:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; font-src data:; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'\">";
    const style = "<style>body{margin:0;padding:18px;color:#27332b;font:14px/1.6 system-ui,-apple-system,'Segoe UI',sans-serif}img,video,iframe{max-width:100%}button,a,input,select,textarea{font:inherit}*:focus-visible{outline:3px solid #719c43;outline-offset:2px}</style>";
    return "<!doctype html><html><head><meta charset=\"utf-8\">" + policy + css + style + "</head><body>" + markup + "</body></html>";
  }

  function runChecks() {
    const result = inspectSource(editor.value);
    renderIssues(result.issues);
    renderSummary(result.issues, result.fatal);
    preview.srcdoc = result.fatal ? "<!doctype html><html><head><meta charset=\"utf-8\"></head><body style=\"font:14px system-ui;color:#758077;padding:24px\">Add valid markup to see a preview.</body></html>" : previewMarkup(editor.value, result.isXml);
    document.getElementById("run-hint").textContent = result.isXml ? "Synthetic preview · Blogger tags are not executed" : "Runs in an isolated browser frame";
    saveDraft();
    updateCodeStats();
  }

  function setSample(value) {
    editor.value = samples[value] || "";
    updateCodeStats();
    saveDraft();
    runChecks();
  }

  function setPreviewMode(mode) {
    const mobile = mode === "mobile";
    frameStage.classList.toggle("is-mobile", mobile);
    document.getElementById("mobile-view").classList.toggle("is-active", mobile);
    document.getElementById("mobile-view").setAttribute("aria-pressed", String(mobile));
    document.getElementById("desktop-view").classList.toggle("is-active", !mobile);
    document.getElementById("desktop-view").setAttribute("aria-pressed", String(!mobile));
    document.getElementById("frame-view-label").textContent = mobile ? "RESPONSIVE · MOBILE" : "RESPONSIVE · DESKTOP";
  }

  document.getElementById("sample-select").addEventListener("change", (event) => setSample(event.target.value));
  document.getElementById("reset-button").addEventListener("click", () => setSample(sampleSelect.value));
  runButton.addEventListener("click", runChecks);
  document.getElementById("refresh-preview").addEventListener("click", runChecks);
  editor.addEventListener("input", () => {
    updateCodeStats();
    saveDraft();
  });
  document.getElementById("desktop-view").addEventListener("click", () => setPreviewMode("desktop"));
  document.getElementById("mobile-view").addEventListener("click", () => setPreviewMode("mobile"));
  document.getElementById("clear-draft").addEventListener("click", () => {
    try {
      window.localStorage.removeItem(storageKey);
      document.getElementById("editor-hint").textContent = "Saved draft cleared from this browser.";
    } catch (error) {
      document.getElementById("editor-hint").textContent = "Draft storage is unavailable in this browser.";
    }
    editor.value = "";
    sampleSelect.value = "blank";
    updateCodeStats();
    runChecks();
  });
  document.getElementById("copy-code").addEventListener("click", async () => {
    const button = document.getElementById("copy-code");
    try {
      await navigator.clipboard.writeText(editor.value);
      button.textContent = "Copied ✓";
    } catch (error) {
      editor.focus();
      editor.select();
      const copied = document.execCommand("copy");
      button.textContent = copied ? "Copied ✓" : "Select & copy";
    }
    window.setTimeout(() => { button.innerHTML = "Copy code <span aria-hidden=\"true\">↗</span>"; }, 1600);
  });

  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    primaryNav.classList.toggle("is-open", open);
  });
  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });

  let restoredDraft = "";
  try {
    restoredDraft = window.localStorage.getItem(storageKey) || "";
  } catch (error) {
    document.getElementById("editor-hint").textContent = "Draft storage is unavailable in this browser; your code is still in the editor.";
  }
  editor.value = restoredDraft || samples.accessible;
  updateCodeStats();
  runChecks();
})();
