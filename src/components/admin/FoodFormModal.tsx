import React, { useState, useEffect } from 'react';
import { FoodItem, DietaryType, SpiceLevel, MealSchedule } from '../../types';
import { useFood } from '../../context/FoodContext';
import { useNotification } from '../../context/NotificationContext';
import { X, UtensilsCrossed, Plus, Trash2, Sparkles, Check } from 'lucide-react';

interface FoodFormModalProps {
  foodToEdit?: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const FoodFormModal: React.FC<FoodFormModalProps> = ({ foodToEdit, isOpen, onClose }) => {
  const { categories, addFood, updateFood } = useFood();
  const { showToast } = useNotification();

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(250);
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [image, setImage] = useState('');
  const [quantity, setQuantity] = useState<number>(15);
  const [lowStockThreshold, setLowStockThreshold] = useState<number>(5);
  const [preparationTimeMinutes, setPreparationTimeMinutes] = useState<number>(20);
  const [dietary, setDietary] = useState<DietaryType>('VEGETARIAN');
  const [isVegetarian, setIsVegetarian] = useState(true);
  const [isVegan, setIsVegan] = useState(false);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>(1);
  const [calories, setCalories] = useState<number>(350);
  const [featured, setFeatured] = useState(false);
  const [chefSpecial, setChefSpecial] = useState(false);
  const [mealSchedule, setMealSchedule] = useState<MealSchedule>('ALL_DAY');

  // Multi-values
  const [ingredientInput, setIngredientInput] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [allergenInput, setAllergenInput] = useState('');
  const [allergens, setAllergens] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    if (foodToEdit) {
      setName(foodToEdit.name);
      setCategoryId(foodToEdit.categoryId);
      setDescription(foodToEdit.description);
      setPrice(foodToEdit.price);
      setDiscountPercentage(foodToEdit.discountPercentage || 0);
      setImage(foodToEdit.image);
      setQuantity(foodToEdit.quantity);
      setLowStockThreshold(foodToEdit.lowStockThreshold || 5);
      setPreparationTimeMinutes(foodToEdit.preparationTimeMinutes);
      setDietary(foodToEdit.dietary);
      setIsVegetarian(foodToEdit.isVegetarian);
      setIsVegan(foodToEdit.isVegan);
      setSpiceLevel(foodToEdit.spiceLevel);
      setCalories(foodToEdit.calories);
      setFeatured(!!foodToEdit.featured);
      setChefSpecial(!!foodToEdit.chefSpecial);
      setIngredients(foodToEdit.ingredients || []);
      setAllergens(foodToEdit.allergens || []);
      setTags(foodToEdit.tags || []);
      setMealSchedule(foodToEdit.schedule?.mealType || 'ALL_DAY');
    } else {
      // Reset defaults
      setName('');
      setCategoryId(categories[0]?.id || 'cat-breakfast');
      setDescription('');
      setPrice(250);
      setDiscountPercentage(0);
      setImage('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80');
      setQuantity(15);
      setLowStockThreshold(5);
      setPreparationTimeMinutes(20);
      setDietary('VEGETARIAN');
      setIsVegetarian(true);
      setIsVegan(false);
      setSpiceLevel(1);
      setCalories(350);
      setFeatured(false);
      setChefSpecial(false);
      setIngredients(['Fresh herbs', 'Spices']);
      setAllergens([]);
      setTags(['Room Service', 'Recommended']);
      setMealSchedule('ALL_DAY');
    }
  }, [foodToEdit, categories]);

  if (!isOpen) return null;

  const handleAddIngredient = () => {
    if (ingredientInput.trim() && !ingredients.includes(ingredientInput.trim())) {
      setIngredients([...ingredients, ingredientInput.trim()]);
      setIngredientInput('');
    }
  };

  const handleAddAllergen = () => {
    if (allergenInput.trim() && !allergens.includes(allergenInput.trim())) {
      setAllergens([...allergens, allergenInput.trim()]);
      setAllergenInput('');
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleDietaryChange = (val: DietaryType) => {
    setDietary(val);
    if (val === 'VEGAN') {
      setIsVegetarian(true);
      setIsVegan(true);
    } else if (val === 'VEGETARIAN') {
      setIsVegetarian(true);
      setIsVegan(false);
    } else {
      setIsVegetarian(false);
      setIsVegan(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !categoryId) return;

    const scheduleData = {
      mealType: mealSchedule,
      startTime: mealSchedule === 'BREAKFAST' ? '06:30' : mealSchedule === 'LATE_NIGHT' ? '23:00' : '00:00',
      endTime: mealSchedule === 'BREAKFAST' ? '11:30' : mealSchedule === 'LATE_NIGHT' ? '03:30' : '23:59',
      label: mealSchedule === 'BREAKFAST' ? 'Breakfast Hours' : mealSchedule === 'LATE_NIGHT' ? 'Late Night' : 'All Day',
    };

    if (foodToEdit) {
      updateFood(foodToEdit.id, {
        name,
        categoryId,
        description,
        price,
        discountPercentage,
        image,
        quantity,
        lowStockThreshold,
        preparationTimeMinutes,
        dietary,
        isVegetarian,
        isVegan,
        spiceLevel,
        calories,
        featured,
        chefSpecial,
        ingredients,
        allergens,
        tags,
        schedule: scheduleData,
      });
      showToast('Food Updated', `${name} updated successfully.`, 'SUCCESS');
    } else {
      addFood({
        name,
        categoryId,
        description,
        price,
        discountPercentage,
        image,
        quantity,
        lowStockThreshold,
        preparationTimeMinutes,
        dietary,
        isVegetarian,
        isVegan,
        spiceLevel,
        calories,
        featured,
        chefSpecial,
        ingredients,
        allergens,
        tags,
        schedule: scheduleData,
        soldQuantity: 0,
        reservedQuantity: 0,
        wastedQuantity: 0,
        rating: 5.0,
        reviewCount: 0,
      });
      showToast('Food Added', `${name} added to hotel food menu.`, 'SUCCESS');
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-8">
        {/* MODAL HEADER */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 border border-brand-200 dark:border-brand-800">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                {foodToEdit ? 'Edit Food Item' : 'Add New Food Item'}
              </h3>
              <p className="text-xs text-slate-500">Configure dishes, pricing, portions, and schedule</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL FORM BODY */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[calc(85vh-12rem)] overflow-y-auto custom-scrollbar text-xs">
          {/* Row 1: Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Food Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Dum Hyderabadi Biryani"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Food Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Description */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              required
              placeholder="Appetizing description of ingredients, aroma, and accompaniments..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
            />
          </div>

          {/* Row 3: Price, Discount, Initial Quantity, Low Stock Threshold */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Base Price (₹) *</label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Discount %</label>
              <input
                type="number"
                min="0"
                max="90"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Portions Stock *</label>
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Low Stock Alert (≤)</label>
              <input
                type="number"
                min="1"
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          {/* Row 4: Image URL, Prep Time, Calories */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Image URL</label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Prep Time (mins)</label>
              <input
                type="number"
                min="1"
                value={preparationTimeMinutes}
                onChange={(e) => setPreparationTimeMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          {/* Row 5: Dietary, Spice Level, Calories, Meal Schedule */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Dietary Type</label>
              <select
                value={dietary}
                onChange={(e) => handleDietaryChange(e.target.value as DietaryType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                <option value="VEGETARIAN">Vegetarian</option>
                <option value="NON_VEGETARIAN">Non-Vegetarian</option>
                <option value="VEGAN">Vegan</option>
                <option value="EGGETARIAN">Eggetarian</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Spice Level (0-3)</label>
              <select
                value={spiceLevel}
                onChange={(e) => setSpiceLevel(Number(e.target.value) as SpiceLevel)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                <option value="0">0 - None / Non-Spicy</option>
                <option value="1">1 - Mild</option>
                <option value="2">2 - Medium</option>
                <option value="3">3 - Hot & Spicy</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Calories (kcal)</label>
              <input
                type="number"
                min="0"
                value={calories}
                onChange={(e) => setCalories(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Meal Schedule</label>
              <select
                value={mealSchedule}
                onChange={(e) => setMealSchedule(e.target.value as MealSchedule)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              >
                <option value="ALL_DAY">All Day Available</option>
                <option value="BREAKFAST">Breakfast (06:30 - 11:30)</option>
                <option value="DINNER">Dinner (18:00 - 23:30)</option>
                <option value="LATE_NIGHT">Late Night (23:00 - 03:30)</option>
              </select>
            </div>
          </div>

          {/* Row 6: Toggles (Featured & Chef Special) */}
          <div className="flex items-center gap-6 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-brand-600"
              />
              <span className="font-bold text-slate-800 dark:text-slate-200">Show in Featured / Recommended</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={chefSpecial}
                onChange={(e) => setChefSpecial(e.target.checked)}
                className="w-4 h-4 rounded text-brand-600"
              />
              <span className="font-bold text-slate-800 dark:text-slate-200">Mark as Chef's Special</span>
            </label>
          </div>

          {/* Row 7: Ingredients & Allergens Pills Builder */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Ingredients</label>
              <div className="flex gap-1.5 mb-2">
                <input
                  type="text"
                  value={ingredientInput}
                  onChange={(e) => setIngredientInput(e.target.value)}
                  placeholder="Add ingredient..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddIngredient())}
                />
                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="p-2 rounded-xl bg-slate-800 text-white"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-[10px] font-semibold flex items-center gap-1"
                  >
                    {ing}
                    <X
                      className="w-3 h-3 cursor-pointer"
                      onClick={() => setIngredients(ingredients.filter((_, idx) => idx !== i))}
                    />
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Allergens</label>
              <div className="flex gap-1.5 mb-2">
                <input
                  type="text"
                  value={allergenInput}
                  onChange={(e) => setAllergenInput(e.target.value)}
                  placeholder="e.g. Dairy, Peanuts, Gluten..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddAllergen())}
                />
                <button
                  type="button"
                  onClick={handleAddAllergen}
                  className="p-2 rounded-xl bg-rose-700 text-white"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {allergens.map((alg, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-semibold flex items-center gap-1"
                  >
                    {alg}
                    <X
                      className="w-3 h-3 cursor-pointer"
                      onClick={() => setAllergens(allergens.filter((_, idx) => idx !== i))}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
            >
              <Check className="w-4 h-4" />
              <span>{foodToEdit ? 'Save Changes' : 'Create Food Item'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
