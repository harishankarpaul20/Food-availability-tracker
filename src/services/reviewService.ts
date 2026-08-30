import { FoodReview } from '../types';
import { storageService } from './storageService';
import { foodService } from './foodService';
import { generateReviewId } from '../utils/orderIdGenerator';

class ReviewService {
  getAllReviews(): FoodReview[] {
    const reviews = storageService.getItem<FoodReview[]>(storageService.KEYS.REVIEWS, []);
    return reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getReviewsByFoodId(foodId: string): FoodReview[] {
    return this.getAllReviews().filter((r) => r.foodId === foodId && r.isModerated);
  }

  saveReviews(reviews: FoodReview[]): void {
    storageService.setItem(storageService.KEYS.REVIEWS, reviews);
  }

  addReview(params: {
    orderId: string;
    foodId: string;
    foodName: string;
    guestId: string;
    guestName: string;
    roomNumber: string;
    rating: number;
    comment: string;
  }): FoodReview {
    const all = this.getAllReviews();
    const newReview: FoodReview = {
      ...params,
      id: generateReviewId(),
      isModerated: true,
      createdAt: new Date().toISOString(),
    };
    all.unshift(newReview);
    this.saveReviews(all);

    // Recalculate Food Item's Average Rating
    const foodReviews = all.filter((r) => r.foodId === params.foodId && r.isModerated);
    if (foodReviews.length > 0) {
      const avg = foodReviews.reduce((acc, r) => acc + r.rating, 0) / foodReviews.length;
      foodService.updateFood(params.foodId, {
        rating: Math.round(avg * 10) / 10,
        reviewCount: foodReviews.length,
      });
    }

    return newReview;
  }

  moderateReview(id: string, isApproved: boolean, adminResponse?: string): FoodReview | null {
    const all = this.getAllReviews();
    const index = all.findIndex((r) => r.id === id);
    if (index === -1) return null;

    all[index].isModerated = isApproved;
    if (adminResponse !== undefined) {
      all[index].adminResponse = adminResponse;
    }
    this.saveReviews(all);
    return all[index];
  }

  toggleReviewModeration(id: string): FoodReview | null {
    const all = this.getAllReviews();
    const index = all.findIndex((r) => r.id === id);
    if (index === -1) return null;

    all[index].isModerated = !all[index].isModerated;
    this.saveReviews(all);
    return all[index];
  }

  addAdminResponse(id: string, response: string): FoodReview | null {
    const all = this.getAllReviews();
    const index = all.findIndex((r) => r.id === id);
    if (index === -1) return null;

    all[index].adminResponse = response;
    this.saveReviews(all);
    return all[index];
  }

  deleteReview(id: string): boolean {
    const all = this.getAllReviews();
    const filtered = all.filter((r) => r.id !== id);
    if (filtered.length === all.length) return false;
    this.saveReviews(filtered);
    return true;
  }
}

export const reviewService = new ReviewService();
