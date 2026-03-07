'use client';

import { useState, useRef, useEffect } from 'react';
import { useSidebar } from '@/lib/context/SidebarContext';
import { useNotifications } from '@/lib/context/NotificationContext';
import { useAuth } from '@/lib/Support/hook/authHook';
import { useTheme } from '@/lib/hooks/useTheme';
import { getUser, getUserFullName } from '@/utils/helper';

export function Header() {
  const { toggle } = useSidebar();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const { logout } = useAuth();
  const { theme, toggle: toggleTheme } = useTheme();
  const [lang, setLang] = useState('EN');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const langDropdownRef = useRef<HTMLDivElement>(null);
  const notifDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  const user = getUser();

  const handleLogout = async () => {
    await logout();
    setActiveDropdown(null);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeDropdown === 'lang' && langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
      if (activeDropdown === 'notifications' && notifDropdownRef.current && !notifDropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
      if (activeDropdown === 'user' && userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeDropdown]);

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <header className="header">
      {/* Sidebar Toggle */}
      <button
        onClick={toggle}
        className="sidebar-toggle"
        aria-label="Toggle sidebar"
      >
        <i className="fa-solid fa-bars"></i>
      </button>

      {/* Search */}
      <div className="header-search d-none d-md-flex">
        <i className="fa-solid fa-magnifying-glass search-icon"></i>
        <input
          type="text"
          placeholder="Search anything..."
          className="search-input"
        />
        <span className="search-shortcut">⌘K</span>
      </div>

      {/* Actions */}
      <div className="header-actions" style={{ gap: '6px' }}>
        {/* Language Selector */}
        <div className="dropdown" ref={langDropdownRef}>
          <button
            className="header-btn d-flex align-items-center gap-2"
            type="button"
            onClick={() => toggleDropdown('lang')}
            aria-label="Select language"
            style={{
              background: activeDropdown === 'lang' ? 'var(--bg-surface-secondary)' : 'transparent',
              color: activeDropdown === 'lang' ? 'var(--text-primary)' : 'var(--text-secondary)',
              padding: '0 12px'
            }}
          >
            <img
              src={`https://flagcdn.com/w40/${lang === 'EN' ? 'us' : lang.toLowerCase()}.png`}
              alt={lang}
              style={{ width: '20px', height: '14px', borderRadius: '2px' }}
            />
            <span className="d-none d-sm-inline" style={{ fontWeight: 500 }}>{lang}</span>
          </button>
          {activeDropdown === 'lang' && (
            <ul className="dropdown-menu dropdown-menu-end show" style={{ minWidth: '160px' }}>
              {['EN', 'ES', 'FR', 'DE'].map((l) => (
                <li key={l}>
                  <button
                    className="dropdown-item d-flex align-items-center"
                    onClick={() => { setLang(l); setActiveDropdown(null); }}
                    style={{ gap: '10px', padding: '10px 16px' }}
                  >
                    <img
                      src={`https://flagcdn.com/w40/${l === 'EN' ? 'us' : l.toLowerCase()}.png`}
                      alt={l}
                      style={{ width: '20px', height: '14px', borderRadius: '2px', flexShrink: 0 }}
                    />
                    <span>{l === 'EN' ? 'English' : l === 'ES' ? 'Español' : l === 'FR' ? 'Français' : 'Deutsch'}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Light/Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="header-btn"
          type="button"
          aria-label="Toggle theme"
          style={{
            background: 'transparent',
            color: 'var(--text-secondary)'
          }}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>

        {/* Notifications */}
        <div className="dropdown" ref={notifDropdownRef}>
          <button
            className="header-btn d-flex align-items-center justify-content-center"
            type="button"
            onClick={() => toggleDropdown('notifications')}
            aria-label="Notifications"
            style={{
              position: 'relative',
              background: activeDropdown === 'notifications' ? 'var(--bg-surface-secondary)' : 'transparent',
              color: activeDropdown === 'notifications' ? 'var(--text-primary)' : 'var(--text-secondary)',
              width: '40px',
              height: '40px'
            }}
          >
            <i className="fa-solid fa-bell" style={{ fontSize: '18px' }}></i>
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>
          {activeDropdown === 'notifications' && (
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu-lg p-0 show" style={{ minWidth: '320px' }}>
              <li className="notification-header">
                <h6 className="mb-0">Notifications</h6>
                {unreadCount > 0 && <span className="badge bg-primary">{unreadCount} New</span>}
              </li>
              <li style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {notifications.slice(0, 5).map((notif) => (
                  <a
                    key={notif.id}
                    href="#"
                    className="dropdown-item d-flex align-items-start py-3"
                    onClick={(e) => { e.preventDefault(); markAsRead(notif.id); }}
                    style={{
                      backgroundColor: !notif.read ? 'var(--bg-surface-secondary)' : 'transparent',
                      borderLeft: !notif.read ? '3px solid var(--primary)' : '3px solid transparent',
                      padding: '12px 16px',
                      gap: '12px'
                    }}
                  >
                    <div className={`d-flex align-items-center justify-content-center rounded ${
                      notif.type === 'success' ? 'bg-success bg-opacity-10 text-success' :
                      notif.type === 'info' ? 'bg-info bg-opacity-10 text-info' :
                      notif.type === 'warning' ? 'bg-warning bg-opacity-10 text-warning' :
                      'bg-danger bg-opacity-10 text-danger'
                    }`} style={{ width: '36px', height: '36px', flexShrink: 0 }}>
                      <i className={`fa-solid ${
                        notif.type === 'success' ? 'fa-check' :
                        notif.type === 'info' ? 'fa-user' :
                        notif.type === 'warning' ? 'fa-triangle-exclamation' :
                        'fa-circle-xmark'
                      }`}></i>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p className="mb-0 small fw-semibold text-truncate">{notif.title}</p>
                      <p className="mb-0 small text-muted text-truncate">{notif.description}</p>
                      <p className="mb-0 small text-muted mt-1">{notif.time}</p>
                    </div>
                  </a>
                ))}
              </li>
              <li>
                <a className="dropdown-item text-center fw-semibold" href="/notifications" onClick={() => setActiveDropdown(null)} style={{ padding: '12px 16px' }}>
                  View all notifications
                </a>
              </li>
            </ul>
          )}
        </div>

        {/* User Menu */}
        <div className="dropdown user-menu" ref={userDropdownRef}>
          <button
            className="header-btn d-flex align-items-center gap-2"
            type="button"
            onClick={() => toggleDropdown('user')}
            aria-label="User menu"
            style={{
              background: activeDropdown === 'user' ? 'var(--bg-surface-secondary)' : 'transparent',
              color: activeDropdown === 'user' ? 'var(--text-primary)' : 'var(--text-secondary)',
              padding: '6px 12px'
            }}
          >
            <div className="position-relative" style={{ flexShrink: 0 }}>
              <div className="d-flex align-items-center justify-content-center text-white fw-semibold rounded" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
                {getUserFullName()?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="position-absolute bottom-0 end-0 rounded-circle border border-white" style={{ width: '10px', height: '10px', backgroundColor: 'var(--success)' }}></span>
            </div>
            <div className="d-none d-lg-block text-start" style={{ minWidth: 0 }}>
              <p className="mb-0 small fw-semibold" style={{ lineHeight: '1.2' }}>{getUserFullName() || 'User'}</p>
              <p className="mb-0 small text-muted" style={{ lineHeight: '1.2', fontSize: '11px' }}>{user?.user_type || 'Admin'}</p>
            </div>
          </button>
          {activeDropdown === 'user' && (
            <ul className="dropdown-menu dropdown-menu-end show" style={{ minWidth: '180px' }}>
              <li>
                <a className="dropdown-item d-flex align-items-center" href="/profile" onClick={() => setActiveDropdown(null)} style={{ gap: '10px', padding: '10px 16px' }}>
                  <i className="fa-solid fa-user" style={{ width: '16px', textAlign: 'center', flexShrink: 0 }}></i>
                  <span>My Profile</span>
                </a>
              </li>
              <li>
                <a className="dropdown-item d-flex align-items-center" href="/settings" onClick={() => setActiveDropdown(null)} style={{ gap: '10px', padding: '10px 16px' }}>
                  <i className="fa-solid fa-gear" style={{ width: '16px', textAlign: 'center', flexShrink: 0 }}></i>
                  <span>Settings</span>
                </a>
              </li>
              <li><hr className="dropdown-divider" style={{ margin: '8px 0' }} /></li>
              <li>
                <button className="dropdown-item d-flex align-items-center text-danger" onClick={handleLogout} style={{ gap: '10px', padding: '10px 16px' }}>
                  <i className="fa-solid fa-arrow-right-from-bracket" style={{ width: '16px', textAlign: 'center', flexShrink: 0 }}></i>
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
