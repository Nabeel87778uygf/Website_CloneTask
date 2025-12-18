
// Select DOM Elements
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const overlay = document.querySelector(".mobile-overlay");
// const hero = document.querySelector(".hero");
const rewardCards = document.querySelectorAll('.reward-card');

// Event Listeners
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
})

// Close mobile menu on overlay click
overlay.addEventListener('click', () => {
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
});

// Change hero background dynamically
// hero.style.backgroundImage = "url('../images/image-hero-desktop.jpg')";


// highlight the card icons
rewardCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.border = '2px solid #3cb371';
        card.style.transform = 'scale(1.03)';
        card.style.transition = '0.3s'

    })
    card.addEventListener('mouseleave', () => {
        card.style.border = '1px solid #ccc';
        card.style.transform = 'scale(1)';

    })


})