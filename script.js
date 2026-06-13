document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Icons
    lucide.createIcons();

    // 1. Mouse Spotlight Glow Effects for Premium Cards
    function setupSpotlightEffect() {
        const cards = document.querySelectorAll('.premium-card, .project-card-new, .experiment-card-new');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    // 2. Interactive SaaS Dashboard Simulator
    window.switchDashboardTab = function(tabName) {
        // Toggle tabs
        const tabs = document.querySelectorAll('.dashboard-tab');
        tabs.forEach(tab => {
            tab.classList.remove('active');
            // Reset icons color inside other tabs
            const icon = tab.querySelector('i');
            if (icon) icon.style.color = '';
        });

        const activeTab = document.getElementById(`tab-${tabName}`);
        if (activeTab) {
            activeTab.classList.add('active');
            const icon = activeTab.querySelector('i');
            if (icon) icon.style.color = 'var(--accent)';
        }

        // Toggle panes
        const panes = document.querySelectorAll('.dashboard-pane');
        panes.forEach(pane => {
            pane.classList.remove('active');
        });

        const activePane = document.getElementById(`pane-${tabName}`);
        if (activePane) {
            activePane.classList.add('active');
        }

        // Run gauge animations if Lighthouse tab is clicked
        if (tabName === 'lh') {
            animateLighthouseGauges();
        }
    };

    function animateLighthouseGauges() {
        const progressCircles = document.querySelectorAll('.lh-progress');
        progressCircles.forEach(circle => {
            // Reset stroke
            circle.style.transition = 'none';
            circle.style.strokeDashoffset = '188';
            
            // Trigger reflow
            circle.getBoundingClientRect();
            
            // Animate progress smoothly
            circle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
            circle.style.strokeDashoffset = '0'; // 100 score means complete path
        });
    }

    // 3. Navbar Scroll Behavior
    function setupNavbarScroll() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        const handleScroll = () => {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            updateActiveNavLink();
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check
    }

    // Highlight active section link in navigation
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

            if (navLink) {
                if (scrollPosition >= top && scrollPosition < top + height) {
                    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active-link'));
                    navLink.classList.add('active-link');
                } else if (scrollPosition < 300) {
                    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active-link'));
                    const homeLink = document.querySelector('.nav-link[href="#hero"]');
                    if (homeLink) homeLink.classList.add('active-link');
                }
            }
        });
    }

    // 4. Smooth Scrolling for Navigation
    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    // Collapse mobile menu if open
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                        if (bsCollapse) bsCollapse.hide();
                    }

                    window.scrollTo({
                        top: targetElement.offsetTop - 85,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // 5. Intersection Observer Reveal Animations
    function setupRevealAnimations() {
        const revealElements = document.querySelectorAll('.section-reveal, .reveal-up');
        const observerOptions = {
            root: null,
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px'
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

    // 6. Direct WhatsApp Lead Form Submission
    function setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const contactInfo = document.getElementById('contact-info').value;
                const description = document.getElementById('description').value;
                
                const phoneNumber = "919884708677";
                
                // Construct structured message for recruiters
                const message = `*Portfolio React Inquiry*%0A` +
                                `*Name:* ${name}%0A` +
                                `*Contact:* ${contactInfo}%0A` +
                                `*Context:* ${description}`;
                
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
                window.open(whatsappUrl, '_blank');
            });
        }
    }

    // 7. Premium Project Image Zoom Lightbox
    function setupLightboxModal() {
        const modal = document.getElementById('img-modal');
        if (!modal) return;

        const modalImg = modal.querySelector('img');

        // Capture all project and experiment image click triggers
        document.body.addEventListener('click', (e) => {
            if (e.target.classList.contains('project-img-new') || e.target.classList.contains('project-image-img')) {
                const src = e.target.getAttribute('src');
                if (src) {
                    modalImg.src = src;
                    modal.style.display = 'flex';
                    // Force reflow for fade in
                    modal.getBoundingClientRect();
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            }
        });

        // Close when clicking modal overlay
        modal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => {
                if (!modal.classList.contains('active')) {
                    modal.style.display = 'none';
                    modalImg.src = '';
                }
            }, 300);
        });

        // Close when pressing Escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.click();
            }
        });
    }

    // 8. GitHub Contribution Calendar Simulator
    function setupGitHubHeatmap() {
        const container = document.querySelector('.git-heatmap');
        if (!container) return;
        const totalCells = 224; // 32 weeks * 7 days
        const shades = [
            'rgba(255, 255, 255, 0.03)',
            'rgba(255, 255, 255, 0.03)',
            'rgba(255, 255, 255, 0.03)',
            'rgba(255, 255, 255, 0.03)',
            '#0e4429', // Level 1 green
            '#0e4429',
            '#006d32', // Level 2 green
            '#006d32',
            '#26a641', // Level 3 green
            '#39d353'  // Level 4 green
        ];
        
        for (let i = 0; i < totalCells; i++) {
            const cell = document.createElement('div');
            cell.style.width = '10px';
            cell.style.height = '10px';
            cell.style.borderRadius = '2px';
            const shade = shades[Math.floor(Math.random() * shades.length)];
            cell.style.background = shade;
            if (shade !== 'rgba(255, 255, 255, 0.03)') {
                cell.style.border = '1px solid rgba(255, 255, 255, 0.05)';
            } else {
                cell.style.border = '1px solid rgba(255, 255, 255, 0.02)';
            }
            container.appendChild(cell);
        }
    }

    // Initialize scripts
    setupSpotlightEffect();
    setupNavbarScroll();
    setupSmoothScroll();
    setupRevealAnimations();
    setupContactForm();
    setupLightboxModal();
    setupGitHubHeatmap();
});
