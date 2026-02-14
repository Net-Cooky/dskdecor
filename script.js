// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Top Navigation Active State
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 200;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Navbar scroll effect
const topNav = document.querySelector('.top-nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        topNav.style.boxShadow = '0 4px 20px rgba(58, 54, 50, 0.08)';
    } else {
        topNav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Horizontal scroll for collections
const collectionsScroll = document.querySelector('.collections-scroll');

if (collectionsScroll) {
    let isDown = false;
    let startX;
    let scrollLeft;
    let isDragging = false;

    // Mouse drag for desktop only
    collectionsScroll.addEventListener('mousedown', (e) => {
        // Only enable drag on desktop (not on touch devices)
        if ('ontouchstart' in window) return;
        
        isDown = true;
        isDragging = false;
        collectionsScroll.style.cursor = 'grabbing';
        collectionsScroll.style.userSelect = 'none';
        startX = e.pageX - collectionsScroll.offsetLeft;
        scrollLeft = collectionsScroll.scrollLeft;
    });

    collectionsScroll.addEventListener('mouseleave', () => {
        isDown = false;
        collectionsScroll.style.cursor = 'grab';
        collectionsScroll.style.userSelect = '';
    });

    collectionsScroll.addEventListener('mouseup', () => {
        isDown = false;
        collectionsScroll.style.cursor = 'grab';
        collectionsScroll.style.userSelect = '';
        
        // Prevent click events if we were dragging
        setTimeout(() => {
            isDragging = false;
        }, 10);
    });

    collectionsScroll.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        isDragging = true;
        const x = e.pageX - collectionsScroll.offsetLeft;
        const walk = (x - startX) * 1.5;
        collectionsScroll.scrollLeft = scrollLeft - walk;
    });

    // Prevent click on collection items when dragging
    const collectionItems = collectionsScroll.querySelectorAll('.collection-item');
    collectionItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
            }
        });
    });

    // Touch devices use native scroll - no custom handlers needed
    // The CSS already handles smooth scrolling with scroll-snap
}

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalHTML = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.6';
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = '<span>Message Sent ✓</span>';
            submitBtn.style.background = 'var(--sage)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
                contactForm.reset();
            }, 3000);
        }, 1500);
        
        // In production, send to backend:
        // const formData = new FormData(contactForm);
        // fetch('/api/contact', {
        //     method: 'POST',
        //     body: formData
        // }).then(response => response.json())
        //   .then(data => console.log(data));
    });
}

// Marquee pause on hover
const marquee = document.querySelector('.marquee-content');
if (marquee) {
    marquee.addEventListener('mouseenter', () => {
        marquee.style.animationPlayState = 'paused';
    });
    
    marquee.addEventListener('mouseleave', () => {
        marquee.style.animationPlayState = 'running';
    });
}

// Smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Console message
console.log('%c✨ DSK DECOR', 'font-size: 32px; font-weight: bold; color: #B8927D; font-family: Playfair Display, serif;');
console.log('%cHandcrafted with precision in Noida, India 🇮🇳', 'font-size: 14px; color: #8B7355;');
console.log('%cServing UK, European, USA & Gulf Markets', 'font-size: 12px; color: #A8B5A0;');
