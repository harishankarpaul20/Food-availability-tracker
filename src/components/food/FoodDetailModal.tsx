import React, { useState } from 'react';
import { FoodItem } from '../../types';
import { useFoodAvailability } from '../../hooks/useFoodAvailability';
import { useCart } from '../../context/CartContext';
import { useFood } from '../../context/FoodContext';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import { useSettings } from '../../context/SettingsContext';
import { DietaryBadge } from './DietaryBadge';
import { SpiceMeter } from './SpiceMeter';
import { StatusBadge } from '../common/StatusBadge';
import { PortionSelector } from './PortionSelector';
import { NotifyMeModal } from './NotifyMeModal';
import { RatingStars } from '../common/RatingStars';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import {
  X,
  Clock,
  Flame,
  Heart,
  ShoppingBag,
  Zap,
  Bell,
  AlertOctagon,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FoodDetailModalProps {
  food: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({ food, isOpen, onClose }) => {
  if (!isOpen || !food) return null;

  const availability = useFoodAvailability(food);
  const { addToCart, getCartItemQuantity, updateQuantity } = useCart();
  const { isFavorite, toggleFavorite, categories } = useFood();
  const { reviews } = useOrder();
  const { showToast } = useNotification();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [selectedQty, setSelectedQty] = useState(1);
  const [specialNote, setSpecialNote] = useState('');
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);

  const cartQty = getCartItemQuantity(food.id);
  const isFav = isFavorite(food.id);
  const category = categories.find((c) => c.id === food.categoryId);
  const foodReviews = reviews.filter((r) => r.foodId === food.id && r.isModerated);

  const discountedPrice = food.discountPercentage
    ? Math.round(food.price * (1 - food.discountPercentage / 100))
    : food.price;

  const handleAddToCart = () => {
    if (!availability.isOrderable) return;
    addToCart(food, selectedQty, specialNote);
    showToast('Added to Cart', `${selectedQty}x ${food.name} added to your order.`, 'SUCCESS');
    onClose();
  };

  const handleOrderNow = () => {
    if (!availability.isOrderable) return;
    addToCart(food, selectedQty, specialNote);
    onClose();
    navigate('/guest/checkout');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-md" onClick={onClose} />

        <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
          {/* HEADER IMAGE & ACTIONS */}
          <div className="relative w-full h-64 sm:h-72 bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <img
              src={food.image}
              alt={food.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            {/* Top Close & Favorite */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <StatusBadge status={availability.status} customLabel={availability.badgeLabel} size="md" />

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(food.id)}
                  className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all ${
                    isFav ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'
                  }`}
                  title="Favorite Food"
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                </button>

                <button
                  onClick={onClose}
                  className="p-2.5 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Title on Image */}
            <div className="absolute bottom-4 left-6 right-6 text-white">
              <div className="flex items-center gap-2 mb-1">
                {category && (
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {category.name}
                  </span>
                )}
                <DietaryBadge type={food.dietary} size="sm" showLabel />
              </div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl leading-tight">
                {food.name}
              </h2>
            </div>
          </div>

          {/* MODAL BODY DETAILS */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[calc(85vh-18rem)] overflow-y-auto custom-scrollbar">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-4 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-center">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Prep Time</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> {food.preparationTimeMinutes}m
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Calories</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                  <Flame className="w-3.5 h-3.5 text-orange-500" /> {food.calories} kcal
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Rating</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                  <RatingStars rating={food.rating} size="sm" showScore />
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Spice Level</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                  <SpiceMeter level={food.spiceLevel} showLabel />
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Culinary Description
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {food.description}
              </p>
            </div>

            {/* Ingredients & Allergens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {food.ingredients && food.ingredients.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Key Ingredients
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {food.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {food.allergens && food.allergens.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2 flex items-center gap-1">
                    <AlertOctagon className="w-3.5 h-3.5" /> Allergen Warning
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {food.allergens.map((alg, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold"
                      >
                        {alg}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Special Instructions Input */}
            {availability.isOrderable && (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Chef Preparation Notes (Optional)
                </label>
                <input
                  type="text"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                  placeholder="e.g. Less spicy, extra sauce, no onions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            )}

            {/* Guest Reviews Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                <span>Guest Reviews ({foodReviews.length})</span>
                <RatingStars rating={food.rating} size="sm" showScore />
              </h4>

              {foodReviews.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No reviews yet for this dish. Be the first to order and review!</p>
              ) : (
                <div className="space-y-3">
                  {foodReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {rev.guestName} <span className="font-normal text-slate-400">(Room {rev.roomNumber})</span>
                        </span>
                        <RatingStars rating={rev.rating} size="sm" />
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                        "{rev.comment}"
                      </p>
                      {rev.adminResponse && (
                        <div className="mt-2 p-2 rounded-xl bg-brand-50/60 dark:bg-brand-950/40 border border-brand-200/60 dark:border-brand-900 text-[11px] text-brand-800 dark:text-brand-300">
                          <strong>Hotel Response:</strong> {rev.adminResponse}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* FOOTER ACTIONS BAR */}
          <div className="p-4 sm:p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {formatCurrency(discountedPrice, settings.currencySymbol)}
              </span>
              {food.discountPercentage && food.discountPercentage > 0 ? (
                <span className="text-xs text-slate-400 line-through">
                  {formatCurrency(food.price, settings.currencySymbol)}
                </span>
              ) : null}
            </div>

            {availability.isOrderable ? (
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <PortionSelector
                  quantity={selectedQty}
                  min={1}
                  max={availability.portionsLeft}
                  onChange={(q) => setSelectedQty(q)}
                  size="lg"
                />

                <button
                  onClick={handleAddToCart}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-brand-600 dark:border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950 text-xs font-bold transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleOrderNow}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-lg shadow-brand-600/25 transition-all hover:scale-105"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Order Now</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsNotifyOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20 transition-all hover:scale-105"
              >
                <Bell className="w-4 h-4" />
                <span>Notify Me When Available</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <NotifyMeModal food={food} isOpen={isNotifyOpen} onClose={() => setIsNotifyOpen(false)} />
    </>
  );
};
