document.addEventListener('DOMContentLoaded', () => {
    const tableRows = document.querySelectorAll('.transaction-table tbody tr');
    const fromDateInput = document.getElementById('fromDate');
    const toDateInput = document.getElementById('toDate');
    const applyBtn = document.getElementById('applyDateFilter');
    const resetBtn = document.getElementById('resetDateFilter');
    const quickFilterBtns = document.querySelectorAll('.quick-filters .btn');

    // Helper to parse DD-MM-YYYY to Date object
    function parseDate(dateStr) {
        if (!dateStr) return null;
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            // parts[0] is DD, parts[1] is MM, parts[2] is YYYY
            return new Date(parts[2], parts[1] - 1, parts[0]);
        }
        return null;
    }

    // Helper to format Date object to YYYY-MM-DD for input fields
    function formatDateForInput(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    // Apply filters based on current input values
    function applyFilters() {
        const fromVal = fromDateInput.value;
        const toVal = toDateInput.value;

        const fromDate = fromVal ? new Date(fromVal) : null;
        const toDate = toVal ? new Date(toVal) : null;

        if (toDate) {
            toDate.setHours(23, 59, 59, 999);
        }
        if (fromDate) {
            fromDate.setHours(0, 0, 0, 0);
        }

        tableRows.forEach(row => {
            // Date is in the 3rd column (index 2)
            const dateCell = row.cells[2];
            if (dateCell) {
                const rowDateStr = dateCell.textContent.trim();
                const rowDate = parseDate(rowDateStr);

                let show = true;
                if (rowDate) {
                    if (fromDate && rowDate < fromDate) show = false;
                    if (toDate && rowDate > toDate) show = false;
                }

                row.style.display = show ? '' : 'none';
            }
        });
    }

    // Reset filters
    function resetFilters() {
        fromDateInput.value = '';
        toDateInput.value = '';

        // Reset active quick filter
        quickFilterBtns.forEach(b => b.classList.remove('active'));
        const customBtn = document.querySelector('.quick-filters .btn[data-filter="custom"]');
        if (customBtn) customBtn.classList.add('active');

        tableRows.forEach(row => {
            row.style.display = '';
        });
    }

    // Handle Quick filter clicks
    function handleQuickFilter(e) {
        const btn = e.target;
        const filterType = btn.getAttribute('data-filter');

        // Update active class
        quickFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const today = new Date();
        let from = new Date();
        let to = new Date();

        switch (filterType) {
            case 'today':
                from = today;
                to = today;
                break;
            case '7days':
                from.setDate(today.getDate() - 7);
                to = today;
                break;
            case '30days':
                from.setDate(today.getDate() - 30);
                to = today;
                break;
            case 'month':
                from = new Date(today.getFullYear(), today.getMonth(), 1);
                to = today;
                break;
            case 'custom':
                return;
        }

        if (filterType !== 'custom') {
            fromDateInput.value = formatDateForInput(from);
            toDateInput.value = formatDateForInput(to);
            applyFilters();
        }
    }

    // Event Listeners
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const currentActive = document.querySelector('.quick-filters .btn.active');
            if (!currentActive || currentActive.getAttribute('data-filter') !== 'custom') {
                quickFilterBtns.forEach(b => b.classList.remove('active'));
                const customBtn = document.querySelector('.quick-filters .btn[data-filter="custom"]');
                if (customBtn) customBtn.classList.add('active');
            }
            applyFilters();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }

    quickFilterBtns.forEach(btn => {
        btn.addEventListener('click', handleQuickFilter);
    });

    // Handle Generate Excel Report Button
    const generateExcelBtn = document.getElementById('generateExcelReportBtn');
    if (generateExcelBtn) {
        generateExcelBtn.addEventListener('click', () => {
            alert('Exporting transaction report for the selected date range...');
        });
    }
});
