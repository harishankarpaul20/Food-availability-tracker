import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { userService } from '../services/userService';
import { storageService } from '../services/storageService';

interface AuthContextType {
  currentUser: User;
  isAuthenticated: boolean;
  role: UserRole;
  currentRoomNumber?: string;
  setRoomNumber: (room: string) => void;
  switchRole: (role: UserRole, roomNumber?: string) => void;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    storageService.initStorage();
    return userService.getCurrentUser();
  });

  useEffect(() => {
    userService.setCurrentUser(currentUser);
  }, [currentUser]);

  const switchRole = (role: UserRole, roomNumber?: string) => {
    const newUser = userService.switchRoleDemo(role, roomNumber);
    setCurrentUser({ ...newUser });
  };

  const setRoomNumber = (roomNumber: string) => {
    const updated = { ...currentUser, roomNumber };
    setCurrentUser(updated);
    userService.updateUser(currentUser.id, { roomNumber });
  };

  const login = (user: User) => {
    setCurrentUser(user);
    userService.setCurrentUser(user);
  };

  const logout = () => {
    // Revert to default guest
    switchRole('GUEST', '205');
  };

  const updateProfile = (updates: Partial<User>) => {
    const updated = userService.updateUser(currentUser.id, updates);
    if (updated) {
      setCurrentUser(updated);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: true,
        role: currentUser.role,
        currentRoomNumber: currentUser.roomNumber,
        setRoomNumber,
        switchRole,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
