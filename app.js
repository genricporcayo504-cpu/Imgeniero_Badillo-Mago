const cielo = document.getElementById("cielo");

const TOTAL_ESTRELLAS = 120;
const TOTAL_LUNAS = 4;

/* ======================
   ESTRELLAS NORMALES
====================== */
for (let i = 0; i < TOTAL_ESTRELLAS; i++) {
    const estrella = document.createElement("div");
    estrella.className = "estrella";

    estrella.style.left = Math.random() * 100 + "vw";
    estrella.style.top = Math.random() * 100 + "vh";

    const durFlotar = 18 + Math.random() * 20;
    const durTitilar = 2 + Math.random() * 3;

    estrella.style.animationDuration =
        `${durFlotar}s, ${durTitilar}s`;

    cielo.appendChild(estrella);
}

/* ======================
   LUNITAS
====================== */
for (let i = 0; i < TOTAL_LUNAS; i++) {
    const luna = document.createElement("div");
    luna.className = "luna";

    luna.style.top = (10 + Math.random() * 70) + "vh";
    luna.style.animationDuration =
        (40 + Math.random() * 30) + "s";

    cielo.appendChild(luna);
}

/* ======================
   ESTRELLAS FUGACES
====================== */
function crearEstrellaFugaz() {
    const fugaz = document.createElement("div");
    fugaz.className = "fugaz";

    // Posición inicial visible
    fugaz.style.left = Math.random() * 80 + "vw";
    fugaz.style.top = Math.random() * 50 + "vh";

    cielo.appendChild(fugaz);

    // Animación manual (muy fluida)
    fugaz.animate(
        [
            { transform: "translate(0,0) rotate(-25deg)", opacity: 1 },
            { transform: "translate(700px,-400px) rotate(-25deg)", opacity: 0 }
        ],
        {
            duration: 1200,
            easing: "linear"
        }
    );

    // Eliminar después de animar
    setTimeout(() => fugaz.remove(), 1300);
}

// Una estrella fugaz cada 6 segundos
setInterval(crearEstrellaFugaz, 6000);

