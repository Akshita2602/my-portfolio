/* =========================================================
   AKSHITA GARG — PORTFOLIO JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. THEME TOGGLE
   ========================================================= */

const themeBtn = document.getElementById("theme");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );
}

function updateThemeIcon() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (themeBtn) {
        themeBtn.textContent =
            currentTheme === "light" ? "☀" : "☾";
    }
}

updateThemeIcon();

if (themeBtn) {
    themeBtn.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "light"
                ? "dark"
                : "light";

        if (newTheme === "dark") {
            document.documentElement.removeAttribute(
                "data-theme"
            );
        } else {
            document.documentElement.setAttribute(
                "data-theme",
                "light"
            );
        }

        localStorage.setItem(
            "portfolio-theme",
            newTheme
        );

        updateThemeIcon();
    });
}


/* =========================================================
   2. MOBILE NAVIGATION
   ========================================================= */

const burger = document.getElementById("burger");
const links = document.getElementById("links");

if (burger && links) {

    burger.addEventListener("click", () => {
        links.classList.toggle("open");

        burger.textContent =
            links.classList.contains("open")
                ? "✕"
                : "☰";
    });

    const navLinks =
        links.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            links.classList.remove("open");

            burger.textContent = "☰";
        });

    });
}


/* =========================================================
   3. TYPING ANIMATION
   ========================================================= */

const typeElement =
    document.getElementById("type");

const typingWords = [
    "Computer Science Student",
    "Software Developer",
    "AI & ML Enthusiast",
    "Problem Solver",
    "Prompt Engineering Enthusiast"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typeElement) return;

    const currentWord =
        typingWords[wordIndex];

    if (!deleting) {

        typeElement.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (
            characterIndex ===
            currentWord.length
        ) {
            deleting = true;

            setTimeout(
                typeEffect,
                1400
            );

            return;
        }

    } else {

        typeElement.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) %
                typingWords.length;
        }
    }

    const speed =
        deleting ? 45 : 85;

    setTimeout(
        typeEffect,
        speed
    );
}

typeEffect();


/* =========================================================
   4. MOUSE GLOW EFFECT
   ========================================================= */

const glow =
    document.getElementById("glow");

if (glow) {

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener(
        "mousemove",
        (event) => {

            mouseX = event.clientX;
            mouseY = event.clientY;
        }
    );

    function animateGlow() {

        glowX +=
            (mouseX - glowX) * 0.08;

        glowY +=
            (mouseY - glowY) * 0.08;

        glow.style.left =
            `${glowX}px`;

        glow.style.top =
            `${glowY}px`;

        requestAnimationFrame(
            animateGlow
        );
    }

    animateGlow();
}


/* =========================================================
   5. BACKGROUND PARTICLES
   ========================================================= */

const canvas =
    document.getElementById("bg");

if (canvas) {

    const ctx =
        canvas.getContext("2d");

    let particles = [];

    let width =
        window.innerWidth;

    let height =
        window.innerHeight;

    canvas.width = width;
    canvas.height = height;


    function resizeCanvas() {

        width =
            window.innerWidth;

        height =
            window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        createParticles();
    }


    class Particle {

        constructor() {

            this.x =
                Math.random() * width;

            this.y =
                Math.random() * height;

            this.size =
                Math.random() * 1.8 + 0.4;

            this.speedX =
                (Math.random() - 0.5) * 0.35;

            this.speedY =
                (Math.random() - 0.5) * 0.35;

            this.opacity =
                Math.random() * 0.5 + 0.15;
        }


        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0)
                this.x = width;

            if (this.x > width)
                this.x = 0;

            if (this.y < 0)
                this.y = height;

            if (this.y > height)
                this.y = 0;
        }


        draw() {

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(124, 92, 255, ${this.opacity})`;

            ctx.fill();
        }
    }


    function createParticles() {

        particles = [];

        const amount =
            Math.min(
                Math.floor(
                    (width * height) / 14000
                ),
                120
            );

        for (
            let i = 0;
            i < amount;
            i++
        ) {

            particles.push(
                new Particle()
            );
        }
    }


    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            width,
            height
        );

        particles.forEach(
            particle => {

                particle.update();
                particle.draw();
            }
        );

        requestAnimationFrame(
            animateParticles
        );
    }


    window.addEventListener(
        "resize",
        resizeCanvas
    );

    createParticles();
    animateParticles();
}


/* =========================================================
   6. SCROLL REVEAL ANIMATION
   ========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );
                }
            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );
    }
);


/* =========================================================
   7. SKILL BAR ANIMATION
   ========================================================= */

const skillBars =
    document.querySelectorAll(
        ".fill"
    );

const skillObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    const bar =
                        entry.target;

                    const width =
                        bar.dataset.w;

                    bar.style.width =
                        `${width}%`;

                    skillObserver.unobserve(
                        bar
                    );
                }
            });

        },
        {
            threshold: 0.4
        }
    );


skillBars.forEach(
    bar => {

        skillObserver.observe(
            bar
        );
    }
);


/* =========================================================
   8. CONTACT FORM
   ========================================================= */

const form =
    document.getElementById("form");

const status =
    document.getElementById("status");


if (form) {

    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            if (status) {

                status.textContent =
                    "Thanks for reaching out! I'll get back to you soon.";

                status.style.opacity = "1";
            }

            form.reset();

            setTimeout(() => {

                if (status) {

                    status.style.opacity = "0";
                }

            }, 5000);
        }
    );
}


/* =========================================================
   9. CURRENT YEAR
   ========================================================= */

const yearElement =
    document.getElementById("yr");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();
}


/* =========================================================
   10. ACTIVE NAVIGATION LINK
   ========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navigationLinks =
    document.querySelectorAll(
        ".links a"
    );


window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";

        sections.forEach(
            section => {

                const sectionTop =
                    section.offsetTop - 130;

                if (
                    window.scrollY >=
                    sectionTop
                ) {

                    currentSection =
                        section.getAttribute(
                            "id"
                        );
                }
            }
        );


        navigationLinks.forEach(
            link => {

                link.classList.remove(
                    "active"
                );

                const href =
                    link.getAttribute(
                        "href"
                    );

                if (
                    href ===
                    `#${currentSection}`
                ) {

                    link.classList.add(
                        "active"
                    );
                }
            }
        );

    }
);


/* =========================================================
   11. PROJECT CARD TILT EFFECT
   ========================================================= */

const projectCards =
    document.querySelectorAll(
        ".proj"
    );


projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) /
                    centerY) *
                -3;

            const rotateY =
                ((x - centerX) /
                    centerX) *
                3;

            card.style.transform =
                `perspective(800px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;
        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";
        }
    );

});


/* =========================================================
   12. SMOOTH PAGE LOADING
   ========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);