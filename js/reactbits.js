// CARD DELLA HOME CON REACT
// SpotlightCard viene da React Bits (https://reactbits.dev), di David Haz,
// licenza MIT + Commons Clause. Abbiamo usato la versione semplice del 2025
// e l'abbiamo riscritta senza JSX, così il sito si apre senza installare nulla.
//
// React.createElement(tag, attributi, contenuto) crea un elemento della pagina.
// Esempio: React.createElement("h3", null, "Ciao") diventa <h3>Ciao</h3>

// Un componente è una funzione che restituisce un pezzo di pagina.
// "dati" contiene i valori scritti più sotto: link, titolo e testo.
function SpotlightCard(dati) {
  // useRef è un segnalibro: ci permette di ritrovare questa card nella pagina
  let card = React.useRef(null);

  // Calcola dove si trova il mouse dentro la card e lo comunica al CSS
  function seguiMouse(evento) {
    let bordi = card.current.getBoundingClientRect();
    let x = evento.clientX - bordi.left;
    let y = evento.clientY - bordi.top;
    card.current.style.setProperty("--mouse-x", x + "px");
    card.current.style.setProperty("--mouse-y", y + "px");
  }

  return React.createElement("a",
    { ref: card, href: dati.link, className: "card-spotlight", onMouseMove: seguiMouse },
    React.createElement("h3", null, dati.titolo),
    React.createElement("p", null, dati.testo)
  );
}

// Usa quattro volte lo stesso componente con testi diversi
function CardSezioni() {
  return React.createElement("div", { className: "griglia-card" },
    React.createElement(SpotlightCard, {
      link: "strumenti.html",
      titolo: "Strumenti",
      testo: "SPID, CIE e CNS a confronto: come si ottengono e che cosa serve."
    }),
    React.createElement(SpotlightCard, {
      link: "servizi.html",
      titolo: "Servizi",
      testo: "INPS, app IO, Fascicolo Sanitario e altri: che cosa puoi fare da casa."
    }),
    React.createElement(SpotlightCard, {
      link: "sicurezza.html",
      titolo: "Sicurezza",
      testo: "Password, codici temporanei e messaggi truffa: come difendersi."
    }),
    React.createElement(SpotlightCard, {
      link: "quiz.html",
      titolo: "Quiz",
      testo: "Cinque domande per controllare che cosa ti ricordi."
    })
  );
}

// Se React è stato caricato, mette le card al posto dell'elenco di link.
// Se manca la connessione, l'elenco scritto nell'HTML resta al suo posto.
if (window.React && window.ReactDOM) {
  let contenitore = document.getElementById("card-sezioni");
  ReactDOM.createRoot(contenitore).render(React.createElement(CardSezioni));
}
