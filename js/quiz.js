/* ============================================================
   ID-Entità - logica del quiz
   Ogni risposta corretta in quiz.html ha un id specifico
   (es. q1-c). Controlliamo se è selezionata con .checked
   e contiamo quante risposte giuste ci sono.
   ============================================================ */

function controllaRisposte() {
  let punteggio = 0;

  // Domanda 1: la risposta corretta è q1-c
  if (document.getElementById('q1-c').checked) {
    punteggio = punteggio + 1;
  }

  // Domanda 2: la risposta corretta è q2-b
  if (document.getElementById('q2-b').checked) {
    punteggio = punteggio + 1;
  }

  // Domanda 3: la risposta corretta è q3-b
  if (document.getElementById('q3-b').checked) {
    punteggio = punteggio + 1;
  }

  // Domanda 4: la risposta corretta è q4-a
  if (document.getElementById('q4-a').checked) {
    punteggio = punteggio + 1;
  }

  // Domanda 5: la risposta corretta è q5-b
  if (document.getElementById('q5-b').checked) {
    punteggio = punteggio + 1;
  }

  let messaggio = '';

  if (punteggio === 5) {
    messaggio = 'Perfetto! Hai le idee molto chiare.';
  } else if (punteggio >= 3) {
    messaggio = 'Buon risultato: rileggi le domande sbagliate per migliorare.';
  } else {
    messaggio = 'Riprova dopo aver letto le altre pagine del sito.';
  }

  document.getElementById('risultato').textContent =
    'Hai risposto bene a ' + punteggio + ' domande su 5. ' + messaggio;
}
