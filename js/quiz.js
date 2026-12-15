// Quiz (pagina quiz.html): 5 domande, ognuna con 3 risposte (input radio).
// Gli id delle risposte sono d1-a, d1-b, d1-c per la domanda 1, d2-a... per la 2 e così via.
// Altri id usati: modulo-quiz, pulsante-controlla, risultato, barra, testo-barra, esito-1 ... esito-5

let modulo = document.getElementById("modulo-quiz");
let pulsanteControlla = document.getElementById("pulsante-controlla");
let risultato = document.getElementById("risultato");
let barra = document.getElementById("barra");
let testoBarra = document.getElementById("testo-barra");

// Ritorna 1 se è stata scelta almeno una delle tre risposte, altrimenti 0.
// || vuol dire "oppure"
function domandaRisposta(idA, idB, idC) {
  if (document.getElementById(idA).checked || document.getElementById(idB).checked || document.getElementById(idC).checked) {
    return 1;
  } else {
    return 0;
  }
}

// Parte ogni volta che si sceglie una risposta: conta le domande fatte
// e allunga la barra (5 domande, quindi il 20% ciascuna)
function aggiornaBarra() {
  let date = 0;
  date = date + domandaRisposta("d1-a", "d1-b", "d1-c");
  date = date + domandaRisposta("d2-a", "d2-b", "d2-c");
  date = date + domandaRisposta("d3-a", "d3-b", "d3-c");
  date = date + domandaRisposta("d4-a", "d4-b", "d4-c");
  date = date + domandaRisposta("d5-a", "d5-b", "d5-c");

  barra.style.width = date * 20 + "%";
  testoBarra.textContent = "Risposte date: " + date + " su 5";
}

// Controlla se è stata scelta la risposta giusta e scrive la spiegazione sotto la domanda.
// Ritorna 1 se è giusta e 0 se è sbagliata, così dopo possiamo sommarle.
function controllaDomanda(idGiusta, idEsito, spiegazione) {
  let esito = document.getElementById(idEsito);

  if (document.getElementById(idGiusta).checked) {
    esito.textContent = "Giusto. " + spiegazione;
    esito.className = "esito esito-giusto"; // verde
    return 1;
  } else {
    esito.textContent = "Non è corretto. " + spiegazione;
    esito.className = "esito esito-sbagliato"; // rosso
    return 0;
  }
}

// Quando si preme "Controlla le risposte".
// Una domanda lasciata senza risposta conta come sbagliata.
function calcolaPunteggio() {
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

  let messaggio;
  if (punteggio === 5) {
    messaggio = "Ottimo: sai custodire bene la tua chiave digitale.";
  } else if (punteggio >= 3) {
    messaggio = "Buon risultato. Rileggi le spiegazioni delle risposte sbagliate.";
  } else {
    messaggio = "Nessun problema: rileggi la pagina Sicurezza e riprova con calma.";
  }

  risultato.textContent = "Punteggio: " + punteggio + " su 5. " + messaggio;
}

// Svuota la spiegazione sotto una domanda
function pulisciEsito(idEsito) {
  let esito = document.getElementById(idEsito);
  esito.textContent = "";
  esito.className = "esito";
}

// "Ricomincia" è un pulsante reset, quindi le risposte le toglie già il browser.
// Noi puliamo le spiegazioni, il punteggio e la barra.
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

modulo.addEventListener("change", aggiornaBarra);              // si sceglie una risposta
pulsanteControlla.addEventListener("click", calcolaPunteggio); // "Controlla le risposte"
modulo.addEventListener("reset", ricomincia);                  // "Ricomincia"
