import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { FoodReview } from '../../types';
import { RatingStars } from '../../components/common/RatingStars';
import { formatDateTime } from '../../utils/formatters';
import { reviewService } from '../../services/reviewService';
import { useNotification } from '../../context/NotificationContext';
import { Star, CheckCircle, EyeOff, MessageSquare, DoorOpen } from 'lucide-react';

export const AdminReviewsPage: React.FC = () => {
  const { reviews } = useOrder();
  const { showToast } = useNotification();

  const [reviewList, setReviewList] = useState<FoodReview[]>(reviews);
  const [replyText, setReplyText] = useState<{ [id: string]: string }>({});
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);

  const toggleModeration = (review: FoodReview) => {
    const updated = reviewService.toggleReviewModeration(review.id);
    if (updated) {
      setReviewList((prev) => prev.map((r) => (r.id === review.id ? updated : r)));
      showToast(
        'Review Moderation Updated',
        `Review is now ${updated.isModerated ? 'Publicly Visible' : 'Hidden'}.`,
        'INFO'
      );
    }
  };

  const handleSendReply = (reviewId: string) => {
    const text = replyText[reviewId];
    if (!text?.trim()) return;

    const updated = reviewService.addAdminResponse(reviewId, text.trim());
    if (updated) {
      setReviewList((prev) => prev.map((r) => (r.id === reviewId ? updated : r)));
      showToast('Reply Posted', 'Your response to the guest has been published.', 'SUCCESS');
      setActiveReplyId(null);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Guest Food Reviews & Ratings Moderation
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Review customer feedback, publish approved comments, and post management responses.
        </p>
      </div>

      {/* REVIEWS GRID */}
      <div className="space-y-4">
        {reviewList.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {rev.foodName}
                  </h3>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <RatingStars rating={rev.rating} size="sm" />
                </div>

                <p className="text-[11px] text-slate-400 mt-0.5">
                  Guest: <strong>{rev.guestName}</strong> • Room {rev.roomNumber} • {formatDateTime(rev.createdAt)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleModeration(rev)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    rev.isModerated
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {rev.isModerated ? '✓ Public Approved' : 'Hidden from Guests'}
                </button>
              </div>
            </div>

            {/* Guest Review Content */}
            <p className="text-xs text-slate-700 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
              "{rev.comment}"
            </p>

            {/* Existing Admin Response */}
            {rev.adminResponse && (
              <div className="p-3 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900 text-xs text-brand-950 dark:text-brand-200 space-y-1">
                <span className="font-bold text-brand-800 dark:text-brand-300 block">
                  Management Response:
                </span>
                <p>{rev.adminResponse}</p>
              </div>
            )}

            {/* Admin Response Box */}
            {activeReplyId === rev.id ? (
              <div className="space-y-2 pt-2">
                <textarea
                  value={replyText[rev.id] || ''}
                  onChange={(e) =>
                    setReplyText({ ...replyText, [rev.id]: e.target.value })
                  }
                  placeholder="Type a polite management response..."
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setActiveReplyId(null)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSendReply(rev.id)}
                    className="px-4 py-1.5 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-sm"
                  >
                    Post Response
                  </button>
                </div>
              </div>
            ) : (
              !rev.adminResponse && (
                <button
                  onClick={() => setActiveReplyId(rev.id)}
                  className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reply to Guest</span>
                </button>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
