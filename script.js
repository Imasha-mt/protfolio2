document.addEventListener("DOMContentLoaded", () => {
    
    // Sticky Navbar
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        header.classList.toggle("sticky", window.scrollY > 100);
        handleBackToTopButton();
        handleScrollReveal();
        handleActiveNavigationHighlight();
    });

    // Mobile Navigation Toggle
    const menuIcon = document.querySelector("#menu-icon");
    const navbar = document.querySelector(".navbar");

    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");
        menuIcon.firstChild.classList.toggle("fa-times");
    });

    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
            menuIcon.firstChild.classList.remove("fa-times");
        });
    });

    // Typing Simulation Effect
    const words = ["Web Developer", "Frontend Developer", "Full Stack Developer"];
    let wordIdx = 0, charIdx = 0, isDeleting = false;
    const typingSpan = document.querySelector(".typing-text");

    function typeEffect() {
        const currentWord = words[wordIdx];
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingSpan.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 120;
        if (!isDeleting && charIdx === currentWord.length) {
            speed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            speed = 500;
        }
        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // Dark/Light Theme Switch
    const themeToggle = document.querySelector("#theme-toggle");
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        themeToggle.classList.toggle("fa-sun");
    });

    // Back to Top Button
    const backTopBtn = document.querySelector("#backToTop");
    function handleBackToTopButton() {
        backTopBtn.style.display = window.scrollY > 400 ? "block" : "none";
    }
    backTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Scroll Reveal System
    const revealElements = document.querySelectorAll("section, .reveal");
    function handleScrollReveal() {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 100) {
                el.classList.add("active");
                if(el.id === 'skills') startCountersAndBars();
            }
        });
    }
    handleScrollReveal();

    // Active Navigation Highlighting
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar a");

    function handleActiveNavigationHighlight() {
        let scrollPosition = window.scrollY + 150;
        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < (section.offsetTop + section.offsetHeight)) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (section.getAttribute("id") === link.getAttribute("href").substring(1)) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    // Progress Bars & Skill Counters
    let animatedCounters = false;
    function startCountersAndBars() {
        if (animatedCounters) return;
        animatedCounters = true;
        
        document.querySelectorAll(".bar span").forEach(span => {
            span.style.width = span.parentElement.previousElementSibling.querySelector('.counter').dataset.target + '%';
        });

        document.querySelectorAll(".counter").forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const updateCount = () => {
                const count = +counter.innerText;
                const increment = target / 30;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Form Submissions Validation
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        form.querySelectorAll("input, textarea").forEach(input => {
            const container = input.parentElement;
            if (!input.value.trim() || (input.type === "email" && !validateEmail(input.value))) {
                container.classList.add("invalid");
                container.querySelector(".error-msg").style.display = "block";
                isValid = false;
            } else {
                container.classList.remove("invalid");
                container.querySelector(".error-msg").style.display = "none";
            }
        });

        if (isValid) {
            alert("Success! Message validation passed.");
            form.reset();
        }
    });

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});