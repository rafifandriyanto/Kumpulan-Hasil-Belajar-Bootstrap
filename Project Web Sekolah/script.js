document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // 1. Floating Navbar Scroll Effect
    // ==========================================
    const navbar = document.querySelector('.navbar-floating');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close mobile nav when clicking a link
    const navLinks = document.querySelectorAll('.navbar-floating .nav-link, .navbar-floating .btn-nav');
    const navCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // ==========================================
    // 2. Hero Background Slideshow
    // ==========================================
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 1) {
        setInterval(nextSlide, 6000);
    }

    // ==========================================
    // 3. Program Keahlian (Custom Timeline Tabs)
    // ==========================================
    const tabBtns = document.querySelectorAll('.timeline-tab-btn');
    const programCards = document.querySelectorAll('.program-tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            programCards.forEach(c => {
                c.classList.remove('active');
                c.style.display = 'none';
            });

            this.classList.add('active');

            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.style.display = 'block';
                void targetContent.offsetWidth;
                targetContent.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. Scroll Reveal Animation (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 5. Statistics Counter Animation
    // ==========================================
    const counterElements = document.querySelectorAll('.counter-value');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'), 10);
                const duration = 1200;
                let currentCount = 0;
                const increment = Math.max(1, Math.ceil(target / 40));
                const stepTime = Math.max(20, Math.floor(duration / (target / increment)));

                const counterInterval = setInterval(() => {
                    currentCount += increment;
                    if (currentCount >= target) {
                        entry.target.textContent = target + "+";
                        clearInterval(counterInterval);
                    } else {
                        entry.target.textContent = currentCount + "+";
                    }
                }, stepTime);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counterElements.forEach(el => {
        counterObserver.observe(el);
    });

    // ==========================================
    // 6. Contact Form Confirmation
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;

            if (name && email && message) {
                alert(`Terima kasih ${name}, pesan Anda telah terkirim! Tim kami akan segera menghubungi Anda.`);
                contactForm.reset();
            }
        });
    }
});