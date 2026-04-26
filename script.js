const copyButton = document.getElementById("copy-bibtex");
const citationCode = document.getElementById("citation-code");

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
