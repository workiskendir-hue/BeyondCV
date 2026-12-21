const printButton = document.querySelector('[data-print]')
if (printButton) {
  printButton.hidden = false
  printButton.onclick = () => window.print()
}
