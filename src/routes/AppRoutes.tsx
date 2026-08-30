import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { GuestLayout } from '../layouts/GuestLayout';
import { KitchenLayout } from '../layouts/KitchenLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { DeliveryLayout } from '../layouts/DeliveryLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Public Pages
import { HomePage } from '../pages/public/HomePage';
import { LoginPage } from '../pages/public/LoginPage';
import { ScanRoomQRPage } from '../pages/public/ScanRoomQRPage';

// Guest Pages
import { MenuPage } from '../pages/guest/MenuPage';
import { WhatToOrderPage } from '../pages/guest/WhatToOrderPage';
import { CategoryPage } from '../pages/guest/CategoryPage';
import { FoodDetailPage } from '../pages/guest/FoodDetailPage';
import { CheckoutPage } from '../pages/guest/CheckoutPage';
import { OrderSuccessPage } from '../pages/guest/OrderSuccessPage';
import { OrderTrackingPage } from '../pages/guest/OrderTrackingPage';
import { OrderHistoryPage } from '../pages/guest/OrderHistoryPage';
import { FavoritesPage } from '../pages/guest/FavoritesPage';
import { NotificationsPage } from '../pages/guest/NotificationsPage';
import { GuestProfilePage } from '../pages/guest/GuestProfilePage';

// Kitchen Pages
import { KitchenDashboardPage } from '../pages/kitchen/KitchenDashboardPage';
import { KitchenOrdersPage } from '../pages/kitchen/KitchenOrdersPage';
import { KitchenQueuePage } from '../pages/kitchen/KitchenQueuePage';
import { KitchenAvailabilityPage } from '../pages/kitchen/KitchenAvailabilityPage';
import { KitchenInventoryPage } from '../pages/kitchen/KitchenInventoryPage';
import { KitchenWastagePage } from '../pages/kitchen/KitchenWastagePage';
import { KitchenSchedulePage } from '../pages/kitchen/KitchenSchedulePage';

// Delivery Pages
import { DeliveryStaffPage } from '../pages/delivery/DeliveryStaffPage';

// Admin Pages
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminFoodsPage } from '../pages/admin/AdminFoodsPage';
import { AdminCategoriesPage } from '../pages/admin/AdminCategoriesPage';
import { AdminOrdersPage } from '../pages/admin/AdminOrdersPage';
import { AdminRoomsPage } from '../pages/admin/AdminRoomsPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import { AdminDiscountsPage } from '../pages/admin/AdminDiscountsPage';
import { AdminReviewsPage } from '../pages/admin/AdminReviewsPage';
import { AdminWastagePage } from '../pages/admin/AdminWastagePage';
import { AdminAnalyticsPage } from '../pages/admin/AdminAnalyticsPage';
import { AdminReportsPage } from '../pages/admin/AdminReportsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* 1. PUBLIC ROUTES */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/scan-room-qr" element={<ScanRoomQRPage />} />
      </Route>

      {/* 2. GUEST PORTAL ROUTES */}
      <Route
        path="/guest"
        element={
          <ProtectedRoute allowedRoles={['GUEST', 'HOTEL_ADMIN', 'MANAGER']}>
            <GuestLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/guest/menu" replace />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="what-to-order" element={<WhatToOrderPage />} />
        <Route path="categories/:categoryId" element={<CategoryPage />} />
        <Route path="food/:foodId" element={<FoodDetailPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="orders/success/:orderId" element={<OrderSuccessPage />} />
        <Route path="orders/:orderId" element={<OrderTrackingPage />} />
        <Route path="orders" element={<OrderHistoryPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="profile" element={<GuestProfilePage />} />
      </Route>

      {/* 3. KITCHEN PORTAL ROUTES */}
      <Route
        path="/kitchen"
        element={
          <ProtectedRoute allowedRoles={['KITCHEN_STAFF', 'HOTEL_ADMIN', 'MANAGER']}>
            <KitchenLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/kitchen/dashboard" replace />} />
        <Route path="dashboard" element={<KitchenDashboardPage />} />
        <Route path="orders" element={<KitchenOrdersPage />} />
        <Route path="queue" element={<KitchenQueuePage />} />
        <Route path="availability" element={<KitchenAvailabilityPage />} />
        <Route path="inventory" element={<KitchenInventoryPage />} />
        <Route path="wastage" element={<KitchenWastagePage />} />
        <Route path="schedule" element={<KitchenSchedulePage />} />
      </Route>

      {/* 4. ROOM SERVICE DELIVERY ROUTES */}
      <Route
        path="/delivery"
        element={
          <ProtectedRoute allowedRoles={['DELIVERY_STAFF', 'HOTEL_ADMIN', 'MANAGER']}>
            <DeliveryLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DeliveryStaffPage />} />
      </Route>

      {/* 5. HOTEL ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['HOTEL_ADMIN', 'MANAGER']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="foods" element={<AdminFoodsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="rooms" element={<AdminRoomsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="discounts" element={<AdminDiscountsPage />} />
        <Route path="reviews" element={<AdminReviewsPage />} />
        <Route path="wastage" element={<AdminWastagePage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* FALLBACK REDIRECT */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
