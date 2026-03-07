// Ticket Management JavaScript

// Generate sample ticket data (234 tickets)
function generateSampleTickets() {
    const tickets = [];
    const subjects = [
        'Cannot access dashboard after login',
        'Billing inquiry for invoice',
        'Feature request: Export to Excel',
        'Password reset not working',
        'General inquiry about pricing plans',
        'Payment failed - Credit card declined',
        'Bug: Reports not generating correctly',
        'How to integrate with third-party API?',
        'Account upgrade confirmation',
        'Mobile app crashing on iOS',
        'Request for API documentation',
        'Unable to upload large files',
        'Email notifications not sending',
        'Two-factor authentication issues',
        'Data export taking too long',
        'User interface translation errors',
        'Performance issues with dashboard',
        'Integration with CRM not working',
        'Subscription renewal question',
        'Account deletion request',
        'Missing features in mobile app',
        'Error message when uploading images',
        'Calendar sync not working',
        'Custom branding options needed',
        'Webhook configuration help needed'
    ];

    const customers = [
        { name: 'John Smith', email: 'john.smith@example.com' },
        { name: 'Jane Doe', email: 'jane.doe@example.com' },
        { name: 'Bob Johnson', email: 'bob.johnson@example.com' },
        { name: 'Alice Williams', email: 'alice.williams@example.com' },
        { name: 'Charlie Brown', email: 'charlie.brown@example.com' },
        { name: 'David Lee', email: 'david.lee@example.com' },
        { name: 'Emma Wilson', email: 'emma.wilson@example.com' },
        { name: 'Frank Miller', email: 'frank.miller@example.com' },
        { name: 'Grace Taylor', email: 'grace.taylor@example.com' },
        { name: 'Henry Anderson', email: 'henry.anderson@example.com' },
        { name: 'Iris Martinez', email: 'iris.martinez@example.com' },
        { name: 'Jack Robinson', email: 'jack.robinson@example.com' },
        { name: 'Kate Thomas', email: 'kate.thomas@example.com' },
        { name: 'Leo Garcia', email: 'leo.garcia@example.com' },
        { name: 'Maria Rodriguez', email: 'maria.rodriguez@example.com' },
        { name: 'Nathan White', email: 'nathan.white@example.com' },
        { name: 'Olivia Harris', email: 'olivia.harris@example.com' },
        { name: 'Peter Clark', email: 'peter.clark@example.com' },
        { name: 'Quinn Lewis', email: 'quinn.lewis@example.com' },
        { name: 'Rachel Walker', email: 'rachel.walker@example.com' }
    ];

    const categories = ['Technical Support', 'Billing', 'General Inquiry', 'Feature Request', 'Bug Report'];
    const priorities = ['critical', 'high', 'medium', 'low'];
    const statuses = ['open', 'in-progress', 'resolved', 'closed'];
    const assignees = ['Sarah Johnson', 'Mike Davis', 'Emily Chen', 'David Lee', 'Alex Turner'];

    for (let i = 1; i <= 234; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const daysAgo = Math.floor(Math.random() * 30);
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);

        tickets.push({
            id: `TKT-2024-${String(i).padStart(3, '0')}`,
            subject: subjects[Math.floor(Math.random() * subjects.length)] + (i > 25 ? ` #${i}` : ''),
            customer: customer.name,
            customerEmail: customer.email,
            category: categories[Math.floor(Math.random() * categories.length)],
            priority: priorities[Math.floor(Math.random() * priorities.length)],
            status: statuses[Math.floor(Math.random() * statuses.length)],
            assignedTo: assignees[Math.floor(Math.random() * assignees.length)],
            createdAt: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            updatedAt: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        });
    }

    return tickets;
}

const sampleTickets = generateSampleTickets();

// Pagination variables
let currentPage = 1;
let itemsPerPage = 10;
let filteredTickets = [...sampleTickets];

// Priority and Status configurations
const priorityConfig = {
    critical: { label: 'Critical', class: 'bg-danger', color: '#dc2626' },
    high: { label: 'High', class: 'bg-warning', color: '#ea580c' },
    medium: { label: 'Medium', class: 'bg-info', color: '#f59e0b' },
    low: { label: 'Low', class: 'bg-success', color: '#10b981' }
};

const statusConfig = {
    open: { label: 'Open', class: 'bg-primary' },
    'in-progress': { label: 'In Progress', class: 'bg-warning' },
    resolved: { label: 'Resolved', class: 'bg-success' },
    closed: { label: 'Closed', class: 'bg-secondary' }
};

// Initialize tickets table
function initializeTicketsTable() {
    const tableBody = document.querySelector('#ticketsTable tbody');
    if (!tableBody) return;

    renderTickets();
    attachFilterListeners();
    updateStatistics();
}

// Render tickets to table with pagination
function renderTickets() {
    const tableBody = document.querySelector('#ticketsTable tbody');
    if (!tableBody) return;

    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedTickets = filteredTickets.slice(startIndex, endIndex);

    if (paginatedTickets.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-5">
                    <div class="empty-state">
                        <svg width="80" height="80" fill="none" viewBox="0 0 24 24" class="empty-state-icon mx-auto mb-3">
                            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <h5 class="empty-state-title">No tickets found</h5>
                        <p class="empty-state-description">Try adjusting your filters or create a new ticket.</p>
                    </div>
                </td>
            </tr>
        `;
        updatePaginationInfo(0, 0, 0);
        renderPaginationControls(0);
        return;
    }

    tableBody.innerHTML = paginatedTickets.map(ticket => {
        const priority = priorityConfig[ticket.priority];
        const status = statusConfig[ticket.status];

        return `
            <tr onclick="viewTicket('${ticket.id}')">
                <td><span class="ticket-id">${ticket.id}</span></td>
                <td>
                    <div class="fw-medium">${ticket.subject}</div>
                </td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(ticket.customer)}&background=4f46e5&color=fff"
                             alt="${ticket.customer}"
                             class="customer-avatar me-2">
                        <div>
                            <div class="small fw-medium">${ticket.customer}</div>
                            <div class="text-muted small">${ticket.customerEmail}</div>
                        </div>
                    </div>
                </td>
                <td><span class="badge bg-light text-dark">${ticket.category}</span></td>
                <td><span class="badge ${priority.class}">${priority.label}</span></td>
                <td><span class="badge ${status.class}">${status.label}</span></td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(ticket.assignedTo)}&background=10b981&color=fff"
                             alt="${ticket.assignedTo}"
                             class="assignee-avatar me-2">
                        <span class="small">${ticket.assignedTo}</span>
                    </div>
                </td>
                <td><span class="small text-muted">${ticket.createdAt}</span></td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="event.stopPropagation(); viewTicket('${ticket.id}')" title="View">
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button class="btn btn-outline-secondary" onclick="event.stopPropagation(); editTicket('${ticket.id}')" title="Edit">
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    // Update pagination info
    updatePaginationInfo(startIndex + 1, Math.min(endIndex, filteredTickets.length), filteredTickets.length);

    // Render pagination controls
    renderPaginationControls(filteredTickets.length);
}

// Update pagination information
function updatePaginationInfo(from, to, total) {
    const showingFrom = document.getElementById('showingFrom');
    const showingTo = document.getElementById('showingTo');
    const totalRecords = document.getElementById('totalRecords');

    if (showingFrom) showingFrom.textContent = from;
    if (showingTo) showingTo.textContent = to;
    if (totalRecords) totalRecords.textContent = total;
}

// Render pagination controls
function renderPaginationControls(totalItems) {
    const paginationControls = document.getElementById('paginationControls');
    if (!paginationControls) return;

    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) {
        paginationControls.innerHTML = '';
        return;
    }

    let html = '';

    // Previous button
    html += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1}); return false;">
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                    <path d="M15 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </a>
        </li>
    `;

    // Page numbers
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // First page
    if (startPage > 1) {
        html += `<li class="page-item"><a class="page-link" href="#" onclick="changePage(1); return false;">1</a></li>`;
        if (startPage > 2) {
            html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
        html += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    // Last page
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
        html += `<li class="page-item"><a class="page-link" href="#" onclick="changePage(${totalPages}); return false;">${totalPages}</a></li>`;
    }

    // Next button
    html += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1}); return false;">
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </a>
        </li>
    `;

    paginationControls.innerHTML = html;
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderTickets();

    // Scroll to top of table
    document.querySelector('#ticketsTable')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Filter tickets
function filterTickets() {
    const statusFilter = document.getElementById('filterStatus')?.value || '';
    const priorityFilter = document.getElementById('filterPriority')?.value || '';
    const categoryFilter = document.getElementById('filterCategory')?.value || '';
    const searchQuery = document.getElementById('searchTickets')?.value.toLowerCase() || '';

    filteredTickets = sampleTickets.filter(ticket => {
        const matchesStatus = !statusFilter || ticket.status === statusFilter;
        const matchesPriority = !priorityFilter || ticket.priority === priorityFilter;
        const matchesCategory = !categoryFilter || ticket.category === categoryFilter;
        const matchesSearch = !searchQuery ||
            ticket.subject.toLowerCase().includes(searchQuery) ||
            ticket.customer.toLowerCase().includes(searchQuery) ||
            ticket.id.toLowerCase().includes(searchQuery);

        return matchesStatus && matchesPriority && matchesCategory && matchesSearch;
    });

    // Reset to first page when filtering
    currentPage = 1;
    renderTickets();
}

// Attach filter event listeners
function attachFilterListeners() {
    const filterStatus = document.getElementById('filterStatus');
    const filterPriority = document.getElementById('filterPriority');
    const filterCategory = document.getElementById('filterCategory');
    const searchTickets = document.getElementById('searchTickets');

    if (filterStatus) filterStatus.addEventListener('change', filterTickets);
    if (filterPriority) filterPriority.addEventListener('change', filterTickets);
    if (filterCategory) filterCategory.addEventListener('change', filterTickets);
    if (searchTickets) {
        searchTickets.addEventListener('input', debounce(filterTickets, 300));
    }
}

// View ticket detail
function viewTicket(ticketId) {
    console.log('Viewing ticket:', ticketId);
    window.location.href = `ticket-detail.html?id=${ticketId}`;
}

// Edit ticket
function editTicket(ticketId) {
    console.log('Editing ticket:', ticketId);
    Notify.info(`Opening ticket ${ticketId} for editing...`);
    // Add edit functionality
    setTimeout(() => {
        Alert.info('Edit Ticket', `Edit functionality for ${ticketId} coming soon!`);
    }, 500);
}

// Refresh tickets
function refreshTickets() {
    console.log('Refreshing tickets...');

    // Show loading state
    const tableBody = document.querySelector('#ticketsTable tbody');
    if (tableBody) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </td>
            </tr>
        `;
    }

    // Simulate API call
    setTimeout(() => {
        filteredTickets = [...sampleTickets];
        currentPage = 1;
        renderTickets();
        updateStatistics();
        Notify.success('Tickets refreshed successfully!');
    }, 500);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Update statistics
function updateStatistics() {
    const totalTickets = sampleTickets.length;
    const openTickets = sampleTickets.filter(t => t.status === 'open').length;
    const inProgressTickets = sampleTickets.filter(t => t.status === 'in-progress').length;
    const resolvedTickets = sampleTickets.filter(t => t.status === 'resolved').length;

    const totalEl = document.getElementById('totalTickets');
    const openEl = document.getElementById('openTickets');
    const inProgressEl = document.getElementById('inProgressTickets');
    const resolvedEl = document.getElementById('resolvedTickets');

    if (totalEl) totalEl.textContent = totalTickets;
    if (openEl) openEl.textContent = openTickets;
    if (inProgressEl) inProgressEl.textContent = inProgressTickets;
    if (resolvedEl) resolvedEl.textContent = resolvedTickets;
}

// Export tickets to CSV
function exportTicketsToCSV() {
    Alert.confirm(
        'Export Tickets',
        'Do you want to export all tickets to CSV?',
        () => {
            // User confirmed
            Alert.loading('Exporting tickets...');

            setTimeout(() => {
                const headers = ['ID', 'Subject', 'Customer', 'Email', 'Category', 'Priority', 'Status', 'Assigned To', 'Created At'];
                const csvContent = [
                    headers.join(','),
                    ...filteredTickets.map(ticket => [
                        ticket.id,
                        `"${ticket.subject}"`,
                        `"${ticket.customer}"`,
                        ticket.customerEmail,
                        `"${ticket.category}"`,
                        ticket.priority,
                        ticket.status,
                        `"${ticket.assignedTo}"`,
                        `"${ticket.createdAt}"`
                    ].join(','))
                ].join('\n');

                const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                const link = document.createElement('a');
                const url = URL.createObjectURL(blob);

                link.setAttribute('href', url);
                link.setAttribute('download', `tickets_export_${new Date().toISOString().split('T')[0]}.csv`);
                link.style.visibility = 'hidden';

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                Alert.close();
                Notify.success('Tickets exported successfully!');
            }, 1000);
        }
    );
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTicketsTable();
});
