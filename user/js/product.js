// Product Page JS

document.addEventListener('DOMContentLoaded', () => {
    // Price Range Slider Display
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            priceValue.textContent = '?' + e.target.value;
        });
    }

    // Mobile Filter Toggle
    const openBtn = document.getElementById('openFilterBtn');
    const closeBtn = document.getElementById('closeFilterBtn');
    const sidebar = document.querySelector('.filter-sidebar-col');

    if (openBtn && sidebar) {
        openBtn.addEventListener('click', () => {
            sidebar.classList.add('show-mobile');
            // Add backdrop logic here if needed for fuller implementation
        });
    }

    if (closeBtn && sidebar) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('show-mobile');
        });
    }
});
