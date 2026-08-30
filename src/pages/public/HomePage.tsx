import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Monogram } from '../../components/brand/Monogram';
import { useFood } from '../../context/FoodContext';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { FoodCard } from '../../components/food/FoodCard';
import { FoodDetailModal } from '../../components/food/FoodDetailModal';
import { FoodItem } from '../../types';
import {
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  ShieldCheck,
  DoorOpen,
  QrCode,
  ChefHat,
  ShoppingBag,
  BellRing,
  Award,
  Zap,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { availableNowFoods, foods, categories } = useFood();
  const { settings } = useSettings();
  const { currentRoomNumber } = useAuth();
  const navigate = useNavigate();

  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const featuredFoods = foods.filter((f) => f.featured || f.chefSpecial).slice(0, 8);
  const availableNowDisplay = availableNowFoods.slice(0, 8);

  const steps = [
    {
      step: '01',
      title: 'Check Availability',
      desc: 'See live available portions, preparation times, and what is currently cooking in the kitchen.',
      icon: Clock,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      step: '02',
      title: 'Choose Food',
      desc: 'Browse across 15+ curated culinary categories with dietary tags, spice meters, and chef recommendations.',
      icon: UtensilsCrossed,
      color: 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-500/20',
    },
    {
      step: '03',
      title: 'Submit Order',
      desc: 'Confirm your hotel room number, enter any custom chef notes, and submit in seconds without double-orders.',
      icon: ShoppingBag,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
    {
      step: '04',
      title: 'Track Order',
      desc: 'Watch real-time status updates: Kitchen Accepted → Chef Preparing → Food Ready → Out for Delivery.',
      icon: BellRing,
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    },
    {
      step: '05',
      title: 'Receive Food',
      desc: 'Piping hot room service delivered straight to your door with a printed thermal receipt and easy rating.',
      icon: DoorOpen,
      color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-12 sm:pb-20">
        {/* Subtle Background Glow Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-500/10 dark:bg-brand-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Headings & Call to Action */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Hotel Monogram Crest & Kitchen Live Status */}
              <div className="inline-flex items-center gap-3 p-1.5 pr-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm mx-auto lg:mx-0">
                <Monogram size="xs" variant="brand" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {settings.isAcceptingOrders ? (
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                      🟢 Kitchen Open • Accepting Room Orders
                    </span>
                  ) : (
                    <span className="text-amber-600 dark:text-amber-400 font-bold">
                      🟡 Kitchen Paused • Browsing Only
                    </span>
                  )}
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                See What's Available <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
                  Right Now.
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Check today's real-time food portions, choose exactly what you want, and order directly to your hotel room with live order tracking.
              </p>

              {/* Primary Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/guest/menu"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-extrabold shadow-lg shadow-brand-600/25 transition-all hover:scale-105 active:scale-95"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>View Available Food</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/guest/what-to-order"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-extrabold shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>What to Order? (Bulk)</span>
                </Link>

                <Link
                  to="/scan-room-qr"
                  className="flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:bg-slate-50 text-slate-700 dark:text-slate-200 text-sm font-bold shadow-sm transition-all"
                >
                  <QrCode className="w-4 h-4 text-brand-600" />
                  <span>Room {currentRoomNumber || '205'} QR</span>
                </Link>
              </div>

              {/* Live Status Summary Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{availableNowFoods.length} Dishes Available Now</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>Avg. Delivery: 20-30 mins</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-500" />
                  <span>Room Billed or Pay at Door</span>
                </div>
              </div>
            </div>

            {/* Right Col: Hero Interactive Preview Card */}
            <div className="lg:col-span-5 relative">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Monogram size="sm" variant="brand" />
                    <div>
                      <h4 className="font-serif font-bold text-sm text-slate-900 dark:text-white">
                        Room Dining Terminal
                      </h4>
                      <p className="text-[10px] text-slate-400">Room {currentRoomNumber || '205'} • Live Sync</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 text-[11px] font-extrabold border border-emerald-200 dark:border-emerald-800">
                    🟢 Live Availability
                  </span>
                </div>

                {/* Hero Featured Food Showcase */}
                {foods[0] && (
                  <div
                    onClick={() => setSelectedFood(foods[0])}
                    className="p-3 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 shadow-sm cursor-pointer hover:border-brand-500/50 transition-all flex items-center gap-3 group"
                  >
                    <img
                      src={foods[0].image}
                      alt={foods[0].name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase font-bold text-brand-600 dark:text-brand-400">
                        Top Recommendation
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-600">
                        {foods[0].name}
                      </h4>
                      <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                        🟢 {foods[0].quantity} portions left right now
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      ₹{foods[0].price}
                    </span>
                  </div>
                )}

                {/* Step Preview Chips */}
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300 pt-1">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <span className="block text-slate-400 text-[10px]">1. Browse</span>
                    <span>16 Categories</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <span className="block text-slate-400 text-[10px]">2. Select</span>
                    <span>Exact Portions</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                    <span className="block text-slate-400 text-[10px]">3. Track</span>
                    <span>Doorstep PIN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS (SECTION 9) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Effortless 5-Step Experience
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
            How Smart Hotel Food Availability Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            From checking real-time kitchen inventory to piping hot room delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-2xl border ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono font-black text-lg text-slate-300 dark:text-slate-700">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. PROMINENT "AVAILABLE NOW" SECTION (SECTION 10) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Ready to Cook & Serve
              </span>
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
              Available Right Now
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live inventory verified directly with the kitchen staff
            </p>
          </div>

          <Link
            to="/guest/menu"
            className="flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
          >
            <span>View Complete Menu ({foods.length} items)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableNowDisplay.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onOpenDetails={(f) => setSelectedFood(f)}
            />
          ))}
        </div>
      </section>

      {/* 4. CATEGORY BROWSER SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden shadow-2xl">
          <div className="max-w-xl space-y-4 relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>16 World-Class Culinary Categories</span>
            </span>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl leading-tight">
              From Royal Biryanis to Artisanal Sourdough Pizzas.
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              South Indian tiffins, rich North Indian curries, wok-tossed Hakka noodles, refreshing cold-pressed juices, and late-night comfort cravings available 24/7.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <Link
                to="/guest/menu"
                className="px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold shadow-lg shadow-brand-600/30 transition-all hover:scale-105"
              >
                Browse All Categories
              </Link>
              <Link
                to="/guest/what-to-order"
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
              >
                Bulk Order Selector
              </Link>
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none hidden lg:block overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80"
              alt="Culinary"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. IN-ROOM QR BANNER (Section 95) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-950 to-slate-900 border border-brand-800 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-4 rounded-2xl bg-white text-slate-950 shadow-md shrink-0">
              <QrCode className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                Ordering from Your Hotel Room?
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Scan the QR code placed on your bedside table or room desk to automatically sync your room number.
              </p>
            </div>
          </div>

          <Link
            to="/scan-room-qr"
            className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow-lg shadow-amber-400/20 transition-all hover:scale-105"
          >
            <span>Scan Room QR Code</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FOOD DETAIL MODAL */}
      <FoodDetailModal
        food={selectedFood}
        isOpen={!!selectedFood}
        onClose={() => setSelectedFood(null)}
      />
    </div>
  );
};
