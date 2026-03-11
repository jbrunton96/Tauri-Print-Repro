const root = document.querySelector<HTMLDivElement>('#app');
if (!root) {
  throw new Error('App root not found');
}

root.innerHTML = `
  <button id="print-window">Print window</button>
  <button id="print-iframe">Print iframe</button>
  <iframe id="print-repro-iframe" srcdoc="<!doctype html><html><body><p>I'm an iframe</p></body></html>"></iframe>
`;

const printWindowButton = document.querySelector<HTMLButtonElement>('#print-window');
const printIframeButton = document.querySelector<HTMLButtonElement>('#print-iframe');
const iframe = document.querySelector<HTMLIFrameElement>('#print-repro-iframe');

if (!printWindowButton || !printIframeButton || !iframe) {
  throw new Error('Missing DOM elements');
}

printWindowButton.addEventListener('click', () => {
  window.print();
});

printIframeButton.addEventListener('click', () => {
  iframe.contentWindow?.focus();
  iframe.contentWindow?.print();
});
