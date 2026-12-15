// =========================================================
// SCRIPT DE LA SUBPÁGINA "PLATAFORMA VILLASER"
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Animación fade-in en escalera al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -20px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        const elementosVisibles = entries.filter(entry => entry.isIntersecting);
        elementosVisibles.forEach((entry, index) => {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 110);
            obs.unobserve(entry.target);
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    // 2. Sincronizar ícono del tema al cargar
    const html = document.documentElement;
    const iconosTema = document.querySelectorAll('.icono-tema-global');
    if (html.getAttribute('data-theme') === 'light') {
        iconosTema.forEach(i => {
            i.classList.remove('fa-moon');
            i.classList.add('fa-sun');
        });
    }
});

// Respaldo de apertura/cierre de menú overlay
function toggleMenuApp() {
    const menuOverlay = document.getElementById('app-menu-overlay');
    if (menuOverlay) {
        menuOverlay.classList.toggle('oculto');
        menuOverlay.classList.toggle('menu-abierto');
    }
}

// Compartir página de la plataforma
function compartirPlataforma() {
    if (navigator.share) {
        navigator.share({
            title: 'Plataforma Villaser | App para Electricistas',
            text: 'Conocé Plataforma Villaser: presupuestos PDF, planos, unifilares y herramientas de gestión para electricistas.',
            url: window.location.href
        }).catch((error) => console.log('Error al compartir:', error));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert("¡Enlace copiado al portapapeles!");
        });
    }
}
