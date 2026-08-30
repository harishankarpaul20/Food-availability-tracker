import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppNotification, NotificationType } from '../types';
import { notificationService } from '../services/notificationService';
import { storageService } from '../services/storageService';
import { useAuth } from './AuthContext';

interface ToastItem {
  id: string;
  type: NotificationType | 'SUCCESS' | 'ERROR' | 'INFO';
  title: string;
  message: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  showToast: (title: string, message: string, type?: ToastItem['type']) => void;
  toasts: ToastItem[];
  removeToast: (id: string) => void;
  refreshNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, role } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    storageService.initStorage();
    return notificationService.getNotificationsForUser(currentUser.id, role);
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const refreshNotifications = useCallback(() => {
    setNotifications([...notificationService.getNotificationsForUser(currentUser.id, role)]);
  }, [currentUser.id, role]);

  useEffect(() => {
    refreshNotifications();
  }, [currentUser.id, role, refreshNotifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    notificationService.markAsRead(id);
    refreshNotifications();
  };

  const markAllAsRead = () => {
    notificationService.markAllAsRead(currentUser.id, role);
    refreshNotifications();
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (title: string, message: string, type: ToastItem['type'] = 'INFO') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastItem = { id, title, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        showToast,
        toasts,
        removeToast,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
