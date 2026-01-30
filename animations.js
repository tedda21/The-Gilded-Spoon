// Enhanced Animations and interactive UI logic for The Gilded Spoon

document.addEventListener('DOMContentLoaded', function() {
  // Initialize enhanced scroll animations
  initEnhancedScrolling();
  
  // Initialize menu interactions
  initMenuInteractions();
  
  // Initialize drinks interactions
  initDrinksInteractions();
  
  // Initialize image lazy loading
  initImageLazyLoading();
  
  // Initialize smooth scrolling for all sections
  initSmoothScrolling();
});

function initEnhancedScrolling() {
  // Enhanced scroll behavior for Menu Highlights
  const menuHighlightsArrow = document.querySelector('.menu-highlights-arrow');
  const menuHighlightsScroll = document.querySelector('.menu-highlights-scroll, .flex.overflow-x-auto');
  
  if (menuHighlightsArrow && menuHighlightsScroll) {
    menuHighlightsArrow.addEventListener('click', () => {
      menuHighlightsScroll.scrollTo({
        left: menuHighlightsScroll.scrollWidth,
        behavior: 'smooth'
      });
    });
  }
  
  // Enhanced scroll behavior for Signature Drinks
  const drinksArrow = document.querySelector('.drinks-arrow');
  const drinksScroll = document.querySelector('.drinks-showcase-scroll');
  
  if (drinksArrow && drinksScroll) {
    drinksArrow.addEventListener('click', () => {
      drinksScroll.scrollTo({
        left: drinksScroll.scrollWidth,
        behavior: 'smooth'
      });
    });
  }
}

function initMenuInteractions() {
  // Add enhanced hover effects to menu items
  document.querySelectorAll('.menu-item').forEach((item, index) => {
    // Add stagger class for animations
    item.classList.add(`stagger-${index + 1}`);
    
    // Enhanced hover interactions
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'translateY(-10px) scale(1.02)';
      item.style.boxShadow = '0 20px 40px rgba(251, 191, 36, 0.2)';
      item.style.borderLeft = '4px solid #fbbf24';
      
      // Add glow effect to image
      const img = item.querySelector('img, div[style*="background-image"]');
      if (img) {
        img.style.filter = 'brightness(1.1) saturate(1.2)';
      }
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translateY(0) scale(1)';
      item.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
      item.style.borderLeft = '4px solid transparent';
      
      // Reset image filter
      const img = item.querySelector('img, div[style*="background-image"]');
      if (img) {
        img.style.filter = 'brightness(1) saturate(1)';
      }
    });
  });
}

function initDrinksInteractions() {
  // Add enhanced hover effects to drink cards
  document.querySelectorAll('.drink-showcase-card').forEach((card, index) => {
    // Add stagger class for animations
    card.classList.add(`stagger-${index + 1}`);
    
    // Enhanced hover interactions
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) rotateX(5deg) scale(1.02)';
      card.style.boxShadow = '0 25px 50px rgba(251, 191, 36, 0.3)';
      
      // Add image effects
      const img = card.querySelector('img');
      if (img) {
        img.style.transform = 'scale(1.1)';
        img.style.filter = 'brightness(1.1) saturate(1.2) contrast(1.1)';
      }
      
      // Add info panel glow
      const info = card.querySelector('.drink-showcase-info');
      if (info) {
        info.style.background = 'linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(0, 0, 0, 0.9) 100%)';
      }
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
      card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
      
      // Reset image effects
      const img = card.querySelector('img');
      if (img) {
        img.style.transform = 'scale(1)';
        img.style.filter = 'brightness(1) saturate(1) contrast(1)';
      }
      
      // Reset info panel
      const info = card.querySelector('.drink-showcase-info');
      if (info) {
        info.style.background = '';
      }
    });
  });
}

function initImageLazyLoading() {
  // Enhanced image loading with animations
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    // Set initial state
    img.style.opacity = '0';
    img.style.transform = 'scale(0.9)';
    img.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Load handler
    const handleLoad = () => {
      img.style.opacity = '1';
      img.style.transform = 'scale(1)';
      img.classList.add('loaded');
    };
    
    // Check if already loaded
    if (img.complete && img.naturalHeight !== 0) {
      handleLoad();
    } else {
      img.addEventListener('load', handleLoad);
    }
    
    // Error handler
    img.addEventListener('error', () => {
      img.style.opacity = '0.5';
      img.style.transform = 'scale(1)';
    });
  });
}

function initSmoothScrolling() {
  // Enhanced smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        // Add loading animation to clicked link
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 150);
        
        // Smooth scroll to target
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest'
        });
        
        // Add highlight effect to target
        target.style.boxShadow = '0 0 30px rgba(251, 191, 36, 0.3)';
        setTimeout(() => {
          target.style.boxShadow = '';
        }, 2000);
      }
    });
  });
}

// Enhanced scroll-based animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        
        // Add animated class with delay based on position
        const delay = Array.from(element.parentNode.children).indexOf(element) * 100;
        
        setTimeout(() => {
          element.classList.add('animated');
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        }, Math.min(delay, 800));
        
        // Unobserve after animation
        observer.unobserve(element);
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  document.querySelectorAll('.reveal-on-scroll, section, .menu-item, .drink-showcase-card, .gallery-card, .event-card').forEach(el => {
    observer.observe(el);
  });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Add enhanced button interactions
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.modern-btn, button').forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
