// Main events page navigation handler

// Event mapping for navigation
const eventNavigationMap = {
    'Losar (Tibetan New Year)': 'losar',
    'Saga Dawa Festival': 'saga-dawa',
    'Monlam Prayer Festival': 'monlam',
    'Cham Dance Ceremony': 'cham-dance',
    'Butter Lamp Festival': 'butter-lamp',
    'Shoton Festival': 'shoton',
    'Vesak Day Celebration': 'vesak',
    'Thangka Unveiling': 'thangka',
    'Meditation Retreat': 'meditation'
};

// Initialize main events page
document.addEventListener('DOMContentLoaded', function() {
    setupEventNavigation();
    addHoverEffects();
});

// Setup navigation for event cards
function setupEventNavigation() {
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        const title = card.querySelector('h4').textContent;
        const eventKey = eventNavigationMap[title];
        const learnMoreBtn = card.querySelector('.event-ctn');
        
        if (eventKey && learnMoreBtn) {
            // Update href for proper navigation
            learnMoreBtn.href = `event-detail.html?event=${eventKey}`;
            
            // Add click handler to ensure smooth navigation
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = `event-detail.html?event=${eventKey}`;
            });
            
            // Add card click navigation (optional - click anywhere on card)
            card.addEventListener('click', function(e) {
                // Only navigate if clicking on the card itself, not the button
                if (!e.target.classList.contains('event-ctn')) {
                    window.location.href = `event-detail.html?event=${eventKey}`;
                }
            });
        }
    });
}

// Enhanced hover effects for better user experience
function addHoverEffects() {
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        // Add subtle animation on hover
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.cursor = 'default';
        });
    });
}

// Smooth scroll to top when returning from detail page
function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Check if returning from detail page and scroll to top
window.addEventListener('load', function() {
    if (document.referrer && document.referrer.includes('event-detail.html')) {
        setTimeout(smoothScrollToTop, 100);
    }
});