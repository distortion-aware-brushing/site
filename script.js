const frame = document.getElementById("demo-frame");
const shell = document.getElementById("demo-shell");
const status = document.getElementById("demo-status");
const enablePreviewButton = document.getElementById("enable-preview");
const copyButton = document.getElementById("copy-bibtex");
const citationCode = document.getElementById("citation-code");
const DEMO_WIDTH = 980;
const DEMO_HEIGHT = 850;

let demoLoaded = false;

function layoutDemoFrame() {
  if (!frame || !shell) return;
  const shellWidth = shell.clientWidth;
  const shellHeight = shell.clientHeight;
  const scale = Math.min(shellWidth / DEMO_WIDTH, shellHeight / DEMO_HEIGHT);
  const offsetX = (shellWidth - DEMO_WIDTH * scale) / 2;
  const offsetY = (shellHeight - DEMO_HEIGHT * scale) / 2;
  frame.style.width = `${DEMO_WIDTH}px`;
  frame.style.height = `${DEMO_HEIGHT}px`;
  frame.style.left = `${offsetX}px`;
  frame.style.top = `${offsetY}px`;
  frame.style.transform = `scale(${scale})`;
}

if (frame) {
  frame.addEventListener("load", () => {
    demoLoaded = true;
    layoutDemoFrame();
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
    layoutDemoFrame();
    shell?.classList.add("is-live");
    enablePreviewButton.textContent = "Live preview on";
    if (status) {
      status.textContent = demoLoaded ? "Live preview enabled" : "Opening preview";
    }
  });
}

window.addEventListener("resize", layoutDemoFrame);
layoutDemoFrame();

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
