import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { useNotification } from '../../context/NotificationContext';
import { RatingStars } from '../common/RatingStars';
import { Star, X, CheckCircle2 } from 'lucide-react';

interface ReviewModalProps {
  orderId: string;
  foodId: string;
  foodName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  orderId,
  foodId,
  foodName,
  isOpen,
  onClose,
}) => {
  const { submitReview } = useOrder();
  const { showToast } = useNotification();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      submitReview(orderId, foodId, foodName, rating, comment);
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast('Review Submitted', 'Thank you for your valuable feedback!', 'SUCCESS');

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1200);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-500 border border-amber-200 dark:border-amber-800">
              <Star className="w-5 h-5 fill-amber-500" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Rate & Review</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Review Submitted!</h4>
            <p className="text-xs text-slate-500">Your feedback helps our culinary team maintain supreme quality.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Dish:</span>
              <p className="text-sm font-extrabold text-brand-600 dark:text-brand-400">{foodName}</p>
            </div>

            <div className="text-center py-2 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 block mb-2">Tap stars to rate:</span>
              <RatingStars
                rating={rating}
                interactive
                onRatingChange={(r) => setRating(r)}
                size="lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Review
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience (e.g. freshness, taste, delivery speed)..."
                required
                rows={3}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 disabled:opacity-50 transition-all hover:scale-105"
              >
                {isSubmitting ? 'Submitting...' : 'Post Review'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
