// VERIFICA IN DUE PASSAGGI: la porta con due serrature
// Due caselle (checkbox): "la tua password" e "il codice temporaneo".
// La porta si apre solo se il ladro ha la password E il codice.

// Prendo dalla pagina le due caselle, la porta e il testo sotto
let haPassword = document.getElementById("ha-password");
let haCodice = document.getElementById("ha-codice");
let porta = document.getElementById("porta");
let testoPorta = document.getElementById("testo-porta");

// Parte ogni volta che si spunta o si toglie una casella.
// .checked vale true se la casella è spuntata, false se è vuota.
function controllaPorta() {
  // && vuol dire "e": devono essere spuntate tutte e due
  if (haPassword.checked && haCodice.checked) {
    porta.classList.add("porta-aperta");    // il CSS disegna la porta aperta
    testoPorta.textContent = "Porta aperta: il ladro è entrato. Per questo il codice non si dice a nessuno.";
  } else {
    porta.classList.remove("porta-aperta");

    // La porta resta chiusa: spiego quale chiave manca
    if (haPassword.checked) {
      testoPorta.textContent = "Porta chiusa: ha la password, ma senza il codice resta fuori.";
    } else if (haCodice.checked) {
      testoPorta.textContent = "Porta chiusa: il codice senza la password non basta.";
    } else {
      testoPorta.textContent = "Porta chiusa: il ladro non ha nessuna delle due chiavi.";
    }
  }
}

// "change" scatta quando una casella cambia stato
haPassword.addEventListener("change", controllaPorta);
haCodice.addEventListener("change", controllaPorta);
