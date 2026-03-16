document.addEventListener('DOMContentLoaded', () => {
    // Component Loading Utility
    async function loadComponent(id, file) {
        try {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const html = await response.text();
            document.getElementById(id).innerHTML = html;
        } catch (error) {
            console.error(`Failed to load component ${id}:`, error);
        }
    }

    // Initialize Application
    async function init() {
        // Load all components
        await Promise.all([
            loadComponent('navbar-placeholder', 'app/navbar.html'),
            loadComponent('hero-placeholder', 'app/hero.html'),
            loadComponent('work-placeholder', 'app/work.html'),
            loadComponent('experiments-placeholder', 'app/experiments.html'),
            loadComponent('profile-placeholder', 'app/profile.html'),
            loadComponent('contact-placeholder', 'app/contact.html'),
            loadComponent('footer-placeholder', 'app/footer.html')
        ]);

        // After components are loaded, initialize interactivity
        lucide.createIcons();
        setupNavbarScroll();
        setupRevealAnimations();
        setupSmoothScroll();
        setupContactForm();
        setupImageModal();
    }

    // --- Component Initialization Functions ---

    function setupImageModal() {
        // Create modal element if it doesn't exist
        let modal = document.getElementById('img-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'img-modal';
            modal.innerHTML = '<img src="" alt="Full view">';
            document.body.appendChild(modal);
        }

        const modalImg = modal.querySelector('img');

        // Add click listener to all project images
        // Use event delegation for dynamically loaded components
        document.body.addEventListener('click', (e) => {
            if (e.target.classList.contains('project-image-img')) {
                const src = e.target.getAttribute('src');
                modalImg.src = src;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            }
        });

        // Close modal on click
        modal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
            // Small timeout to clear src after fade out
            setTimeout(() => {
                if (!modal.classList.contains('active')) modalImg.src = '';
            }, 300);
        });

        // Close on Escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.click();
            }
        });
    }

    function setupNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    function setupRevealAnimations() {
        const revealElements = document.querySelectorAll('.section-reveal');
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => observer.observe(el));
    }

    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    function setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const contactInfo = document.getElementById('contact-info').value;
                const description = document.getElementById('description').value;
                
                const phoneNumber = "919884708677";
                const message = `*New Inquiry from Portfolio*%0A%0A*Name:* ${name}%0A*Contact:* ${contactInfo}%0A*Description:* ${description}`;
                
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
                
                window.open(whatsappUrl, '_blank');
            });
        }
    }

    // Start initialization
    init();
});
