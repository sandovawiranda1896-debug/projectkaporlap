'use strict';

// ============================================================
// DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', function () {

    // ============================================================
    // 1. NAVBAR STICKY (Scroll Effect)
    // ============================================================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    // ============================================================
    // 2. MOBILE MENU TOGGLE
    // ============================================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !hamburger.contains(e.target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // ============================================================
    // 3. SMOOTH SCROLLING
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================================
    // 4. FAQ ACCORDION
    // ============================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            faqItems.forEach(function (other) {
                other.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ============================================================
    // 5. TESTIMONIAL CAROUSEL
    // ============================================================
    const track = document.getElementById('testimonialTrack');
    const cards = track.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('#testiDots .dot');
    const prevBtn = document.getElementById('prevTesti');
    const nextBtn = document.getElementById('nextTesti');

    let currentIndex = 0;
    const totalSlides = cards.length;
    let autoSlideInterval;

    function showSlide(index) {
        cards.forEach(function (card, i) {
            card.classList.remove('active');
            dots[i].classList.remove('active');
        });

        cards[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        var next = (currentIndex + 1) % totalSlides;
        showSlide(next);
    }

    function prevSlide() {
        var prev = (currentIndex - 1 + totalSlides) % totalSlides;
        showSlide(prev);
    }

    nextBtn.addEventListener('click', function () {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', function () {
        prevSlide();
        resetAutoSlide();
    });

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            var index = parseInt(this.getAttribute('data-index'));
            showSlide(index);
            resetAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    showSlide(0);
    startAutoSlide();

    track.addEventListener('mouseenter', function () {
        clearInterval(autoSlideInterval);
    });

    track.addEventListener('mouseleave', function () {
        startAutoSlide();
    });

    // ============================================================
    // 6. FORM VALIDATION
    // ============================================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            resetErrors();

            const name = nameInput.value.trim();
            if (name === '') {
                showError(nameInput, nameError, 'Nama lengkap wajib diisi.');
                isValid = false;
            } else if (name.length < 3) {
                showError(nameInput, nameError, 'Nama minimal 3 karakter.');
                isValid = false;
            }

            const email = emailInput.value.trim();
            if (email === '') {
                showError(emailInput, emailError, 'Email wajib diisi.');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError(emailInput, emailError, 'Masukkan alamat email yang valid.');
                isValid = false;
            }

            const message = messageInput.value.trim();
            if (message === '') {
                showError(messageInput, messageError, 'Pesan wajib diisi.');
                isValid = false;
            } else if (message.length < 10) {
                showError(messageInput, messageError, 'Pesan minimal 10 karakter.');
                isValid = false;
            }

            if (isValid) {
                showSuccessMessage();
            }
        });

        function showError(input, errorEl, message) {
            input.parentElement.classList.add('error');
            errorEl.textContent = message;
        }

        function resetErrors() {
            document.querySelectorAll('.form-group').forEach(function (group) {
                group.classList.remove('error');
            });
            document.querySelectorAll('.form-error').forEach(function (el) {
                el.textContent = '';
            });
        }

        function isValidEmail(email) {
            var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function showSuccessMessage() {
            var formHtml = contactForm.innerHTML;
            contactForm.innerHTML =
                '<div class="form-success">' +
                    '<i class="fas fa-check-circle"></i>' +
                    '<h3>Pesan Berhasil Dikirim!</h3>' +
                    '<p>Terima kasih, kami akan menghubungi Anda segera.</p>' +
                '</div>';
            setTimeout(function () {
                contactForm.reset();
                contactForm.innerHTML = formHtml;
            }, 4000);
        }

        nameInput.addEventListener('input', function () {
            this.parentElement.classList.remove('error');
            nameError.textContent = '';
        });

        emailInput.addEventListener('input', function () {
            this.parentElement.classList.remove('error');
            emailError.textContent = '';
        });

        messageInput.addEventListener('input', function () {
            this.parentElement.classList.remove('error');
            messageError.textContent = '';
        });
    }

    // ============================================================
    // 7. SCROLL ANIMATIONS (Intersection Observer)
    // ============================================================
    const animateElements = document.querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        animateElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        animateElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // ============================================================
    // 8. COUNTER ANIMATION (Hero Stats)
    // ============================================================
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    function animateCounter(element) {
        var target = parseInt(element.getAttribute('data-count'));
        var current = 0;
        var increment = Math.ceil(target / 60);
        var timer = setInterval(function () {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = current;
        }, 33);
    }

    if ('IntersectionObserver' in window) {
        var counterObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        statNumbers.forEach(function (num) {
            counterObserver.observe(num);
        });
    } else {
        statNumbers.forEach(function (num) {
            animateCounter(num);
        });
    }

    // ============================================================
    // 9. BACK TO TOP BUTTON
    // ============================================================
    backToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
