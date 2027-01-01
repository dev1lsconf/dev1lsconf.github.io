// Scroll reveal animation for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    const footerLeft = document.querySelector('.footer-left');

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                if (entry.target === cards[0]) {
                    cards.forEach(function(card, index) {
                        setTimeout(function() {
                            card.classList.add('show');
                        }, index * 80);
                    });
                }
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(function(card) {
        observer.observe(card);
    });

    setTimeout(function() {
        footerLeft.classList.add('show');
    }, 1000);
});