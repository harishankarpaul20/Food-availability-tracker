import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFood } from '../../context/FoodContext';
import { useFoodAvailability } from '../../hooks/useFoodAvailability';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import { useSettings } from '../../context/SettingsContext';
import { DietaryBadge } from '../../components/food/DietaryBadge';
import { SpiceMeter } from '../../components/food/SpiceMeter';
import { StatusBadge } from '../../components/common/StatusBadge';
import { PortionSelector } from '../../components/food/PortionSelector';
import { RatingStars } from '../../components/common/RatingStars';
import { NotifyMeModal } from '../../components/food/NotifyMeModal';
import { formatCurrency } from '../../utils/formatters';
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  ShoppingBag,
  Zap,
  Bell,
  AlertOctagon,
  Sparkles,
} from 'lucide-react';

export const FoodDetailPage: React.FC = () => {
  const { foodId } = useParams<{ foodId: string }>();
  const { foods, categories, isFavorite, toggleFavorite } = useFood();
  const { addToCart, updateQuantity, getCartItemQuantity } = useCart();
  const { reviews } = useOrder();
  const { showToast } = useNotification();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const food = foods.find((f) => f.id === foodId);
  const availability = useFoodAvailability(food || foods[0]);
  const [selectedQty, setSelectedQty] = useState(1);
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);

  if (!food) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">Food item not found</h2>
        <Link to="/guest/menu" className="text-brand-600 font-bold hover:underline">
          &larr; Return to Menu
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.id === food.categoryId);
  const foodReviews = reviews.filter((r) => r.foodId === food.id && r.isModerated);
  const isFav = isFavorite(food.id);

  const discountedPrice = food.discountPercentage
    ? Math.round(food.price * (1 - food.discountPercentage / 100))
    : food.price;

  const handleAddToCart = () => {
    if (!availability.isOrderable) return;
    addToCart(food, selectedQty);
    showToast('Added to Cart', `${selectedQty}x ${food.name} added to your order.`, 'SUCCESS');
  };

  const handleOrderNow = () => {
    if (!availability.isOrderable) return;
    addToCart(food, selectedQty);
    navigate('/guest/checkout');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <Link
        to="/guest/menu"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Food Menu
      </Link>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl overflow-hidden">
        {/* LARGE IMAGE HERO */}
        <div className="relative h-72 sm:h-96 w-full bg-slate-100 dark:bg-slate-800">
          <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <StatusBadge status={availability.status} customLabel={availability.badgeLabel} size="md" />

            <button
              onClick={() => toggleFavorite(food.id)}
              className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-all ${
                isFav ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-white' : ''}`} />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1">
              {category && (
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {category.name}
                </span>
              )}
              <DietaryBadge type={food.dietary} size="sm" showLabel />
            </div>
            <h1 className="font-serif font-black text-3xl sm:text-4xl">{food.name}</h1>
          </div>
        </div>

        {/* METRICS BAR & INFO */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-center">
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
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Spice</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1 mt-0.5">
                <SpiceMeter level={food.spiceLevel} showLabel />
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Description
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {food.description}
            </p>
          </div>

          {/* Ingredients & Allergens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {food.ingredients && food.ingredients.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Ingredients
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
                  <AlertOctagon className="w-3.5 h-3.5" /> Allergens
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {food.allergens.map((alg, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-semibold border border-rose-200 dark:border-rose-800"
                    >
                      {alg}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {formatCurrency(discountedPrice, settings.currencySymbol)}
            </span>

            {availability.isOrderable ? (
              <div className="flex items-center gap-3">
                <PortionSelector
                  quantity={selectedQty}
                  min={1}
                  max={availability.portionsLeft}
                  onChange={(q) => setSelectedQty(q)}
                  size="md"
                />
                <button
                  onClick={handleAddToCart}
                  className="px-4 py-2.5 rounded-xl border border-brand-600 text-brand-600 font-bold text-xs hover:bg-brand-50"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleOrderNow}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md shadow-brand-600/20"
                >
                  Order Now
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsNotifyOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shadow-md"
              >
                Notify Me When Available
              </button>
            )}
          </div>
        </div>
      </div>

      <NotifyMeModal food={food} isOpen={isNotifyOpen} onClose={() => setIsNotifyOpen(false)} />
    </div>
  );
};
