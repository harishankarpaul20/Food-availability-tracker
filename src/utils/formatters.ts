/**
 * Currency and date formatting utilities
 */

export function formatCurrency(amount: number, symbol: string = '₹'): string {
  if (isNaN(amount)) return `${symbol}0`;
  const formatted = Math.round(amount).toLocaleString('en-IN');
  return `${symbol}${formatted}`;
}

export function formatDateTime(isoString: string): string {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return isoString;
  }
}

export function formatDateOnly(isoString: string): string {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
}

export function formatTimeOnly(isoString: string): string {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return isoString;
  }
}

export function formatRelativeTime(isoString: string): string {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
  } catch {
    return isoString;
  }
}

export function getDietaryColor(type: string): { bg: string; text: string; border: string } {
  switch (type) {
    case 'VEGAN':
      return { bg: 'bg-emerald-500', text: 'text-white', border: 'border-emerald-600' };
    case 'VEGETARIAN':
      return { bg: 'bg-green-600', text: 'text-white', border: 'border-green-700' };
    case 'EGGETARIAN':
      return { bg: 'bg-amber-500', text: 'text-white', border: 'border-amber-600' };
    case 'NON_VEGETARIAN':
    default:
      return { bg: 'bg-rose-600', text: 'text-white', border: 'border-rose-700' };
  }
}
