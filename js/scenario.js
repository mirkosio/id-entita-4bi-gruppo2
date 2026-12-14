// SCENARIO: "Che cosa faresti?" nella pagina Sicurezza
// Il visitatore sceglie un pulsante e legge che cosa succederebbe.

let esitoScenario = document.getElementById("esito-scenario");
let messaggio = document.getElementById("messaggio");

// Scrive il testo, cambia il colore del riquadro e accende i tre segnali nell'SMS
function mostraEsito(testo, classeColore) {
  esitoScenario.textContent = testo;
  esitoScenario.className = "esito " + classeColore;
  messaggio.classList.add("svelato");
}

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

document.getElementById("scelta-link").addEventListener("click", sceltaLink);
document.getElementById("scelta-rispondo").addEventListener("click", sceltaRispondo);
document.getElementById("scelta-sito").addEventListener("click", sceltaSito);
