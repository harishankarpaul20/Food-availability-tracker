import React, { createContext, useContext, useState, useEffect } from 'react';
import { HotelSettings } from '../types';
import { settingsService } from '../services/settingsService';
import { storageService } from '../services/storageService';

interface SettingsContextType {
  settings: HotelSettings;
  updateSettings: (updates: Partial<HotelSettings>) => void;
  toggleKitchenOpen: (isOpen: boolean) => void;
  toggleKitchenAcceptingOrders: (isAccepting: boolean, message?: string) => void;
  resetAllData: () => void;
  resetToDefaults: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<HotelSettings>(() => {
    storageService.initStorage();
    return settingsService.getSettings();
  });

  const updateSettings = (updates: Partial<HotelSettings>) => {
    const updated = settingsService.updateSettings(updates);
    setSettings({ ...updated });
  };

  const toggleKitchenOpen = (isOpen: boolean) => {
    const updated = settingsService.toggleKitchenOperatingStatus(isOpen);
    setSettings({ ...updated });
  };

  const toggleKitchenAcceptingOrders = (isAccepting: boolean, message?: string) => {
    const updated = settingsService.toggleKitchenOrders(isAccepting, message);
    setSettings({ ...updated });
  };

  const resetAllData = () => {
    storageService.resetAllToFactoryDefaults();
    setSettings(settingsService.getSettings());
    window.location.reload();
  };

  const resetToDefaults = () => {
    resetAllData();
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        toggleKitchenOpen,
        toggleKitchenAcceptingOrders,
        resetAllData,
        resetToDefaults,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
