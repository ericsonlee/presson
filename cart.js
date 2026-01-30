/* ============================================ */
/* BUY NOW - Stripe Payment Links for Daphne's Nails */
/* ============================================ */

// ============================================
// STRIPE PAYMENT LINKS CONFIGURATION
// ============================================
//
// HOW TO SET UP:
// 1. Go to https://stripe.com and create an account
// 2. Go to Dashboard > Payment Links (or https://dashboard.stripe.com/payment-links)
// 3. Click "New" to create a payment link for each product
// 4. For each product, set the price and copy the payment link URL
// 5. Paste each URL below next to the matching product
//
// Example: 'https://buy.stripe.com/abc123xyz'
// ============================================

// Product catalog - edit prices and Stripe Payment Links here
const PRODUCTS = {
    'pink-glitter': {
        name: 'Pink Glitter ✨',
        price: 150,
        stripeLink: 'https://buy.stripe.com/3cI7sM2eZfnL1k71jrdMI01'
    },
    'classic-french': {
        name: 'Classic French 🤍',
        price: 100,
        stripeLink: ''  // Add your Stripe link here
    },
    'rainbow-dreams': {
        name: 'Rainbow Dreams 🌈',
        price: 200,
        stripeLink: ''  // Add your Stripe link here
    },
    'pastel-paradise': {
        name: 'Pastel Paradise 🦄',
        price: 150,
        stripeLink: ''  // Add your Stripe link here
    },
    'marble-magic': {
        name: 'Marble Magic 💎',
        price: 200,
        stripeLink: ''  // Add your Stripe link here
    },
    'butterfly-beauty': {
        name: 'Butterfly Beauty 🦋',
        price: 150,
        stripeLink: ''  // Add your Stripe link here
    }
};

// Buy Now - goes directly to Stripe payment page
function buyNow(productId) {
    const product = PRODUCTS[productId];
    if (!product) return;

    if (product.stripeLink) {
        // Open Stripe payment page
        window.location.href = product.stripeLink;
    } else {
        // No Stripe link yet - show contact info
        alert(
            `💅 ${product.name}\n` +
            `💰 Price: $${product.price}\n\n` +
            `To order, please email:\n` +
            `daphnenehung@gmail.com\n\n` +
            `Include the design name in your message!`
        );
    }
}
