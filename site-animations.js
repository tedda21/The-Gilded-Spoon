// SiteAnimations class with subtle, non-exaggerated animations
class SiteAnimations {
    constructor() {
        this.isInitialized = false;
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeAll());
        } else {
            this.initializeAll();
        }
    }

    initializeAll() {
        this.setupSubtleScrollAnimations();
        this.setupGentleButtonHover();
        this.setupMenuScrollButtons();
        this.setupDrinksScrollButtons();
        this.isInitialized = true;
        console.log('Subtle site animations initialized.');
    }

    // Subtle fade+slide-up on scroll
    setupSubtleScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'opacity 0.5s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.4,0,0.2,1)';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        const selectors = [
            'section', '.card', '.menu-item', '.drink-showcase-card', '.gallery-card', '.event-card', '.testimonial-card',
            'h1, h2, h3, h4, h5, h6', '.section-header', '.feature-card', 'p', '.stats-item', '[class*="card"]', '[class*="item"]'
        ];
        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                if (!el.classList.contains('no-animate')) {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(18px)';
                    observer.observe(el);
                }
            });
        });
    }

    // Gentle scale on button hover
    setupGentleButtonHover() {
        document.querySelectorAll('button, .btn, .modern-btn, [role="button"]').forEach(btn => {
            btn.style.transition = 'transform 0.25s cubic-bezier(0.4,0,0.2,1)';
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'scale(1.045)';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'scale(1)';
            });
        });
    }

    // Restore scroll buttons for menu
    setupMenuScrollButtons() {
        const menuContainer = document.querySelector('.flex.overflow-x-auto');
        if (menuContainer) {
            this.addScrollButtons(menuContainer, 'menu');
            this.enhanceScrolling(menuContainer);
        }
    }

    // Restore scroll buttons for drinks
    setupDrinksScrollButtons() {
        const drinksContainer = document.querySelector('.drinks-showcase-scroll');
        if (drinksContainer) {
            this.addScrollButtons(drinksContainer, 'drinks');
            this.enhanceScrolling(drinksContainer);
        }
    }

    addScrollButtons(container, type) {
        const parent = container.parentElement;
        if (parent.querySelector('.scroll-buttons')) return;
        const buttonsHTML = `
            <div class="scroll-buttons" style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
                <button class="scroll-btn prev-btn" data-direction="prev" data-target="${type}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                    </svg>
                </button>
                <button class="scroll-btn next-btn" data-direction="next" data-target="${type}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
                    </svg>
                </button>
            </div>
        `;
        parent.insertAdjacentHTML('beforeend', buttonsHTML);
        parent.querySelectorAll('.scroll-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const direction = btn.dataset.direction;
                const scrollAmount = 300;
                if (direction === 'next') {
                    container.scrollTo({ left: container.scrollLeft + scrollAmount, behavior: 'smooth' });
                } else {
                    container.scrollTo({ left: container.scrollLeft - scrollAmount, behavior: 'smooth' });
                }
            });
        });
    }

    enhanceScrolling(container) {
        container.style.scrollBehavior = 'smooth';
        let isScrolling = false;
        container.addEventListener('scroll', () => {
            if (!isScrolling) {
                container.style.boxShadow = '0 0 20px rgba(251, 191, 36, 0.13)';
                isScrolling = true;
                setTimeout(() => {
                    container.style.boxShadow = '';
                    isScrolling = false;
                }, 120);
            }
        });
    }

    // Public methods (no-ops)
    pauseAnimations() {}
    resumeAnimations() {}
    resetAnimations() {}
}

const siteAnimations = new SiteAnimations();
window.siteAnimations = siteAnimations;
console.log('Subtle site animations loaded.');
