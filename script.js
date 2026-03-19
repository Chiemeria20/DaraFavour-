// Typing Effect
const typed = new Typed('.typing', {
    strings: ['Web Developer', 'Python Expert', 'ML Engineer', 'ICT Specialist'],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

// Professional Hamburger Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar');

menuBtn.onclick = () => {
    menuBtn.classList.toggle('open');
    navbar.classList.toggle('active');
};

// Remove active state when scrolling
window.onscroll = () => {
    menuBtn.classList.remove('open');
    navbar.classList.remove('active');
};
