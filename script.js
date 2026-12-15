/* =====================================================
   DHANUSH KUMAR M - EXECUTIVE PORTFOLIO INTERACTIVITY
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initTypewriter();
    initThemeManager();
    initMobileNav();
    initMouseGlow();
    initConstellationBackground();
    initScrollReveal();
    initSmoothScroll();
    initCopyEmail();
    initContactForm();
    initReadmeModal();
});

/* =====================================================
   TYPEWRITER EFFECT
===================================================== */
function initTypewriter() {
    const roles = [
        "Full-Stack Developer",
        "Software Engineer",
        "AI-Assisted App Builder",
        "2026 B.E. CSE Graduate"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById("typing");
    if (!typingElement) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
        typingElement.textContent = roles[0];
        return;
    }

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 35 : 65;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* =====================================================
   THEME MANAGEMENT
===================================================== */
function initThemeManager() {
    const themeBtn = document.getElementById("themeBtn");
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.remove("dark");
        themeBtn.textContent = "🌙";
    } else {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️";
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    });
}

/* =====================================================
   MOBILE NAVIGATION & SCROLL SPY
===================================================== */
function initMobileNav() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener("click", () => {
            hamburgerBtn.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    const sections = document.querySelectorAll("section[id]");
    if (sections.length === 0) return;

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY || window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 130;
            const sectionId = current.getAttribute("id");
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            if (navLink) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLink.classList.add("active");
                } else {
                    navLink.classList.remove("active");
                }
            }
        });
    }, { passive: true });
}

/* =====================================================
   MOUSE SPOTLIGHT GLOW & GENTLE PARALLAX (DESKTOP ONLY)
===================================================== */
function initMouseGlow() {
    const mouseGlow = document.getElementById("mouseGlow");
    const nexusBg = document.getElementById("nexusBg");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsHover = window.matchMedia("(hover: hover)").matches;

    if (!supportsHover || window.innerWidth < 768) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let parallaxRaf = null;

    const updateParallax = () => {
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;
        if (nexusBg) {
            nexusBg.style.setProperty("--nx-px", `${currentX.toFixed(2)}px`);
            nexusBg.style.setProperty("--nx-py", `${currentY.toFixed(2)}px`);
        }
        if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
            parallaxRaf = requestAnimationFrame(updateParallax);
        } else {
            parallaxRaf = null;
        }
    };

    window.addEventListener("mousemove", (e) => {
        if (mouseGlow) {
            mouseGlow.style.setProperty("--mouse-x", `${e.clientX}px`);
            mouseGlow.style.setProperty("--mouse-y", `${e.clientY}px`);
        }
        if (nexusBg && !prefersReducedMotion && window.innerWidth >= 768) {
            const normX = (e.clientX / window.innerWidth) - 0.5;
            const normY = (e.clientY / window.innerHeight) - 0.5;
            targetX = normX * 28;
            targetY = normY * 22;
            if (!parallaxRaf) {
                parallaxRaf = requestAnimationFrame(updateParallax);
            }
        }
    }, { passive: true });
}

/* =====================================================
   NEXUS FLOATING LIGHT PARTICLES (LAYER 4)
===================================================== */
function initConstellationBackground() {
    const canvas = document.getElementById("particleCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsHover = window.matchMedia("(hover: hover)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointers = [];
    let animId = null;
    const cursor = { x: null, y: null };

    function createPointers() {
        const isMobile = width < 768;
        const count = isMobile ? 22 : Math.min(54, Math.max(28, Math.floor((width * height) / 28000)));
        const speed = isMobile ? 0.34 : 0.45;
        const paletteDark = ["#00e5ff", "#0099ff", "#38bdf8"];
        const paletteLight = ["#0284c7", "#06b6d4", "#0ea5e9"];
        pointers = [];
        for (let i = 0; i < count; i++) {
            pointers.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * speed * 2,
                vy: (Math.random() - 0.5) * speed * 2,
                r: Math.random() * 1.4 + 1.2,
                colorIdx: i % 3,
                darkPalette: paletteDark,
                lightPalette: paletteLight
            });
        }
    }

    function resize(forceRecreate = true) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const prevWidth = width;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (forceRecreate || Math.abs(width - prevWidth) > 40) {
            createPointers();
        }
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        const isDark = document.body.classList.contains("dark");
        const isMobile = width < 768;
        const maxDist = isMobile ? 105 : 140;
        const maxDistSq = maxDist * maxDist;
        const lineRgb = isDark ? "0, 229, 255" : "2, 132, 199";

        for (let i = 0; i < pointers.length; i++) {
            const p = pointers[i];

            if (!prefersReducedMotion) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x <= 0 || p.x >= width) {
                    p.vx *= -1;
                    p.x = Math.max(0, Math.min(width, p.x));
                }
                if (p.y <= 0 || p.y >= height) {
                    p.vy *= -1;
                    p.y = Math.max(0, Math.min(height, p.y));
                }
            }

            // Draw glowing electric cyan / neon blue pointer dot
            ctx.globalAlpha = isDark ? 0.78 : 0.52;
            ctx.fillStyle = isDark ? p.darkPalette[p.colorIdx] : p.lightPalette[p.colorIdx];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();

            // Connect nearby moving pointers
            for (let j = i + 1; j < pointers.length; j++) {
                const q = pointers[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < maxDistSq) {
                    const ratio = 1 - Math.sqrt(distSq) / maxDist;
                    ctx.globalAlpha = ratio * (isDark ? 0.24 : 0.16);
                    ctx.strokeStyle = `rgb(${lineRgb})`;
                    ctx.lineWidth = 0.85;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }

            // Connect to desktop cursor pointer cleanly
            if (supportsHover && !isMobile && cursor.x !== null && cursor.y !== null) {
                const cdx = p.x - cursor.x;
                const cdy = p.y - cursor.y;
                const cDistSq = cdx * cdx + cdy * cdy;
                const cMax = 165;
                if (cDistSq < cMax * cMax) {
                    const ratio = 1 - Math.sqrt(cDistSq) / cMax;
                    ctx.globalAlpha = ratio * (isDark ? 0.42 : 0.25);
                    ctx.strokeStyle = isDark ? "#0099ff" : "#0284c7";
                    ctx.lineWidth = 1.0;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(cursor.x, cursor.y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;

        if (!prefersReducedMotion) {
            animId = requestAnimationFrame(drawFrame);
        }
    }

    if (supportsHover) {
        window.addEventListener("mousemove", (e) => {
            cursor.x = e.clientX;
            cursor.y = e.clientY;
        }, { passive: true });

        window.addEventListener("mouseleave", () => {
            cursor.x = null;
            cursor.y = null;
        });
    }

    window.addEventListener("resize", () => {
        resize(false);
        if (prefersReducedMotion) drawFrame();
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && animId !== null) {
            cancelAnimationFrame(animId);
            animId = null;
        } else if (!document.hidden && !prefersReducedMotion && animId === null) {
            animId = requestAnimationFrame(drawFrame);
        }
    });

    resize(true);
    drawFrame();
}

/* =====================================================
   SCROLL REVEAL ANIMATIONS
===================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
        revealElements.forEach(el => el.classList.add("revealed"));
        return;
    }

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.02,
        rootMargin: "0px 0px -20px 0px"
    });

    const revealVisibleNow = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < vh * 0.96) {
                el.classList.add("revealed");
                revealObserver.unobserve(el);
            }
        });
    };

    revealElements.forEach(el => revealObserver.observe(el));
    revealVisibleNow();
    window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 150));
}

/* =====================================================
   SMOOTH SCROLL
===================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const hrefAttr = this.getAttribute("href");
            if (!hrefAttr || hrefAttr === "#") return;

            const target = document.querySelector(hrefAttr);
            if (target) {
                e.preventDefault();
                const headerOffset = 88;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + (window.scrollY || window.pageYOffset) - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

/* =====================================================
   DIRECT EMAIL COPY HELPER
===================================================== */
function initCopyEmail() {
    const copyBtns = document.querySelectorAll("#copyEmailBtn");
    if (copyBtns.length === 0) return;

    copyBtns.forEach(btn => {
        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-email") || "kumardhanush6494@gmail.com";
            const labelSpan = btn.querySelector("span");
            const originalText = labelSpan ? labelSpan.textContent : "";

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
                if (labelSpan) labelSpan.textContent = "Copied: " + email;
                btn.classList.add("copied");
                setTimeout(() => {
                    if (labelSpan) labelSpan.textContent = originalText;
                    btn.classList.remove("copied");
                }, 2200);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    });
}

/* =====================================================
   CONTACT FORM SUBMIT HANDLER
===================================================== */
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = this.querySelector(".send-btn");
        const btnText = submitBtn.querySelector("span");
        const btnIcon = submitBtn.querySelector("i");

        const name = document.getElementById("formName").value.trim();
        const email = document.getElementById("formEmail").value.trim();
        const subject = document.getElementById("formSubject").value.trim();
        const message = document.getElementById("formMessage").value.trim();

        const selectedInput = this.querySelector('input[name="contactMethod"]:checked');
        const selectedMethod = selectedInput ? selectedInput.value : "email";

        let redirectUrl = "";

        if (selectedMethod === "whatsapp") {
            const waMessage = `Hi Dhanush, my name is ${name} (Email: ${email}).\n\nSubject: ${subject}\n\nMessage: ${message}`;
            redirectUrl = `https://wa.me/918637431104?text=${encodeURIComponent(waMessage)}`;
        } else if (selectedMethod === "email") {
            const emailSubject = `Portfolio Inquiry: ${subject}`;
            const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
            redirectUrl = `mailto:kumardhanush6494@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        } else if (selectedMethod === "linkedin") {
            const copyText = `Hi Dhanush, my name is ${name}.\n\nSubject: ${subject}\n\nMessage: ${message}`;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(copyText).catch(() => {});
            }
            redirectUrl = "https://www.linkedin.com/in/dhanush-kumar-m-b19877295";
        }

        submitBtn.disabled = true;
        btnText.textContent = "Opening...";
        btnIcon.className = "fas fa-spinner fa-spin";

        setTimeout(() => {
            if (selectedMethod === "email") {
                window.location.href = redirectUrl;
            } else {
                window.open(redirectUrl, "_blank", "noopener,noreferrer");
            }

            submitBtn.disabled = false;
            btnText.textContent = "Send Message";
            btnIcon.className = "fas fa-paper-plane";
            contactForm.reset();
        }, 500);
    });
}

/* =====================================================
   README MODAL INTERACTIVITY
===================================================== */
function initReadmeModal() {
    const modal = document.getElementById("readmeModal");
    const closeBtn = document.getElementById("closeReadmeModal");
    const modalBody = document.getElementById("modalBody");
    const modalTitle = document.getElementById("modalTitle");

    if (!modal || !closeBtn || !modalBody || !modalTitle) return;

    document.addEventListener("click", async (e) => {
        const link = e.target.closest(".readme-link");
        if (!link) return;

        e.preventDefault();
        const project = link.getAttribute("data-project");
        const projectCard = link.closest(".project-card");
        const projectTitle = projectCard ? projectCard.querySelector("h3").textContent : "Project Documentation";

        modalTitle.textContent = `${projectTitle} - Documentation`;
        modalBody.innerHTML = `<div style="text-align: center; padding: 40px;"><i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--primary);"></i><p style="margin-top: 15px; color: var(--text-secondary);">Loading README content...</p></div>`;

        modal.style.display = "block";
        requestAnimationFrame(() => {
            modal.classList.add("active");
        });

        try {
            const response = await fetch(`readmes/${project}.md`);
            if (!response.ok) throw new Error("Failed to load README");
            const markdown = await response.text();

            if (typeof marked !== "undefined" && marked.parse) {
                modalBody.innerHTML = marked.parse(markdown);
            } else {
                modalBody.innerHTML = `<pre style="white-space: pre-wrap; font-family: monospace;">${markdown}</pre>`;
            }
        } catch (error) {
            console.error(error);
            const githubLink = projectCard ? projectCard.querySelector(".project-links a").href : "https://github.com/Dhanush-kumar-m";
            modalBody.innerHTML = `<p style="color: var(--error); text-align: center; padding: 20px;">Could not load the README content. Please view it directly on <a href="${githubLink}" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">GitHub</a>.</p>`;
        }
    });

    const closeModal = () => {
        modal.classList.remove("active");
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    };

    closeBtn.addEventListener("click", closeModal);

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
}
