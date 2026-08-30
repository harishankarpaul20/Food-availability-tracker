import React, { useState } from 'react';
import { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { PortionSelector } from '../food/PortionSelector';
import { DietaryBadge } from '../food/DietaryBadge';
import { formatCurrency } from '../../utils/formatters';
import { Trash2, Edit3, Check } from 'lucide-react';

interface CartItemRowProps {
  item: CartItem;
  editable?: boolean;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item, editable = true }) => {
  const { updateQuantity, removeFromCart, updateItemInstructions } = useCart();
  const { settings } = useSettings();
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(item.specialInstructions || '');

  const handleSaveNote = () => {
    updateItemInstructions(item.food.id, noteText);
    setIsEditingNote(false);
  };

  const itemTotal = item.food.price * item.quantity;

  return (
    <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-2.5">
      <div className="flex items-start gap-3">
        {/* Food Thumbnail */}
        <img
          src={item.food.image}
          alt={item.food.name}
          className="w-14 h-14 rounded-xl object-cover shrink-0"
        />

        {/* Info & Price */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <DietaryBadge type={item.food.dietary} size="sm" />
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {item.food.name}
            </h4>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-xs font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(itemTotal, settings.currencySymbol)}
            </span>
            <span className="text-[11px] text-slate-400">
              ({formatCurrency(item.food.price, settings.currencySymbol)} each)
            </span>
          </div>
        </div>

        {/* Delete Item */}
        {editable && (
          <button
            onClick={() => removeFromCart(item.food.id)}
            className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
            title="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Special Request Row */}
      {editable && (
        <div>
          {isEditingNote ? (
            <div className="flex items-center gap-2 mt-1">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Kitchen request (e.g. extra spoons, mild spice)"
                className="flex-1 px-2.5 py-1 text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
              />
              <button
                onClick={handleSaveNote}
                className="p-1 rounded-lg bg-brand-600 text-white text-[10px] font-bold"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span className="italic truncate max-w-[200px]">
                {item.specialInstructions ? `Note: "${item.specialInstructions}"` : 'No special note'}
              </span>
              <button
                onClick={() => setIsEditingNote(true)}
                className="text-brand-600 dark:text-brand-400 hover:underline font-medium flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" />
                <span>{item.specialInstructions ? 'Edit' : 'Add Note'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Stepper Portion Row */}
      {editable && (
        <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-medium text-slate-500">Portions:</span>
          <PortionSelector
            quantity={item.quantity}
            min={1}
            max={item.food.quantity}
            onChange={(q) => updateQuantity(item.food.id, q)}
            size="sm"
          />
        </div>
      )}
    </div>
  );
};
