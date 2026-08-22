/* =========================================================
   FORCE LE RECHARGEMENT EN HAUT
========================================================= */

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}


function forcePageTop() {

    if (window.location.hash) {

        history.replaceState(
            null,
            "",
            window.location.pathname +
            window.location.search
        );

    }


    const html =
        document.documentElement;

    const previousBehavior =
        html.style.scrollBehavior;


    html.style.scrollBehavior =
        "auto";


    window.scrollTo(
        0,
        0
    );


    requestAnimationFrame(() => {

        window.scrollTo(
            0,
            0
        );


        setTimeout(() => {

            window.scrollTo(
                0,
                0
            );

            html.style.scrollBehavior =
                previousBehavior;

        }, 0);

    });

}


window.addEventListener(
    "pageshow",
    forcePageTop
);

window.addEventListener(
    "load",
    forcePageTop
);



/* =========================================================
   NAVBAR
========================================================= */

const navbar =
    document.querySelector(
        ".navbar"
    );


function updateNavbar() {

    if (!navbar) {
        return;
    }


    if (window.scrollY > 50) {

        navbar.classList.add(
            "scrolled"
        );

    } else {

        navbar.classList.remove(
            "scrolled"
        );

    }

}


window.addEventListener(
    "scroll",
    updateNavbar
);

updateNavbar();



/* =========================================================
   MOBILE MENU
========================================================= */

const menuToggle =
    document.querySelector(
        ".menu-toggle"
    );

const navLinks =
    document.querySelector(
        ".nav-links"
    );


function openMenu() {

    if (
        !menuToggle ||
        !navLinks
    ) {
        return;
    }


    navLinks.classList.add(
        "active"
    );

    menuToggle.classList.add(
        "active"
    );

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    document.body.classList.add(
        "menu-open"
    );

}


function closeMenu() {

    if (
        !menuToggle ||
        !navLinks
    ) {
        return;
    }


    navLinks.classList.remove(
        "active"
    );

    menuToggle.classList.remove(
        "active"
    );

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    document.body.classList.remove(
        "menu-open"
    );

}


if (
    menuToggle &&
    navLinks
) {

    menuToggle.addEventListener(
        "click",
        () => {

            if (
                navLinks.classList.contains(
                    "active"
                )
            ) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );

}


document
    .querySelectorAll(
        ".nav-links a"
    )
    .forEach((link) => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });


document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            navLinks &&
            navLinks.classList.contains(
                "active"
            )
        ) {

            closeMenu();

        }

    }
);



/* =========================================================
   RANDOM WAVES GENERATOR
========================================================= */

function generateRandomWaves(
    container,
    waveClass,
    numberOfWaves = 8
) {

    if (!container) {
        return;
    }


    container.innerHTML = "";


    for (
        let i = 0;
        i < numberOfWaves;
        i++
    ) {

        const svg =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );


        svg.setAttribute(
            "viewBox",
            "0 0 500 160"
        );

        svg.setAttribute(
            "preserveAspectRatio",
            "none"
        );

        svg.classList.add(
            waveClass
        );


        const path =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "path"
            );


        path.setAttribute(
            "d",
            `
            M -20 80
            C 60 10, 130 150, 220 80
            C 310 10, 390 150, 520 70
            `
        );


        svg.appendChild(
            path
        );


        const width =
            230 +
            Math.random() * 390;


        const height =
            80 +
            Math.random() * 130;


        const top =
            -5 +
            Math.random() * 110;


        const left =
            -10 +
            Math.random() * 120;


        const rotation =
            -45 +
            Math.random() * 90;


        const opacity =
            0.22 +
            Math.random() * 0.48;


        svg.style.width =
            `${width}px`;


        svg.style.height =
            `${height}px`;


        svg.style.top =
            `${top}%`;


        svg.style.left =
            `${left}%`;


        svg.style.opacity =
            opacity;


        svg.style.transform =
            `
            translate(-50%, -50%)
            rotate(${rotation}deg)
            `;


        container.appendChild(
            svg
        );

    }

}



/* =========================================================
   HERO WAVES
========================================================= */

const heroWaves =
    document.querySelector(
        ".hero-waves"
    );


generateRandomWaves(
    heroWaves,
    "hero-wave",
    9
);



/* =========================================================
   EXPERT PORTRAIT WAVES
========================================================= */

const expertWaves =
    document.querySelector(
        ".expert-waves"
    );


generateRandomWaves(
    expertWaves,
    "expert-wave",
    9
);



/* =========================================================
   REVIEWS
========================================================= */

const reviewsTrack =
    document.querySelector(
        ".reviews-track"
    );


const reviewCards =
    document.querySelectorAll(
        ".review-card"
    );


const prevReviewButton =
    document.querySelector(
        ".review-prev"
    );


const nextReviewButton =
    document.querySelector(
        ".review-next"
    );


const currentReviewElement =
    document.querySelector(
        ".current-review"
    );


const totalReviewsElement =
    document.querySelector(
        ".total-reviews"
    );


let reviewIndex = 0;



/* =========================
   NOMBRE D'AVIS VISIBLES
========================= */

function getVisibleReviews() {

    if (
        window.innerWidth <= 650
    ) {

        return 1;

    }


    if (
        window.innerWidth <= 950
    ) {

        return 2;

    }


    return 3;

}



/* =========================
   INDEX MAX
========================= */

function getMaxReviewIndex() {

    const visibleReviews =
        getVisibleReviews();


    return Math.max(
        0,
        reviewCards.length -
        visibleReviews
    );

}



/* =========================
   UPDATE SLIDER
========================= */

function updateReviewsSlider() {

    if (
        !reviewsTrack ||
        reviewCards.length === 0
    ) {

        return;

    }


    const maxIndex =
        getMaxReviewIndex();


    if (
        reviewIndex >
        maxIndex
    ) {

        reviewIndex =
            maxIndex;

    }


    if (
        reviewIndex < 0
    ) {

        reviewIndex = 0;

    }


    const cardWidth =
        reviewCards[0]
            .getBoundingClientRect()
            .width;


    const styles =
        window.getComputedStyle(
            reviewsTrack
        );


    const gap =
        parseFloat(
            styles.gap
        ) || 0;


    const distance =
        reviewIndex *
        (
            cardWidth +
            gap
        );


    reviewsTrack.style.transform =
        `translateX(-${distance}px)`;


    if (
        currentReviewElement
    ) {

        currentReviewElement.textContent =
            String(
                reviewIndex + 1
            ).padStart(
                2,
                "0"
            );

    }

}



/* =========================
   TOTAL AVIS
========================= */

if (
    totalReviewsElement
) {

    totalReviewsElement.textContent =
        String(
            reviewCards.length
        ).padStart(
            2,
            "0"
        );

}



/* =========================
   NEXT
========================= */

if (
    nextReviewButton
) {

    nextReviewButton.addEventListener(
        "click",
        () => {

            const maxIndex =
                getMaxReviewIndex();


            if (
                reviewIndex <
                maxIndex
            ) {

                reviewIndex++;

            } else {

                reviewIndex = 0;

            }


            updateReviewsSlider();

        }
    );

}



/* =========================
   PREVIOUS
========================= */

if (
    prevReviewButton
) {

    prevReviewButton.addEventListener(
        "click",
        () => {

            const maxIndex =
                getMaxReviewIndex();


            if (
                reviewIndex > 0
            ) {

                reviewIndex--;

            } else {

                reviewIndex =
                    maxIndex;

            }


            updateReviewsSlider();

        }
    );

}



/* =========================
   RESIZE
========================= */

let resizeTimer;


window.addEventListener(
    "resize",
    () => {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                () => {

                    updateReviewsSlider();

                },
                100
            );

    }
);



/* =========================================================
   MOBILE SWIPE
========================================================= */

let touchStartX = 0;
let touchEndX = 0;


const minimumSwipeDistance =
    50;


if (
    reviewsTrack
) {

    reviewsTrack.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event
                    .changedTouches[0]
                    .clientX;

        },
        {
            passive: true
        }
    );


    reviewsTrack.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event
                    .changedTouches[0]
                    .clientX;


            handleSwipe();

        },
        {
            passive: true
        }
    );

}



/* =========================
   HANDLE SWIPE
========================= */

function handleSwipe() {

    const swipeDistance =
        touchStartX -
        touchEndX;


    if (
        Math.abs(
            swipeDistance
        ) <
        minimumSwipeDistance
    ) {

        return;

    }


    const maxIndex =
        getMaxReviewIndex();


    if (
        swipeDistance > 0
    ) {

        if (
            reviewIndex <
            maxIndex
        ) {

            reviewIndex++;

        } else {

            reviewIndex = 0;

        }

    }


    if (
        swipeDistance < 0
    ) {

        if (
            reviewIndex > 0
        ) {

            reviewIndex--;

        } else {

            reviewIndex =
                maxIndex;

        }

    }


    updateReviewsSlider();

}



/* =========================================================
   INITIALISATION
========================================================= */

updateReviewsSlider();