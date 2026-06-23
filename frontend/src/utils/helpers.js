// ============ Pure SVG Placeholder Images ============
/**
 * Get a placeholder image URL based on category
 * @param {string} category - The product category
 * @returns {string} Placeholder image URL
 */
export const getPlaceholderImage = (category = 'Product') => {
  const colors = {
    electronics: '4F46E5',
    smartphones: '2563EB',
    laptops: '7C3AED',
    fashion: 'DB2777',
    shoes: 'EA580C',
    watches: 'D97706',
    books: '4F46E5',
    'home & kitchen': '059669',
    home: '059669',
    gaming: '7C3AED',
    beauty: 'BE185D',
    sports: '0284C7',
    accessories: '0891B2',
    default: '6B7280',
  };

  const key = category?.toLowerCase().trim();
  const color = colors[key] || colors.default;
  const displayName = category || 'Product';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#${color}"/>
      <circle cx="200" cy="140" r="30" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      <text x="200" y="180" font-family="Arial, sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">
        ${displayName}
      </text>
      <text x="200" y="220" font-family="Arial, sans-serif" font-size="16" fill="rgba(255,255,255,0.8)" text-anchor="middle">
        No Image
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

// ============ Price Formatting ============
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// ============ Discount Calculation ============
export const calculateDiscount = (price, discountPrice) => {
  if (!discountPrice || !price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
};

// ============ Text Truncation ============
export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// ============ Stock Status ============
export const getStockStatus = (stock) => {
  if (stock > 10) return { text: 'In Stock', color: 'text-green-600' };
  if (stock > 0) return { text: `Only ${stock} left`, color: 'text-orange-600' };
  return { text: 'Out of Stock', color: 'text-red-600' };
};

// ============ Validation ============
export const validateEmail = (email) => {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  if (!phone) return false;
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

// ============ Slug Generator ============
export const generateSlug = (text) => {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// ============ Rating Helpers ============
export const getRatingPercentage = (rating) => {
  if (!rating) return 0;
  return (rating / 5) * 100;
};

export const getStarArray = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  return { fullStars, hasHalfStar, emptyStars };
};

// ============ Array Helpers ============
export const chunkArray = (array, size) => {
  if (!Array.isArray(array)) return [];
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

export const shuffleArray = (array) => {
  if (!Array.isArray(array)) return [];
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// ============ Export all ============
export default {
  getPlaceholderImage,
  formatPrice,
  calculateDiscount,
  truncateText,
  getStockStatus,
  validateEmail,
  validatePhone,
  generateSlug,
  getRatingPercentage,
  getStarArray,
  chunkArray,
  shuffleArray,
};