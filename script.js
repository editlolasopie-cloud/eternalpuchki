// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
    
    function initApp() {
        // Hide loading screen after page loads
        setTimeout(() => {
            const loadingScreen = document.querySelector('.loading-screen');
            loadingScreen.classList.add('fade-out');
            
            // Remove from DOM after animation completes
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 1500);
        
        // Initialize navigation
        initNavigation();
        
        // Initialize video sections
        initVideoSections();
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Initialize smooth scrolling for anchor links
        initSmoothScrolling();
    }
    
    function initNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        // Toggle mobile navigation menu
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                
                // Animate the hamburger icon
                const lines = navToggle.querySelectorAll('.nav-toggle-line');
                if (navMenu.classList.contains('active')) {
                    lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    lines[1].style.opacity = '0';
                    lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    lines[0].style.transform = 'none';
                    lines[1].style.opacity = '1';
                    lines[2].style.transform = 'none';
                }
            });
        }
        
        // Close mobile menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                
                // Reset hamburger icon
                const lines = navToggle.querySelectorAll('.nav-toggle-line');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            });
        });
    }
    
    function initVideoSections() {
        // Get all video trigger buttons
        const triggerButtons = document.querySelectorAll('.trigger-btn');
        
        // Short love lines for each video
        const loveLines = [
            "You're my forever in a single heartbeat",
            "In your eyes, I found my home",
            "My soul recognized yours instantly",
            "You're my favorite dream come true",
            "Your love lights up my world",
            "With you, every moment is golden",
            "You're my always and forever",
            "My heart found its home in you",
            "You're my universe in human form",
            "Destiny brought me to you",
            "You make my soul feel complete",
            "Forever wouldn't be long enough",
            "You're my queen, my everything"
        ];
        
        triggerButtons.forEach((button, index) => {
            button.addEventListener('click', function() {
                const videoContainer = this.closest('.video-container');
                const videoPlayer = videoContainer.querySelector('.video-player');
                const loveMessage = videoContainer.querySelector('.love-message');
                const videoElement = videoContainer.querySelector('.love-video');
                const videoClose = videoContainer.querySelector('.video-close');
                const messageText = loveMessage.querySelector('.message-text');
                
                // Set the love line
                if (messageText && loveLines[index]) {
                    messageText.textContent = loveLines[index];
                }
                
                // Hide trigger button
                this.style.display = 'none';
                
                // Show and play video
                videoPlayer.classList.remove('hidden');
                videoPlayer.classList.add('active');
                
                // Play video after a short delay for smooth animation
                setTimeout(() => {
                    videoElement.play().catch(e => {
                        console.log("Autoplay prevented, user interaction required");
                    });
                }, 300);
                
                // Show love message after video starts playing
                videoElement.addEventListener('play', () => {
                    setTimeout(() => {
                        loveMessage.classList.remove('hidden');
                        loveMessage.classList.add('active');
                    }, 500);
                }, { once: true });
                
                // Handle video close button
                videoClose.addEventListener('click', () => {
                    videoElement.pause();
                    videoElement.currentTime = 0;
                    
                    videoPlayer.classList.remove('active');
                    loveMessage.classList.remove('active');
                    
                    // Wait for fade out then hide
                    setTimeout(() => {
                        videoPlayer.classList.add('hidden');
                        loveMessage.classList.add('hidden');
                        this.style.display = 'flex';
                    }, 300);
                });
            });
        });
    }
    
    function initScrollAnimations() {
        // Create an Intersection Observer to animate sections when they come into view
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, observerOptions);
        
        // Observe all video sections
        const videoSections = document.querySelectorAll('.video-section');
        videoSections.forEach(section => {
            observer.observe(section);
        });
    }
    
    function initSmoothScrolling() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // PWA enhancements
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
        });
    }
    
    // Prevent context menu on long press (for mobile app feel)
    document.addEventListener('contextmenu', (e) => {
        if (e.target.nodeName === 'VIDEO' || e.target.nodeName === 'IMG') {
            e.preventDefault();
        }
    });
    
    // Add golden touch effect to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});