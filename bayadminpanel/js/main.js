/* ============================================
   BAY ADMIN PANEL - Main JavaScript
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const body = document.body;
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const themeToggle = document.getElementById('themeToggle');
    const searchInput = document.getElementById('searchInput');

    // ============================================
    // THEME MANAGEMENT
    // ============================================
    const ThemeManager = {
        STORAGE_KEY: 'nexus-theme',
        
        init() {
            const savedTheme = localStorage.getItem(this.STORAGE_KEY);
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme) {
                this.setTheme(savedTheme);
            } else if (prefersDark) {
                this.setTheme('dark');
            }
            
            this.updateToggleIcon();
            
            // Listen for system theme changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(this.STORAGE_KEY)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        },
        
        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(this.STORAGE_KEY, theme);
            this.updateToggleIcon();
            this.updateChartColors();
        },
        
        toggle() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
            this.showToast(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode activated`, 'info');
        },
        
        updateToggleIcon() {
            if (!themeToggle) return;
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const icon = themeToggle.querySelector('svg');
            if (icon) {
                icon.innerHTML = isDark 
                    ? '<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                    : '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
            }
        },
        
        updateChartColors() {
            // Will be called to update chart colors on theme change
            if (window.updateCharts) {
                window.updateCharts();
            }
        }
    };

    // ============================================
    // SIDEBAR MANAGEMENT
    // ============================================
    const SidebarManager = {
        STORAGE_KEY: 'nexus-sidebar-collapsed',
        
        init() {
            // Restore sidebar state
            const isCollapsed = localStorage.getItem(this.STORAGE_KEY) === 'true';
            if (isCollapsed && window.innerWidth > 991) {
                body.classList.add('sidebar-collapsed');
            }
            
            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth <= 991) {
                    body.classList.remove('sidebar-collapsed');
                    sidebar?.classList.remove('show');
                }
            });
        },
        
        toggle() {
            if (window.innerWidth <= 991) {
                sidebar?.classList.toggle('show');
            } else {
                body.classList.toggle('sidebar-collapsed');
                localStorage.setItem(this.STORAGE_KEY, body.classList.contains('sidebar-collapsed'));
            }
        },
        
        close() {
            sidebar?.classList.remove('show');
        }
    };

    // ============================================
    // MENU MANAGEMENT
    // ============================================
    const MenuManager = {
        init() {
            const menuLinks = document.querySelectorAll('.menu-link[data-bs-toggle="collapse"]');
            
            menuLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    // Close other open menus
                    const allCollapses = document.querySelectorAll('.sidebar .collapse.show');
                    allCollapses.forEach(collapse => {
                        if (collapse.id !== this.getAttribute('href').substring(1)) {
                            const bsCollapse = bootstrap.Collapse.getInstance(collapse);
                            if (bsCollapse) bsCollapse.hide();
                        }
                    });
                });
            });
            
            // Set active menu based on current page
            this.setActiveMenu();
        },
        
        setActiveMenu() {
            const currentPath = window.location.pathname;
            const menuLinks = document.querySelectorAll('.menu-link');
            
            menuLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href && (href === currentPath || currentPath.includes(href.replace('.html', '')))) {
                    link.classList.add('active');
                    
                    // Expand parent menu if in submenu
                    const parentCollapse = link.closest('.collapse');
                    if (parentCollapse) {
                        parentCollapse.classList.add('show');
                        const parentLink = document.querySelector(`[href="#${parentCollapse.id}"]`);
                        if (parentLink) {
                            parentLink.setAttribute('aria-expanded', 'true');
                        }
                    }
                }
            });
        }
    };

    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    const SearchManager = {
        init() {
            if (!searchInput) return;
            
            // Keyboard shortcut (Ctrl+K or Cmd+K)
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    searchInput.focus();
                }
                
                if (e.key === 'Escape' && document.activeElement === searchInput) {
                    searchInput.blur();
                }
            });
            
            // Search functionality
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase().trim();
                // Implement search logic here
                console.log('Searching for:', query);
            });
        }
    };

    // ============================================
    // NOTIFICATION MANAGEMENT
    // ============================================
    const NotificationManager = {
        init() {
            this.markAsRead();
        },
        
        markAsRead() {
            const notifications = document.querySelectorAll('.notification-item');
            notifications.forEach(item => {
                item.addEventListener('click', function() {
                    this.classList.remove('unread');
                    NotificationManager.updateCount();
                });
            });
        },
        
        updateCount() {
            const unreadCount = document.querySelectorAll('.notification-item.unread').length;
            const badge = document.querySelector('.notification-header .badge');
            const dot = document.querySelector('.notification-dot');
            
            if (badge) {
                badge.textContent = `${unreadCount} New`;
                if (unreadCount === 0) badge.style.display = 'none';
            }
            
            if (dot) {
                dot.style.display = unreadCount > 0 ? 'block' : 'none';
            }
        }
    };

    // ============================================
    // TOAST NOTIFICATIONS
    // ============================================
    const ToastManager = {
        container: null,
        
        init() {
            this.container = document.querySelector('.toast-container');
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.className = 'toast-container';
                document.body.appendChild(this.container);
            }
        },
        
        show(message, type = 'info', duration = 3000) {
            const toast = document.createElement('div');
            toast.className = 'toast show';
            toast.setAttribute('role', 'alert');
            toast.setAttribute('aria-live', 'assertive');
            toast.setAttribute('aria-atomic', 'true');
            
            const icons = {
                success: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                error: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                warning: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                info: '<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            };
            
            const colors = {
                success: 'var(--success)',
                error: 'var(--danger)',
                warning: 'var(--warning)',
                info: 'var(--info)'
            };
            
            toast.innerHTML = `
                <div class="toast-header">
                    <span style="color: ${colors[type]}; margin-right: 8px;">${icons[type]}</span>
                    <strong class="me-auto">${type.charAt(0).toUpperCase() + type.slice(1)}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">${message}</div>
            `;
            
            this.container.appendChild(toast);
            
            // Auto dismiss
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, duration);
            
            // Close button
            toast.querySelector('.btn-close').addEventListener('click', () => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            });
        }
    };

    // Make ToastManager globally accessible
    window.showToast = (message, type, duration) => ToastManager.show(message, type, duration);
    ThemeManager.showToast = window.showToast;

    // ============================================
    // CHARTS INITIALIZATION
    // ============================================
    const ChartManager = {
        charts: {},
        
        getColors() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            return {
                primary: '#6366f1',
                primaryLight: 'rgba(99, 102, 241, 0.2)',
                accent: '#06b6d4',
                accentLight: 'rgba(6, 182, 212, 0.2)',
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444',
                textColor: isDark ? '#94a3b8' : '#64748b',
                gridColor: isDark ? '#334155' : '#e2e8f0',
                bgColor: isDark ? '#1e293b' : '#ffffff'
            };
        },
        
        init() {
            if (typeof Chart === 'undefined') return;
            
            // Set default options
            Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
            Chart.defaults.color = this.getColors().textColor;
            
            this.initRevenueChart();
            this.initOrdersChart();
            this.initTrafficChart();
            this.initSalesChart();
        },
        
        initRevenueChart() {
            const ctx = document.getElementById('revenueChart');
            if (!ctx) return;
            
            const colors = this.getColors();
            
            this.charts.revenue = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [{
                        label: 'Revenue',
                        data: [30000, 35000, 32000, 45000, 42000, 50000, 55000, 52000, 60000, 58000, 70000, 75000],
                        borderColor: colors.primary,
                        backgroundColor: colors.primaryLight,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointHoverBackgroundColor: colors.primary,
                        pointHoverBorderColor: '#fff',
                        pointHoverBorderWidth: 2
                    }, {
                        label: 'Expenses',
                        data: [20000, 22000, 25000, 28000, 26000, 30000, 32000, 35000, 33000, 38000, 40000, 42000],
                        borderColor: colors.accent,
                        backgroundColor: colors.accentLight,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointHoverBackgroundColor: colors.accent,
                        pointHoverBorderColor: '#fff',
                        pointHoverBorderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: colors.bgColor,
                            titleColor: colors.textColor,
                            bodyColor: colors.textColor,
                            borderColor: colors.gridColor,
                            borderWidth: 1,
                            padding: 12,
                            displayColors: true,
                            callbacks: {
                                label: (ctx) => `${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: colors.textColor
                            }
                        },
                        y: {
                            grid: {
                                color: colors.gridColor,
                                drawBorder: false
                            },
                            ticks: {
                                color: colors.textColor,
                                callback: (value) => '$' + value / 1000 + 'k'
                            }
                        }
                    }
                }
            });
        },
        
        initOrdersChart() {
            const ctx = document.getElementById('ordersChart');
            if (!ctx) return;
            
            const colors = this.getColors();
            
            this.charts.orders = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Orders',
                        data: [45, 52, 38, 64, 78, 92, 68],
                        backgroundColor: colors.primary,
                        borderRadius: 8,
                        borderSkipped: false,
                        maxBarThickness: 40
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: colors.bgColor,
                            titleColor: colors.textColor,
                            bodyColor: colors.textColor,
                            borderColor: colors.gridColor,
                            borderWidth: 1,
                            padding: 12
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: colors.textColor
                            }
                        },
                        y: {
                            grid: {
                                color: colors.gridColor,
                                drawBorder: false
                            },
                            ticks: {
                                color: colors.textColor
                            }
                        }
                    }
                }
            });
        },
        
        initTrafficChart() {
            const ctx = document.getElementById('trafficChart');
            if (!ctx) return;
            
            const colors = this.getColors();
            
            this.charts.traffic = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Direct', 'Organic', 'Referral', 'Social'],
                    datasets: [{
                        data: [35, 30, 20, 15],
                        backgroundColor: [colors.primary, colors.accent, colors.success, colors.warning],
                        borderWidth: 0,
                        spacing: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '75%',
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: colors.bgColor,
                            titleColor: colors.textColor,
                            bodyColor: colors.textColor,
                            borderColor: colors.gridColor,
                            borderWidth: 1,
                            padding: 12,
                            callbacks: {
                                label: (ctx) => `${ctx.label}: ${ctx.parsed}%`
                            }
                        }
                    }
                }
            });
        },
        
        initSalesChart() {
            const ctx = document.getElementById('salesChart');
            if (!ctx) return;
            
            const colors = this.getColors();
            
            this.charts.sales = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                    datasets: [{
                        label: 'Today',
                        data: [120, 150, 180, 280, 320, 250, 300],
                        borderColor: colors.primary,
                        backgroundColor: 'transparent',
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        borderWidth: 3
                    }, {
                        label: 'Yesterday',
                        data: [100, 130, 160, 220, 280, 230, 260],
                        borderColor: colors.gridColor,
                        backgroundColor: 'transparent',
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        borderWidth: 2,
                        borderDash: [5, 5]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: colors.bgColor,
                            titleColor: colors.textColor,
                            bodyColor: colors.textColor,
                            borderColor: colors.gridColor,
                            borderWidth: 1,
                            padding: 12
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: colors.textColor
                            }
                        },
                        y: {
                            grid: {
                                color: colors.gridColor,
                                drawBorder: false
                            },
                            ticks: {
                                color: colors.textColor
                            }
                        }
                    }
                }
            });
        },
        
        update() {
            const colors = this.getColors();
            
            Object.values(this.charts).forEach(chart => {
                if (chart) {
                    chart.options.plugins.tooltip.backgroundColor = colors.bgColor;
                    chart.options.plugins.tooltip.titleColor = colors.textColor;
                    chart.options.plugins.tooltip.bodyColor = colors.textColor;
                    chart.options.plugins.tooltip.borderColor = colors.gridColor;
                    
                    if (chart.options.scales?.x) {
                        chart.options.scales.x.ticks.color = colors.textColor;
                    }
                    if (chart.options.scales?.y) {
                        chart.options.scales.y.ticks.color = colors.textColor;
                        chart.options.scales.y.grid.color = colors.gridColor;
                    }
                    
                    chart.update('none');
                }
            });
        }
    };

    // Make chart update globally accessible
    window.updateCharts = () => ChartManager.update();

    // ============================================
    // ANIMATED COUNTERS
    // ============================================
    const CounterAnimation = {
        init() {
            const counters = document.querySelectorAll('[data-counter]');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animate(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            counters.forEach(counter => observer.observe(counter));
        },
        
        animate(element) {
            const target = parseInt(element.getAttribute('data-counter'));
            const prefix = element.getAttribute('data-prefix') || '';
            const suffix = element.getAttribute('data-suffix') || '';
            const duration = 1500;
            const start = performance.now();
            
            const updateCounter = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const current = Math.floor(easeOutQuart * target);
                
                element.textContent = prefix + current.toLocaleString() + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            };
            
            requestAnimationFrame(updateCounter);
        }
    };

    // ============================================
    // INITIALIZE
    // ============================================
    document.addEventListener('DOMContentLoaded', () => {
        // Initialize all managers
        ThemeManager.init();
        SidebarManager.init();
        MenuManager.init();
        SearchManager.init();
        NotificationManager.init();
        ToastManager.init();
        ChartManager.init();
        CounterAnimation.init();
        
        // Event listeners
        sidebarToggle?.addEventListener('click', () => SidebarManager.toggle());
        sidebarOverlay?.addEventListener('click', () => SidebarManager.close());
        themeToggle?.addEventListener('click', () => ThemeManager.toggle());
        
        // Initialize Bootstrap tooltips and popovers
        const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        tooltips.forEach(tooltip => new bootstrap.Tooltip(tooltip));
        
        const popovers = document.querySelectorAll('[data-bs-toggle="popover"]');
        popovers.forEach(popover => new bootstrap.Popover(popover));
        
        // Add loading animation completion
        document.body.classList.add('loaded');
        
        console.log('BAY ADMIN PANEL initialized successfully!');
    });

})();
