// SMS truffa (pagina sicurezza.html): tre pulsanti, e ognuno spiega cosa succederebbe con quella scelta.
// Id usati: messaggio, esito-scenario, scelta-link, scelta-rispondo, scelta-sito

let esitoScenario = document.getElementById("esito-scenario");
let sms = document.getElementById("messaggio");

// La usano tutti e tre i pulsanti, cambiano solo il testo e il colore
function mostraEsito(testo, classeColore) {
  esitoScenario.textContent = testo;
  esitoScenario.className = "esito " + classeColore;
  sms.classList.add("svelato"); // il CSS evidenzia i tre segnali della truffa nell'SMS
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
