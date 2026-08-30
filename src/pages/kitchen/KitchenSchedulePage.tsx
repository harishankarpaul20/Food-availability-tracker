import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { useNotification } from '../../context/NotificationContext';
import { Clock, Sun, Moon, Coffee, Utensils, Check } from 'lucide-react';

export const KitchenSchedulePage: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { showToast } = useNotification();

  const defaultHours = settings.kitchenOperatingHours || {
    breakfast: { start: '06:30', end: '11:30' },
    lunch: { start: '12:00', end: '16:00' },
    dinner: { start: '18:00', end: '23:30' },
    lateNight: { start: '23:00', end: '03:30' },
  };

  const [breakfastStart, setBreakfastStart] = useState(defaultHours.breakfast.start);
  const [breakfastEnd, setBreakfastEnd] = useState(defaultHours.breakfast.end);
  const [lunchStart, setLunchStart] = useState(defaultHours.lunch.start);
  const [lunchEnd, setLunchEnd] = useState(defaultHours.lunch.end);
  const [dinnerStart, setDinnerStart] = useState(defaultHours.dinner.start);
  const [dinnerEnd, setDinnerEnd] = useState(defaultHours.dinner.end);
  const [lateNightStart, setLateNightStart] = useState(defaultHours.lateNight.start);
  const [lateNightEnd, setLateNightEnd] = useState(defaultHours.lateNight.end);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      kitchenOperatingHours: {
        breakfast: { start: breakfastStart, end: breakfastEnd },
        lunch: { start: lunchStart, end: lunchEnd },
        dinner: { start: dinnerStart, end: dinnerEnd },
        lateNight: { start: lateNightStart, end: lateNightEnd },
      },
    });
    showToast('Schedules Updated', 'Meal service operating hours saved.', 'SUCCESS');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Meal Service Operating Schedules
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Define when meal-specific dishes (Breakfast buffet, Late night cravings) are available.
        </p>
      </div>

      <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-6">
        {/* Breakfast */}
        <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
            <Coffee className="w-5 h-5" />
            <h3 className="text-sm font-bold">Breakfast Service Hours</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Start Time</label>
              <input
                type="time"
                value={breakfastStart}
                onChange={(e) => setBreakfastStart(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">End Time</label>
              <input
                type="time"
                value={breakfastEnd}
                onChange={(e) => setBreakfastEnd(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Lunch */}
        <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900 space-y-3">
          <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
            <Sun className="w-5 h-5" />
            <h3 className="text-sm font-bold">Lunch Service Hours</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Start Time</label>
              <input
                type="time"
                value={lunchStart}
                onChange={(e) => setLunchStart(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">End Time</label>
              <input
                type="time"
                value={lunchEnd}
                onChange={(e) => setLunchEnd(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Dinner */}
        <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 space-y-3">
          <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-300">
            <Utensils className="w-5 h-5" />
            <h3 className="text-sm font-bold">Dinner Service Hours</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Start Time</label>
              <input
                type="time"
                value={dinnerStart}
                onChange={(e) => setDinnerStart(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">End Time</label>
              <input
                type="time"
                value={dinnerEnd}
                onChange={(e) => setDinnerEnd(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Late Night */}
        <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-900 space-y-3">
          <div className="flex items-center gap-2 text-purple-900 dark:text-purple-300">
            <Moon className="w-5 h-5" />
            <h3 className="text-sm font-bold">Late Night Comfort Service Hours</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Start Time</label>
              <input
                type="time"
                value={lateNightStart}
                onChange={(e) => setLateNightStart(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">End Time</label>
              <input
                type="time"
                value={lateNightEnd}
                onChange={(e) => setLateNightEnd(e.target.value)}
                className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-950 font-bold"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20"
          >
            <Check className="w-4 h-4" />
            <span>Save Service Operating Hours</span>
          </button>
        </div>
      </form>
    </div>
  );
};
