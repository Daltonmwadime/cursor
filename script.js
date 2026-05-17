// Pricing Plans Data
const plans = [
    {
        id: 1,
        title: "Basic",
        price: "9.99",
        period: "month",
        features: [
            "1 GB Storage",
            "Basic Support",
            "All Core Features",
            "Community Access"
        ],
        buttonText: "Start Free Trial",
        popular: false
    },
    {
        id: 2,
        title: "Pro",
        price: "19.99",
        period: "month",
        features: [
            "10 GB Storage",
            "Priority Support",
            "All Core Features",
            "Advanced Analytics",
            "Team Collaboration"
        ],
        buttonText: "Go Pro",
        popular: true
    },
    {
        id: 3,
        title: "Enterprise",
        price: "49.99",
        period: "month",
        features: [
            "Unlimited Storage",
            "24/7 Premium Support",
            "All Features",
            "Custom Integrations",
            "Dedicated Manager",
            "SLA Guarantee"
        ],
        buttonText: "Contact Sales",
        popular: false
    }
];

/**
 * Creates a single pricing card element
 * @param {Object} plan - Plan data object
 * @returns {HTMLElement}
 */
function createPricingCard(plan) {
    const card = document.createElement('div');
    card.className = `pricing-card ${plan.popular ? 'popular' : ''}`;

    card.innerHTML = `
        <div class="card-header">
            <h2 class="card-title">${plan.title}</h2>
            <div>
                <span class="price">$${plan.price}</span>
                <span class="price-period">/${plan.period}</span>
            </div>
        </div>
        
        <div class="card-body">
            <ul class="features">
                ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="card-footer">
            <button class="btn" data-plan-id="${plan.id}">
                ${plan.buttonText}
            </button>
        </div>
    `;

    // Add click handler
    const button = card.querySelector('.btn');
    button.addEventListener('click', () => handlePlanSelect(plan.id));

    return card;
}

/**
 * Handle plan selection
 */
function handlePlanSelect(planId) {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
        alert(`✅ Selected: ${plan.title} Plan\nPrice: $${plan.price}/${plan.period}\n\n(Connect this to your payment gateway in production)`);
        // Future: Redirect to checkout or open modal
    }
}

/**
 * Render all pricing cards
 */
function renderPricingCards() {
    const grid = document.getElementById('pricing-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    plans.forEach(plan => {
        const cardElement = createPricingCard(plan);
        grid.appendChild(cardElement);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', renderPricingCards);