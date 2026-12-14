// QUIZ: controlla le cinque risposte e calcola il punteggio

let modulo = document.getElementById("modulo-quiz");
let risultato = document.getElementById("risultato");
let barra = document.getElementById("barra");
let testoBarra = document.getElementById("testo-barra");

// Conta le risposte già date e allunga la barra in alto.
// querySelectorAll trova tutte le risposte selezionate, length dice quante sono.
function aggiornaBarra() {
  let date = document.querySelectorAll("#modulo-quiz input:checked").length;
  barra.style.width = (date * 20) + "%"; // 5 domande: ognuna vale il 20%
  testoBarra.textContent = "Risposte date: " + date + " su 5";
}

// Controlla una domanda.
// idGiusta: id della risposta corretta
// idEsito: id del paragrafo dove scrivere la spiegazione
// Restituisce 1 se la risposta è giusta, 0 se è sbagliata.
function controllaDomanda(idGiusta, idEsito, spiegazione) {
  let esito = document.getElementById(idEsito);

  if (document.getElementById(idGiusta).checked) {
    esito.textContent = "Giusto. " + spiegazione;
    esito.className = "esito esito-giusto";
    return 1;
  } else {
    esito.textContent = "Non è corretto. " + spiegazione;
    esito.className = "esito esito-sbagliato";
    return 0;
  }
}

// Parte quando si preme "Controlla le risposte"
function calcolaPunteggio(evento) {
  // Senza questa riga il browser ricaricherebbe la pagina
  evento.preventDefault();

  let punteggio = 0;

  punteggio = punteggio + controllaDomanda("d1-c", "esito-1",
    "Una password lunga, intorno ai 15 caratteri, e diversa per ogni account è la più robusta.");
  punteggio = punteggio + controllaDomanda("d2-b", "esito-2",
    "La connessione cifrata protegge i dati in viaggio, ma anche un sito truffa può averla.");
  punteggio = punteggio + controllaDomanda("d3-a", "esito-3",
    "Non si usa mai il link del messaggio: si apre da soli il sito o l'app ufficiale.");
  punteggio = punteggio + controllaDomanda("d4-b", "esito-4",
    "La CNS è una tessera con chip: servono un lettore di smart card e il PIN.");
  punteggio = punteggio + controllaDomanda("d5-c", "esito-5",
    "Post, commenti, ricerche e iscrizioni lasciano tracce che possono restare a lungo.");

  // Messaggio finale in base al punteggio
  let messaggio;
  if (punteggio === 5) {
    messaggio = "Ottimo: sai custodire bene la tua chiave digitale.";
  } else if (punteggio >= 3) {
    messaggio = "Buon risultato. Rileggi le spiegazioni delle risposte sbagliate.";
  } else {
    messaggio = "Nessun problema: rileggi la pagina Sicurezza e riprova con calma.";
  }

  risultato.textContent = "Punteggio: " + punteggio + " su 5. " + messaggio;
  risultato.focus();
}

// Cancella la spiegazione di una domanda
function pulisciEsito(idEsito) {
  document.getElementById(idEsito).textContent = "";
  document.getElementById(idEsito).className = "esito";
}

// Parte quando si preme "Ricomincia"
function ricomincia() {
  pulisciEsito("esito-1");
  pulisciEsito("esito-2");
  pulisciEsito("esito-3");
  pulisciEsito("esito-4");
  pulisciEsito("esito-5");
  risultato.textContent = "";
  barra.style.width = "0%";
  testoBarra.textContent = "Risposte date: 0 su 5";
}

modulo.addEventListener("change", aggiornaBarra);
modulo.addEventListener("submit", calcolaPunteggio);
modulo.addEventListener("reset", ricomincia);
