// Verifica in due passaggi spiegata con una porta a due serrature.
// Il ladro entra solo se ha sia la password che il codice.
// Pagina: sicurezza.html. Id usati: ha-password, ha-codice, porta, testo-porta

let haPassword = document.getElementById("ha-password");
let haCodice = document.getElementById("ha-codice");
let porta = document.getElementById("porta");
let testoPorta = document.getElementById("testo-porta");

// Parte ogni volta che si spunta o si toglie una casella
function controllaPorta() {
  // && = "e": servono tutte e due le caselle spuntate
  if (haPassword.checked && haCodice.checked) {
    porta.classList.add("porta-aperta");
    testoPorta.textContent = "Porta aperta: il ladro è entrato. Per questo il codice non si dice a nessuno.";
  } else {
    porta.classList.remove("porta-aperta");

    // la porta resta chiusa, diciamo cosa gli manca
    if (haPassword.checked) {
      testoPorta.textContent = "Porta chiusa: ha la password, ma senza il codice resta fuori.";
    } else if (haCodice.checked) {
      testoPorta.textContent = "Porta chiusa: il codice senza la password non basta.";
    } else {
      testoPorta.textContent = "Porta chiusa: il ladro non ha nessuna delle due chiavi.";
    }
  }
}

haPassword.addEventListener("change", controllaPorta);
haCodice.addEventListener("change", controllaPorta);
