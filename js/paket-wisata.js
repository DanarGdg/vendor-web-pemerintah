/**
 * Paket Wisata - Filter Logic
 * Handles filtering of tour package cards by category
 */
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.package-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button styles
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
                b.classList.add('bg-surface-container', 'text-on-surface', 'border', 'border-outline-variant/50');
            });

            btn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
            btn.classList.remove('bg-surface-container', 'text-on-surface', 'border', 'border-outline-variant/50');

            const filterValue = btn.getAttribute('data-filter');

            // Filter cards with animation
            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    // Small animation reset
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.3s ease';
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
