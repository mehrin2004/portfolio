/**
 * MEHRIN KADHIJA S — EDITORIAL UI/UX PORTFOLIO INTERACTIONS
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Light / Dark Theme Toggle ---
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('portfolio-theme');

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
        }
    }

    if (savedTheme === 'dark' || savedTheme === 'light') {
        applyTheme(savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem('portfolio-theme', next);
        });
    }

    // --- 2. Mobile Navigation Drawer ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMenu() {
        if (!navMenu || !menuToggle) return;
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = menuToggle.querySelector('i');
            if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        navLinks.forEach(link => link.addEventListener('click', closeMenu));
    }

    // --- 3. Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');

    function highlightNavOnScroll() {
        const scrollY = window.scrollY;
        sections.forEach(section => {
            const top = section.offsetTop - 130;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < bottom);
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
    highlightNavOnScroll();

    // --- 4. Scroll Reveal Animations ---
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // --- 5. Interactive 5-Stage Design Process Tabs ---
    const processData = [
        {
            counter: 'STAGE 01 / 05',
            title: 'Empathize & Discover',
            desc: 'Understanding user goals, friction points, and domain context through competitor audits, heuristic reviews, and focused user interviews before sketching a single screen.',
            deliverables: ['Competitor Benchmarking', 'Empathy Mapping', 'User Personas', 'Pain-Point Audit']
        },
        {
            counter: 'STAGE 02 / 05',
            title: 'Define & Structure',
            desc: 'Synthesizing research findings into clear problem statements, streamlined user journeys, and logical information architecture so every screen serves a specific task.',
            deliverables: ['Problem Statements', 'Information Architecture', 'User Journey Maps', 'Task Flows']
        },
        {
            counter: 'STAGE 03 / 05',
            title: 'Ideate & Wireframe',
            desc: 'Exploring multiple layout directions through rapid low-fidelity sketches and wireframes in Figma to validate hierarchy and navigation early.',
            deliverables: ['Paper Sketches', 'Low-Fi Wireframes', 'Navigation Flows', 'Early Concept Review']
        },
        {
            counter: 'STAGE 04 / 05',
            title: 'Craft UI & Systems',
            desc: 'Building high-fidelity screens with intentional typography, 8pt spacing consistency, reusable component states, and accessible color contrast.',
            deliverables: ['High-Fidelity Screens', 'Component Library', 'Design Tokens', 'Interactive Prototypes']
        },
        {
            counter: 'STAGE 05 / 05',
            title: 'Build, Test & Refine',
            desc: 'Validating usability across desktop and mobile viewports and translating designs cleanly into semantic HTML, CSS, JavaScript, and backend-ready views.',
            deliverables: ['Usability Feedback', 'WCAG Contrast Check', 'HTML/CSS/JS Implementation', 'Developer Handoff']
        }
    ];

    const processTabs = document.querySelectorAll('.process-tab');
    const stageCounter = document.getElementById('stage-counter');
    const stageTitle = document.getElementById('stage-title');
    const stageDesc = document.getElementById('stage-desc');
    const stageDeliverables = document.getElementById('stage-deliverables');

    processTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const idx = Number(tab.getAttribute('data-step'));
            const item = processData[idx];
            if (!item) return;

            processTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            if (stageCounter) stageCounter.textContent = item.counter;
            if (stageTitle) stageTitle.textContent = item.title;
            if (stageDesc) stageDesc.textContent = item.desc;
            if (stageDeliverables) {
                stageDeliverables.innerHTML = item.deliverables
                    .map(d => `<li>${escapeHtml(d)}</li>`)
                    .join('');
            }
        });
    });

    // --- 6. Project Category Filtering ---
    const filterButtons = document.querySelectorAll('.filter-pill');
    const projectRows = document.querySelectorAll('.project-row');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectRows.forEach(row => {
                const match = filter === 'all' || row.getAttribute('data-category') === filter;
                if (match) {
                    row.style.display = 'grid';
                    requestAnimationFrame(() => {
                        row.style.opacity = '1';
                        row.style.transform = 'translateY(0)';
                    });
                } else {
                    row.style.opacity = '0';
                    row.style.transform = 'translateY(12px)';
                    setTimeout(() => {
                        if (row.style.opacity === '0') {
                            row.style.display = 'none';
                        }
                    }, 220);
                }
            });
        });
    });

    // --- 7. Case Study Modals ---
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeBtns = document.querySelectorAll('[data-close]');
    const backdrops = document.querySelectorAll('.modal-backdrop');

    function closeAllModals() {
        backdrops.forEach(b => b.classList.remove('active'));
        document.body.style.overflow = '';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const target = document.getElementById(modalId);
            if (target) {
                target.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeBtns.forEach(btn => btn.addEventListener('click', closeAllModals));

    backdrops.forEach(backdrop => {
        backdrop.addEventListener('click', e => {
            if (e.target === backdrop) closeAllModals();
        });
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeAllModals();
    });

    // --- 8. Copy Email & Toast Notification ---
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = 'mehrin2004@gmail.com';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email)
                    .then(() => showToast(`Copied: ${email}`))
                    .catch(() => showToast(`Email: ${email}`));
            } else {
                showToast(`Email: ${email}`);
            }
        });
    }

    // --- 9. Contact Form Handler ---
    const contactForm = document.getElementById('portfolio-contact-form');
    const statusMsg = document.getElementById('form-status-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            const name = document.getElementById('form-name')?.value.trim() || '';
            const email = document.getElementById('form-email')?.value.trim() || '';
            const subject = document.getElementById('form-subject')?.value.trim() || '';
            const message = document.getElementById('form-message')?.value.trim() || '';

            if (!name || !email || !message) {
                if (statusMsg) {
                    statusMsg.className = 'form-status error';
                    statusMsg.textContent = 'Please complete your name, email address, and message.';
                }
                return;
            }

            const mailtoUrl = `mailto:mehrin2004@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Mehrin,\n\n${message}\n\nFrom: ${name} (${email})`)}`;

            if (statusMsg) {
                statusMsg.className = 'form-status success';
                statusMsg.innerHTML = `
                    <span>Thanks, <strong>${escapeHtml(name)}</strong> — your message is ready to send.</span>
                    <a href="${mailtoUrl}" class="mailto-inline-btn">Open in Email App</a>
                `;
            }

            showToast('Inquiry prepared — click "Open in Email App" to send.');
            contactForm.reset();
        });
    }

    function escapeHtml(str) {
        return String(str).replace(/[&<>"'`=\/]/g, s => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
            '/': '&#x2F;',
            '`': '&#x60;',
            '=': '&#x3D;'
        })[s]);
    }

});
