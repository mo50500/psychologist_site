// Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate the header height to offset the scroll position
                const headerOffset = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
    
    // Sticky header on scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    let ticking = false;
    
    // Add shadow and transform on scroll with requestAnimationFrame for better performance
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // Add shadow and blur effect when scrolled
                if (scrollTop > 10) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                
                // Hide header on scroll down, show on scroll up
                if (scrollTop > lastScrollTop && scrollTop > 100) {
                    // Scrolling down - hide header
                    if (window.innerWidth > 768) { // Only on desktop
                        header.style.transform = 'translateY(-100%)';
                    }
                } else {
                    // Scrolling up - show header
                    header.style.transform = 'translateY(0)';
                }
                
                lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Show header when mouse is near the top of the page
    document.addEventListener('mousemove', function(e) {
        if (e.clientY < 100) {
            header.style.transform = 'translateY(0)';
        }
    });
    
    // Show header when clicking on menu items (for mobile)
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', function() {
            header.style.transform = 'translateY(0)';
        });
    });
    
    // Mobile menu functionality
    const mobileMenuButton = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    
    if (mobileMenuButton && nav) {
        // Toggle mobile menu function
        function toggleMobileMenu() {
            const isOpen = !nav.classList.contains('active');
            
            // Toggle menu and overlay
            nav.classList.toggle('active', isOpen);
            overlay.classList.toggle('active', isOpen);
            mobileMenuButton.classList.toggle('hamburger--active', isOpen);
            mobileMenuButton.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        }
        
        // Event listeners
        mobileMenuButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking on overlay or links
        overlay.addEventListener('click', toggleMobileMenu);
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', toggleMobileMenu);
        });
        
        // Close menu on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    }
    
    // Initialize Slick slider for reviews if it exists
    if (typeof $ !== 'undefined' && typeof $.fn.slick === 'function') {
        $('.reviews-slider').slick({
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            adaptiveHeight: true,
            autoplay: true,
            autoplaySpeed: 5000,
            pauseOnHover: true,
            arrows: false
        });
    }
    
    // Add active class to current section in navigation with debounce
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        let current = '';
        const headerHeight = document.querySelector('.header').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 20;
            const sectionHeight = section.offsetHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = `#${section.getAttribute('id')}`;
            }
        });
        
        document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
                // Ensure the active link is visible in the nav
                if (window.innerWidth <= 768) {
                    link.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Run once on load
    
    // Lazy loading for images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support loading="lazy"
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
});

// Toggle mobile menu
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    const button = document.querySelector('.mobile-menu-toggle');
    
    if (nav && button) {
        nav.classList.toggle('active');
        button.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Toggle between menu and close icon
        if (button.classList.contains('active')) {
            button.innerHTML = '&times;';
            button.setAttribute('aria-expanded', 'true');
        } else {
            button.innerHTML = '☰';
            button.setAttribute('aria-expanded', 'false');
        }
    }
}

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}
