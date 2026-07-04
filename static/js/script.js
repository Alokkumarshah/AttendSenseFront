// AttendSense — AI Powered Attendance System
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal for Feature Cards, Flow Steps, and Tech Cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal styles to elements
    const revealElements = document.querySelectorAll('.feature-card, .flow-step, .tech-item');
    revealElements.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 0.08}s`;
        revealObserver.observe(el);
    });

    // Handle CSS for revealed state
    const styleTag = document.createElement('style');
    styleTag.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleTag);

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth active nav link highlighting
    const sections = document.querySelectorAll('section[id], header');
    const navLinks = document.querySelectorAll('.nav-links a');
    const highlightNav = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const id = entry.target.id;
                const active = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: 0.4 });
    sections.forEach(s => highlightNav.observe(s));

    console.log('AttendSense — AI Attendance System Active ✅');
});