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

// =========================================================
// CARRUSEL MULTIDISPOSITIVO (MÓVIL / PC) Y LIGHTBOX
// =========================================================
let pwaModoActual = "movil"; // "movil" | "pc"
let pwaSlideActual = 0;

document.addEventListener("DOMContentLoaded", () => {
    inicializarCarruselPwa();

    // Soporte táctil (Swipe) en ambos visores
    document.querySelectorAll(".pwa-carousel-viewport").forEach(viewport => {
        let touchStartX = 0;
        viewport.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        viewport.addEventListener("touchend", (e) => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 40) {
                moverSlidePwa(diff > 0 ? 1 : -1);
            }
        }, { passive: true });
    });

    const modalLightbox = document.getElementById("modalLightboxPwa");
    if (modalLightbox) {
        modalLightbox.addEventListener("click", (e) => {
            if (e.target === modalLightbox) cerrarLightboxPwa();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrarLightboxPwa();
    });
});

function obtenerTrackYSlidesActivos() {
    const trackId = pwaModoActual === "pc" ? "pwaTrackPc" : "pwaTrackMovil";
    const track = document.getElementById(trackId);
    const slides = track ? track.querySelectorAll(".pwa-slide") : [];
    return { track, slides };
}

function inicializarCarruselPwa() {
    const dotsContainer = document.getElementById("pwa-dots");
    const { slides } = obtenerTrackYSlidesActivos();
    if (!dotsContainer || slides.length === 0) return;

    dotsContainer.innerHTML = "";
    slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pwa-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Ver captura ${idx + 1}`);
        dot.addEventListener("click", () => irASlidePwa(idx));
        dotsContainer.appendChild(dot);
    });

    irASlidePwa(0);
}

function cambiarModoVistaPwa(modo) {
    if (pwaModoActual === modo) return;
    pwaModoActual = modo;

    const frameMovil = document.getElementById("pwaFrameMovil");
    const framePc = document.getElementById("pwaFramePc");
    const btnMovil = document.getElementById("btnSwitchMovil");
    const btnPc = document.getElementById("btnSwitchPc");

    if (modo === "pc") {
        frameMovil.classList.add("oculto");
        framePc.classList.remove("oculto");
        btnMovil.classList.remove("active");
        btnPc.classList.add("active");
    } else {
        framePc.classList.add("oculto");
        frameMovil.classList.remove("oculto");
        btnPc.classList.remove("active");
        btnMovil.classList.add("active");
    }

    inicializarCarruselPwa();
}

function irASlidePwa(index) {
    const { track, slides } = obtenerTrackYSlidesActivos();
    const dots = document.querySelectorAll(".pwa-dot");
    if (!track || slides.length === 0) return;

    pwaSlideActual = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${pwaSlideActual * 100}%)`;

    const slideActivo = slides[pwaSlideActual];
    document.getElementById("pwa-slide-title").textContent = slideActivo.dataset.title;
    document.getElementById("pwa-slide-desc").textContent = slideActivo.dataset.desc;
    document.getElementById("pwa-slide-counter").textContent = `${pwaSlideActual + 1} / ${slides.length}`;

    dots.forEach((d, i) => d.classList.toggle("active", i === pwaSlideActual));
}

function moverSlidePwa(delta) {
    irASlidePwa(pwaSlideActual + delta);
}

function abrirLightboxPwa() {
    const { slides } = obtenerTrackYSlidesActivos();
    const modal = document.getElementById("modalLightboxPwa");
    if (!slides[pwaSlideActual] || !modal) return;

    const anchoMax = pwaModoActual === "pc" ? "920px" : "460px";
    document.getElementById("lightbox-pwa-header").style.maxWidth = anchoMax;
    document.getElementById("lightbox-pwa-box").style.maxWidth = anchoMax;

    const img = slides[pwaSlideActual].querySelector("img");
    document.getElementById("lightbox-pwa-img").src = img.src;
    document.getElementById("lightbox-pwa-titulo").textContent = slides[pwaSlideActual].dataset.title;
    modal.classList.remove("oculto");
}

function cerrarLightboxPwa() {
    const modal = document.getElementById("modalLightboxPwa");
    if (modal) modal.classList.add("oculto");
}
