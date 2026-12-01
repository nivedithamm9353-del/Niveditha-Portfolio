// 1. Typing Animation

const titles = [
    "Aspiring Software Developer",
    "MCA Graduate",
    "Web Development Enthusiast",
    "Passionate Learner"
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentTitle = titles[titleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentTitle.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentTitle.length) {

        isDeleting = true;
        speed = 1500;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

if (typingText &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeEffect();
}
// 2. Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});
// 3. Light and Dark Mode

const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

// Restore previously selected theme

try {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch (error) {
    // Continue if browser storage is unavailable
}

updateThemeButton();

themeToggle.addEventListener("click", function () {

    const isDark = document.body.classList.toggle("dark-mode");

    updateThemeButton();

    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (error) {
        // Theme still works without storage
    }

});
// 4. Active Navigation Highlighting

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function highlightNavigation() {

    let current = "home";

    const headerHeight =
        document.querySelector("header").offsetHeight;

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - headerHeight - 50) {
            current = section.getAttribute("id");
        }

    });

    // Highlight Contact when reaching the bottom

    if (window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5) {

        current = sections[sections.length - 1].id;
    }

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });
}

window.addEventListener("scroll", highlightNavigation);

highlightNavigation();
// 5. Back to Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================================
// STEP 9 - PROJECT DETAILS POPUP
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const projectButtons = document.querySelectorAll(
        ".project-details-btn[data-project]"
    );

    const projectModals = document.querySelectorAll(
        ".project-modal"
    );

    // Open Project Details

    projectButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const modalId = button.dataset.project;

            const selectedModal =
                document.getElementById(modalId);

            if (selectedModal && !selectedModal.open) {

                selectedModal.showModal();

                selectedModal.scrollTop = 0;

                document.body.classList.add(
                    "project-modal-open"
                );
            }

        });

    });

    // Close Project Details

    projectModals.forEach(function (modal) {

        const closeButtons = modal.querySelectorAll(
            ".close-project-modal, .modal-close-btn"
        );

        closeButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                modal.close();

            });

        });

        // Close when clicking outside the popup

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {

                const rect = modal.getBoundingClientRect();

                const clickedOutside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (clickedOutside) {
                    modal.close();
                }
            }

        });

        // Restore scrolling when popup closes

        modal.addEventListener("close", function () {

            document.body.classList.remove(
                "project-modal-open"
            );

        });

    });

});

// =========================================
// INTERNSHIP EXPERIENCE POPUP
// =========================================

const experiencePopup =
    document.getElementById("experiencePopup");

const openExperiencePopup =
    document.getElementById("openExperiencePopup");

const closeExperiencePopup =
    document.getElementById("closeExperiencePopup");

const experienceProjectLink =
    document.getElementById("experienceProjectLink");

if (
    experiencePopup &&
    openExperiencePopup &&
    closeExperiencePopup
) {

    // Open Internship Popup

    openExperiencePopup.addEventListener("click", () => {

        experiencePopup.showModal();

        experiencePopup.scrollTop = 0;

        document.body.classList.add(
            "experience-popup-open"
        );

    });

    // Close Internship Popup

    closeExperiencePopup.addEventListener("click", () => {

        experiencePopup.close();

    });

    // Close When Clicking Outside

    experiencePopup.addEventListener("click", (event) => {

        if (event.target === experiencePopup) {

            experiencePopup.close();

        }

    });

    // Restore Background Scrolling

    experiencePopup.addEventListener("close", () => {

        document.body.classList.remove(
            "experience-popup-open"
        );

    });

    // Close Popup When Exploring Project

    if (experienceProjectLink) {

        experienceProjectLink.addEventListener(
            "click",
            () => {

                experiencePopup.close();

            }
        );

    }

}

// =========================================
// PROFESSIONAL CERTIFICATE POPUPS
// =========================================

const certificateButtons =
    document.querySelectorAll(".cert-details-btn");

const certificatePopups =
    document.querySelectorAll(".cert-popup");


// Open Certificate Popup

certificateButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const popupId = button.dataset.cert;

        const popup =
            document.getElementById(popupId);

        if (popup && !popup.open) {

            popup.showModal();

            popup.scrollTop = 0;

            document.body.classList.add(
                "cert-popup-open"
            );

        }

    });

});


// Close Certificate Popups

certificatePopups.forEach((popup) => {

    const closeButton =
        popup.querySelector(".cert-popup-close");


    // Close using X button

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            popup.close();

        });

    }


    // Close by clicking outside the popup

    popup.addEventListener("click", (event) => {

        if (event.target === popup) {

            popup.close();

        }

    });


    // Restore background scrolling

    popup.addEventListener("close", () => {

        document.body.classList.remove(
            "cert-popup-open"
        );

    });

});

// =========================================
// ADVANCED TECHNICAL SKILLS FILTER
// =========================================

const skillFilterButtons =
    document.querySelectorAll(".skill-filter-btn");

const advancedSkillCards =
    document.querySelectorAll(".tech-skill-card");


// Add click event to every filter button

skillFilterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons

        skillFilterButtons.forEach((btn) => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        // Highlight the selected button

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Get selected category

        const selectedCategory =
            button.dataset.filter;


        // Show or hide skill cards

        advancedSkillCards.forEach((card) => {

            const cardCategory =
                card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.hidden = false;

            } else {

                card.hidden = true;

            }

        });

    });

});
