// Quiz (pagina quiz.html): 5 domande, ognuna con 3 risposte (input radio).
// Gli id delle risposte sono d1-a, d1-b, d1-c per la domanda 1, d2-a... per la 2 e così via.
// Altri id usati: pulsante-controlla, risultato, esito-1 ... esito-5

let pulsanteControlla = document.getElementById("pulsante-controlla");
let risultato = document.getElementById("risultato");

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

// Ritorna 1 se è stata scelta almeno una delle tre risposte, altrimenti 0.
// || vuol dire "oppure": basta che una sia spuntata
function domandaRisposta(idA, idB, idC) {
  if (document.getElementById(idA).checked || document.getElementById(idB).checked || document.getElementById(idC).checked) {
    return 1;
  } else {
    return 0;
  }
}

// Parte quando si preme "Controlla le risposte"
function calcolaPunteggio() {
  // Prima contiamo le domande a cui si è risposto
  let date = 0;
  date = date + domandaRisposta("d1-a", "d1-b", "d1-c");
  date = date + domandaRisposta("d2-a", "d2-b", "d2-c");
  date = date + domandaRisposta("d3-a", "d3-b", "d3-c");
  date = date + domandaRisposta("d4-a", "d4-b", "d4-c");
  date = date + domandaRisposta("d5-a", "d5-b", "d5-c");

  // Se ne manca qualcuna avvisiamo con alert, come negli esercizi, e ci fermiamo
  if (date < 5) {
    alert("Domande con risposta: " + date + " su 5. Rispondi a tutte prima di controllare.");
    return;
  }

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

  // Come l'esercizio del voto: if, else if, else
  let messaggio;
  if (punteggio === 5) {
    messaggio = "Ottimo: sai custodire bene la tua chiave digitale.";
  } else if (punteggio >= 3) {
    messaggio = "Buon risultato. Rileggi le spiegazioni delle risposte sbagliate.";
  } else {
    messaggio = "Nessun problema: rileggi la pagina Sicurezza e riprova con calma.";
  }

  risultato.textContent = "Punteggio: " + punteggio + " su 5. " + messaggio;
  risultato.className = "esito esito-finale"; // riquadro blu
  console.log("Punteggio del quiz: " + punteggio); // si vede nella console (F12)
}

pulsanteControlla.addEventListener("click", calcolaPunteggio);
