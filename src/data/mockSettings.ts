import { HotelSettings } from '../types';

export const INITIAL_SETTINGS: HotelSettings = {
  hotelName: 'The Grand Imperial Suites & Resort',
  tagline: "See What's Available. Choose What You Want. Order to Your Room.",
  address: '742 Royal Heritage Boulevard, Luxury Bay, Mumbai 400001, India',
  phone: '+91 (22) 6789 0000',
  email: 'roomservice@grandimperial.com',
  currencySymbol: '₹',
  kitchenOpenTime: '06:00',
  kitchenCloseTime: '23:59',
  isKitchenOpenManual: true,
  isAcceptingOrders: true,
  pausedOrdersMessage: 'The hotel kitchen is temporarily pausing new orders to clear peak rush. We will resume taking orders in 15 minutes.',
  serviceChargePercentage: 5,
  taxPercentage: 5,
  minimumOrderAmount: 100,
  estimatedBaseDeliveryMinutes: 25,
  lowStockGlobalThreshold: 5,
};
