// STRUMENTI: apre la scheda giusta quando si arriva da un link
// Esempio: strumenti.html#cie deve aprire la scheda della CIE.
// Il cambio di scheda con il clic lo fa già Bootstrap.

function apriScheda() {
  // location.hash è la parte finale dell'indirizzo, per esempio "#cie".
  // slice(1) toglie il primo carattere, quindi resta "cie".
  let nome = location.hash.slice(1);
  let pulsante = document.getElementById("apri-" + nome);

  if (pulsante) {
    bootstrap.Tab.getOrCreateInstance(pulsante).show();
    // "instant" porta subito al punto giusto, senza far scorrere la pagina
    document.getElementById("schede-strumenti").scrollIntoView({ behavior: "instant" });
  }
}

apriScheda();
window.addEventListener("hashchange", apriScheda);
