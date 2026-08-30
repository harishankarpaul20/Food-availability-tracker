import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider } from './context/AuthContext';
import { RoomProvider } from './context/RoomContext';
import { FoodProvider } from './context/FoodContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { NotificationProvider } from './context/NotificationContext';
import { AppRoutes } from './routes/AppRoutes';
import { QuickRoleSwitcher } from './components/common/QuickRoleSwitcher';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <AuthProvider>
          <RoomProvider>
            <FoodProvider>
              <CartProvider>
                <OrderProvider>
                  <NotificationProvider>
                    <BrowserRouter>
                      <AppRoutes />
                      <QuickRoleSwitcher />
                    </BrowserRouter>
                  </NotificationProvider>
                </OrderProvider>
              </CartProvider>
            </FoodProvider>
          </RoomProvider>
        </AuthProvider>
      </SettingsProvider>
    </ThemeProvider>
  );
};

export default App;
