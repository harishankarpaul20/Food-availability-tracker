import { AppNotification, UserRole } from '../types';
import { storageService } from './storageService';
import { generateNotificationId } from '../utils/orderIdGenerator';

class NotificationService {
  getAllNotifications(): AppNotification[] {
    const notifs = storageService.getItem<AppNotification[]>(storageService.KEYS.NOTIFICATIONS, []);
    return notifs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getNotificationsForUser(userId: string, role: UserRole): AppNotification[] {
    const all = this.getAllNotifications();
    return all.filter((n) => {
      if (n.userId && n.userId === userId) return true;
      if (n.targetRole && n.targetRole === role) return true;
      if (!n.userId && !n.targetRole) return true; // Global notification
      return false;
    });
  }

  saveNotifications(notifs: AppNotification[]): void {
    storageService.setItem(storageService.KEYS.NOTIFICATIONS, notifs);
  }

  addNotification(notif: Omit<AppNotification, 'id' | 'createdAt' | 'read'>): AppNotification {
    const all = this.getAllNotifications();
    const newNotif: AppNotification = {
      ...notif,
      id: generateNotificationId(),
      read: false,
      createdAt: new Date().toISOString(),
    };
    all.unshift(newNotif);
    this.saveNotifications(all);
    return newNotif;
  }

  markAsRead(id: string): void {
    const all = this.getAllNotifications();
    const index = all.findIndex((n) => n.id === id);
    if (index !== -1) {
      all[index].read = true;
      this.saveNotifications(all);
    }
  }

  markAllAsRead(userId: string, role: UserRole): void {
    const all = this.getAllNotifications();
    all.forEach((n) => {
      if ((n.userId && n.userId === userId) || (n.targetRole && n.targetRole === role) || (!n.userId && !n.targetRole)) {
        n.read = true;
      }
    });
    this.saveNotifications(all);
  }

  clearNotifications(): void {
    this.saveNotifications([]);
  }
}

export const notificationService = new NotificationService();
