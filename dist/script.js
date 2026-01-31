/**
 * VIVI PET - SISTEMA DE CONTROL DE INTERFAZ v3.0 (PASTEL EDITION)
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. NAVEGACIÓN POR SECCIONES (SCROLL SUAVE)
    window.scrollToSection = (id) => {
        const target = document.getElementById(id);
        const navHeight = document.querySelector('.navbar').offsetHeight;
        
        if (target) {
            const targetPosition = target.offsetTop - (navHeight - 20);
            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });
        }
    };

    // 2. EFECTO DE NAVBAR DINÁMICA
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.style.height = '80px';
            // Blanco puro con sombra suave al hacer scroll
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.height = '100px';
            // Un poco más translúcido arriba
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.03)';
        }
        highlightNav();
    });

    // 3. SISTEMA DE REVELACIÓN (SCROLL REVEAL)
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const elementsToReveal = document.querySelectorAll('.s-card, .g-item, .about-container, .contact-layout, .hero-content');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal-init');
        revealOnScroll.observe(el);
    });

    // 4. GESTIÓN DEL FORMULARIO
    const contactForm = document.getElementById('viviForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "ENVIANDO CON AMOR...";
            btn.style.background = "#A4C3B2"; // Color Salvia Pastel
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = "¡CONSULTA RECIBIDA!";
                btn.style.background = "#FFB5A7"; // Color Coral Pastel
                contactForm.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = "";
                    btn.disabled = false;
                }, 3000);
            }, 2500);
        });
    }

    // 5. FUNCIÓN PARA RESALTAR EL MENÚ (INTERNAL)
    function highlightNav() {
        let current = "";
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links a');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active-link');
            }
        });
    }
});