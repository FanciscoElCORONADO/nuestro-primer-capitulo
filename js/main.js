
/* =================================
   NUESTRO PRIMER CAPITULO
   Funciones principales
================================= */

// Elementos HTML

const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");

const nextScreen = document.getElementById("nextScreen");

const backgroundHearts = document.getElementById("backgroundHearts");


// =================================
// 1. GENERADOR DE CORAZONES
// =================================

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    // Posición horizontal aleatoria

    heart.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    // Duración aleatoria

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    // Agregar corazón al fondo

    backgroundHearts.appendChild(heart);

    // Eliminarlo cuando termina la animación

    setTimeout(() => {
        heart.remove();
    }, 10000);
}


// Crear corazones periódicamente

setInterval(createHeart, 700);


// =================================
// 2. BOTÓN DE BIENVENIDA
// =================================

startButton.addEventListener("click", function() {

    // Ocultar bienvenida

    welcomeScreen.classList.add("hidden");

    // Mostrar segunda pantalla

    nextScreen.classList.remove("hidden");

    // Desplazar al inicio

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Crear una pequeña lluvia de corazones

    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 100);
    }

});


// =================================
// 3. MENSAJE EN CONSOLA
// =================================

console.log("Nuestro primer capítulo está listo ❤️");
console.log("Un pequeño proyecto dedicado a Marian.");


/* =================================
   FASE 2 - NAVEGACION DEL ALBUM
================================= */

const memoriesButton = document.getElementById("memoriesButton");

const memoriesScreen = document.getElementById("memoriesScreen");

const continueButton = document.getElementById("continueButton");


// Abrir el álbum

memoriesButton.addEventListener("click", function() {

    nextScreen.classList.add("hidden");

    memoriesScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Pequeña lluvia de corazones

    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
    }

});



/* =================================
   FASE 3 - CARTA PARA MARIAN
================================= */

// Elementos HTML

const letterScreen = document.getElementById("letterScreen");
const envelope = document.getElementById("envelope");
const envelopeContainer = document.getElementById("envelopeContainer");
const envelopeInstruction = document.getElementById("envelopeInstruction");
const letterPaper = document.getElementById("letterPaper");
const letterContinueButton = document.getElementById("letterContinueButton");


// =================================
// 1. ENTRAR A LA CARTA
// =================================

continueButton.addEventListener("click", function() {

    memoriesScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =================================
// 2. ABRIR EL SOBRE
// =================================

envelopeContainer.addEventListener("click", function() {

    // Evitar aperturas repetidas

    if (envelope.classList.contains("open")) {
        return;
    }

    // Iniciar apertura

    envelope.classList.add("open");

    envelopeInstruction.style.opacity = "0";

    // Esperar a que termine la apertura de la solapa

    setTimeout(function() {

        envelopeInstruction.textContent = "";

        // Mostrar la carta

        letterPaper.classList.remove("hidden");

        // Forzar actualización visual antes de animar

        void letterPaper.offsetWidth;

        letterPaper.classList.add("revealed");

        // Mostrar botón

        letterContinueButton.classList.remove("hidden");

        // Corazones decorativos

        for (let i = 0; i < 18; i++) {
            setTimeout(createHeart, i * 150);
        }

        // Desplazamiento suave

        setTimeout(function() {

            letterPaper.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 700);

    }, 1100);

});


// =================================
// 3. BOTÓN DE CONTINUACIÓN
// =================================

letterContinueButton.addEventListener("click", function() {

    alert("Todavía nos quedan muchos momentos por compartir, mi amor. ♡");

});

console.log("Fase 3 cargada correctamente ♡");
