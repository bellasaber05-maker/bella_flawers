// Smooth scroll for internal links (optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Example: simple alert on order submission (Checkout page)
const checkoutForm = document.querySelector('.checkout form');
if(checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your order! / شكراً لطلبك 🌸');
        checkoutForm.reset();
    });
}
