// Simple Fade-in on Scroll Effect
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });

    document.querySelectorAll('.service-card, .card').forEach((el) => observer.observe(el));
});

// Form Alert
const form = document.querySelector('form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your appointment request has been received. Our team will call you shortly.');
        form.reset();
    });
}