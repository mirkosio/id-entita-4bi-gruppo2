// VERIFICA IN DUE PASSAGGI: la porta con due serrature
// La porta si apre solo se il ladro ha la password E il codice.

let haPassword = document.getElementById("ha-password");
let haCodice = document.getElementById("ha-codice");
let porta = document.getElementById("porta");
let iconaPorta = document.getElementById("icona-porta");
let testoPorta = document.getElementById("testo-porta");

function controllaPorta() {
  if (haPassword.checked && haCodice.checked) {
    porta.className = "porta porta-aperta";
    iconaPorta.className = "bi bi-door-open-fill";
    testoPorta.textContent = "Porta aperta: il ladro è entrato. Per questo il codice non si dice a nessuno.";
  } else {
    porta.className = "porta";
    iconaPorta.className = "bi bi-door-closed-fill";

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
