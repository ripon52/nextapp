'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '@/lib/context/SidebarContext';
import { useState, useEffect } from 'react';

interface MenuItem {
  href: string;
  icon: string;
  label: string;
  badge?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { href: '/console/admin/dashboard', icon: 'fa-house-circle-check', label: 'Dashboard' },
  {
    href: '/console/admin',
    icon: 'fa-users',
    label: 'Admin Console',
    children: [
      { href: '/console/admin/dashboard', icon: '', label: 'Dashboard' },
      { href: '/console/admin/users', icon: '', label: 'Users' },
      { href: '/console/admin/roles', icon: '', label: 'Roles' },
      { href: '/console/admin/settings', icon: '', label: 'Settings' },
    ],
  },
  {
    href: '/console/accounting',
    icon: 'fa-calculator',
    label: 'Accounting',
    children: [
      { href: '/console/accounting/overview', icon: '', label: 'Overview' },
      { href: '/console/accounting/journal-entries', icon: '', label: 'Journal Entries' },
      { href: '/console/accounting/ledger', icon: '', label: 'Ledger' },
      { href: '/console/accounting/balance-sheet', icon: '', label: 'Balance Sheet' },
    ],
  },
  {
    href: '/console/sales',
    icon: 'fa-cart-shopping',
    label: 'Sales',
    children: [
      { href: '/console/sales/orders', icon: '', label: 'Orders' },
      { href: '/console/sales/invoices', icon: '', label: 'Invoices' },
      { href: '/console/sales/customers', icon: '', label: 'Customers' },
      { href: '/console/sales/payments', icon: '', label: 'Payments' },
    ],
  },
  {
    href: '/console/purchase',
    icon: 'fa-cart',
    label: 'Purchase',
    children: [
      { href: '/console/purchase/orders', icon: '', label: 'Purchase Orders' },
      { href: '/console/purchase/bills', icon: '', label: 'Bills' },
      { href: '/console/purchase/vendors', icon: '', label: 'Vendors' },
    ],
  },
  {
    href: '/console/inventory',
    icon: 'fa-box',
    label: 'Inventory',
    children: [
      { href: '/console/inventory/products', icon: '', label: 'Products' },
      { href: '/console/inventory/categories', icon: '', label: 'Categories' },
      { href: '/console/inventory/stock-movements', icon: '', label: 'Stock Movements' },
    ],
  },
  {
    href: '/console/hr',
    icon: 'fa-id-card',
    label: 'HR',
    children: [
      { href: '/console/hr/employees', icon: '', label: 'Employees' },
      { href: '/console/hr/payroll', icon: '', label: 'Payroll' },
      { href: '/console/hr/attendance', icon: '', label: 'Attendance' },
      { href: '/console/hr/leave', icon: '', label: 'Leave' },
    ],
  },
  {
    href: '/console/settings',
    icon: 'fa-gear',
    label: 'Settings',
    children: [
      { href: '/console/settings/company', icon: '', label: 'Company' },
      { href: '/console/settings/users', icon: '', label: 'Users' },
      { href: '/console/settings/roles', icon: '', label: 'Roles' },
    ],
  },
];

export function Sidebar() {
  const { isCollapsed, toggle, isMobileOpen, closeMobile } = useSidebar();
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  // Close mobile on route change
  useEffect(() => {
    if (window.innerWidth <= 991) closeMobile();
  }, [pathname, closeMobile]);

  const handleMenuClick = (href: string, hasChildren: boolean, e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setExpandedMenu(expandedMenu === href ? null : href);
    } else {
      closeMobile();
    }
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 d-lg-none" onClick={closeMobile} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`} id="sidebar">
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="logo-icon">B</div>
          {!isCollapsed && <span className="logo-text">Bay</span>}
        </div>

        {/* Menu */}
        <nav className="sidebar-menu">
          <div className="menu-label"><span>Main Menu</span></div>

          {menuItems.map((item) => (
            <div key={item.href} className="menu-item">
              {item.children ? (
                <>
                  <button
                    type="button"
                    className={`menu-link ${isActive(item.href) ? 'activeMenu' : ''}`}
                    onClick={(e) => handleMenuClick(item.href, true, e)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      width: '100%',
                      padding: isCollapsed ? '12px' : '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: isCollapsed ? '0' : '12px',
                      color: 'rgba(255, 255, 255, 0.6)',
                      borderRadius: 'var(--radius)',
                      textDecoration: 'none',
                      transition: 'all 0.15s ease',
                      position: 'relative',
                      justifyContent: isCollapsed ? 'center' : 'flex-start'
                    }}
                    title={isCollapsed ? item.label : ''}
                  >
                    <span className="menu-icon">
                      <i className={`fa-solid ${item.icon}`}></i>
                    </span>
                    {!isCollapsed && <span className="menu-text">{item.label}</span>}
                    {!isCollapsed && item.badge && <span className="badge bg-primary">{item.badge}</span>}
                    {!isCollapsed && (
                      <span className="menu-arrow">
                        <i className="fa-solid fa-chevron-right" style={{
                          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          transform: expandedMenu === item.href ? 'rotate(90deg)' : 'rotate(0deg)',
                          display: 'inline-block'
                        }}></i>
                      </span>
                    )}
                  </button>
                  {!isCollapsed && (
                    <div className="submenu" style={{
                      maxHeight: expandedMenu === item.href ? '500px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease-in-out, transform 0.25s ease-in-out',
                      opacity: expandedMenu === item.href ? '1' : '0',
                      transform: expandedMenu === item.href ? 'translateY(0)' : 'translateY(-8px)',
                      paddingLeft: '44px',
                      marginTop: expandedMenu === item.href ? '4px' : '0'
                    }}>
                      {item.children.map((child, index) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`menu-link ${isActive(child.href) ? 'active' : ''}`}
                          style={{
                            padding: '8px 12px',
                            fontSize: '13px',
                            display: 'block',
                            opacity: expandedMenu === item.href ? '1' : '0',
                            transform: expandedMenu === item.href ? 'translateX(0)' : 'translateX(-8px)',
                            transition: `opacity 0.2s ease-in-out ${index * 0.03}s, transform 0.2s ease-in-out ${index * 0.03}s`
                          }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`menu-link ${isActive(item.href) ? 'activeMenu' : ''}`}
                  onClick={(e) => handleMenuClick(item.href, false, e)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: isCollapsed ? '0' : '12px',
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    padding: isCollapsed ? '12px' : '12px'
                  }}
                  title={isCollapsed ? item.label : ''}
                >
                  <span className="menu-icon">
                    <i className={`fa-solid ${item.icon}`}></i>
                  </span>
                  {!isCollapsed && <span className="menu-text">{item.label}</span>}
                  {!isCollapsed && item.badge && <span className="badge bg-primary">{item.badge}</span>}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
