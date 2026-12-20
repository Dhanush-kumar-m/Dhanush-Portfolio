/* =====================================================
   DHANUSH.DEV — INTERACTIVITY & RECRUITER UX
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initThemeManager();
    initMobileNav();
    initSmoothScroll();
    initScrollReveal();
    initCareerPathways();
    initProjectFilters();
    initCopyEmail();
    initContactForm();
    initReadmeModal();
    initBackToTop();
    initMouseGlow();
    initConstellationBackground();
});

/* =====================================================
   1. THEME MANAGER (Default: Dark #070B14)
   ===================================================== */
function initThemeManager() {
    const themeBtn = document.getElementById("themeBtn");
    if (!themeBtn) return;

    const applyIcon = (isDark) => {
        themeBtn.innerHTML = isDark
            ? '<i class="fas fa-sun" aria-hidden="true"></i>'
            : '<i class="fas fa-moon" aria-hidden="true"></i>';
        themeBtn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    };

    const saved = localStorage.getItem("theme");
    const isDarkInitial = saved !== "light";
    document.body.classList.toggle("dark", isDarkInitial);
    applyIcon(isDarkInitial);

    themeBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        applyIcon(isDark);
    });
}

/* =====================================================
   2. MOBILE NAVIGATION & SCROLL SPY
   ===================================================== */
function initMobileNav() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener("click", () => {
            const open = hamburgerBtn.classList.toggle("active");
            navLinks.classList.toggle("active", open);
            hamburgerBtn.setAttribute("aria-expanded", String(open));
        });

        navLinks.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navLinks.classList.remove("active");
                hamburgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    const sections = document.querySelectorAll("section[id]");
    if (!sections.length) return;

    const onScroll = () => {
        const scrollY = window.scrollY || window.pageYOffset;
        sections.forEach((sec) => {
            const top = sec.offsetTop - 220;
            const bottom = top + sec.offsetHeight;
            const id = sec.getAttribute("id");
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                link.classList.toggle("active", scrollY >= 120 && scrollY >= top && scrollY < bottom);
            }
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

/* =====================================================
   3. SMOOTH SCROLL
   ===================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const offset = 78;
            const top = target.getBoundingClientRect().top + (window.scrollY || 0) - offset;
            window.scrollTo({ top, behavior: "smooth" });
        });
    });
}

/* =====================================================
   4. SCROLL REVEAL
   ===================================================== */
function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
        items.forEach((el) => el.classList.add("revealed"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
            el.classList.add("revealed");
        } else {
            observer.observe(el);
        }
    });
}

/* =====================================================
   5. CAREER PATHWAY EXPLORE NAVIGATION
   ===================================================== */
function initCareerPathways() {
    const buttons = document.querySelectorAll(".pathway-explore");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const track = btn.getAttribute("data-explore");
            const isDev = track === "development";
            const targetSelector = isDev ? "#projects" : "#skills";
            const target = document.querySelector(targetSelector);
            if (!target) return;

            const top = target.getBoundingClientRect().top + (window.scrollY || 0) - 78;
            window.scrollTo({ top, behavior: "smooth" });

            // Highlight matching skill/experience cards briefly
            document.querySelectorAll("[data-track]").forEach((card) => {
                card.classList.remove("track-highlight", "track-highlight-purple");
                if (card.getAttribute("data-track") === track) {
                    const cls = isDev ? "track-highlight" : "track-highlight-purple";
                    card.classList.add(cls);
                    setTimeout(() => card.classList.remove(cls), 2800);
                }
            });

            if (isDev) {
                const fsBtn = document.querySelector('.filter-btn[data-filter="fullstack"]');
                if (fsBtn) fsBtn.click();
            }
        });
    });
}

/* =====================================================
   6. PROJECT FILTERING
   ===================================================== */
function initProjectFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll("#featuredProjectsGrid .featured-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            buttons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-selected", String(active));
            });

            cards.forEach((card) => {
                const categories = (card.getAttribute("data-category") || "").split(/\s+/);
                const match = filter === "all" || categories.includes(filter);
                card.classList.toggle("hidden", !match);
            });
        });
    });
}

/* =====================================================
   7. COPY EMAIL HELPER
   ===================================================== */
function initCopyEmail() {
    const copyBtns = document.querySelectorAll("#copyEmailBtn");
    copyBtns.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-email") || "kumardhanush6494@gmail.com";
            const span = btn.querySelector("span");
            const original = span ? span.textContent : "Copy Email";

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const tmp = document.createElement("input");
                    tmp.value = email;
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand("copy");
                    document.body.removeChild(tmp);
                }
                if (span) span.textContent = "Email Copied!";
                btn.classList.add("copied");
                setTimeout(() => {
                    if (span) span.textContent = original;
                    btn.classList.remove("copied");
                }, 2200);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    });
}

/* =====================================================
   8. WORKING CONTACT FORM (FormSubmit AJAX + Mailto fallback)
   ===================================================== */
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const statusEl = document.getElementById("formStatus");
    const submitBtn = form.querySelector(".send-btn");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("formName").value.trim();
        const email = document.getElementById("formEmail").value.trim();
        const subject = document.getElementById("formSubject").value.trim();
        const message = document.getElementById("formMessage").value.trim();

        if (!name || !email || !subject || !message) {
            if (statusEl) {
                statusEl.className = "form-status error";
                statusEl.textContent = "Please fill out all required fields before sending.";
            }
            return;
        }

        const btnSpan = submitBtn.querySelector("span");
        const btnIcon = submitBtn.querySelector("i");
        submitBtn.disabled = true;
        if (btnSpan) btnSpan.textContent = "Sending...";
        if (btnIcon) btnIcon.className = "fas fa-spinner fa-spin";
        if (statusEl) {
            statusEl.className = "form-status";
            statusEl.textContent = "Sending your message...";
        }

        try {
            const response = await fetch("https://formsubmit.co/ajax/kumardhanush6494@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message,
                    _subject: `Portfolio Inquiry: ${subject}`,
                    _captcha: "false"
                })
            });

            if (!response.ok) throw new Error("Form service error");
            const data = await response.json();

            if (data.success === "true" || data.success === true) {
                if (statusEl) {
                    statusEl.className = "form-status success";
                    statusEl.textContent = "Message sent successfully! Thank you—I will respond shortly.";
                }
                form.reset();
            } else {
                throw new Error(data.message || "Submission failed");
            }
        } catch {
            const mailtoUrl = `mailto:kumardhanush6494@gmail.com?subject=${encodeURIComponent(
                `Portfolio Inquiry: ${subject}`
            )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

            if (statusEl) {
                statusEl.className = "form-status error";
                statusEl.innerHTML = `Could not send directly right now. <a href="${mailtoUrl}" style="text-decoration:underline;color:inherit;font-weight:700;">Click here to send via Email app</a>.`;
            }
        } finally {
            submitBtn.disabled = false;
            if (btnSpan) btnSpan.textContent = "Send Message";
            if (btnIcon) btnIcon.className = "fas fa-paper-plane";
        }
    });
}

/* =====================================================
   9. PROJECT / README MODAL
   ===================================================== */
function initReadmeModal() {
    const modal = document.getElementById("readmeModal");
    const closeBtn = document.getElementById("closeReadmeModal");
    const modalBody = document.getElementById("modalBody");
    const modalTitle = document.getElementById("modalTitle");
    if (!modal || !closeBtn || !modalBody || !modalTitle) return;

    const closeModal = () => {
        modal.classList.remove("active");
        setTimeout(() => {
            modal.style.display = "none";
        }, 250);
    };

    document.addEventListener("click", async (e) => {
        const trigger = e.target.closest(".readme-link");
        if (!trigger) return;

        e.preventDefault();
        const slug = trigger.getAttribute("data-project");
        const card = trigger.closest("article");
        const heading = card ? card.querySelector("h3, h4") : null;
        const title = heading ? heading.textContent.trim() : "Project Details";

        modalTitle.textContent = `${title} — Documentation`;
        modalBody.innerHTML = `<div style="text-align:center;padding:36px;"><i class="fas fa-spinner fa-spin" style="font-size:1.8rem;color:var(--primary);"></i><p style="margin-top:12px;">Loading project details...</p></div>`;
        modal.style.display = "block";
        requestAnimationFrame(() => modal.classList.add("active"));

        try {
            const res = await fetch(`readmes/${slug}.md`);
            if (!res.ok) throw new Error("Not found");
            const md = await res.text();
            if (typeof marked !== "undefined" && marked.parse) {
                modalBody.innerHTML = marked.parse(md);
            } else {
                modalBody.innerHTML = `<pre style="white-space:pre-wrap;">${md}</pre>`;
            }
        } catch {
            modalBody.innerHTML = `<p style="text-align:center;padding:20px;">Could not load documentation. Please check the repository directly on <a href="https://github.com/Dhanush-kumar-m" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>`;
        }
    });

    closeBtn.addEventListener("click", closeModal);
    window.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
    });
}

/* =====================================================
   10. BACK TO TOP BUTTON
   ===================================================== */
function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    const toggle = () => {
        btn.classList.toggle("visible", window.scrollY > 420);
    };

    window.addEventListener("scroll", toggle, { passive: true });
    toggle();

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* =====================================================
   11. SUBTLE DESKTOP MOUSE GLOW
   ===================================================== */
function initMouseGlow() {
    const glow = document.getElementById("mouseGlow");
    if (!glow || !window.matchMedia("(hover: hover)").matches) return;

    window.addEventListener(
        "mousemove",
        (e) => {
            glow.style.setProperty("--mouse-x", `${e.clientX}px`);
            glow.style.setProperty("--mouse-y", `${e.clientY}px`);
        },
        { passive: true }
    );
}

/* =====================================================
   12. SUBTLE CONSTELLATION PARTICLES (BLUE / PURPLE)
   ===================================================== */
function initConstellationBackground() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dots = [];
    let animId = null;

    const setup = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 768 ? 18 : 36;
        dots = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.4 + 1.2,
            purple: i % 2 === 1
        }));
    };

    const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const isDark = document.body.classList.contains("dark");
        const maxDist = 140;

        for (let i = 0; i < dots.length; i++) {
            const d = dots[i];
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < 0 || d.x > width) d.vx *= -1;
            if (d.y < 0 || d.y > height) d.vy *= -1;

            ctx.globalAlpha = isDark ? 0.55 : 0.3;
            ctx.fillStyle = d.purple ? "#8B5CF6" : "#3B82F6";
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < dots.length; j++) {
                const o = dots[j];
                const dx = d.x - o.x;
                const dy = d.y - o.y;
                const dist = Math.hypot(dx, dy);
                if (dist < maxDist) {
                    ctx.globalAlpha = (1 - dist / maxDist) * (isDark ? 0.18 : 0.1);
                    ctx.strokeStyle = d.purple ? "#8B5CF6" : "#3B82F6";
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(d.x, d.y);
                    ctx.lineTo(o.x, o.y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
        animId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", setup);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && animId !== null) {
            cancelAnimationFrame(animId);
            animId = null;
        } else if (!document.hidden && animId === null) {
            animId = requestAnimationFrame(draw);
        }
    });

    setup();
    draw();
}
