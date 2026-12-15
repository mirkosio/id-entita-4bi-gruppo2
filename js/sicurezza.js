// PASSWORD E MESSAGGIO CIFRATO (pagina Sicurezza)


// 1. PASSWORD: il cursore sceglie solo la lunghezza, non si scrive nessuna password vera.

// Prendo dalla pagina il cursore e i tre testi da aggiornare
let cursore = document.getElementById("lunghezza");
let lunghezzaTesto = document.getElementById("lunghezza-testo");
let passwordFinta = document.getElementById("password-finta");
let consiglio = document.getElementById("messaggio-password");

// Parte a ogni movimento del cursore
function aggiornaPassword() {
  // Il valore di un input arriva come testo ("12"):
  // Number() lo trasforma in numero (12) per poterlo confrontare.
  let lunghezza = Number(cursore.value);

  lunghezzaTesto.textContent = lunghezza + " caratteri";

  // repeat() ripete il simbolo tante volte quanto vale lunghezza:
  // "*".repeat(5) diventa "*****"
  passwordFinta.textContent = "*".repeat(lunghezza);

  // Il consiglio cambia in base alla lunghezza
  if (lunghezza >= 15) {
    consiglio.textContent = "Bene: il Garante Privacy consiglia almeno 8 caratteri, meglio intorno ai 15.";
    consiglio.className = "esito esito-giusto";
  } else if (lunghezza >= 10) {
    consiglio.textContent = "Meglio, ma allungala ancora un po'.";
    consiglio.className = "esito";
  } else {
    consiglio.textContent = "Troppo corta: meno caratteri ci sono, meno tentativi servono per indovinarla.";
    consiglio.className = "esito esito-sbagliato";
  }
}

// "input" scatta mentre si sposta il cursore
cursore.addEventListener("input", aggiornaPassword);

// La chiamo una volta subito, così il consiglio compare già all'apertura della pagina
aggiornaPassword();


// 2. MESSAGGIO CIFRATO: un clic passa dal testo cifrato a quello in chiaro.
// I due testi sono già scritti: il JavaScript non cifra nulla, li scambia.
// (Ogni lettera è spostata di 3 posti: C diventa F, I diventa L ... è il cifrario di Cesare.)

let paragrafo = document.getElementById("messaggio-cifrato");
let pulsanteChiave = document.getElementById("pulsante-chiave");

// Variabile che ricorda cosa si vede ora: false = cifrato, true = in chiaro
let inChiaro = false;

function cambiaMessaggio() {
  if (inChiaro) {
    paragrafo.textContent = "Fl yhgldpr dooh rwwr lq sldccd";
    pulsanteChiave.textContent = "Usa la chiave";
    inChiaro = false;
  } else {
    paragrafo.textContent = "Ci vediamo alle otto in piazza";
    pulsanteChiave.textContent = "Cifra di nuovo";
    inChiaro = true;
  }
}

pulsanteChiave.addEventListener("click", cambiaMessaggio);
