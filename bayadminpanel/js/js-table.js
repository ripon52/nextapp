/* ===================================
   TABLE COMPONENTS JAVASCRIPT
   js-table.js
   =================================== */

// ========================================
// COMPONENT 2: Enhanced Table with HTML Pagination
// ========================================

// Search functionality for Component 2
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput2');
    const table = document.getElementById('enhancedTable');
    const tbody = document.getElementById('enhancedTableBody');

    if (searchInput && tbody) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const rows = tbody.getElementsByTagName('tr');

            let visibleCount = 0;

            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                const text = row.textContent.toLowerCase();

                if (text.includes(searchTerm)) {
                    row.style.display = '';
                    visibleCount++;
                } else {
                    row.style.display = 'none';
                }
            }

            // Update pagination info
            updatePaginationInfo(visibleCount);
        });
    }

    // Initialize pagination for Component 2
    initializeHTMLPagination();
});

// HTML-based Pagination for Component 2
function initializeHTMLPagination() {
    const table = document.getElementById('enhancedTable');
    const tbody = document.getElementById('enhancedTableBody');
    const pagination = document.getElementById('pagination2');

    if (!tbody || !pagination) return;

    const rowsPerPage = 5;
    let currentPage = 1;
    const rows = Array.from(tbody.getElementsByTagName('tr'));

    function displayPage(page) {
        const startIndex = (page - 1) * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;

        rows.forEach((row, index) => {
            if (row.style.display === 'none') return; // Skip hidden rows from search

            if (index >= startIndex && index < endIndex) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });

        // Update pagination buttons
        updatePaginationButtons(page, Math.ceil(rows.length / rowsPerPage));

        // Update info
        document.getElementById('showingStart2').textContent = startIndex + 1;
        document.getElementById('showingEnd2').textContent = Math.min(endIndex, rows.length);
        document.getElementById('totalEntries2').textContent = rows.length;
    }

    function updatePaginationButtons(current, total) {
        pagination.innerHTML = '';

        // Previous button
        const prevLi = document.createElement('li');
        prevLi.className = 'page-item' + (current === 1 ? ' disabled' : '');
        prevLi.innerHTML = '<a class="page-link" href="#">Previous</a>';
        prevLi.addEventListener('click', function(e) {
            e.preventDefault();
            if (current > 1) {
                currentPage = current - 1;
                displayPage(currentPage);
            }
        });
        pagination.appendChild(prevLi);

        // Page numbers
        for (let i = 1; i <= total; i++) {
            const pageLi = document.createElement('li');
            pageLi.className = 'page-item' + (i === current ? ' active' : '');
            pageLi.innerHTML = `<a class="page-link" href="#">${i}</a>`;
            pageLi.addEventListener('click', function(e) {
                e.preventDefault();
                currentPage = i;
                displayPage(currentPage);
            });
            pagination.appendChild(pageLi);
        }

        // Next button
        const nextLi = document.createElement('li');
        nextLi.className = 'page-item' + (current === total ? ' disabled' : '');
        nextLi.innerHTML = '<a class="page-link" href="#">Next</a>';
        nextLi.addEventListener('click', function(e) {
            e.preventDefault();
            if (current < total) {
                currentPage = current + 1;
                displayPage(currentPage);
            }
        });
        pagination.appendChild(nextLi);
    }

    // Initial display
    displayPage(currentPage);
}

function updatePaginationInfo(visibleCount) {
    document.getElementById('showingEnd2').textContent = visibleCount;
    document.getElementById('totalEntries2').textContent = visibleCount;
}

// ========================================
// EXPORT FUNCTIONS for Component 2
// ========================================

// Export to CSV
function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');
    const csv = [];

    for (let i = 0; i < rows.length; i++) {
        const row = [], cols = rows[i].querySelectorAll('td, th');

        for (let j = 0; j < cols.length; j++) {
            // Get text content and clean it
            let text = cols[j].innerText.replace(/"/g, '""');
            row.push('"' + text + '"');
        }

        csv.push(row.join(','));
    }

    // Download CSV
    downloadFile(csv.join('\n'), filename, 'text/csv');
    showToast('Table exported to CSV successfully!', 'success');
}

// Export to Excel
function exportTableToExcel(tableId, filename) {
    const table = document.getElementById(tableId);
    const html = table.outerHTML;
    const url = 'data:application/vnd.ms-excel,' + encodeURIComponent(html);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename + '.xls';
    link.click();
    showToast('Table exported to Excel successfully!', 'success');
}

// Export to PDF (basic implementation)
function exportTableToPDF(tableId) {
    showToast('PDF export requires additional library. Use Print instead.', 'info');
    window.print();
}

// Helper function to download file
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

// ========================================
// COMPONENT 3: DataTables Integration
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize DataTable
    if (typeof $.fn.DataTable !== 'undefined') {
        const dataTable = $('#dataTable').DataTable({
            pageLength: 10,
            lengthMenu: [[5, 10, 25, 50, -1], [5, 10, 25, 50, "All"]],
            order: [[0, 'asc']],
            language: {
                search: "_INPUT_",
                searchPlaceholder: "Search in table...",
                lengthMenu: "Show _MENU_ entries",
                info: "Showing _START_ to _END_ of _TOTAL_ entries",
                infoEmpty: "Showing 0 to 0 of 0 entries",
                infoFiltered: "(filtered from _MAX_ total entries)",
                paginate: {
                    first: "First",
                    last: "Last",
                    next: "Next",
                    previous: "Previous"
                }
            },
            columnDefs: [
                { orderable: true, targets: '_all' }
            ],
            responsive: true,
            autoWidth: false
        });

        // Export buttons for Component 3
        document.getElementById('exportCSV3')?.addEventListener('click', function(e) {
            e.preventDefault();
            exportDataTableToCSV(dataTable, 'employees.csv');
        });

        document.getElementById('exportExcel3')?.addEventListener('click', function(e) {
            e.preventDefault();
            exportDataTableToExcel(dataTable, 'employees');
        });

        document.getElementById('exportPDF3')?.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('PDF export requires additional library. Use Print instead.', 'info');
            window.print();
        });

        document.getElementById('print3')?.addEventListener('click', function(e) {
            e.preventDefault();
            window.print();
        });
    }
});

// Export DataTable to CSV
function exportDataTableToCSV(dataTable, filename) {
    const data = dataTable.buttons ? dataTable.buttons.exportData() : getDataTableData(dataTable);
    const csv = [];

    // Add header
    const header = [];
    $('#dataTable thead th').each(function() {
        header.push('"' + $(this).text() + '"');
    });
    csv.push(header.join(','));

    // Add rows
    dataTable.rows({ search: 'applied' }).every(function() {
        const row = [];
        const data = this.data();
        data.forEach(function(cell) {
            // Remove HTML tags and clean text
            const text = $('<div>').html(cell).text().replace(/"/g, '""');
            row.push('"' + text + '"');
        });
        csv.push(row.join(','));
    });

    downloadFile(csv.join('\n'), filename, 'text/csv');
    showToast('DataTable exported to CSV successfully!', 'success');
}

// Export DataTable to Excel
function exportDataTableToExcel(dataTable, filename) {
    let html = '<table>';

    // Add header
    html += '<thead><tr>';
    $('#dataTable thead th').each(function() {
        html += '<th>' + $(this).text() + '</th>';
    });
    html += '</tr></thead>';

    // Add rows
    html += '<tbody>';
    dataTable.rows({ search: 'applied' }).every(function() {
        html += '<tr>';
        const data = this.data();
        data.forEach(function(cell) {
            const text = $('<div>').html(cell).text();
            html += '<td>' + text + '</td>';
        });
        html += '</tr>';
    });
    html += '</tbody></table>';

    const url = 'data:application/vnd.ms-excel,' + encodeURIComponent(html);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename + '.xls';
    link.click();
    showToast('DataTable exported to Excel successfully!', 'success');
}

// Helper function to get DataTable data
function getDataTableData(dataTable) {
    const data = {
        header: [],
        body: []
    };

    // Get header
    $('#dataTable thead th').each(function() {
        data.header.push($(this).text());
    });

    // Get rows
    dataTable.rows({ search: 'applied' }).every(function() {
        data.body.push(this.data());
    });

    return data;
}

// ========================================
// TOAST NOTIFICATION
// ========================================

function showToast(message, type = 'info') {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toastId = 'toast-' + Date.now();
    const iconMap = {
        success: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/></svg>',
        error: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/></svg>',
        warning: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="currentColor" stroke-width="2"/></svg>',
        info: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2"/></svg>'
    };

    const bgColorMap = {
        success: 'bg-success',
        error: 'bg-danger',
        warning: 'bg-warning',
        info: 'bg-info'
    };

    const toastHTML = `
        <div class="toast align-items-center text-white ${bgColorMap[type]} border-0" id="${toastId}" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body d-flex align-items-center gap-2">
                    ${iconMap[type]}
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHTML);

    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement, { delay: 3000 });
    toast.show();

    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', function() {
        toastElement.remove();
    });
}

// ========================================
// PRINT STYLES
// ========================================

// Add print-specific styles
const printStyles = `
    @media print {
        .sidebar,
        .header,
        .page-header,
        .table-toolbar-custom,
        .card-header .btn,
        .dropdown,
        #dataTable_wrapper .dataTables_length,
        #dataTable_wrapper .dataTables_filter,
        #dataTable_wrapper .dataTables_paginate {
            display: none !important;
        }

        .card {
            border: none;
            box-shadow: none;
        }

        .table {
            font-size: 10pt;
        }

        .table thead th {
            background-color: #f8f9fa !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }

        .badge {
            border: 1px solid #000;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }
    }
`;

// Inject print styles
const styleElement = document.createElement('style');
styleElement.textContent = printStyles;
document.head.appendChild(styleElement);
