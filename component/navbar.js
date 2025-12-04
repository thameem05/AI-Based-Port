class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .navbar {
          backdrop-filter: blur(10px);
          background-color: rgba(255, 255, 255, 0.8);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .dark .navbar {
          background-color: rgba(17, 24, 39, 0.8);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .nav-link {
          position: relative;
          padding: 0.5rem 1rem;
          transition: all 0.3s ease;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background-color: var(--primary-color);
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        
        .nav-link:hover::after,
        .nav-link.active::after {
          width: 70%;
        }
        
        .nav-link.active {
          color: var(--primary-color);
        }
        
        .navbar.scrolled {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        .dark .navbar.scrolled {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
        }
        
        .hamburger {
          display: none;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background-color: rgba(255, 255, 255, 0.95);
            padding: 1rem;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            transform: translateY(-150%);
            transition: transform 0.3s ease-in-out;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          }
          
          .dark .nav-links {
            background-color: rgba(17, 24, 39, 0.95);
          }
          
          .nav-links.open {
            transform: translateY(0);
          }
          
          .hamburger {
            display: block;
          }
        }
      </style>
      
      <nav class="navbar py-4 px-6 md:px-12">
        <div class="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#home" class="text-xl font-bold text-gray-800 dark:text-white">
            <span class="text-blue-500">Thameem</span>Ahmed
          </a>
          
          <button class="hamburger md:hidden focus:outline-none text-gray-800 dark:text-white">
            <i data-feather="menu" class="w-6 h-6"></i>
          </button>
          
          <div class="nav-links flex items-center gap-2 md:gap-6">
            <a href="#home" class="nav-link">Home</a>
            <a href="#about" class="nav-link">About</a>
            <a href="#skills" class="nav-link">Skills</a>
            <a href="#projects" class="nav-link">Projects</a>
            <a href="#contact" class="nav-link">Contact</a>
          </div>
        </div>
      </nav>
    `;
    
    // Initialize hamburger menu
    const hamburger = this.shadowRoot.querySelector('.hamburger');
    const navLinks = this.shadowRoot.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('open')) {
          icon.setAttribute('data-feather', 'x');
        } else {
          icon.setAttribute('data-feather', 'menu');
        }
        feather.replace();
      });
    }
    
    // Add scroll effect
    window.addEventListener('scroll', () => {
      const navbar = this.shadowRoot.querySelector('.navbar');
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Close mobile menu when clicking a link
    const links = this.shadowRoot.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinks.classList.remove('open');
          const icon = hamburger.querySelector('i');
          icon.setAttribute('data-feather', 'menu');
          feather.replace();
        }
      });
    });
    
    // Initialize dark mode class
    if (document.documentElement.classList.contains('dark')) {
      this.shadowRoot.querySelector('nav').classList.add('dark');
    }
    
    // Watch for dark mode changes
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.attributeName === 'class') {
          const nav = this.shadowRoot.querySelector('nav');
          if (document.documentElement.classList.contains('dark')) {
            nav.classList.add('dark');
          } else {
            nav.classList.remove('dark');
          }
        }
      });
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);