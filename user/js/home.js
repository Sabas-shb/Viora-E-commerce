// Home Page Specific JS

document.addEventListener('DOMContentLoaded', () => {
    // Product Filter Logic
    const filterButtons = document.querySelectorAll('.product-filter-tabs button');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            // In a real app, this would filter the product grid
            // For now, we verify the visual feedback
            console.log('Filter changed to:', btn.dataset.filter);
        });
    });
});
