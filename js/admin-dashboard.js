/**
 * Admin Dashboard - Interactions
 * Handles mobile menu toggle and user profile dropdown
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle (Sidebar if we had one, but here we just mock it or toggle something)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            alert('Mobile menu clicked - Implement sidebar toggle here');
        });
    }

    // 2. User Profile Dropdown Toggle
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userDropdown = document.getElementById('user-dropdown');
    const userMenuContainer = document.getElementById('user-menu-container');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent document click from immediately closing it
            userDropdown.classList.toggle('hidden');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (userMenuContainer && !userMenuContainer.contains(e.target)) {
                if (!userDropdown.classList.contains('hidden')) {
                    userDropdown.classList.add('hidden');
                }
            }
        });
    }
});
