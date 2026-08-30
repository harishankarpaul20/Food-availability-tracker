import React from 'react';
import { useFood } from '../../context/FoodContext';
import { useOrder } from '../../context/OrderContext';
import { useRoom } from '../../context/RoomContext';
import { useSettings } from '../../context/SettingsContext';
import { analyticsService } from '../../services/analyticsService';
import { MetricCard } from '../../components/dashboard/MetricCard';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { PopularFoodsChart } from '../../components/dashboard/PopularFoodsChart';
import { CategoryPieChart } from '../../components/dashboard/CategoryPieChart';
import { HourlyActivityChart } from '../../components/dashboard/HourlyActivityChart';
import { formatCurrency } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  UtensilsCrossed,
  DoorOpen,
  AlertTriangle,
  Trash2,
  Download,
  Plus,
  Sparkles,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { foods, lowStockFoods, availableNowFoods } = useFood();
  const { orders } = useOrder();
  const { rooms } = useRoom();
  const { settings } = useSettings();

  const overview = analyticsService.getDashboardOverviewMetrics();

  return (
    <div className="space-y-8 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-200 dark:border-indigo-800 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>F&B Executive Business Intelligence</span>
          </div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Hotel Administration & Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Hotel {settings.hotelName} • Room dining financial performance and kitchen metrics.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/reports"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-50 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Reports</span>
          </Link>

          <Link
            to="/admin/foods"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Dish</span>
          </Link>
        </div>
      </div>

      {/* KPI METRICS GRID (Section 61) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Room Revenue"
          value={formatCurrency(overview.totalRevenue, settings.currencySymbol)}
          subtitle="Delivered dining sales"
          icon={DollarSign}
          colorScheme="emerald"
          trend={{ value: '18.4%', isPositive: true }}
        />

        <MetricCard
          title="Total Orders"
          value={overview.totalOrders}
          subtitle={`Average ₹${Math.round(overview.averageOrderValue)} / order`}
          icon={ShoppingBag}
          colorScheme="brand"
          trend={{ value: '12.0%', isPositive: true }}
        />

        <MetricCard
          title="Available Dishes"
          value={`${overview.availableFoodCount} / ${overview.totalFoodCount}`}
          subtitle={`${availableNowFoods.length} ready right now`}
          icon={UtensilsCrossed}
          colorScheme="purple"
        />

        <MetricCard
          title="Occupied Rooms"
          value={`${overview.occupiedRoomCount} / ${overview.totalRooms}`}
          subtitle={`${Math.round((overview.occupiedRoomCount / overview.totalRooms) * 100)}% hotel occupancy`}
          icon={DoorOpen}
          colorScheme="amber"
        />
      </div>

      {/* SECONDARY ALERT METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500 text-white font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Low Stock Threshold Alerts
              </h4>
              <p className="text-[11px] text-amber-700 dark:text-amber-400">
                {lowStockFoods.length} dishes have ≤ 5 portions remaining in stock
              </p>
            </div>
          </div>
          <Link
            to="/admin/foods"
            className="text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline"
          >
            Review Dishes &rarr;
          </Link>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500 text-white font-bold">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-rose-900 dark:text-rose-200">
                Food Wastage Cost
              </h4>
              <p className="text-[11px] text-rose-700 dark:text-rose-400">
                {formatCurrency(overview.wastageCost, settings.currencySymbol)} cumulative waste loss
              </p>
            </div>
          </div>
          <Link
            to="/admin/wastage"
            className="text-xs font-bold text-rose-800 dark:text-rose-300 hover:underline"
          >
            Audit Waste &rarr;
          </Link>
        </div>
      </div>

      {/* RECHARTS DATA VISUALIZATION SUITE (Section 67) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <RevenueChart />
        </div>
        <div className="lg:col-span-4">
          <CategoryPieChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <PopularFoodsChart />
        </div>
        <div className="lg:col-span-6">
          <HourlyActivityChart />
        </div>
      </div>
    </div>
  );
};
