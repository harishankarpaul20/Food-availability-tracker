import React, { useState } from 'react';
import { FoodItem } from '../../types';
import { useFoodAvailability } from '../../hooks/useFoodAvailability';
import { useCart } from '../../context/CartContext';
import { useFood } from '../../context/FoodContext';
import { useNotification } from '../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { DietaryBadge } from './DietaryBadge';
import { SpiceMeter } from './SpiceMeter';
import { StatusBadge } from '../common/StatusBadge';
import { PortionSelector } from './PortionSelector';
import { NotifyMeModal } from './NotifyMeModal';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import {
  Heart,
  Clock,
  Star,
  ShoppingBag,
  Zap,
  Bell,
  Sparkles,
  Flame,
} from 'lucide-react';

interface FoodCardProps {
  food: FoodItem;
  onOpenDetails?: (food: FoodItem) => void;
  showCategory?: boolean;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, onOpenDetails, showCategory = true }) => {
  const availability = useFoodAvailability(food);
  const { addToCart, getCartItemQuantity, updateQuantity } = useCart();
  const { isFavorite, toggleFavorite, categories } = useFood();
  const { showToast } = useNotification();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const cartQty = getCartItemQuantity(food.id);
  const isFav = isFavorite(food.id);

  const category = categories.find((c) => c.id === food.categoryId);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!availability.isOrderable) return;
    addToCart(food, 1);
    showToast('Added to Cart', `${food.name} added to your room order.`, 'SUCCESS');
  };

  const handleOrderNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!availability.isOrderable) return;
    if (cartQty === 0) {
      addToCart(food, 1);
    }
    navigate('/guest/checkout');
  };

  const discountedPrice = food.discountPercentage
    ? Math.round(food.price * (1 - food.discountPercentage / 100))
    : food.price;

  return (
    <>
      <div
        onClick={() => onOpenDetails && onOpenDetails(food)}
        className={`group relative flex flex-col rounded-3xl bg-white dark:bg-slate-900 border transition-all duration-300 overflow-hidden cursor-pointer ${
          !availability.isOrderable
            ? 'border-slate-200 dark:border-slate-800 opacity-90'
            : 'border-slate-200/80 dark:border-slate-800/80 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-900/5 hover:-translate-y-1'
        }`}
      >
        {/* IMAGE CONTAINER & BADGES */}
        <div className="relative w-full h-48 sm:h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            {/* Availability Status Badge */}
            <div className="pointer-events-auto">
              <StatusBadge status={availability.status} customLabel={availability.badgeLabel} size="sm" />
            </div>

            {/* Favorite Bookmark Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(food.id);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-all pointer-events-auto ${
                isFav
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-black/40 text-white/90 hover:bg-black/60'
              }`}
              title={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Bottom Overlay Info (Prep Time & Dietary) */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded bg-black/40 backdrop-blur-md">
                <DietaryBadge type={food.dietary} size="sm" />
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-[11px]">
                <Clock className="w-3 h-3 text-amber-300" />
                <span>{food.preparationTimeMinutes} min</span>
              </div>
            </div>

            {food.rating > 0 && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-[11px] font-bold text-amber-300">
                <Star className="w-3 h-3 fill-amber-300" />
                <span>{food.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>

        {/* CONTENT DETAILS */}
        <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between space-y-3">
          <div>
            {/* Category & Tags Row */}
            <div className="flex items-center justify-between gap-2 mb-1">
              {showCategory && category && (
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  {category.name}
                </span>
              )}
              <div className="flex items-center gap-1.5 ml-auto">
                <SpiceMeter level={food.spiceLevel} />
                {food.chefSpecial && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" /> Chef Special
                  </span>
                )}
              </div>
            </div>

            {/* Food Name */}
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1">
              {food.name}
            </h3>

            {/* Description */}
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
              {food.description}
            </p>
          </div>

          {/* PRICE & AVAILABILITY STATUS TEXT */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {formatCurrency(discountedPrice, settings.currencySymbol)}
                  </span>
                  {food.discountPercentage && food.discountPercentage > 0 ? (
                    <>
                      <span className="text-xs text-slate-400 line-through">
                        {formatCurrency(food.price, settings.currencySymbol)}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        {food.discountPercentage}% OFF
                      </span>
                    </>
                  ) : null}
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  {availability.descriptionText}
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS (Dynamic based on availability) */}
            {availability.isOrderable ? (
              <div className="grid grid-cols-2 gap-2">
                {cartQty > 0 ? (
                  <div className="col-span-1 flex items-center justify-center">
                    <PortionSelector
                      quantity={cartQty}
                      max={availability.portionsLeft}
                      onChange={(newQty) => updateQuantity(food.id, newQty)}
                      size="sm"
                    />
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-brand-600 dark:border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/60 text-xs font-bold transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                )}

                <button
                  onClick={handleOrderNow}
                  className={`flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105 ${
                    cartQty > 0 ? 'col-span-1' : 'col-span-1'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 fill-white" />
                  <span>Order Now</span>
                </button>
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsNotifyOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 transition-all"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Notify Me When Available</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* NOTIFY ME MODAL */}
      <NotifyMeModal food={food} isOpen={isNotifyOpen} onClose={() => setIsNotifyOpen(false)} />
    </>
  );
};
