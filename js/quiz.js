// QUIZ: controlla le cinque risposte e calcola il punteggio
// Ogni risposta è un <input type="radio"> con un id: d1-a, d1-b, d1-c, d2-a ...
// Per sapere se una risposta è selezionata si usa .checked (vale true o false).

// Prendo dalla pagina gli elementi che il JavaScript deve modificare
let modulo = document.getElementById("modulo-quiz");
let risultato = document.getElementById("risultato");
let barra = document.getElementById("barra");
let testoBarra = document.getElementById("testo-barra");


// 1. BARRA DELLE RISPOSTE DATE

// Guarda le tre risposte di una domanda.
// Restituisce 1 se almeno una è selezionata, 0 se la domanda è ancora vuota.
// || vuol dire "oppure": basta che una sola sia vera.
function domandaRisposta(idA, idB, idC) {
  if (document.getElementById(idA).checked ||
      document.getElementById(idB).checked ||
      document.getElementById(idC).checked) {
    return 1;
  } else {
    return 0;
  }
}

// Parte ogni volta che il visitatore sceglie una risposta.
// Conta le domande a cui ha risposto e allunga la barra.
function aggiornaBarra() {
  let date = 0;
  date = date + domandaRisposta("d1-a", "d1-b", "d1-c");
  date = date + domandaRisposta("d2-a", "d2-b", "d2-c");
  date = date + domandaRisposta("d3-a", "d3-b", "d3-c");
  date = date + domandaRisposta("d4-a", "d4-b", "d4-c");
  date = date + domandaRisposta("d5-a", "d5-b", "d5-c");

  // 5 domande: ognuna vale il 20% della barra.
  // style.width cambia la larghezza dal JavaScript, come "width" nel CSS.
  barra.style.width = (date * 20) + "%";
  testoBarra.textContent = "Risposte date: " + date + " su 5";
}


// 2. CORREZIONE

// Controlla una domanda.
// idGiusta: id della risposta corretta
// idEsito: id del paragrafo dove scrivere la spiegazione
// spiegazione: il testo da mostrare sotto la domanda
// Restituisce 1 se la risposta è giusta, 0 se è sbagliata.
function controllaDomanda(idGiusta, idEsito, spiegazione) {
  let esito = document.getElementById(idEsito);

  if (document.getElementById(idGiusta).checked) {
    esito.textContent = "Giusto. " + spiegazione;
    esito.className = "esito esito-giusto";       // className sostituisce tutte le classi: diventa verde
    return 1;
  } else {
    esito.textContent = "Non è corretto. " + spiegazione;
    esito.className = "esito esito-sbagliato";    // diventa rosso
    return 0;
  }
}

// Parte quando si preme "Controlla le risposte".
// "evento" è un parametro che il browser passa da solo alla funzione.
function calcolaPunteggio(evento) {
  // Un modulo, quando si invia, ricarica la pagina e cancellerebbe tutto.
  // preventDefault() blocca questo comportamento: restiamo sulla pagina.
  evento.preventDefault();

  // Ogni controllaDomanda restituisce 1 o 0: li sommo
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
  if (punteggio == 5) {
    messaggio = "Ottimo: sai custodire bene la tua chiave digitale.";
  } else if (punteggio >= 3) {
    messaggio = "Buon risultato. Rileggi le spiegazioni delle risposte sbagliate.";
  } else {
    messaggio = "Nessun problema: rileggi la pagina Sicurezza e riprova con calma.";
  }

  risultato.textContent = "Punteggio: " + punteggio + " su 5. " + messaggio;

  // focus() porta la pagina sul risultato, così il visitatore lo vede subito
  risultato.focus();
}


// 3. RICOMINCIA

// Cancella la spiegazione di una domanda
function pulisciEsito(idEsito) {
  let esito = document.getElementById(idEsito);
  esito.textContent = "";
  esito.className = "esito";
}

// Parte quando si preme "Ricomincia".
// Le risposte le toglie da solo il browser (il pulsante è di tipo "reset"),
// noi cancelliamo le spiegazioni, il punteggio e la barra.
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


// 4. EVENTI: collego le funzioni al modulo
modulo.addEventListener("change", aggiornaBarra);     // si sceglie una risposta
modulo.addEventListener("submit", calcolaPunteggio);  // "Controlla le risposte"
modulo.addEventListener("reset", ricomincia);         // "Ricomincia"
