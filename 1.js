// Scroll / hover / nav animations (cleaned and fixed)
document.addEventListener('DOMContentLoaded', () => {
    // ==========================
    // Scroll Reveal Animation for Sections
    // ==========================
    const sections = document.querySelectorAll('section');

    // Set initial styles for all sections
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 1s ease-out';
    });

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < windowHeight - 100) { // trigger before section is fully visible
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }

    // Initial reveal and optimized scroll listener
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll, { passive: true });

    // ==========================
    // Button Hover Animation
    // ==========================
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseover', () => {
            button.style.transform = 'scale(1.1)';
            button.style.transition = 'transform 0.3s ease';
        });
        button.addEventListener('mouseout', () => {
            button.style.transform = 'scale(1)';
        });
    });

    // ==========================
    // Navigation Link Fade-In Animation
    // ==========================
    const navLinks = document.querySelectorAll('.nav-links li a');
    navLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            link.style.transition = 'all 0.5s ease-out';
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 200 * index); // staggered delay
    });
});
