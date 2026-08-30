/**
 * Generates unique sequence Order IDs like ORD-2026-00842
 */
export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const randomSeq = Math.floor(10000 + Math.random() * 90000);
  return `ORD-${year}-${randomSeq}`;
}

export function generateNotificationId(): string {
  return `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
}

export function generateReviewId(): string {
  return `rev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
}
