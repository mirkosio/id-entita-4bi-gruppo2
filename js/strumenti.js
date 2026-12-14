// STRUMENTI: apre la scheda giusta quando si arriva da un link
// Esempio: strumenti.html#cie deve aprire la scheda della CIE.
// Il cambio di scheda con il clic lo fa già Bootstrap.

function apriScheda() {
  // location.hash è la parte finale dell'indirizzo, per esempio "#cie".
  // slice(1) toglie il primo carattere, quindi resta "cie".
  let nome = location.hash.slice(1);
  let pulsante = document.getElementById("apri-" + nome);

  if (pulsante) {
    // .click() fa partire il clic come se l'avessi premuto tu:
    // Bootstrap apre la scheda collegata al pulsante.
    pulsante.click();
  }
}

apriScheda();
window.addEventListener("hashchange", apriScheda);
