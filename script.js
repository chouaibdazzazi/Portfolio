// 1. Gestion du Dark Mode
const toggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

toggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// 2. Scroll Spy (Activer les liens de la navbar au défilement)
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// 3. Animation d'apparition simple
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.6s ease-out";
    observer.observe(section);
});
const btns = document.querySelectorAll('.btn-animate');

btns.forEach(btn => {
    // --- 1. EFFET MAGNÉTIQUE ---
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        // On calcule la position de la souris par rapport au centre du bouton
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Le bouton se déplace légèrement vers la souris (divisé par 4 pour la subtilité)
        btn.style.transform = `translate(${x / 4}px, ${y / 4}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        // Le bouton revient à sa place quand la souris sort
        btn.style.transform = `translate(0px, 0px)`;
    });

    // --- 2. EFFET DE VAGUE (RIPPLE) AU CLIC ---
    btn.addEventListener('click', function(e) {
        // Création de l'élément span pour la vague
        let ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);

        // Positionnement de la vague au niveau du clic
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;
        
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        // Suppression de l'élément après l'animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});