/* ============================================================
   ID-Entità - script principale
   Gestisce l'apertura e la chiusura del menu su schermi piccoli.
   ============================================================ */

function apriMenu() {
  let menu = document.getElementById('menu');

  // Se il menu è già aperto lo chiudo, altrimenti lo apro.
  if (menu.classList.contains('aperto')) {
    menu.classList.remove('aperto');
  } else {
    menu.classList.add('aperto');
  }
}
