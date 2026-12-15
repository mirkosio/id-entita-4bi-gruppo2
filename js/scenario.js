// SCENARIO: "Che cosa faresti?" nella pagina Sicurezza
// Il visitatore sceglie uno dei tre pulsanti e legge che cosa succederebbe.

// Prendo dalla pagina il riquadro della risposta e l'SMS truffa
let esitoScenario = document.getElementById("esito-scenario");
let sms = document.getElementById("messaggio");

// Funzione con due parametri, usata da tutti e tre i pulsanti:
// testo: cosa scrivere nel riquadro
// classeColore: "esito-giusto" (verde) oppure "esito-sbagliato" (rosso)
function mostraEsito(testo, classeColore) {
  esitoScenario.textContent = testo;
  esitoScenario.className = "esito " + classeColore;

  // La classe "svelato" fa comparire (con il CSS) i tre segnali della truffa nell'SMS
  sms.classList.add("svelato");
}

// Una funzione per ogni pulsante: chiamano mostraEsito con testi diversi
function sceltaLink() {
  mostraEsito("Attenzione: il link porta a una copia del sito vero. Con i documenti caricati lì, " +
    "un truffatore può provare ad attivare uno SPID a tuo nome e cambiare l'IBAN della pensione.", "esito-sbagliato");
}

function sceltaRispondo() {
  mostraEsito("Meglio di no: rispondendo confermi che il tuo numero è attivo, " +
    "e il truffatore può insistere con altri messaggi o telefonate.", "esito-sbagliato");
}

function sceltaSito() {
  mostraEsito("Scelta giusta: se c'è davvero qualcosa da fare, lo trovi nella tua area riservata " +
    "sul sito ufficiale. Il messaggio si può cancellare.", "esito-giusto");
}

// Collego ogni pulsante alla sua funzione
document.getElementById("scelta-link").addEventListener("click", sceltaLink);
document.getElementById("scelta-rispondo").addEventListener("click", sceltaRispondo);
document.getElementById("scelta-sito").addEventListener("click", sceltaSito);
