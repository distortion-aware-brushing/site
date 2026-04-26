const frame = document.getElementById("demo-frame");
const shell = document.getElementById("demo-shell");
const status = document.getElementById("demo-status");
const enablePreviewButton = document.getElementById("enable-preview");
const copyButton = document.getElementById("copy-bibtex");
const citationCode = document.getElementById("citation-code");

let demoLoaded = false;

if (frame) {
  frame.addEventListener("load", () => {
    demoLoaded = true;
    if (status) status.textContent = "Ready to interact";
  });

  window.setTimeout(() => {
    if (!demoLoaded && status) {
      status.textContent = "Poster fallback shown";
    }
  }, 4500);
}

if (enablePreviewButton) {
  enablePreviewButton.addEventListener("click", () => {
    shell?.classList.add("is-live");
    enablePreviewButton.textContent = "Live preview on";
    if (status) {
      status.textContent = demoLoaded ? "Live preview enabled" : "Opening preview";
    }
  });
}

if (copyButton && citationCode) {
  copyButton.addEventListener("click", async () => {
    const original = copyButton.textContent;
    try {
      await navigator.clipboard.writeText(citationCode.textContent ?? "");
      copyButton.textContent = "Copied";
    } catch (error) {
      console.error(error);
      copyButton.textContent = "Copy failed";
    }

    window.setTimeout(() => {
      copyButton.textContent = original;
    }, 1200);
  });
}
