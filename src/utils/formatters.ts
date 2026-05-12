/**
 * Format price with currency symbol
 */
export const formatPrice = (price: string | number): string => {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  if (isNaN(numPrice)) return '฿0.00';
  return `฿${numPrice.toFixed(2)}`;
};

/**
 * Format distance in km
 */
export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)} km`;
};

/**
 * Format delivery time
 */
export const formatDeliveryTime = (minutes: string | number): string => {
  const mins = typeof minutes === 'string' ? parseInt(minutes, 10) : minutes;
  if (isNaN(mins)) return 'N/A';
  if (mins < 60) return `${mins} min`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return remainingMins > 0 ? `${hours}h ${remainingMins}m` : `${hours}h`;
};

/**
 * Format rating count
 */
export const formatRatingCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return `${count}`;
};

/**
 * Strip HTML tags from description
 */
export const stripHtml = (html: string | null | undefined): string => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').trim();
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

/**
 * Generate unique key for list items (handles duplicates)
 */
export const generateItemKey = (id: number, index: number): string => {
  return `item-${id}-${index}`;
};
