const bottoneTornaSu = document.querySelector("#torna-su");
const footer = document.querySelector("footer");

if (bottoneTornaSu) {

    function aggiornaVisibilitaBottone() {

        const altezzaPagina = document.documentElement.scrollHeight;
        const altezzaSchermo = window.innerHeight;
        const scrollMassimo = altezzaPagina - altezzaSchermo;
        const puntoMeta = scrollMassimo / 2;

        if (scrollMassimo > 0 && window.scrollY >= puntoMeta) {
            bottoneTornaSu.style.display = "block";
        } else {
            bottoneTornaSu.style.display = "none";
        }

                if (footer && bottoneTornaSu.style.display !== "none") {

            const rettangoloBottone = bottoneTornaSu.getBoundingClientRect();
            const rettangoloFooter = footer.getBoundingClientRect();

            const sovrappostoAlFooter =
                rettangoloBottone.bottom > rettangoloFooter.top &&
                rettangoloBottone.top < rettangoloFooter.bottom;

            bottoneTornaSu.classList.toggle("nel-footer", sovrappostoAlFooter);

        } else {
            bottoneTornaSu.classList.remove("nel-footer");
        }
    }


    window.addEventListener("scroll", aggiornaVisibilitaBottone);
    window.addEventListener("resize", aggiornaVisibilitaBottone);

    aggiornaVisibilitaBottone();

    bottoneTornaSu.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
    });
});

}


const barraProgresso = document.querySelector("#barra-progresso");

if (barraProgresso) {

    window.addEventListener("scroll", function() {

        const altezzaPagina =
            document.documentElement.scrollHeight - window.innerHeight;

        if (altezzaPagina <= 0) {
            barraProgresso.style.width = "0%";
            return;
        }

        const posizioneScroll = window.scrollY;

        const percentuale =
            (posizioneScroll / altezzaPagina) * 100;

        barraProgresso.style.width =
            Math.min(100, Math.max(0, percentuale)) + "%";

    });

}


const sezioni = document.querySelectorAll("section");
const cardAnimate = document.querySelectorAll(".card-animata");

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const osservatore = new IntersectionObserver(function(voci) {

        voci.forEach(function(voce) {

            if (voce.isIntersecting) {
                voce.target.classList.add("visibile");
                osservatore.unobserve(voce.target);
            }

        });

    }, {
        threshold: 0.1
    });

    sezioni.forEach(function(sezione) {
        sezione.classList.add("animazione-scroll");
        osservatore.observe(sezione);
    });

    cardAnimate.forEach(function(card, indice) {
        card.classList.add("animazione-card-attiva");
        card.style.transitionDelay = (indice * 0.15) + "s";
        osservatore.observe(card);
    });

}


const menuToggle = document.querySelector(".menu-toggle");
const navigazioneDestra = document.querySelector(".navigazione-destra");

if (menuToggle && navigazioneDestra) {
    document.querySelector(".menu-principale").classList.add("menu-js");
}

if (menuToggle && navigazioneDestra) {

    menuToggle.addEventListener("click", function() {

    if (navigazioneDestra.style.display === "flex") {
        navigazioneDestra.style.display = "none";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Apri il menu");
    } else {
        navigazioneDestra.style.display = "flex";
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-label", "Chiudi il menu");
    }

});

}

if (menuToggle && navigazioneDestra) {
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && navigazioneDestra.style.display === "flex") {
            navigazioneDestra.style.display = "none";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Apri il menu");
            menuToggle.focus();
        }
    });
}

window.addEventListener("resize", function() {
    if (menuToggle && navigazioneDestra && window.innerWidth > 900) {
        navigazioneDestra.style.display = "";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Apri il menu");
    }
});