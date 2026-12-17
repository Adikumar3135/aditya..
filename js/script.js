
// ===============================
// INITIALIZE LUCIDE ICONS
// ===============================

if (window.lucide) lucide.createIcons();


// ===============================
// ELEMENTS
// ===============================

const navbar = document.getElementById("navbar");

const menuToggle = document.getElementById("menuToggle");

const mobileMenu = document.getElementById("mobileMenu");

const themeToggle = document.getElementById("themeToggle");


// ===============================
// THEME MANAGEMENT
// ===============================

function setTheme(theme) {

    document.documentElement.classList.toggle(
        "dark",
        theme === "dark"
    );

    localStorage.setItem("aditya-theme", theme);

    themeToggle.innerHTML = theme === "dark"
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    if (window.lucide) lucide.createIcons();
}


// Load Saved Theme

const savedTheme = localStorage.getItem("aditya-theme") || "light";

setTheme(savedTheme);


// Theme Toggle

themeToggle.addEventListener("click", () => {

    const isDark =
        document.documentElement.classList.contains("dark");

    setTheme(isDark ? "light" : "dark");

});


// ===============================
// MOBILE MENU
// ===============================

function closeMenu() {

    mobileMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open menu");

    menuToggle.innerHTML =
        '<i data-lucide="menu"></i>';

    if (window.lucide) lucide.createIcons();

}


// Open / Close Menu

menuToggle.addEventListener("click", () => {

    const isOpen = mobileMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    if (window.lucide) lucide.createIcons();

});


// Close after clicking navigation link

mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// Close on outside click

document.addEventListener("click", (event) => {

    if (
        !navbar.contains(event.target) &&
        !mobileMenu.contains(event.target)
    ) {
        closeMenu();
    }

});


// Close on Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}, { passive: true });


// ===============================
// ACTIVE NAVIGATION
// ===============================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// Initial icon rendering

if (window.lucide) lucide.createIcons();



// ==================================
// HERO SECTION ANIMATIONS
// ==================================

gsap.registerPlugin(ScrollTrigger);


// Initial Hero Animation

const heroTimeline = gsap.timeline({
    defaults: {
        ease: "power4.out"
    }
});

heroTimeline
    .from(".hero-intro", {
        y: 30,
        opacity: 0,
        duration: 0.8
    })

    .from(".hero-heading h1", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    }, "-=0.4")

    .from(".heading-icon", {
        scale: 0,
        rotation: 90,
        opacity: 0,
        duration: 0.7
    }, "-=0.6")

    .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 0.8
    }, "-=0.5")

    .from(".expertise-item", {
        y: 25,
        opacity: 0,
        stagger: 0.2,
        duration: 0.7
    }, "-=0.4")

    .from(".hero-actions", {
        y: 25,
        opacity: 0,
        duration: 0.7
    }, "-=0.4")

    .from(".portrait-frame", {
        scale: 0.85,
        opacity: 0,
        duration: 1.2
    }, "-=1");


// Floating Icons Entrance

gsap.from(".floating-icon, .software-tag", {
    scale: 0,
    opacity: 0,
    rotation: 30,
    stagger: 0.12,
    duration: 0.7,
    ease: "back.out(1.7)",
    delay: 0.8
});


// Portrait Parallax

gsap.to(".portrait-frame", {
    y: -35,
    ease: "none",

    scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1
    }
});


// Floating icon animations are intentionally skipped because this HTML
// version does not contain .icon-clapper, .icon-film, or .icon-scissors.
// This prevents GSAP missing-target warnings.

// ==================================
// REDUCED MOTION SUPPORT
// ==================================

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // Complete entrance animations instead of pausing them at opacity: 0.
    // This keeps the hero and other content visible for reduced-motion users.
    gsap.globalTimeline.getChildren(true, true, true).forEach((animation) => {
        animation.progress(1).pause();
    });
}

// ==================================
// SELECTED WORKS FILTER
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Filter projects
        workCards.forEach((card) => {

            const projectCategory = card.dataset.category;

            const shouldShow =
                selectedFilter === "all" ||
                selectedFilter === projectCategory;

            if (shouldShow) {

                card.classList.remove("is-hidden");

                gsap.fromTo(
                    card,
                    {
                        opacity: 0,
                        y: 25
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: "power2.out"
                    }
                );

            } else {

                card.classList.add("is-hidden");

            }

        });

    });

});


// ==================================
// CONTACT FORM - WHATSAPP INTEGRATION
// ==================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("clientName").value.trim();

        const email = document.getElementById("clientEmail").value.trim();

        const projectType = document.getElementById("projectType").value;

        const budget = document.getElementById("projectBudget").value;

        const message = document.getElementById("clientMessage").value.trim();


        // Basic validation
        if (!name || !email || !projectType || !message) {

            alert("Please complete all required fields.");

            return;
        }


        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;
        }


        // WhatsApp message
        const whatsappMessage = `
Hello Aditya,

I would like to discuss a video editing project.

----------------------------
CLIENT DETAILS
----------------------------

Name: ${name}
Email: ${email}

----------------------------
PROJECT DETAILS
----------------------------

Project Type: ${projectType}
Budget: ${budget || "Not specified"}

Message:
${message}

----------------------------

Looking forward to discussing this project with you.
`;


        // Encode message for WhatsApp URL
        const encodedMessage = encodeURIComponent(whatsappMessage);

        const whatsappNumber = "918252074506";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;


        // Open WhatsApp
        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}


// ==================================
// FOOTER - DYNAMIC COPYRIGHT YEAR
// ==================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ==================================
// BACK TO TOP BUTTON
// ==================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==================================
// SCROLL REVEAL ANIMATIONS
// ==================================

if (
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined"
) {

    gsap.registerPlugin(ScrollTrigger);

    const revealElements = document.querySelectorAll(
        ".highlights-intro, " +
        ".highlight-card, " +
        ".works-header, " +
        ".work-card, " +
        ".about-heading, " +
        ".about-visual, " +
        ".about-text, " +
        ".services-heading, " +
        ".service-item, " +
        ".process-heading, " +
        ".process-card, " +
        ".tools-heading, " +
        ".tool-item, " +
        ".experience-heading, " +
        ".experience-card, " +
        ".contact-heading, " +
        ".contact-information, " +
        ".contact-form-wrapper"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {

        revealElements.forEach((element) => {

            gsap.from(element, {

                y: 35,
                opacity: 0,

                duration: 0.8,

                ease: "power3.out",

                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    once: true
                }

            });

        });

    }

}


// ==================================
// ACTIVE NAVIGATION ON SCROLL
// ==================================

const pageSections = document.querySelectorAll(
    "#home, #work, #about, #process, #contact"
);

const desktopNavLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    desktopNavLinks.forEach((link) => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${currentId}`
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });

}



// Instagram Reels Showcase
const reelsTrack = document.querySelector(".reels-track");

if (reelsTrack) {
    const originalCards = Array.from(reelsTrack.children);

    originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        reelsTrack.appendChild(clone);
    });

    if (window.lucide) {
        if (window.lucide) lucide.createIcons();
    }
}

/* =========================
   PRELOADER
========================= */

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const progress = document.getElementById("loaderProgress");
  const percentage = document.getElementById("loaderPercent");

  if (!preloader || !progress || !percentage) return;

  progress.style.width = "100%";
  percentage.textContent = "100%";

  setTimeout(() => {
    preloader.classList.add("loader-hidden");

    setTimeout(() => {
      preloader.remove();
    }, 850);
  }, 400);
});

