// Main Viora JS

document.addEventListener('DOMContentLoaded', () => {
    console.log('Viora Frontend Loaded');
    
    // Example: Toggle mobile menu if we implement a custom one
    // const menuToggle = document.querySelector('.menu-toggle');
    // if (menuToggle) { ... }
    
    // Initialize tooltips if using Bootstrap
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });
});
