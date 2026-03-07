/**
 * Analytics Pages JavaScript
 * Chart.js implementation for analytics-overview.html, analytics-reports.html, and analytics-realtime.html
 */

// ==================== CHART CONFIGURATIONS ====================

const chartColors = {
    primary: '#6366f1',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    purple: '#8b5cf6',
    pink: '#ec4899',
    teal: '#14b8a6',
    orange: '#f97316'
};

const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                padding: 15,
                usePointStyle: true,
                font: {
                    size: 12,
                    family: "'Inter', sans-serif"
                }
            }
        }
    }
};

// ==================== DATA GENERATORS ====================

function generateRevenueData() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentRevenue = months.map(() => Math.floor(Math.random() * 30000) + 40000);
    const previousRevenue = months.map(() => Math.floor(Math.random() * 25000) + 35000);

    return {
        labels: months,
        datasets: [
            {
                label: '2025',
                data: currentRevenue,
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: '2024',
                data: previousRevenue,
                borderColor: chartColors.info,
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }
        ]
    };
}

function generateTrafficSourcesData() {
    return {
        labels: ['Organic Search', 'Direct', 'Social Media', 'Referral', 'Email'],
        datasets: [{
            data: [45, 25, 15, 10, 5],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.warning,
                chartColors.danger,
                chartColors.info
            ],
            borderWidth: 0
        }]
    };
}

function generateCustomerActivityData() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return {
        labels: days,
        datasets: [{
            label: 'Active Customers',
            data: [450, 520, 480, 590, 670, 720, 610],
            backgroundColor: chartColors.success,
            borderRadius: 6
        }]
    };
}

function generateSalesPerformanceData() {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'];
    return {
        labels: weeks,
        datasets: [
            {
                label: 'Revenue',
                data: [65000, 59000, 80000, 81000, 76000, 85000],
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                yAxisID: 'y'
            },
            {
                label: 'Orders',
                data: [280, 245, 320, 340, 310, 365],
                borderColor: chartColors.success,
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                yAxisID: 'y1'
            }
        ]
    };
}

function generateCategoryPerformanceData() {
    return {
        labels: ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Toys'],
        datasets: [{
            data: [35, 25, 18, 12, 6, 4],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.warning,
                chartColors.danger,
                chartColors.info,
                chartColors.purple
            ],
            borderWidth: 0
        }]
    };
}

function generateRealtimeTrafficData() {
    const times = [];
    const data = [];
    const now = new Date();

    for (let i = 30; i >= 0; i--) {
        const time = new Date(now - i * 2000);
        times.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        data.push(Math.floor(Math.random() * 50) + 150);
    }

    return {
        labels: times,
        datasets: [{
            label: 'Active Users',
            data: data,
            borderColor: chartColors.primary,
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    };
}

function generateDeviceDistributionData() {
    return {
        labels: ['Desktop', 'Mobile', 'Tablet'],
        datasets: [{
            data: [55, 35, 10],
            backgroundColor: [
                chartColors.primary,
                chartColors.success,
                chartColors.warning
            ],
            borderWidth: 0
        }]
    };
}

// ==================== CHART INSTANCES ====================

let revenueChart = null;
let trafficSourcesChart = null;
let customerActivityChart = null;
let salesPerformanceChart = null;
let categoryPerformanceChart = null;
let realtimeTrafficChart = null;
let deviceDistributionChart = null;

// ==================== ANALYTICS OVERVIEW PAGE ====================

function initializeOverviewPage() {
    // Revenue Overview Chart
    const revenueCanvas = document.getElementById('revenueChart');
    if (revenueCanvas) {
        revenueChart = new Chart(revenueCanvas, {
            type: 'line',
            data: generateRevenueData(),
            options: {
                ...defaultChartOptions,
                plugins: {
                    ...defaultChartOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000) + 'k';
                            }
                        },
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Traffic Sources Chart
    const trafficCanvas = document.getElementById('trafficSourcesChart');
    if (trafficCanvas) {
        trafficSourcesChart = new Chart(trafficCanvas, {
            type: 'doughnut',
            data: generateTrafficSourcesData(),
            options: {
                ...defaultChartOptions,
                cutout: '70%',
                plugins: {
                    ...defaultChartOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Customer Activity Chart
    const customerActivityCanvas = document.getElementById('customerActivityChart');
    if (customerActivityCanvas) {
        customerActivityChart = new Chart(customerActivityCanvas, {
            type: 'bar',
            data: generateCustomerActivityData(),
            options: {
                ...defaultChartOptions,
                plugins: {
                    ...defaultChartOptions.plugins,
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// ==================== ANALYTICS REPORTS PAGE ====================

function initializeReportsPage() {
    // Sales Performance Chart
    const salesCanvas = document.getElementById('salesPerformanceChart');
    if (salesCanvas) {
        salesPerformanceChart = new Chart(salesCanvas, {
            type: 'line',
            data: generateSalesPerformanceData(),
            options: {
                ...defaultChartOptions,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    ...defaultChartOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.datasetIndex === 0) {
                                    label += '$' + context.parsed.y.toLocaleString();
                                } else {
                                    label += context.parsed.y.toLocaleString();
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000) + 'k';
                            }
                        },
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        beginAtZero: true,
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Category Performance Chart
    const categoryCanvas = document.getElementById('categoryPerformanceChart');
    if (categoryCanvas) {
        categoryPerformanceChart = new Chart(categoryCanvas, {
            type: 'pie',
            data: generateCategoryPerformanceData(),
            options: {
                ...defaultChartOptions,
                plugins: {
                    ...defaultChartOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

// ==================== ANALYTICS REALTIME PAGE ====================

let realtimeUpdateInterval = null;
let isAutoRefreshEnabled = true;

function initializeRealtimePage() {
    // Realtime Traffic Chart
    const realtimeCanvas = document.getElementById('realtimeTrafficChart');
    if (realtimeCanvas) {
        const container = realtimeCanvas.closest('.chart-container');
        
        // Set initial height based on container
        const updateChartHeight = () => {
            const containerHeight = container.offsetHeight;
            realtimeCanvas.height = containerHeight;
            if (realtimeTrafficChart) {
                realtimeTrafficChart.resize();
            }
        };

        // Create ResizeObserver to handle container size changes
        const resizeObserver = new ResizeObserver(updateChartHeight);
        resizeObserver.observe(container);

        // Initialize chart with responsive settings
        realtimeTrafficChart = new Chart(realtimeCanvas, {
            type: 'line',
            data: generateRealtimeTrafficData(),
            options: {
                ...defaultChartOptions,
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 500
                },
                plugins: {
                    ...defaultChartOptions.plugins,
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            display: true,
                            drawBorder: false,
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            padding: 10
                        }
                    },
                    x: {
                        display: true,
                        grid: {
                            display: false
                        },
                        ticks: {
                            maxRotation: 0,
                            autoSkip: true,
                            maxTicksLimit: 10
                        }
                    }
                },
                layout: {
                    padding: {
                        top: 10,
                        right: 15,
                        bottom: 10,
                        left: 15
                    }
                }
            }
        });

        // Initial height update
        updateChartHeight();
    }

    // Device Distribution Chart
    const deviceCanvas = document.getElementById('deviceChart');
    if (deviceCanvas) {
        deviceDistributionChart = new Chart(deviceCanvas, {
            type: 'doughnut',
            data: generateDeviceDistributionData(),
            options: {
                ...defaultChartOptions,
                cutout: '70%',
                plugins: {
                    ...defaultChartOptions.plugins,
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Start auto-refresh
    startRealtimeUpdates();

    // Auto-refresh toggle
    const autoRefreshToggle = document.getElementById('autoRefreshToggle');
    if (autoRefreshToggle) {
        autoRefreshToggle.addEventListener('change', function() {
            isAutoRefreshEnabled = this.checked;
            if (isAutoRefreshEnabled) {
                startRealtimeUpdates();
            } else {
                stopRealtimeUpdates();
            }
        });
    }

    // Manual refresh button
    const refreshBtn = document.getElementById('refreshDataBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            updateRealtimeMetrics();
            updateRealtimeChart();
            updateActivityFeed();
        });
    }
}

function startRealtimeUpdates() {
    if (realtimeUpdateInterval) {
        clearInterval(realtimeUpdateInterval);
    }

    realtimeUpdateInterval = setInterval(() => {
        if (isAutoRefreshEnabled) {
            updateRealtimeMetrics();
            updateRealtimeChart();
            updateActivityFeed();
        }
    }, 3000);
}

function stopRealtimeUpdates() {
    if (realtimeUpdateInterval) {
        clearInterval(realtimeUpdateInterval);
        realtimeUpdateInterval = null;
    }
}

function updateRealtimeMetrics() {
    // Update Active Users
    const activeUsersElement = document.getElementById('activeUsersValue');
    if (activeUsersElement) {
        const currentValue = parseInt(activeUsersElement.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 20) - 10;
        const newValue = Math.max(100, currentValue + change);
        activeUsersElement.textContent = newValue.toLocaleString();
    }

    // Update Page Views
    const pageViewsElement = document.getElementById('pageViewsValue');
    if (pageViewsElement) {
        const newValue = Math.floor(Math.random() * 50) + 150;
        pageViewsElement.textContent = newValue.toLocaleString();
    }

    // Update Active Carts
    const activeCartsElement = document.getElementById('activeCartsValue');
    if (activeCartsElement) {
        const currentValue = parseInt(activeCartsElement.textContent);
        const change = Math.floor(Math.random() * 4) - 2;
        const newValue = Math.max(0, currentValue + change);
        activeCartsElement.textContent = newValue;
    }

    // Update Transactions
    const transactionsElement = document.getElementById('transactionsValue');
    if (transactionsElement) {
        const currentValue = parseInt(transactionsElement.textContent);
        const change = Math.random() < 0.3 ? 1 : 0;
        const newValue = currentValue + change;
        transactionsElement.textContent = newValue;
    }
}

function updateRealtimeChart() {
    if (!realtimeTrafficChart) return;

    const newData = Math.floor(Math.random() * 50) + 150;
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // Remove oldest data point
    realtimeTrafficChart.data.labels.shift();
    realtimeTrafficChart.data.datasets[0].data.shift();

    // Add new data point
    realtimeTrafficChart.data.labels.push(timeLabel);
    realtimeTrafficChart.data.datasets[0].data.push(newData);

    realtimeTrafficChart.update('none');
}

function updateActivityFeed() {
    const activityFeed = document.getElementById('activityFeedContainer');
    if (!activityFeed) return;

    const activities = [
        { icon: 'fa-shopping-cart', color: 'bg-success', text: 'New order placed', amount: '$' + (Math.floor(Math.random() * 500) + 50) },
        { icon: 'fa-user-plus', color: 'bg-primary', text: 'New user registered', amount: '' },
        { icon: 'fa-eye', color: 'bg-info', text: 'Product viewed', amount: 'Wireless Headphones' },
        { icon: 'fa-heart', color: 'bg-danger', text: 'Product added to wishlist', amount: '' },
        { icon: 'fa-shopping-cart', color: 'bg-warning', text: 'Item added to cart', amount: '' }
    ];

    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const activityHTML = `
        <div class="activity-feed-item">
            <div class="activity-feed-icon ${randomActivity.color}">
                <i class="fa-solid ${randomActivity.icon}"></i>
            </div>
            <div class="activity-feed-content">
                <div class="activity-feed-text">
                    <strong>${randomActivity.text}</strong>
                    ${randomActivity.amount ? ' - ' + randomActivity.amount : ''}
                </div>
                <div class="activity-feed-time">${timeString}</div>
            </div>
        </div>
    `;

    activityFeed.insertAdjacentHTML('afterbegin', activityHTML);

    // Keep only latest 10 items
    const items = activityFeed.querySelectorAll('.activity-feed-item');
    if (items.length > 10) {
        items[items.length - 1].remove();
    }
}

// ==================== PAGE DETECTION & INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    // Detect which analytics page is loaded
    const pageTitle = document.querySelector('title')?.textContent || '';
    const bodyClass = document.body.className;

    // Analytics Overview Page
    if (document.getElementById('revenueChart') || pageTitle.includes('Analytics Overview')) {
        initializeOverviewPage();
    }

    // Analytics Reports Page
    if (document.getElementById('salesPerformanceChart') || pageTitle.includes('Reports')) {
        initializeReportsPage();
    }

    // Analytics Realtime Page
    if (document.getElementById('realtimeTrafficChart') || pageTitle.includes('Real-time')) {
        initializeRealtimePage();
    }
});

// ==================== CLEANUP ON PAGE UNLOAD ====================

window.addEventListener('beforeunload', function() {
    stopRealtimeUpdates();

    // Destroy all chart instances
    if (revenueChart) revenueChart.destroy();
    if (trafficSourcesChart) trafficSourcesChart.destroy();
    if (customerActivityChart) customerActivityChart.destroy();
    if (salesPerformanceChart) salesPerformanceChart.destroy();
    if (categoryPerformanceChart) categoryPerformanceChart.destroy();
    if (realtimeTrafficChart) realtimeTrafficChart.destroy();
    if (deviceDistributionChart) deviceDistributionChart.destroy();
});
