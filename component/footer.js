class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
        }
        
        .footer {
          background-color: rgba(255, 255, 255, 0.8);
          border-top: 1px solid rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(10px);
        }
        
        .dark .footer {
          background-color: rgba(17, 24, 39, 0.8);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .social-link {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.3);
        }
      </style>
      
      <footer class="footer py-8 px-4 md:px-0">
        <div class="max-w-6xl mx-auto">
          <div class="flex flex-col md:flex-row justify-between items-center">
            <div class="mb-4 md:mb-0">
              <h3 class="text-xl font-bold">Thameem Ahmed M</h3>
              <p class="text-gray-600 dark:text-gray-300">Frontend Developer</p>
            </div>
            
            <div class="flex gap-4">
              <a href="https://www.instagram.com/thameemahmed" target="_blank" class="social-link bg-blue-100 text-blue-500 hover:bg-blue-500 hover:text-white dark:bg-blue-900/30 dark:hover:bg-blue-500">
                <i data-feather="instagram" class="w-5 h-5"></i>
              </a>
              <a href="#" class="social-link bg-gray-100 text-gray-500 hover:bg-gray-500 hover:text-white dark:bg-gray-700 dark:hover:bg-gray-500">
                <i data-feather="github" class="w-5 h-5"></i>
              </a>
              <a href="#" class="social-link bg-blue-100 text-blue-500 hover:bg-blue-500 hover:text-white dark:bg-blue-900/30 dark:hover:bg-blue-500">
                <i data-feather="linkedin" class="w-5 h-5"></i>
              </a>
            </div>
          </div>
          
          <div class="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center text-gray-500 dark:text-gray-400">
            <p>© ${new Date().getFullYear()} Thameem Ahmed. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `;
    
    // Initialize dark mode class
    if (document.documentElement.classList.contains('dark')) {
      this.shadowRoot.querySelector('footer').classList.add('dark');
    }
    
    // Watch for dark mode changes
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.attributeName === 'class') {
          const footer = this.shadowRoot.querySelector('footer');
          if (document.documentElement.classList.contains('dark')) {
            footer.classList.add('dark');
          } else {
            footer.classList.remove('dark');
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

customElements.define('custom-footer', CustomFooter);