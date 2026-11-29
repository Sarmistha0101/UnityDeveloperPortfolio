document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Sarmistha's Portfolio!");

    /* =====================================
       1. SCROLL PROGRESS BAR
    ===================================== */

    const progressBar = document.createElement("div");

    progressBar.id = "scroll-progress";

    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        width: 0%;
        background: #38bdf8;
        z-index: 2000;
        transition: width 0.1s ease;
    `;

    document.body.appendChild(progressBar);

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress);
    updateScrollProgress();


    /* =====================================
       2. REDUCED MOTION PREFERENCE
    ===================================== */

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* =====================================
       3. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        "section h2, .about-content, .skill-card, " +
        ".experience-card, .project-card, " +
        ".education-card, .certification-card"
    );

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    /* =====================================
       4. HOME HEADING ANIMATION
    ===================================== */

    const homeHeading = document.querySelector(".home-content h1");

    if (homeHeading && !prefersReducedMotion) {

        homeHeading.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(30px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 1000,
                easing: "ease-out",
                fill: "both"
            }
        );

    }


    /* =====================================
       5. ACTIVE NAVIGATION LINK
    ===================================== */

    const sections = document.querySelectorAll(
        "header[id], section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".navbar ul li a"
    );

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    /* =====================================
       6. BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.createElement("button");

    backToTop.innerHTML = "&#8593;";

    backToTop.id = "back-to-top";

    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.type = "button";

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {

        backToTop.style.display =
            window.scrollY > 400 ? "block" : "none";

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });

    backToTop.addEventListener("mouseenter", function () {

        backToTop.style.transform = "translateY(-5px)";
        backToTop.style.background = "#0ea5e9";

    });

    backToTop.addEventListener("mouseleave", function () {

        backToTop.style.transform = "translateY(0)";
        backToTop.style.background = "#38bdf8";

    });


    /* =====================================
       7. AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    const footerText = document.getElementById("copyright");

    if (footerText) {

        footerText.textContent =
            "© " + new Date().getFullYear() +
            " Sarmistha Gouda. All Rights Reserved.";

    }


    /* =====================================
       8. CONTACT BUTTON HOVER EFFECT
    ===================================== */

    const emailButton = document.querySelector(
        '.contact-section a[href^="mailto:"]'
    );

    if (emailButton) {

        emailButton.addEventListener("mouseenter", function () {

            emailButton.style.transform = "translateY(-3px)";

        });

        emailButton.addEventListener("mouseleave", function () {

            emailButton.style.transform = "translateY(0)";

        });

    }

});


/* =========================================
   9. ANIMATED PARTICLE NETWORK BACKGROUND
========================================= */

(() => {

    const canvas = document.getElementById("network-bg");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let particles = [];

    let width = 0;
    let height = 0;

    let animationId = null;

    const connectionDistance = 140;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       CREATE PARTICLES
    ===================================== */

    function createParticles() {

        particles = [];

        const particleCount = Math.min(
            120,
            Math.max(30, Math.floor((width * height) / 8500))
        );

        for (let i = 0; i < particleCount; i++) {

            particles.push({

                x: Math.random() * width,

                y: Math.random() * height,

                radius: Math.random() * 2 + 0.7,

                speedX: (Math.random() - 0.5) * 0.5,

                speedY: (Math.random() - 0.5) * 0.5,

                opacity: Math.random() * 0.7 + 0.3

            });

        }

    }


    /* =====================================
       RESIZE CANVAS
    ===================================== */

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        width = rect.width;
        height = rect.height;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();

        if (reducedMotion) {

            drawStaticBackground();

        }

    }


    /* =====================================
       DRAW PARTICLES
    ===================================== */

    function drawParticles() {

        particles.forEach(function (particle) {

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(0, 153, 255, ${particle.opacity})`;

            ctx.shadowBlur = 15;

            ctx.shadowColor = "#008cff";

            ctx.fill();

            ctx.shadowBlur = 0;

        });

    }


    /* =====================================
       CONNECT NEARBY PARTICLES
    ===================================== */

    function drawConnections() {

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const p1 = particles[i];
                const p2 = particles[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                if (distance < connectionDistance) {

                    const opacity =
                        (1 - distance / connectionDistance) * 0.45;

                    ctx.beginPath();

                    ctx.moveTo(p1.x, p1.y);

                    ctx.lineTo(p2.x, p2.y);

                    ctx.strokeStyle =
                        `rgba(0, 140, 255, ${opacity})`;

                    ctx.lineWidth = 0.8;

                    ctx.stroke();

                }

            }

        }

    }


    /* =====================================
       MOVE PARTICLES
    ===================================== */

    function moveParticles() {

        particles.forEach(function (particle) {

            particle.x += particle.speedX;

            particle.y += particle.speedY;

            // Bounce from horizontal edges
            if (
                particle.x < 0 ||
                particle.x > width
            ) {

                particle.speedX *= -1;

            }

            // Bounce from vertical edges
            if (
                particle.y < 0 ||
                particle.y > height
            ) {

                particle.speedY *= -1;

            }

        });

    }


    /* =====================================
       DRAW STATIC BACKGROUND
    ===================================== */

    function drawStaticBackground() {

        ctx.clearRect(0, 0, width, height);

        drawConnections();

        drawParticles();

    }


    /* =====================================
       ANIMATION LOOP
    ===================================== */

    function animate() {

        ctx.clearRect(0, 0, width, height);

        drawConnections();

        drawParticles();

        moveParticles();

        animationId = requestAnimationFrame(animate);

    }


    /* =====================================
       INITIALIZE BACKGROUND
    ===================================== */

    resizeCanvas();

    if (!reducedMotion) {

        animate();

    }

    // Resize when browser window changes
    window.addEventListener("resize", resizeCanvas);

    // Pause animation when tab is hidden
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            if (animationId !== null) {

                cancelAnimationFrame(animationId);

                animationId = null;

            }

        } else if (!reducedMotion && animationId === null) {

            animate();

        }

    });

})();