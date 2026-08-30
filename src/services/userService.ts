import { User, UserRole } from '../types';
import { storageService } from './storageService';

class UserService {
  getAllUsers(): User[] {
    return storageService.getItem<User[]>(storageService.KEYS.USERS, []);
  }

  getUsers(): User[] {
    return this.getAllUsers();
  }

  getUserById(id: string): User | undefined {
    return this.getAllUsers().find((u) => u.id === id);
  }

  getCurrentUser(): User {
    const defaultUser: User = {
      id: 'user-guest-205',
      name: 'Aditya Sharma',
      email: 'aditya.sharma@example.com',
      phone: '+91 98201 22205',
      role: 'GUEST',
      roomNumber: '205',
      status: 'ACTIVE',
      createdAt: '2026-08-30T08:00:00Z',
    };
    return storageService.getItem<User>(storageService.KEYS.CURRENT_USER, defaultUser);
  }

  setCurrentUser(user: User): void {
    storageService.setItem(storageService.KEYS.CURRENT_USER, user);
  }

  saveUsers(users: User[]): void {
    storageService.setItem(storageService.KEYS.USERS, users);
  }

  addUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const users = this.getAllUsers();
    const newUser: User = {
      ...user,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    this.saveUsers(users);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const users = this.getAllUsers();
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    const updated: User = {
      ...users[index],
      ...updates,
    };
    users[index] = updated;
    this.saveUsers(users);

    const currentUser = this.getCurrentUser();
    if (currentUser.id === id) {
      this.setCurrentUser(updated);
    }

    return updated;
  }

  deleteUser(id: string): boolean {
    const users = this.getAllUsers();
    const filtered = users.filter((u) => u.id !== id);
    if (filtered.length === users.length) return false;
    this.saveUsers(filtered);
    return true;
  }

  /**
   * Fast Demo Switcher: Switches between Guest, Chef, Delivery, and Admin roles
   */
  switchRoleDemo(role: UserRole, roomNumber?: string): User {
    const allUsers = this.getAllUsers();
    let matchingUser = allUsers.find((u) => u.role === role && (!roomNumber || u.roomNumber === roomNumber));

    if (!matchingUser) {
      // Fallback
      matchingUser = allUsers.find((u) => u.role === role) || allUsers[0];
    }

    this.setCurrentUser(matchingUser);
    return matchingUser;
  }
}

export const userService = new UserService();
