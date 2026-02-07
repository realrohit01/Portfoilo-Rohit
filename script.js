// ================================
// Preloader
// ================================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 1000);
  }
});

// ================================
// AOS (Animate On Scroll) Initialization
// ================================
AOS.init({
  duration: 1000,
  offset: 100,
  once: true,
  easing: 'ease-in-out',
  delay: 50
});

// ================================
// Navbar Functionality
// ================================
const navbar = document.getElementById('navbar-top');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLink) {
        navLink.classList.add('active');
      }
    }
  });
}

window.addEventListener('scroll', activateNavLink);

// Close mobile navbar on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// ================================
// Smooth Scroll for Anchor Links
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Skip if it's just "#" or a modal trigger
    if (href === '#' || this.hasAttribute('data-bs-toggle')) {
      return;
    }
    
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
  });
});

// ================================
// Filter Portfolio Items
// ================================
const filterButtons = document.querySelectorAll('.filter-item');
const filterableCards = document.querySelectorAll('.post');

// Check if elements exist before adding listeners
if (filterButtons.length > 0 && filterableCards.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.dataset.filter;

      filterableCards.forEach(card => {
        // Hide all cards first
        card.style.display = 'none';
        
        // Show matching cards with animation
        if (filterValue === 'all' || card.classList.contains(filterValue)) {
          setTimeout(() => {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease-in';
          }, 100);
        }
      });
    });
  });
}

// ================================
// Circular Progress Animation
// ================================
const progressCircles = [
  { element: '.html-css', progress: '.html-progress', value: 70, color: '#6366f1' },
  { element: '.javascript', progress: '.javascript-progress', value: 50, color: '#8b5cf6' },
  { element: '.php', progress: '.php-progress', value: 65, color: '#ec4899' },
  { element: '.reactjs', progress: '.reactjs-progress', value: 50, color: '#f59e0b' }
];

function animateProgress() {
  progressCircles.forEach(circle => {
    const progressElement = document.querySelector(circle.element);
    const valueElement = document.querySelector(circle.progress);
    
    if (!progressElement || !valueElement) return;
    
    let currentValue = 0;
    const targetValue = circle.value;
    const increment = targetValue / 100;
    const animationDuration = 2000; // 2 seconds
    const stepTime = animationDuration / (targetValue / increment);

    const interval = setInterval(() => {
      if (currentValue >= targetValue) {
        currentValue = targetValue;
        clearInterval(interval);
      } else {
        currentValue += increment;
      }

      const roundedValue = Math.round(currentValue);
      valueElement.textContent = roundedValue + '%';
      
      // Update the conic gradient
      progressElement.style.background = `conic-gradient(
        ${circle.color} ${roundedValue * 3.6}deg,
        #e9ecef ${roundedValue * 3.6}deg
      )`;
    }, stepTime);
  });
}

// Trigger progress animation when skills section is in view
const skillSection = document.querySelector('.skill');
if (skillSection) {
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateProgress();
          progressObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  progressObserver.observe(skillSection);
}

// ================================
// Back to Top Button
// ================================
const backToTopButton = document.getElementById('btn-back-to-top');

if (backToTopButton) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  });

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ================================
// Contact Form Handling
// ================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    // Basic validation
    if (!name || !email || !phone || !message) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification('Please enter a valid email address', 'error');
      return;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\+]/g, ''))) {
      showNotification('Please enter a valid phone number', 'error');
      return;
    }

    // Simulate form submission
    showNotification('Message sent successfully! We will get back to you soon.', 'success');
    contactForm.reset();
  });
}

// ================================
// Notification System
// ================================
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill'}"></i>
      <span>${message}</span>
    </div>
  `;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 15px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    max-width: 400px;
  `;

  // Append to body
  document.body.appendChild(notification);

  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }

  .notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 500;
  }

  .notification-content i {
    font-size: 1.5rem;
  }
`;
document.head.appendChild(style);

// ================================
// Image Lazy Loading Enhancement
// ================================
if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ================================
// Parallax Effect for Hero Section
// ================================
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.floating-shapes .shape');
  
  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ================================
// Dynamic Year in Footer
// ================================
const updateFooterYear = () => {
  const yearElements = document.querySelectorAll('footer p');
  const currentYear = new Date().getFullYear();
  
  yearElements.forEach(element => {
    if (element.textContent.includes('2026')) {
      element.textContent = element.textContent.replace('2026', currentYear);
    }
  });
};

updateFooterYear();

// ================================
// Keyboard Navigation Enhancement
// ================================
document.addEventListener('keydown', (e) => {
  // ESC key closes modals
  if (e.key === 'Escape') {
    const openModals = document.querySelectorAll('.modal.show');
    openModals.forEach(modal => {
      const bsModal = bootstrap.Modal.getInstance(modal);
      if (bsModal) {
        bsModal.hide();
      }
    });
  }
});

// ================================
// Performance Optimization
// ================================
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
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

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(activateNavLink));

// ================================
// Social Media Button Handlers
// ================================
const socialButtons = document.querySelectorAll('.social-btn');

if (socialButtons.length > 0) {
  socialButtons.forEach(button => {
    button.addEventListener('click', function() {
      const buttonClass = this.className;
      let url = '';

      if (buttonClass.includes('whatsapp')) {
        url = 'https://wa.me/your-number'; // Replace with actual WhatsApp number
      } else if (buttonClass.includes('instagram')) {
        url = 'https://www.instagram.com/_mr_rohittt.__';
      } else if (buttonClass.includes('dribble')) {
        url = 'https://dribbble.com/your-profile'; // Replace with actual Dribbble profile
      } else if (buttonClass.includes('behance')) {
        url = 'https://www.behance.net/your-profile'; // Replace with actual Behance profile
      }

      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

// ================================
// Enhanced Carousel Controls
// ================================
const carousel = document.querySelector('#carouselExampleControls');
if (carousel) {
  // Auto-pause on hover
  carousel.addEventListener('mouseenter', () => {
    const bsCarousel = bootstrap.Carousel.getInstance(carousel);
    if (bsCarousel) {
      bsCarousel.pause();
    }
  });

  carousel.addEventListener('mouseleave', () => {
    const bsCarousel = bootstrap.Carousel.getInstance(carousel);
    if (bsCarousel) {
      bsCarousel.cycle();
    }
  });
}

// ================================
// Accessibility Enhancements
// ================================
// Focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
  body.keyboard-nav *:focus {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
`;
document.head.appendChild(focusStyle);

// ================================
// Error Handling for Images
// ================================
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.display = 'none';
    console.warn(`Failed to load image: ${this.src}`);
  });
});

// ================================
// Console Welcome Message
// ================================
console.log(
  '%c👋 Welcome to Rohit Kumar Gupta\'s Portfolio!',
  'color: #6366f1; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);'
);
console.log(
  '%cInterested in the code? Check out the source on GitHub!',
  'color: #8b5cf6; font-size: 14px;'
);

// ================================
// Service Worker Registration (Optional)
// ================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(registration => console.log('ServiceWorker registered'))
    //   .catch(err => console.log('ServiceWorker registration failed'));
  });
}

// ================================
// Custom Cursor Effect (Optional)
// ================================
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid var(--primary-color);
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    transform: translate(-50%, -50%);
    transition: all 0.1s ease;
    display: none;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
  });

  // Uncomment to enable custom cursor
  // initCustomCursor();
}

// ================================
// Analytics Tracking (Optional)
// ================================
function trackEvent(category, action, label) {
  // Implement your analytics tracking here
  // Example: Google Analytics, Mixpanel, etc.
  console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track button clicks
document.querySelectorAll('button, a').forEach(element => {
  element.addEventListener('click', function() {
    const text = this.textContent.trim() || this.getAttribute('aria-label') || 'Unknown';
    trackEvent('User Interaction', 'Click', text);
  });
});

// ================================
// Initialize Everything on DOM Ready
// ================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded successfully! ✨');
  
  // Any additional initialization can go here
  updateFooterYear();
  
  // Refresh AOS after a short delay to ensure proper initialization
  setTimeout(() => {
    AOS.refresh();
  }, 100);
});

// ================================
// Handle Browser Tab Visibility
// ================================
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.title = '👋 Come back soon!';
  } else {
    document.title = 'Rohit Kumar Gupta - Portfolio';
  }
});

// ================================
// Smooth Page Transitions
// ================================
window.addEventListener('beforeunload', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
});

// ================================
// Copy to Clipboard Function
// ================================
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('Copied to clipboard!', 'success');
  }).catch(() => {
    showNotification('Failed to copy', 'error');
  });
}

// Add click to copy for email
const emailElements = document.querySelectorAll('.contact-info p');
emailElements.forEach(element => {
  if (element.textContent.includes('@')) {
    element.style.cursor = 'pointer';
    element.title = 'Click to copy email';
    element.addEventListener('click', () => {
      copyToClipboard(element.textContent);
    });
  }
});
