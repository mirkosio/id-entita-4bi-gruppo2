// MENU PER TELEFONO E TABLET (usato in tutte e sei le pagine)
// Il pulsante "Menu" compare solo sugli schermi stretti (vedi style.css).
// Il JavaScript non disegna nulla: aggiunge o toglie la classe "aperto".
// È il CSS a mostrare il menu quando ha la classe "aperto".

// Prendo dalla pagina il pulsante e il menu
let bottoneMenu = document.getElementById("bottone-menu");
let menu = document.getElementById("menu");

// Variabile che ricorda se il menu è aperto (true) o chiuso (false)
let menuAperto = false;

// Apre il menu se è chiuso, lo chiude se è aperto
function apriChiudiMenu() {
  if (menuAperto) {
    menu.classList.remove("aperto");
    menuAperto = false;
  } else {
    menu.classList.add("aperto");
    menuAperto = true;
  }

  // aria-expanded serve ai lettori di schermo (per chi non vede):
  // dice se il menu è aperto o chiuso. Gli diamo il valore della variabile.
  bottoneMenu.setAttribute("aria-expanded", menuAperto);
}

// Quando si clicca il pulsante parte la funzione
bottoneMenu.addEventListener("click", apriChiudiMenu);
