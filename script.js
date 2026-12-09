/* =====================================================
   DHANUSH KUMAR M - EXECUTIVE MOTION PORTFOLIO JS
   ===================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
    initScrollProgress();
    initTypewriter();
    initThemeManager();
    initMobileNav();
    initMouseEffects();
    initAmbientCanvas();
    initScrollReveal();
    initProjectFilters();
    initCopyTriggers();
    initSmoothScroll();
    initChatbot();
    initContactForm();
    initReadmeModal();
});

/* =====================================================
   SCROLL PROGRESS, NAVBAR SHADOW & TIMELINE FILL
   ===================================================== */
function initScrollProgress() {
    const progressBar = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    const timeline = document.getElementById("experienceTimeline");
    const timelineProgress = document.getElementById("timelineProgress");

    const updateOnScroll = () => {
        const scrollTop = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            progressBar.style.width = `${pct}%`;
        }

        if (navbar) {
            navbar.classList.toggle("scrolled", scrollTop > 24);
        }

        if (timeline && timelineProgress) {
            const rect = timeline.getBoundingClientRect();
            const triggerPoint = window.innerHeight * 0.72;
            const filled = Math.min(rect.height, Math.max(0, triggerPoint - rect.top));
            const ratio = rect.height > 0 ? (filled / rect.height) * 100 : 0;
            timelineProgress.style.height = `${Math.min(100, Math.max(0, ratio))}%`;
        }
    };

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
}

/* =====================================================
   TYPEWRITER EFFECT
   ===================================================== */
function initTypewriter() {
    const typingElement = document.getElementById("typing");
    if (!typingElement) return;

    const roles = [
        "Software Engineer",
        "Full Stack Developer",
        "React & Next.js Engineer",
        "Java & Spring Boot Developer",
        "AI Application Builder"
    ];

    if (prefersReducedMotion) {
        typingElement.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tick() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
            typingElement.textContent = currentRole.substring(0, charIndex);
        } else {
            charIndex++;
            typingElement.textContent = currentRole.substring(0, charIndex);
        }

        let delay = isDeleting ? 34 : 58;

        if (!isDeleting && charIndex === currentRole.length) {
            delay = 1900;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 320;
        }

        setTimeout(tick, delay);
    }

    setTimeout(tick, 1500);
}

/* =====================================================
   THEME MANAGER
   ===================================================== */
function initThemeManager() {
    const themeBtn = document.getElementById("themeBtn");
    if (!themeBtn) return;

    const applyTheme = (mode) => {
        const isDark = mode !== "light";
        document.body.classList.toggle("dark", isDark);
        themeBtn.innerHTML = isDark
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    };

    applyTheme(localStorage.getItem("theme") || "dark");

    themeBtn.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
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
            const isOpen = hamburgerBtn.classList.toggle("active");
            navLinks.classList.toggle("active", isOpen);
            hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        document.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navLinks.classList.remove("active");
                hamburgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    const sections = document.querySelectorAll("section[id]");
    if (sections.length === 0) return;

    const updateActiveLink = () => {
        const scrollY = window.pageYOffset;
        sections.forEach((sec) => {
            const top = sec.offsetTop - 140;
            const bottom = top + sec.offsetHeight;
            const id = sec.getAttribute("id");
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                link.classList.toggle("active", scrollY >= top && scrollY < bottom);
            }
        });
    };

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();
}

/* =====================================================
   MOUSE SPOTLIGHT & SUBTLE CARD TILT
   ===================================================== */
function initMouseEffects() {
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const mouseGlow = document.getElementById("mouseGlow");
    if (mouseGlow) {
        window.addEventListener("mousemove", (e) => {
            mouseGlow.style.setProperty("--mouse-x", `${e.clientX}px`);
            mouseGlow.style.setProperty("--mouse-y", `${e.clientY}px`);
        }, { passive: true });
    }

    document.querySelectorAll(".spotlight-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--spot-x", `${x}px`);
            card.style.setProperty("--spot-y", `${y}px`);

            if (card.classList.contains("project-card") || card.classList.contains("cert-card")) {
                const rotateY = ((x / rect.width) - 0.5) * 4;
                const rotateX = ((y / rect.height) - 0.5) * -4;
                card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            }
        });

        card.addEventListener("mouseleave", () => {
            if (card.classList.contains("project-card") || card.classList.contains("cert-card")) {
                card.style.transform = "";
            }
        });
    });
}

/* =====================================================
   SUBTLE CONSTELLATION AMBIENT CANVAS
   ===================================================== */
function initAmbientCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    let animationFrameId = null;
    const pointer = { x: null, y: null };

    const createNodes = () => {
        const count = window.innerWidth < 768 ? 22 : 42;
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.32,
            vy: (Math.random() - 0.5) * 0.32,
            radius: Math.random() * 1.4 + 0.8
        }));
    };

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        createNodes();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener("mouseleave", () => {
        pointer.x = null;
        pointer.y = null;
    });

    const draw = () => {
        ctx.clearRect(0, 0, width, height);
        const isDark = document.body.classList.contains("dark");
        const dotColor = isDark ? "rgba(129, 140, 248, 0.32)" : "rgba(79, 70, 229, 0.2)";
        const lineRgb = isDark ? "99, 102, 241" : "79, 70, 229";

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
            ctx.fillStyle = dotColor;
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const m = nodes[j];
                const dx = n.x - m.x;
                const dy = n.y - m.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 145) {
                    const alpha = (1 - dist / 145) * (isDark ? 0.14 : 0.08);
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(m.x, m.y);
                    ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            if (pointer.x !== null) {
                const pdx = n.x - pointer.x;
                const pdy = n.y - pointer.y;
                const pDist = Math.hypot(pdx, pdy);
                if (pDist < 170) {
                    const alpha = (1 - pDist / 170) * 0.22;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        animationFrameId = requestAnimationFrame(draw);
    };

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        } else if (!document.hidden && !animationFrameId) {
            draw();
        }
    });

    resize();
    draw();
}

/* =====================================================
   SCROLL REVEAL, STAGGER DELAYS & METRIC COUNT-UP
   ===================================================== */
function initScrollReveal() {
    document.querySelectorAll("section").forEach((section) => {
        section.querySelectorAll(".stagger-item").forEach((item, index) => {
            item.style.setProperty("--stagger-delay", `${Math.min(index * 75, 380)}ms`);
        });
    });

    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((el) => el.classList.add("revealed"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach((el) => observer.observe(el));

    // Animate hero metric counters on load
    document.querySelectorAll(".metric-value[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        if (Number.isNaN(target)) return;

        const duration = 900;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    });
}

/* =====================================================
   INTERACTIVE PROJECT CATEGORY FILTER
   ===================================================== */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll("#projectGrid .project-card");
    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            let visibleIndex = 0;
            projectCards.forEach((card) => {
                const matches = filter === "all" || card.dataset.category === filter;
                card.classList.remove("filter-enter");

                if (matches) {
                    card.classList.remove("is-hidden");
                    if (!prefersReducedMotion) {
                        card.style.animationDelay = `${Math.min(visibleIndex * 45, 270)}ms`;
                        void card.offsetWidth;
                        card.classList.add("filter-enter");
                    }
                    visibleIndex++;
                } else {
                    card.classList.add("is-hidden");
                }
            });
        });
    });
}

/* =====================================================
   COPY TO CLIPBOARD & TOAST NOTIFICATIONS
   ===================================================== */
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
    toast.classList.add("show");

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function initCopyTriggers() {
    document.querySelectorAll(".copy-trigger").forEach((trigger) => {
        trigger.addEventListener("click", async () => {
            const text = trigger.dataset.copy;
            if (!text) return;

            try {
                await navigator.clipboard.writeText(text);
                showToast(`Copied ${text} to clipboard`);
            } catch {
                showToast(`Contact: ${text}`);
            }
        });
    });
}

/* =====================================================
   SMOOTH ANCHOR SCROLL
   ===================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const hrefAttr = this.getAttribute("href");
            if (!hrefAttr || hrefAttr === "#") return;

            const target = document.querySelector(hrefAttr);
            if (!target) return;

            e.preventDefault();
            const headerOffset = 84;
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });
    });
}

/* =====================================================
   RECRUITER ASSISTANT CHATBOT
   ===================================================== */
function initChatbot() {
    const chatToggle = document.getElementById("chatToggle");
    const chatbot = document.getElementById("chatbot");
    const closeChat = document.getElementById("closeChat");
    const userInput = document.getElementById("userInput");

    if (chatToggle && chatbot) {
        chatToggle.addEventListener("click", () => {
            chatbot.style.display = "flex";
            chatToggle.style.display = "none";
            const chatBody = document.getElementById("chat-body");
            if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
        });
    }

    if (closeChat && chatbot) {
        closeChat.addEventListener("click", () => {
            chatbot.style.display = "none";
            if (chatToggle) chatToggle.style.display = "flex";
        });
    }

    if (userInput) {
        userInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
            }
        });
    }
}

window.sendSuggested = function (option) {
    const input = document.getElementById("userInput");
    if (input) {
        input.value = option;
        sendMessage();
    }
};

window.sendMessage = function () {
    const input = document.getElementById("userInput");
    const chat = document.getElementById("chat-body");
    if (!input || !chat) return;

    const originalMessage = input.value.trim();
    if (!originalMessage) return;

    const msg = originalMessage.toLowerCase();
    chat.innerHTML += `<div class="user">${originalMessage.replace(/</g, "&lt;")}</div>`;
    chat.scrollTop = chat.scrollHeight;
    input.value = "";

    const typingId = `typing-${Date.now()}`;
    chat.innerHTML += `
        <div class="bot typing-bubble" id="${typingId}">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
        </div>
    `;
    chat.scrollTop = chat.scrollHeight;

    let reply = "";

    if (msg.includes("why") || msg.includes("hire") || msg.includes("avail") || msg.includes("join")) {
        reply = "Dhanush is available for immediate onboarding in Software Engineer, Full Stack, or Frontend roles! 🚀<br><br>" +
                "• <b>Education:</b> B.E. CSE (7.6 CGPA), Dr. Mahalingam College of Engineering &amp; Technology.<br>" +
                "• <b>Experience:</b> 3 internships (Infotact Solutions, Skilled Answer Info Solutions, Nandha Info Tech).<br>" +
                "• <b>Certified Stack:</b> Tap Academy Java Full Stack (Java, Spring Boot, React, MySQL) + AWS Cloud Foundations.<br>" +
                "• <b>Location:</b> Bangalore, India (open to relocate).";
    } else if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
        reply = "Hello! 👋 Welcome to Dhanush's portfolio. Ask me about his <b>skills</b>, <b>internships</b>, <b>Tap Academy certification</b>, <b>AI projects</b>, or <b>contact info</b>!";
    } else if (msg.includes("about") || msg.includes("profile") || msg.includes("dhanush")) {
        reply = "Dhanush Kumar M is a Computer Science &amp; Engineering graduate (7.6 CGPA) based in Bangalore, India. He specializes in React, Next.js, Java/Spring Boot, Node.js, and Generative AI (RAG) applications.";
    } else if (msg.includes("skill") || msg.includes("stack")) {
        reply = "• <b>Frontend:</b> React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS<br>" +
                "• <b>Backend &amp; DB:</b> Core Java, Spring Boot, Node.js, Express.js, MongoDB, MySQL<br>" +
                "• <b>AI &amp; Systems:</b> Generative AI / RAG, Python, AWS Cloud, Linux, Networking, Git/GitHub";
    } else if (msg.includes("project")) {
        reply = "His flagship builds include:<br><br>" +
                "1. <b>CareerBridge AI:</b> Next.js &amp; TypeScript placement prep platform.<br>" +
                "2. <b>OpsMind AI:</b> RAG-powered SOP search assistant (React + Python).<br>" +
                "3. <b>AdVantage Gen AI:</b> LLM marketing asset generator (React + Node.js).<br>" +
                "4. <b>Flood Monitoring &amp; Alert System:</b> IoT + Node.js + Twilio SMS/Email alert pipeline.<br><br>" +
                "Plus 9 full-stack &amp; UI engineering deployments on Vercel!";
    } else if (msg.includes("career") || msg.includes("bridge") || msg.includes("placement")) {
        reply = "<b>CareerBridge AI</b> is built with Next.js, React, TypeScript, and Tailwind CSS — offering company prep tracks, coding modules, readiness analytics, and mock interviews. Live: <a href='https://career-bridge-ai-chi.vercel.app/' target='_blank' style='color:var(--primary);text-decoration:underline;'>career-bridge-ai-chi.vercel.app</a>";
    } else if (msg.includes("opsmind")) {
        reply = "<b>OpsMind AI</b> uses Retrieval-Augmented Generation (RAG) with React and Python to search corporate SOP documents and return contextual answers.";
    } else if (msg.includes("internship") || msg.includes("experience") || msg.includes("work")) {
        reply = "Dhanush has completed 3 internships:<br><br>" +
                "• <b>Infotact Solutions:</b> Full Stack Development Intern (React, Node.js, Express, MongoDB, REST APIs)<br>" +
                "• <b>Skilled Answer Info Solutions:</b> Web Development Intern (Frontend/Backend &amp; debugging)<br>" +
                "• <b>Nandha Info Tech:</b> Full Stack Developer Intern (React, Node.js, Express, Git workflows)";
    } else if (msg.includes("cert") || msg.includes("tap")) {
        reply = "Dhanush holds 5 verified certifications, highlighted by:<br><br>" +
                "• <b>Java Full Stack Web Development (Tap Academy):</b> Core Java, Spring Boot, React &amp; MySQL — <a href='https://drive.google.com/file/d/1WZUZkMYXgCLsKNx-cZXtzEaDr3dNQtiX/view?usp=drive_link' target='_blank' style='color:var(--primary);text-decoration:underline;'>View Certificate</a><br>" +
                "• <b>AWS Cloud Foundations</b>, <b>IoT Certificate</b>, <b>Internship</b> &amp; <b>Training</b> certificates.";
    } else if (msg.includes("resume") || msg.includes("cv")) {
        reply = "You can open or download his resume directly here: <a href='./Dhanush_Resume.pdf' target='_blank' style='color:var(--primary);text-decoration:underline;'>Dhanush_Resume.pdf</a>.";
    } else if (msg.includes("contact") || msg.includes("email") || msg.includes("phone") || msg.includes("reach")) {
        reply = "You can reach Dhanush directly:<br><br>" +
                "• 📧 <b>Email:</b> <a href='mailto:kumardhanush6494@gmail.com' style='color:var(--primary);'>kumardhanush6494@gmail.com</a><br>" +
                "• 📱 <b>Phone:</b> <a href='tel:+918637431104' style='color:var(--primary);'>+91 86374 31104</a><br>" +
                "• 💼 <b>LinkedIn:</b> <a href='https://www.linkedin.com/in/dhanush-kumar-m-b19877295' target='_blank' style='color:var(--primary);'>Connect on LinkedIn</a>";
    } else {
        reply = "I can share details on Dhanush's <b>skills</b>, <b>experience</b>, <b>projects</b>, <b>Tap Academy certification</b>, <b>resume</b>, or <b>contact details</b>. Try clicking one of the quick chips below!";
    }

    const delay = Math.min(600 + msg.length * 8, 1200);
    setTimeout(() => {
        const indicator = document.getElementById(typingId);
        if (indicator) indicator.remove();
        chat.innerHTML += `<div class="bot">${reply}</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, delay);
};

/* =====================================================
   CONTACT FORM HANDLER
   ===================================================== */
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = this.querySelector(".send-btn");
        const btnText = submitBtn.querySelector("span");
        const btnIcon = submitBtn.querySelector("i");

        const name = document.getElementById("formName").value;
        const email = document.getElementById("formEmail").value;
        const subject = document.getElementById("formSubject").value;
        const message = document.getElementById("formMessage").value;
        const selectedMethod = this.querySelector('input[name="contactMethod"]:checked').value;

        let redirectUrl = "";

        if (selectedMethod === "whatsapp") {
            const waMessage = `Hi Dhanush, my name is ${name} (Email: ${email}).\n\nSubject: ${subject}\n\nMessage: ${message}`;
            redirectUrl = `https://wa.me/918637431104?text=${encodeURIComponent(waMessage)}`;
        } else if (selectedMethod === "email") {
            const emailSubject = `Portfolio Contact: ${subject}`;
            const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
            redirectUrl = `mailto:kumardhanush6494@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        } else if (selectedMethod === "linkedin") {
            const copyText = `Hi Dhanush, my name is ${name}.\n\nSubject: ${subject}\n\nMessage: ${message}`;
            navigator.clipboard?.writeText(copyText)
                .then(() => showToast("Message copied! Opening LinkedIn profile..."))
                .catch(() => showToast("Opening LinkedIn profile..."));
            redirectUrl = "https://www.linkedin.com/in/dhanush-kumar-m-b19877295";
        }

        submitBtn.disabled = true;
        btnText.textContent = "Connecting...";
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
        }, 700);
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

        modalTitle.textContent = `${projectTitle} — Documentation`;
        modalBody.innerHTML = `<div style="text-align: center; padding: 40px;"><i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--primary);"></i><p style="margin-top: 15px; color: var(--text-secondary);">Loading documentation...</p></div>`;

        modal.style.display = "block";
        setTimeout(() => modal.classList.add("active"), 10);

        try {
            const response = await fetch(`readmes/${project}.md`);
            if (!response.ok) throw new Error("Failed to load README");
            const markdown = await response.text();

            if (typeof marked !== "undefined" && marked.parse) {
                modalBody.innerHTML = marked.parse(markdown);
            } else {
                modalBody.innerHTML = `<pre style="white-space: pre-wrap;">${markdown}</pre>`;
            }
        } catch {
            const githubLink = projectCard ? projectCard.querySelector(".project-links a").href : "https://github.com/Dhanush-kumar-m";
            modalBody.innerHTML = `<p style="color: var(--text-secondary); text-align: center; padding: 20px;">Could not load documentation preview. View it on <a href="${githubLink}" target="_blank" style="color: var(--primary); text-decoration: underline;">GitHub</a>.</p>`;
        }
    });

    const closeModal = () => {
        modal.classList.remove("active");
        setTimeout(() => {
            modal.style.display = "none";
        }, 250);
    };

    closeBtn.addEventListener("click", closeModal);
    window.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
    });
}
