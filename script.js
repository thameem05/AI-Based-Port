document.addEventListener('DOMContentLoaded', function() {
    // Initialize Typed.js for typing animation
    const typed = new Typed('#typed', {
        strings: ['Thameem Ahmed M'],
        typeSpeed: 100,
        backSpeed: 50,
        loop: false,
        showCursor: true,
        cursorChar: '|'
    });

    // Initialize particles.js
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#3b82f6"
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#3b82f6",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });
    }

    // Custom cursor effect
    const cursorDot = document.querySelector("[data-cursor-dot]");
    const cursorOutline = document.querySelector("[data-cursor-outline]");

    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", function(e) {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Change cursor on hover interactive elements
        const interactiveElements = document.querySelectorAll("a, button, input, textarea, .project-card");
        interactiveElements.forEach(element => {
            element.addEventListener("mouseenter", () => {
                cursorDot.style.transform = "translate(-50%, -50%) scale(1.5)";
                cursorOutline.style.transform = "translate(-50%, -50%) scale(0.8)";
            });
            
            element.addEventListener("mouseleave", () => {
                cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
                cursorOutline.style.transform = "translate(-50%, -50%) scale(1)";
            });
        });
    }

    // Dark/Light mode toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // Check for saved theme or use preferred color scheme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    themeToggleBtn.addEventListener('click', function() {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        feather.replace();
    });

    // Scroll reveal animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = function() {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const revealTop = revealElements[i].getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                revealElements[i].classList.add('active');
            } else {
                revealElements[i].classList.remove('active');
            }
        }
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initialize on load

    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-bar');
    const animateSkillBars = function() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = (rect.top <= window.innerHeight && rect.bottom >= 0);
            
            if (isVisible && !bar.classList.contains('animated')) {
                bar.style.width = bar.getAttribute('data-width');
                bar.classList.add('animated');
            }
        });
    };

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initialize on load

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="flex items-center justify-center gap-2"><i data-feather="loader" class="w-4 h-4 animate-spin"></i> Sending...</span>`;
            feather.replace();
            
            // Simulate form submission (replace with actual fetch/AJAX)
            setTimeout(() => {
                submitBtn.innerHTML = `<span class="flex items-center justify-center gap-2"><i data-feather="check" class="w-4 h-4"></i> Sent!</span>`;
                feather.replace();
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    this.reset();
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    feather.replace();
                }, 2000);
            }, 1500);
        });
    }

    // Add project functionality (demo only)
    const addProjectBtn = document.getElementById('add-project');
    if (addProjectBtn) {
        addProjectBtn.addEventListener('click', function() {
            const projectsContainer = document.querySelector('#projects .grid');
            const template = document.getElementById('project-template');
            
            if (projectsContainer && template) {
                // Create a clone of the template
                const newProject = template.cloneNode(true);
                newProject.classList.remove('hidden');
                newProject.classList.add('project-card');
                
                // Set some demo content
                const randomNum = Math.floor(Math.random() * 100);
                newProject.querySelector('img').src = `http://static.photos/technology/1024x576/${randomNum}`;
                newProject.querySelector('h3').textContent = `Project ${randomNum}`;
                newProject.querySelector('p').textContent = `This is a demo project to show how new projects can be added dynamically.`;
                
                // Add some random technologies
                const techs = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];
                const techContainer = newProject.querySelector('.technologies');
                techContainer.innerHTML = '';
                
                const randomTechs = techs.sort(() => 0.5 - Math.random()).slice(0, 3);
                randomTechs.forEach(tech => {
                    const span = document.createElement('span');
                    span.className = 'px-3 py-1 text-sm rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300';
                    span.textContent = tech;
                    techContainer.appendChild(span);
                });
                
                // Add animation
                newProject.style.opacity = '0';
                newProject.style.animation = 'fadeIn 0.6s forwards';
                newProject.style.animationDelay = '0.2s';
                
                // Insert into DOM
                projectsContainer.appendChild(newProject);
                
                // Show success message
                const originalBtnText = this.innerHTML;
                this.innerHTML = `<span class="flex items-center justify-center gap-2"><i data-feather="check" class="w-5 h-5"></i> Project Added!</span>`;
                feather.replace();
                
                // Reset button after 2 seconds
                setTimeout(() => {
                    this.innerHTML = originalBtnText;
                    feather.replace();
                }, 2000);
            }
        });
    }

    // Update active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});