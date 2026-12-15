// Menu per il telefono: il pulsante "Menu" si vede solo quando lo schermo è stretto.
// Il JS aggiunge o toglie la classe "aperto", poi è il CSS che mostra il menu.

let bottoneMenu = document.getElementById("bottone-menu");
let menu = document.getElementById("menu");
let menuAperto = false; // all'inizio il menu è chiuso

function apriChiudiMenu() {
  if (menuAperto) {
    menu.classList.remove("aperto");
    menuAperto = false;
  } else {
    menu.classList.add("aperto");
    menuAperto = true;
  }

  // serve a chi usa il lettore di schermo, per sapere se il menu è aperto
  bottoneMenu.setAttribute("aria-expanded", menuAperto);
}

bottoneMenu.addEventListener("click", apriChiudiMenu);
