/**
 * Mobile Navbar Toggle Logic
 * Handles showing/hiding the navigation menu on mobile devices
 */
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtns = document.querySelectorAll('button.md\\:hidden');
    
    mobileMenuBtns.forEach(btn => {
        const nav = btn.closest('nav');
        if (!nav) return;
        
        // We find the containers ONCE before any classes are toggled
        const desktopLinks = nav.querySelector('.hidden.md\\:flex');
        const desktopTrailing = nav.querySelector('.hidden.md\\:block'); 
        
        btn.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('mobile-menu-open');
            
            if (isOpen) {
                // Change icon to close
                const icon = btn.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'close';
                
                // Show links
                if (desktopLinks) {
                    desktopLinks.classList.remove('hidden');
                    desktopLinks.classList.add('flex', 'flex-col', 'absolute', 'top-20', 'left-0', 'w-full', 'bg-surface', 'p-6', 'gap-4', 'z-40', 'border-b', 'border-outline-variant/30');
                    // Remove conflicting horizontal desktop classes to prevent issues
                    desktopLinks.classList.remove('items-center');
                }
                
                // Show trailing action
                if (desktopTrailing) {
                    desktopTrailing.classList.remove('hidden');
                    desktopTrailing.classList.add('flex', 'absolute', 'top-[300px]', 'left-0', 'w-full', 'px-6', 'pb-6', 'bg-surface', 'z-40', 'shadow-lg');
                }
            } else {
                // Change icon back to menu
                const icon = btn.querySelector('.material-symbols-outlined');
                if (icon) icon.textContent = 'menu';
                
                // Hide links
                if (desktopLinks) {
                    desktopLinks.classList.add('hidden');
                    desktopLinks.classList.remove('flex', 'flex-col', 'absolute', 'top-20', 'left-0', 'w-full', 'bg-surface', 'p-6', 'gap-4', 'z-40', 'border-b', 'border-outline-variant/30');
                    desktopLinks.classList.add('items-center');
                }
                
                // Hide trailing action
                if (desktopTrailing) {
                    desktopTrailing.classList.add('hidden');
                    desktopTrailing.classList.remove('flex', 'absolute', 'top-[300px]', 'left-0', 'w-full', 'px-6', 'pb-6', 'bg-surface', 'z-40', 'shadow-lg');
                }
            }
        });
        
        // Fix for resizing window: if menu is open and window becomes desktop size, close it
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768 && nav.classList.contains('mobile-menu-open')) {
                // simulate a click to gracefully close
                btn.click(); 
            }
        });
    });
});
