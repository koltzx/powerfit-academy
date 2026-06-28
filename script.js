/* =========================================================
   POWERFIT — interações
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Scroll suave ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (e) {
            const id = this.getAttribute("href");
            if (id.length > 1) {
                const target = document.querySelector(id);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                    closeMobileMenu();
                }
            }
        });
    });

    /* ---------- Menu mobile ---------- */
    const menuToggle = document.getElementById("menuToggle");
    const navMobile = document.getElementById("navMobile");

    function closeMobileMenu() {
        if (navMobile) navMobile.classList.remove("open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMobile.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    /* ---------- Barra de progresso de leitura ---------- */
    const scrollBar = document.getElementById("scrollBar");
    const toTopBtn = document.getElementById("toTop");

    function onScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollBar) scrollBar.style.width = progress + "%";
        if (toTopBtn) toTopBtn.classList.toggle("show", scrollTop > 480);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTopBtn) {
        toTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- Revelação ao rolar ---------- */
    const revealEls = document.querySelectorAll("[data-reveal]");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = (i % 4) * 90;
                    setTimeout(() => el.classList.add("is-visible"), delay);
                    revealObserver.unobserve(el);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add("is-visible"));
    }

    /* ---------- Contadores animados do painel hero ---------- */
    const counters = document.querySelectorAll("[data-counter]");

    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10) || 0;
        const duration = 1300;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    /* ---------- Barra de carga (load-bar) ---------- */
    const loadFill = document.querySelector(".load-fill");
    const statCard = document.querySelector(".stat-card");

    if (statCard && "IntersectionObserver" in window) {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(animateCounter);
                    if (loadFill) loadFill.classList.add("run");
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.35 });
        statObserver.observe(statCard);
    } else {
        counters.forEach(animateCounter);
        if (loadFill) loadFill.classList.add("run");
    }

    /* ---------- Header: sombra ao rolar ---------- */
    const header = document.querySelector("header");
    function onHeaderScroll() {
        if (!header) return;
        header.style.boxShadow = window.scrollY > 8
            ? "0 12px 30px -20px rgba(0,0,0,.7)"
            : "none";
    }
    window.addEventListener("scroll", onHeaderScroll, { passive: true });
    onHeaderScroll();

});
