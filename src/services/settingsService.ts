import { HotelSettings } from '../types';
import { INITIAL_SETTINGS } from '../data';
import { storageService } from './storageService';

class SettingsService {
  getSettings(): HotelSettings {
    return storageService.getItem<HotelSettings>(storageService.KEYS.SETTINGS, INITIAL_SETTINGS);
  }

  saveSettings(settings: HotelSettings): void {
    storageService.setItem(storageService.KEYS.SETTINGS, settings);
  }

  updateSettings(updates: Partial<HotelSettings>): HotelSettings {
    const current = this.getSettings();
    const updated = { ...current, ...updates };
    this.saveSettings(updated);
    return updated;
  }

  toggleKitchenOrders(accepting: boolean, message?: string): HotelSettings {
    return this.updateSettings({
      isAcceptingOrders: accepting,
      pausedOrdersMessage: message || (accepting ? '' : 'Kitchen orders temporarily paused.'),
    });
  }

  toggleKitchenOperatingStatus(isOpen: boolean): HotelSettings {
    return this.updateSettings({
      isKitchenOpenManual: isOpen,
      isAcceptingOrders: isOpen,
    });
  }
}

export const settingsService = new SettingsService();
