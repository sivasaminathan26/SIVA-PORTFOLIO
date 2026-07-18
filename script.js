/**
 * Portfolio Interactive Logic and Visual Effects
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Menus & Smooth Scrolling
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Toggle hamburger mobile menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });

    // Smooth scroll for nav anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = navbar ? navbar.clientHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight + 10;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Active Scroll Spy and Sticky Navbar Styling
    const sections = document.querySelectorAll('section[id]');
    
    const onScroll = () => {
        const scrollPos = window.scrollY;
        
        // Sticky Navbar shadow on scroll
        if (navbar) {
            if (scrollPos > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        // Active Link Spy
        sections.forEach(section => {
            const sectionId = section.getAttribute('id');
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - (navbar ? navbar.clientHeight : 80) - 20;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', onScroll);
    onScroll(); // Run initially to check status on load

    // 3. Staggered Scroll-triggered Reveals
    const revealElements = document.querySelectorAll(
        '.project-card, .skill-category, .cert-card, .education-item, .achievement-item'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Apply a minor staggered styling delay
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // 4. Interactive Tech-Inspired Canvas Particle Network Background
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 120 };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor(x, y, dx, dy, size) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.size = size;
                this.baseSize = size;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(167, 139, 250, 0.2)';
                ctx.fill();
            }

            update() {
                // Keep inside canvas dimensions
                if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
                if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;

                this.x += this.dx;
                this.y += this.dy;

                // Mouse interaction / interactive repulsion
                if (mouse.x !== null && mouse.y !== null) {
                    let distanceX = mouse.x - this.x;
                    let distanceY = mouse.y - this.y;
                    let distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
                    
                    if (distance < mouse.radius) {
                        const forceDirectionX = distanceX / distance;
                        const forceDirectionY = distanceY / distance;
                        
                        // Push particles away
                        const force = (mouse.radius - distance) / mouse.radius;
                        const directionX = forceDirectionX * force * 1.5;
                        const directionY = forceDirectionY * force * 1.5;

                        this.x -= directionX;
                        this.y -= directionY;
                        this.size = this.baseSize * 1.5;
                    } else {
                        if (this.size > this.baseSize) {
                            this.size -= 0.1;
                        }
                    }
                }

                this.draw();
            }
        }

        const initParticles = () => {
            particles = [];
            let numberOfParticles = Math.floor((canvas.width * canvas.height) / 18000);
            if (numberOfParticles > 85) numberOfParticles = 85; 

            for (let i = 0; i < numberOfParticles; i++) {
                let size = Math.random() * 2 + 1;
                let x = Math.random() * (canvas.width - size * 2) + size;
                let y = Math.random() * (canvas.height - size * 2) + size;
                let dx = (Math.random() - 0.5) * 0.4;
                let dy = (Math.random() - 0.5) * 0.4;
                particles.push(new Particle(x, y, dx, dy, size));
            }
        };

        const connectParticles = () => {
            let maxDistance = 110;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distanceX = particles[a].x - particles[b].x;
                    let distanceY = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

                    if (distance < maxDistance) {
                        let opacity = 1 - (distance / maxDistance);
                        ctx.strokeStyle = `rgba(167, 139, 250, ${opacity * 0.08})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => particle.update());
            connectParticles();
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Start Canvas System
        resizeCanvas();
        animate();
    }

    // 5. Deluxe Multi-Word Auto Typing Effect for Hero Subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        // Embed high fidelity blinking styling into the DOM safely
        const typeContainer = document.createElement('div');
        typeContainer.style.display = 'inline-block';
        
        heroSubtitle.innerHTML = 'I am an <span class="typed-text" style="color: var(--accent-primary);"></span><span class="cursor" style="font-weight:100; animation: blink 1s step-end infinite; margin-left: 2px;">|</span>';
        
        // Add Blink frames to page
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes blink {
                from, to { color: transparent }
                50% { color: var(--accent-primary) }
            }
        `;
        document.head.appendChild(styleSheet);

        const typedTextSpan = heroSubtitle.querySelector('.typed-text');
        const phrases = ["IT Student.", "Data Analytics Enthusiast.", "Problem Solver.", "Creative Builder."];
        const typingSpeed = 80;
        const erasingSpeed = 40;
        const newWordDelay = 2000;
        let phraseIndex = 0;
        let charIndex = 0;

        const type = () => {
            if (charIndex < phrases[phraseIndex].length) {
                typedTextSpan.textContent += phrases[phraseIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingSpeed);
            } else {
                setTimeout(erase, newWordDelay);
            }
        };

        const erase = () => {
            if (charIndex > 0) {
                typedTextSpan.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingSpeed);
            } else {
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, typingSpeed + 300);
            }
        };

        // Initialize typewriter after a short startup delay
        setTimeout(type, 1000);
    }

    // 6. Contact Form validation and Dispatch using EmailJS
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const name = formData.get('name')?.trim();
            const email = formData.get('email')?.trim();
            const subject = formData.get('subject')?.trim();
            const message = formData.get('message')?.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill in all fields.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address.', 'error');
                return;
            }

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Transmitting...';
            submitBtn.disabled = true;

            // Use same config settings as original
            emailjs.sendForm("service_1u4279i", "template_iccbhsh", this)
                .then(() => {
                    showToast("Message sent successfully!", "success");
                    contactForm.reset();
                }, (error) => {
                    showToast("Failed to send message. Please try again.", "error");
                    console.error("EmailJS dispatch failure:", error);
                })
                .finally(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        });
    }

    // Dynamic, beautiful toast notification utility
    const showToast = (message, type) => {
        let toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            padding: 16px 28px;
            border-radius: 12px;
            color: #020617;
            font-weight: 600;
            font-family: var(--font-heading);
            font-size: 0.95rem;
            z-index: 9999;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
            transform: translateY(20px);
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        `;

        if (type === 'success') {
            toast.style.background = 'linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)';
        } else {
            toast.style.background = '#ef4444';
            toast.style.color = '#ffffff';
        }

        document.body.appendChild(toast);
        
        // Push state dynamic animations
        setTimeout(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        }, 10);

        setTimeout(() => {
            toast.style.transform = 'translateY(20px)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 400);
        }, 3600);
    };

    // Update Year inside footer automatically
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 7. Interactive Background Glow Effect
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    
    document.addEventListener('mousemove', (e) => {
        glow.style.setProperty('--mouse-x', `${e.clientX}px`);
        glow.style.setProperty('--mouse-y', `${e.clientY}px`);
    });
});
