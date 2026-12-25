// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// =====================================================
// SMOOTH SCROLL
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// =====================================================
// SCROLL REVEAL
// =====================================================

const revealElements = document.querySelectorAll(
    ".section, .project-row, .skill-card, .experience-item, .education-item, .contact-section"
);

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.08
    }

);

revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// =====================================================
// PROJECT ROW HOVER
// =====================================================

const projectRows = document.querySelectorAll(".project-row");

projectRows.forEach(row => {

    row.addEventListener("mouseenter", () => {

        row.style.transform = "translateX(5px)";

    });

    row.addEventListener("mouseleave", () => {

        row.style.transform = "translateX(0)";

    });

});