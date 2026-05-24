/**
 * Tentang (About) Page - Scroll Effect
 * Adds shadow effect to navigation bar on scroll
 */
document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('topNav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-md');
            nav.classList.remove('shadow-sm');
        } else {
            nav.classList.remove('shadow-md');
            nav.classList.add('shadow-sm');
        }
    });
});
