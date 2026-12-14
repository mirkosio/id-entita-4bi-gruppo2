// COMPONENTI REACT
// Le idee vengono da React Bits (https://reactbits.dev), di David Haz,
// licenza MIT + Commons Clause. Gli originali sono molto lunghi: noi ne abbiamo
// scritto una versione corta, senza JSX, così il sito si apre senza installare nulla.
//
// Tre cose da sapere:
// 1. Un componente è una funzione che restituisce un pezzo di pagina.
// 2. React.createElement(tag, attributi, contenuto) crea un elemento.
//    Esempio: React.createElement("h3", null, "Ciao") diventa <h3>Ciao</h3>
// 3. React.useState(valore) è la memoria del componente. Restituisce il valore
//    e la funzione per cambiarlo. Quando il valore cambia, React ridisegna da solo.


// 1. SPOTLIGHT CARD: la luce segue il mouse (pagina Home)
function SpotlightCard(dati) {

  // Calcola dove si trova il mouse dentro la card e lo comunica al CSS
  function seguiMouse(evento) {
    let card = evento.currentTarget;
    let bordi = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", (evento.clientX - bordi.left) + "px");
    card.style.setProperty("--mouse-y", (evento.clientY - bordi.top) + "px");
  }

  return React.createElement("a",
    { href: dati.link, className: "card-spotlight", onMouseMove: seguiMouse },
    React.createElement("img", { src: dati.foto, alt: "" }),
    React.createElement("div", null,
      React.createElement("h3", null, dati.titolo),
      React.createElement("p", null, dati.testo)
    )
  );
}

// Usa quattro volte lo stesso componente con foto e testi diversi
function CardSezioni() {
  return React.createElement("div", { className: "griglia-card" },
    React.createElement(SpotlightCard, {
      link: "strumenti.html",
      foto: "img/chiavi-in-mano.jpg",
      titolo: "Strumenti",
      testo: "SPID, CIE e CNS: come si ottengono e quale scegliere."
    }),
    React.createElement(SpotlightCard, {
      link: "servizi.html",
      foto: "img/servizi-online.jpg",
      titolo: "Servizi",
      testo: "INPS, app IO, scuola: che cosa puoi fare da casa."
    }),
    React.createElement(SpotlightCard, {
      link: "sicurezza.html",
      foto: "img/lucchetto.jpg",
      titolo: "Sicurezza",
      testo: "Password, codici e messaggi truffa: come difendersi."
    }),
    React.createElement(SpotlightCard, {
      link: "quiz.html",
      foto: "img/teresa-esulta.jpg",
      titolo: "Quiz",
      testo: "Cinque domande per vedere che cosa ti ricordi."
    })
  );
}


// 2. TILTED CARD: la tessera si inclina seguendo il mouse (pagina Strumenti)
function TiltedCard(dati) {

  // x e y vanno da -0.5 (un bordo) a 0.5 (il bordo opposto): al centro valgono 0
  function inclina(evento) {
    let card = evento.currentTarget;
    let bordi = card.getBoundingClientRect();
    let x = (evento.clientX - bordi.left) / bordi.width - 0.5;
    let y = (evento.clientY - bordi.top) / bordi.height - 0.5;
    card.style.setProperty("--gira-y", (x * 24) + "deg");
    card.style.setProperty("--gira-x", (y * -24) + "deg");
  }

  // Quando il mouse esce, la tessera torna dritta
  function raddrizza(evento) {
    evento.currentTarget.style.setProperty("--gira-x", "0deg");
    evento.currentTarget.style.setProperty("--gira-y", "0deg");
  }

  return React.createElement("div",
    { className: "card-inclinata", onMouseMove: inclina, onMouseLeave: raddrizza },
    React.createElement("img", { src: dati.foto, alt: dati.descrizione })
  );
}


// 3. STEPPER: una procedura spiegata un passo alla volta (pagina Servizi)
function Stepper() {
  let [passo, setPasso] = React.useState(1);

  // Sceglie il testo in base al passo in cui ci troviamo
  let titolo;
  let testo;
  if (passo === 1) {
    titolo = "Parti tu dal sito giusto";
    testo = "Scrivi tu l'indirizzo del sito oppure apri l'app ufficiale. Non partire da un link ricevuto.";
  } else if (passo === 2) {
    titolo = "Cerca il pulsante";
    testo = "Cerca \"Entra con SPID\" o \"Entra con CIE\".";
  } else if (passo === 3) {
    titolo = "Conferma che sei tu";
    testo = "Completa l'accesso con il codice o con l'app.";
  } else {
    titolo = "Chiudi la porta quando esci";
    testo = "Quando hai finito premi \"Esci\", soprattutto se il computer non è tuo.";
  }

  // Crea un pulsante rotondo con il numero. Quello del passo attuale è giallo.
  function numero(n) {
    let classe = "";
    if (n === passo) {
      classe = "attivo";
    }
    return React.createElement("button",
      { type: "button", className: classe, "aria-label": "Passo " + n, onClick: function () { setPasso(n); } },
      n
    );
  }

  return React.createElement("div", { className: "stepper" },
    React.createElement("div", { className: "stepper-numeri" }, numero(1), numero(2), numero(3), numero(4)),
    React.createElement("div", { className: "stepper-testo", role: "status" },
      React.createElement("h3", null, titolo),
      React.createElement("p", null, testo)
    ),
    React.createElement("button",
      { type: "button", className: "btn btn-outline-primary btn-lg me-2", disabled: passo === 1,
        onClick: function () { setPasso(passo - 1); } },
      "Indietro"
    ),
    React.createElement("button",
      { type: "button", className: "btn btn-primary btn-lg", disabled: passo === 4,
        onClick: function () { setPasso(passo + 1); } },
      "Avanti"
    )
  );
}


// 4. CURSORE DELLA PASSWORD, dall'idea di ElasticSlider (pagina Sicurezza)
// Non si scrive nessuna password vera: si sceglie solo quanti caratteri deve avere.
function CursorePassword() {
  let [lunghezza, setLunghezza] = React.useState(6);

  let messaggio;
  let colore;
  if (lunghezza >= 15) {
    messaggio = "Bene: il Garante Privacy consiglia almeno 8 caratteri, meglio intorno ai 15.";
    colore = "esito esito-giusto";
  } else if (lunghezza >= 10) {
    messaggio = "Meglio, ma allungala ancora un po'.";
    colore = "esito";
  } else {
    messaggio = "Troppo corta: meno caratteri ci sono, meno tentativi servono per indovinarla.";
    colore = "esito esito-sbagliato";
  }

  return React.createElement("div", null,
    React.createElement("label", { htmlFor: "lunghezza", className: "form-label" },
      "Sposta il cursore: ", React.createElement("strong", null, lunghezza + " caratteri")),
    // "*".repeat(6) scrive sei asterischi
    React.createElement("div", { className: "password-finta", "aria-hidden": "true" }, "*".repeat(lunghezza)),
    React.createElement("input",
      { type: "range", id: "lunghezza", className: "form-range", min: 4, max: 20, value: lunghezza,
        onChange: function (evento) { setLunghezza(Number(evento.target.value)); } }),
    React.createElement("p", { className: colore, role: "status" }, messaggio)
  );
}


// 5. DECRYPTED TEXT: il messaggio si decifra una lettera alla volta (pagina Sicurezza)
// "cifrato" è "chiaro" con ogni lettera spostata di tre posti nell'alfabeto.
function DecryptedText(dati) {
  let [lettere, setLettere] = React.useState(0); // quante lettere sono già in chiaro
  let totale = dati.chiaro.length;

  // setInterval ripete la funzione ogni 70 millisecondi, finché non la fermiamo
  function decifra() {
    let fatte = 0;
    let timer = setInterval(function () {
      fatte = fatte + 1;
      setLettere(fatte);
      if (fatte === totale) {
        clearInterval(timer);
      }
    }, 70);
  }

  function cifra() {
    setLettere(0);
  }

  // La prima parte del messaggio è in chiaro, il resto è ancora cifrato
  let testo = dati.chiaro.slice(0, lettere) + dati.cifrato.slice(lettere);

  let pulsante;
  if (lettere === totale) {
    pulsante = React.createElement("button",
      { type: "button", className: "btn btn-outline-primary btn-lg", onClick: cifra }, "Cifra di nuovo");
  } else {
    pulsante = React.createElement("button",
      { type: "button", className: "btn btn-warning btn-lg", onClick: decifra, disabled: lettere > 0 }, "Usa la chiave");
  }

  return React.createElement("div", null,
    React.createElement("p", { className: "testo-cifrato" }, testo),
    pulsante
  );
}


// MOSTRA I COMPONENTI
// Cerca nella pagina il contenitore con quell'id e ci mette dentro il componente.
// Se il contenitore non c'è, perché siamo in un'altra pagina, non fa nulla.
// Se React non si è caricato, restano i testi e le foto scritti nell'HTML.
function mostra(id, componente, dati) {
  let contenitore = document.getElementById(id);
  if (contenitore && window.React && window.ReactDOM) {
    ReactDOM.createRoot(contenitore).render(React.createElement(componente, dati));
  }
}

mostra("card-sezioni", CardSezioni);
mostra("tessera-cie", TiltedCard, {
  foto: "img/cie-facsimile.jpg",
  descrizione: "Fac-simile della carta d'identità elettronica italiana, con dati inventati"
});
mostra("passi-accesso", Stepper);
mostra("cursore-password", CursorePassword);
mostra("messaggio-cifrato", DecryptedText, {
  chiaro: "Ci vediamo alle otto in piazza",
  cifrato: "Fl yhgldpr dooh rwwr lq sldccd"
});
