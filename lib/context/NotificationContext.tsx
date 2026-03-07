'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type NotificationType = 'success' | 'info' | 'warning' | 'danger';

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: NotificationType;
  read: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'time' | 'read'>) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// Demo notifications
const demoNotifications: Notification[] = [
  {
    id: '1',
    title: 'Order Completed',
    description: 'Your order #1234 has been delivered',
    time: '2 min ago',
    type: 'success',
    read: false,
  },
  {
    id: '2',
    title: 'New User Registered',
    description: 'Sarah Wilson joined the platform',
    time: '15 min ago',
    type: 'info',
    read: false,
  },
  {
    id: '3',
    title: 'Low Stock Alert',
    description: 'Product SKU-8892 is running low',
    time: '1 hour ago',
    type: 'warning',
    read: false,
  },
  {
    id: '4',
    title: 'Payment Failed',
    description: 'Transaction #9821 was declined',
    time: '2 hours ago',
    type: 'danger',
    read: true,
  },
];

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(demoNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'time' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      time: 'Just now',
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  return (
    <NotificationContext
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification,
      }}
    >
      {children}
    </NotificationContext>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used within NotificationProvider');
  return context;
}
