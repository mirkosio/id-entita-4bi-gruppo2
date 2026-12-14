// MENU PER TELEFONO E TABLET
// Il pulsante "Menu" compare solo sugli schermi stretti (vedi style.css).
// Il JavaScript non disegna nulla: aggiunge o toglie la classe "aperto".

let bottoneMenu = document.getElementById("bottone-menu");
let menu = document.getElementById("menu");

// Apre il menu se è chiuso, lo chiude se è aperto
function apriChiudiMenu() {
  if (menu.classList.contains("aperto")) {
    menu.classList.remove("aperto");
    bottoneMenu.setAttribute("aria-expanded", "false");
  } else {
    menu.classList.add("aperto");
    bottoneMenu.setAttribute("aria-expanded", "true");
  }
}

if (bottoneMenu && menu) {
  bottoneMenu.addEventListener("click", apriChiudiMenu);
}
