// Pagina sicurezza.html: il cursore della password e il messaggio cifrato.
// Id usati: lunghezza, lunghezza-testo, password-finta, messaggio-password,
// messaggio-cifrato, pulsante-chiave

// --- Cursore della password ---
// Si sceglie solo quanto è lunga, non si scrive nessuna password vera.

let cursore = document.getElementById("lunghezza");
let lunghezzaTesto = document.getElementById("lunghezza-testo");
let passwordFinta = document.getElementById("password-finta");
let consiglio = document.getElementById("messaggio-password");

function aggiornaPassword() {
  // il valore del cursore arriva come testo ("12"), Number() lo fa diventare un numero
  let lunghezza = Number(cursore.value);

  lunghezzaTesto.textContent = lunghezza + " caratteri";
  passwordFinta.textContent = "*".repeat(lunghezza); // es. "*".repeat(3) scrive "***"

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

cursore.addEventListener("input", aggiornaPassword); // "input" = mentre si sposta il cursore
aggiornaPassword(); // la chiamiamo subito, così il consiglio c'è già quando si apre la pagina


// --- Messaggio cifrato ---
// Ogni lettera è spostata di 3 nell'alfabeto (C diventa F, I diventa L...).
// Il JS non cifra niente: i due testi sono già scritti, li scambia e basta.

let paragrafo = document.getElementById("messaggio-cifrato");
let pulsanteChiave = document.getElementById("pulsante-chiave");
let inChiaro = false; // false = si vede il testo cifrato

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
