// PASSWORD E MESSAGGIO CIFRATO (pagina Sicurezza)

// 1. PASSWORD: il cursore sceglie solo la lunghezza, non si scrive nulla.
let cursore = document.getElementById("lunghezza");

function aggiornaPassword() {
  let lunghezza = Number(cursore.value);

  document.getElementById("lunghezza-testo").textContent = lunghezza + " caratteri";
  document.getElementById("password-finta").textContent = "*".repeat(lunghezza);

  let messaggio = document.getElementById("messaggio-password");
  if (lunghezza >= 15) {
    messaggio.textContent = "Bene: il Garante Privacy consiglia almeno 8 caratteri, meglio intorno ai 15.";
    messaggio.className = "esito esito-giusto";
  } else if (lunghezza >= 10) {
    messaggio.textContent = "Meglio, ma allungala ancora un po'.";
    messaggio.className = "esito";
  } else {
    messaggio.textContent = "Troppo corta: meno caratteri ci sono, meno tentativi servono per indovinarla.";
    messaggio.className = "esito esito-sbagliato";
  }
}

cursore.addEventListener("input", aggiornaPassword);
aggiornaPassword(); // calcola subito il messaggio iniziale

// 2. MESSAGGIO CIFRATO: un clic passa dal testo cifrato a quello in chiaro.
let inChiaro = false;

function cambiaMessaggio() {
  let paragrafo = document.getElementById("messaggio-cifrato");
  let pulsante = document.getElementById("pulsante-chiave");

  if (inChiaro) {
    paragrafo.textContent = "Fl yhgldpr dooh rwwr lq sldccd";
    pulsante.textContent = "Usa la chiave";
    inChiaro = false;
  } else {
    paragrafo.textContent = "Ci vediamo alle otto in piazza";
    pulsante.textContent = "Cifra di nuovo";
    inChiaro = true;
  }
}

document.getElementById("pulsante-chiave").addEventListener("click", cambiaMessaggio);
