document.addEventListener('DOMContentLoaded', () => {
    console.log('Order Management Loaded');

    // --- Tab Switching Logic (Frontend Only Mockup) ---
    const filterTabs = document.querySelectorAll('#orderFilters .nav-link');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all
            filterTabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked
            tab.classList.add('active');

            // Optional: Filter table rows logic could go here
            console.log(`Filter changed to: ?{tab.textContent.trim()}`);
        });
    });

    // --- Checkbox "Select All" Logic ---
    const selectAllCheckbox = document.getElementById('selectAll');
    const rowCheckboxes = document.querySelectorAll('.row-checkbox');

    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function () {
            rowCheckboxes.forEach(cb => {
                cb.checked = this.checked;
            });
        });
    }

    // --- Search functionality (Frontend Only Mockup) ---
    const searchInput = document.getElementById('orderSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.orders-table tbody tr');

            rows.forEach(row => {
                const text = row.innerText.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
});
