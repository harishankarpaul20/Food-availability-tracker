import React from 'react';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { PopularFoodsChart } from '../../components/dashboard/PopularFoodsChart';
import { CategoryPieChart } from '../../components/dashboard/CategoryPieChart';
import { HourlyActivityChart } from '../../components/dashboard/HourlyActivityChart';
import { Sparkles, TrendingUp, DollarSign, Award } from 'lucide-react';

export const AdminAnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          F&B Dining Analytics & Deep Insights
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Comprehensive performance visualizations, culinary trends, and peak service hours.
        </p>
      </div>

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
