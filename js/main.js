// MENU PER TELEFONO E TABLET
// Bulma disegna il pulsante con le tre linee, ma non lo fa funzionare:
// il comportamento lo scriviamo noi qui.

let bottoneMenu = document.getElementById("bottone-menu");
let menu = document.getElementById("menu");

// Apre il menu se è chiuso, lo chiude se è aperto
function apriChiudiMenu() {
  if (menu.classList.contains("bulma-is-active")) {
    menu.classList.remove("bulma-is-active");
    bottoneMenu.classList.remove("bulma-is-active");
    bottoneMenu.setAttribute("aria-expanded", "false");
    bottoneMenu.setAttribute("aria-label", "Apri il menu");
  } else {
    menu.classList.add("bulma-is-active");
    bottoneMenu.classList.add("bulma-is-active");
    bottoneMenu.setAttribute("aria-expanded", "true");
    bottoneMenu.setAttribute("aria-label", "Chiudi il menu");
  }
}

// Controlliamo che il menu esista nella pagina prima di usarlo
if (bottoneMenu && menu) {
  bottoneMenu.addEventListener("click", apriChiudiMenu);
}
