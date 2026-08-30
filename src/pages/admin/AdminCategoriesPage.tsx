import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { FoodCategory } from '../../types';
import { CategoryFormModal } from '../../components/admin/CategoryFormModal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';
import { useNotification } from '../../context/NotificationContext';
import { Plus, Edit2, Trash2, Layers, CheckCircle2, XCircle } from 'lucide-react';

export const AdminCategoriesPage: React.FC = () => {
  const { categories, deleteCategory, foods } = useFood();
  const { showToast } = useNotification();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<FoodCategory | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<FoodCategory | null>(null);

  const handleConfirmDelete = () => {
    if (categoryToDelete) {
      deleteCategory(categoryToDelete.id);
      showToast('Category Removed', `Category "${categoryToDelete.name}" was deleted.`, 'SUCCESS');
      setCategoryToDelete(null);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Culinary Categories
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Organize the menu into breakfast, curries, tandoori, beverages, desserts, and specials.
          </p>
        </div>

        <button
          onClick={() => {
            setCategoryToEdit(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* CATEGORIES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const catFoodCount = foods.filter((f) => f.categoryId === cat.id).length;

          return (
            <div
              key={cat.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between space-y-4 group hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="relative h-36 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    {cat.isActive ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-[10px] font-bold backdrop-blur-md">
                        Active
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-slate-500/90 text-white text-[10px] font-bold backdrop-blur-md">
                        Hidden
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-brand-600 dark:text-brand-400">
                  {catFoodCount} Dishes Cataloged
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setCategoryToEdit(cat);
                      setIsFormOpen(true);
                    }}
                    className="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg"
                    title="Edit Category"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setCategoryToDelete(cat)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <CategoryFormModal
        categoryToEdit={categoryToEdit}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setCategoryToEdit(null);
        }}
      />

      <ConfirmationModal
        isOpen={!!categoryToDelete}
        title="Delete Category"
        message={`Are you sure you want to delete "${categoryToDelete?.name}"?`}
        confirmLabel="Delete Category"
        isDestructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setCategoryToDelete(null)}
      />
    </div>
  );
};
