/* =========================================
   ELEMENTS
========================================= */

const intro = document.getElementById("intro");

const story = document.getElementById("story");

const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");

const nextButton = document.getElementById("nextButton");

const prevButton = document.getElementById("prevButton");

const restartButton = document.getElementById("restartButton");

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");

const music = document.getElementById("backgroundMusic");

const sceneContent = document.getElementById("sceneContent");

const sceneCounter = document.getElementById("sceneCounter");

const progressFill = document.getElementById("progressFill");

const starsContainer = document.getElementById("stars");


/* =========================================
   VARIABLES
========================================= */

let currentScene = 0;

let musicPlaying = false;

let qualityInterval = null;


/* =========================================
   STORY DATA
========================================= */

const scenes = [

    /* =========================
       SCENE 1
    ========================== */

    {
        number: "01 — Le commencement",

        title: "Le premier jour",

        html: `
            <div class="scene-number">
                Une nouvelle aventure
            </div>

            <h2 class="scene-title">
                Il était une fois...
            </h2>

            <div class="story-text">

                <p class="story-line">
                    une jeune femme appelée
                    <span class="highlight">Alexia</span>.
                </p>

                <p class="story-line">
                    Un matin, elle franchit pour la première fois
                    les portes d'une grande entreprise.
                </p>

                <p class="story-line">
                    Elle était nerveuse.
                    Elle avait peur.
                    Elle ne savait pas vraiment à quoi s'attendre,
                    ni ce qu'on allait lui demander.
                    C'était la première fois qu'elle entrait dans une aussi grande structure,
                    qu'elle imaginait déjà beaucoup plus expérimentées qu'elle.

                    Et puis, il y avait sa timidité.
                    Alexia avait tendance à beaucoup réfléchir,
                    à observer avant de parler,
                    à se demander si elle allait être à la hauteur.
                </p>
            </div>
        `
    },


    /* =========================
       SCENE 2
    ========================== */

    {
        number: "02 — La rencontre",

        title: "Puis elle le vit arriver.",

        html: `
            <div class="scene-number">
                Une première impression
            </div>

            <h2 class="scene-title">
                Puis elle vit son chef arriver.
            </h2>

            <div class="story-text">

                <p class="story-line">
                    Et quelque chose changea.
                </p>

                <p class="story-line">
                    Elle ne saurait peut-être pas exactement l'expliquer,
                    mais elle se sentit soudainement
                    <span class="highlight">plus rassurée</span>.
                </p>

                <p class="story-line">
                    Plus apaisée.
                </p>

                <p class="story-line">
                    Plus confiante.
                </p>

                <p class="story-line">
                    Après leur discussion, son impression changea encore davantage.
                    elle découvrit
                    quelqu'un de sympathique, simple et plutôt cool.
                </p>

                <p class="story-line">
                    Quelqu'un qui ne cherchait pas à impressionner
                    simplement parce qu'il était le chef.
                </p>

            </div>
        `
    },


    /* =========================
       SCENE 3
    ========================== */

    {
        number: "03 — L'encouragement",

        title: "Cette fois, c'était différent.",

        html: `
            <div class="scene-number">
                Une chose inattendue
            </div>

            <div class="story-text">

                <p class="story-line">
                    Habituellement,
                    c'était elle qui encourageait les autres.
                </p>

                <p class="story-line">
                    Elle qui poussait les autres à travailler.
                </p>

                <p class="story-line">
                    Elle qui disait :
                    <span class="highlight">
                        « Vas-y, tu peux le faire. »
                    </span>
                </p>

            </div>

            <div class="strong-message">
                Mais cette fois...
            </div>

            <div class="strong-message">
                C'était quelqu'un qui
                <span class="highlight">
                    l'encourageait, elle.
                </span>
            </div>

            <div class="story-text">

                <p class="story-line">
                    Il lui demandait de travailler.
                </p>

                <p class="story-line">
                    D'apprendre.
                </p>

                <p class="story-line">
                    De progresser.
                </p>

                <p class="story-line">
                    De se dépasser.
                </p>

            </div>
        `
    },


    /* =========================
       SCENE 4
    ========================== */

    {
        number: "04 — Ce qu'elle a découvert",

        title: "Derrière le chef, il y avait un homme.",

        html: `
            <div class="scene-number">
                Au fil du temps
            </div>

            <h2 class="scene-title">
                Elle a commencé à observer.
            </h2>

            <div class="story-text">

                <p class="story-line">
                    Un homme profondément
                    <span class="highlight">aimant</span>.
                </p>

                <p class="story-line">
                    Un homme qui aime sa famille 
                    et qui accorde beaucoup d'importance aux personnes qui lui sont chères.

                    Il cherche toujours à faire du bien autour de lui.
                </p>

                <p class="story-line">
                    Il est Serviable.
                </p>

                <p class="story-line">
                    Un guide pour les autres.
                </p>

                <br>

                <p class="story-line">
                    Pas parfait.
                    Comme tout être humain.
                </p>

                <p class="story-line">
                    Mais profondément humain.
                </p>

            </div>
        `
    },


    /* =========================
       SCENE 5
    ========================== */

    {
        number: "05 — Les qualités",

        title: "Et puis, elle comprit.",

        html: `
            <div class="scene-number">
                Ce qu'elle voyait était
            </div>

            <div class="qualities" id="qualities">

                <div class="quality active">

                    <span class="quality-icon">❤️</span>

                    Aimant

                </div>

                <div class="quality">

                    <span class="quality-icon">🌿</span>

                    Bienveillant

                </div>

                <div class="quality">

                    <span class="quality-icon">🛡️</span>

                    Protecteur

                </div>

                <div class="quality">

                    <span class="quality-icon">🧭</span>

                    Guide

                </div>

                <div class="quality">

                    <span class="quality-icon">🌙</span>

                    Patient

                </div>

                <div class="quality">

                    <span class="quality-icon">🤍</span>

                    Altruiste

                </div>

                <div class="quality">

                    <span class="quality-icon">✨</span>

                    Calme

                </div>

            </div>

            <div class="story-text">

                <p>
                    Derrière toutes ces qualités,
                    il y avait surtout...
                </p>

                <br>

                <p class="highlight">
                    une bonne personne.
                </p>

            </div>
        `
    },


    /* =========================
       SCENE 6
    ========================== */

    {
        number: "06 — Ce qui reste",

        title: "Une autre version d'elle-même.",

        html: `
            <div class="scene-number">
                La conclusion
            </div>

            <div class="story-text">

                <p class="story-line">
                    Il ne lui a pas simplement appris à travailler.
                </p>

            </div>

            <div class="strong-message">
                Il lui a fait découvrir
                <span class="highlight">
                    une autre version d'elle-même.
                </span>
            </div>

            <div class="story-text">

                <p class="story-line">
                    Une version plus motivée.
                </p>

                <p class="story-line">
                    Plus déterminée.
                </p>

                <p class="story-line">
                    Une version qui avait envie de se dépasser.
                </p>

                <br>

                <p class="story-line">
                    Il n'est pas parfait.
                </p>

                <p class="story-line">
                    Comme tout être humain,
                    il a ses défauts.
                </p>

                <p class="story-line">
                    Mais cela n'empêche pas Alexia
                    de reconnaître la personne qu'elle
                    a découverte derrière le chef.
                </p>

            </div>

            <div class="strong-message">

                Vous n'avez peut-être pas changé qui je suis.

                <br><br>

                <span class="highlight">
                    vous m'avez simplement aidée à découvrir
                    qui je pouvais devenir.
                </span>

            </div>
        `
    }

];


/* =========================================
   CREATE STARS
========================================= */

function createStars() {

    const numberOfStars = 90;

    for (let i = 0; i < numberOfStars; i++) {

        const star = document.createElement("span");

        star.classList.add("star");

        star.style.left = `${Math.random() * 100}%`;

        star.style.top = `${Math.random() * 100}%`;

        const size = Math.random() * 2 + 1;

        star.style.width = `${size}px`;

        star.style.height = `${size}px`;

        star.style.animationDelay =
            `${Math.random() * 5}s`;

        starsContainer.appendChild(star);

    }

}


/* =========================================
   DISPLAY SCENE
========================================= */

function displayScene(index) {

    clearInterval(qualityInterval);

    currentScene = index;

    const scene = scenes[index];

    sceneContent.classList.remove("enter");

    /*
        Force browser reflow so that the
        animation can restart correctly.
    */

    void sceneContent.offsetWidth;

    sceneContent.innerHTML = scene.html;

    sceneContent.classList.add("enter");

    sceneCounter.textContent =
        `${index + 1} / ${scenes.length}`;

    const progress =
        ((index + 1) / scenes.length) * 100;

    progressFill.style.width =
        `${progress}%`;

    /*
        Disable previous button on first scene.
    */

    prevButton.disabled = index === 0;

    prevButton.style.opacity =
        index === 0 ? "0.35" : "1";

    /*
        Change button text on last scene.
    */

    if (index === scenes.length - 1) {

        nextButton.innerHTML =
            "Terminer ✦";

    } else {

        nextButton.innerHTML =
            "Suivant →";

    }


    /*
        Special animation for qualities.
    */

    if (index === 4) {

        startQualityAnimation();

    }

}


/* =========================================
   QUALITY ANIMATION
========================================= */

function startQualityAnimation() {

    const qualities =
        document.querySelectorAll(".quality");

    if (!qualities.length) return;

    let current = 0;

    qualityInterval = setInterval(() => {

        qualities[current].classList.remove("active");

        current++;

        if (current >= qualities.length) {

            current = 0;

        }

        qualities[current].classList.add("active");

    }, 2200);

}


/* =========================================
   START EXPERIENCE
========================================= */

async function startExperience() {

    intro.classList.add("fade-out");

    setTimeout(() => {

        intro.style.display = "none";

        story.classList.remove("hidden");

        displayScene(0);

    }, 800);


    /*
        Start music only after user interaction.
    */

    try {

        music.volume = 0.25;

        await music.play();

        musicPlaying = true;

        musicIcon.textContent = "♫";

    } catch (error) {

        console.log(
            "La musique n'a pas pu démarrer automatiquement.",
            error
        );

    }

}


/* =========================================
   NEXT SCENE
========================================= */

function nextScene() {

    if (currentScene < scenes.length - 1) {

        displayScene(currentScene + 1);

    } else {

        showFinalScreen();

    }

}


/* =========================================
   PREVIOUS SCENE
========================================= */

function previousScene() {

    if (currentScene > 0) {

        displayScene(currentScene - 1);

    }

}


/* =========================================
   FINAL SCREEN
========================================= */

function showFinalScreen() {

    clearInterval(qualityInterval);

    story.classList.add("fade-out");

    setTimeout(() => {

        story.style.display = "none";

        finalScreen.classList.remove("hidden");

    }, 800);

}


/* =========================================
   MUSIC CONTROL
========================================= */

function toggleMusic() {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicIcon.textContent = "🔇";

    } else {

        music.play()
            .then(() => {

                musicPlaying = true;

                musicIcon.textContent = "♫";

            })
            .catch(error => {

                console.log(
                    "Impossible de lire la musique.",
                    error
                );

            });

    }

}


/* =========================================
   RESTART
========================================= */

function restartStory() {

    finalScreen.classList.add("fade-out");

    setTimeout(() => {

        finalScreen.classList.add("hidden");

        finalScreen.classList.remove("fade-out");

        story.style.display = "";

        story.classList.remove("fade-out");

        story.classList.remove("hidden");

        displayScene(0);

    }, 700);

}


/* =========================================
   EVENTS
========================================= */

startButton.addEventListener(
    "click",
    startExperience
);


nextButton.addEventListener(
    "click",
    nextScene
);


prevButton.addEventListener(
    "click",
    previousScene
);


musicButton.addEventListener(
    "click",
    toggleMusic
);


restartButton.addEventListener(
    "click",
    restartStory
);


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", (event) => {

    if (story.classList.contains("hidden")) {
        return;
    }

    if (event.key === "ArrowRight") {

        nextScene();

    }

    if (event.key === "ArrowLeft") {

        previousScene();

    }

});


/* =========================================
   INITIALIZATION
========================================= */

createStars();
