// ==========================================
// GSAP & ScrollTrigger Setup
// ==========================================
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DOM Content Loaded
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Swiper
    const swiper = new Swiper('.product-swiper', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        effect: 'slide',
        speed: 800,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
    
    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ==========================================
    // Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // ==========================================
    // Scroll Progress Bar
    // ==========================================
    const navProgress = document.querySelector('.nav-progress');
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        navProgress.style.width = scrolled + '%';
    });
    
    // ==========================================
    // Active Nav Link on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // ==========================================
    // Back to Top Button
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ==========================================
    // GSAP Hero Animations
    // ==========================================
    gsap.from('.product-showcase', {
        duration: 1,
        opacity: 0,
        x: -50,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top 80%',
        }
    });
    
    gsap.from('.product-details > *', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.product-details',
            start: 'top 80%',
        }
    });
    
    // ==========================================
    // Benefit Cards Stagger Animation
    // ==========================================
    gsap.from('.benefit-card', {
        duration: 0.8,
        opacity: 0,
        y: 50,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.benefits-grid',
            start: 'top 80%',
        }
    });
    
    // ==========================================
    // Product Description Animation
    // ==========================================
    gsap.from('.description-content', {
        duration: 1,
        opacity: 0,
        y: 40,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.product-description',
            start: 'top 75%',
        }
    });
    
    gsap.from('.features-list li', {
        duration: 0.6,
        opacity: 0,
        x: -30,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.features-list',
            start: 'top 80%',
        }
    });
    
    // ==========================================
    // Reviews Section Animation
    // ==========================================
    gsap.from('.review-image-wrapper', {
        duration: 1,
        opacity: 0,
        x: -50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.reviews-container',
            start: 'top 75%',
        }
    });
    
    gsap.from('.review-cta-box', {
        duration: 1,
        opacity: 0,
        x: 50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.reviews-container',
            start: 'top 75%',
        }
    });
    
    gsap.from('.stat', {
        duration: 0.8,
        opacity: 0,
        y: 20,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.stats-container',
            start: 'top 85%',
        }
    });
    
    // Animate stat numbers
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString() + (element.dataset.suffix || '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    // ==========================================
    // Footer Animation
    // ==========================================
    gsap.from('.footer-column', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 85%',
        }
    });
    
    // ==========================================
    // Intersection Observer for Additional Animations
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate stats when visible
                if (entry.target.classList.contains('stat-number')) {
                    const text = entry.target.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    if (!isNaN(number)) {
                        entry.target.dataset.suffix = text.replace(/[0-9]/g, '');
                        animateValue(entry.target, 0, number, 2000);
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animations
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
    
    // Observe stat numbers
    document.querySelectorAll('.stat-number').forEach(el => {
        observer.observe(el);
    });
    
    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ==========================================
    // Parallax Effect for Hero Background
    // ==========================================
    gsap.to('.hero-bg-overlay', {
        backgroundPosition: '50% 100px',
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // ==========================================
    // Button Ripple Effect
    // ==========================================
    document.querySelectorAll('.cta-primary, .nav-cta').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // ==========================================
    // Card Tilt Effect on Hover
    // ==========================================
    document.querySelectorAll('.benefit-card').forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // ==========================================
    // Loading Animation for Images
    // ==========================================
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // ==========================================
    // Cursor Follow Effect for CTA Buttons
    // ==========================================
    document.querySelectorAll('.cta-primary').forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--mouse-x', x + 'px');
            this.style.setProperty('--mouse-y', y + 'px');
        });
    });
    
    // ==========================================
    // Performance Optimization
    // ==========================================
    // Lazy load sections
    if ('IntersectionObserver' in window) {
        const lazyLoadObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                }
            });
        });
        
        document.querySelectorAll('section').forEach(section => {
            lazyLoadObserver.observe(section);
        });
    }
    
    // ==========================================
    // Console Welcome Message
    // ==========================================
    console.log('%c🚀 Formula188cm - Professional Height Growth Supplement', 
        'font-size: 16px; font-weight: bold; color: #000; background: #fff; padding: 10px; border-radius: 5px;');
    console.log('%cWebsite powered by professional animations and modern design', 
        'font-size: 12px; color: #666;');
    
});

// ==========================================
// Page Load Performance
// ==========================================
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Hide loading overlay if exists
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 300);
        }, 500);
    }
});

// ==========================================
// Prevent default behavior for disabled links
// ==========================================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', e => e.preventDefault());
});
