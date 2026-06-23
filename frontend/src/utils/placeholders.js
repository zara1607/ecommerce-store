// Pure SVG data URI placeholders - No external dependencies
export const getPlaceholderImage = (category = 'Product') => {
  // Define colors for different categories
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
    default: '6B7280'
  };
  
  const color = colors[category?.toLowerCase()] || colors.default;
  const displayName = category || 'Product';
  
  // Create SVG with proper encoding
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#${color}"/>
      <text x="200" y="190" font-family="Arial, sans-serif" font-size="36" fill="white" text-anchor="middle" font-weight="bold">
        ${displayName}
      </text>
      <text x="200" y="230" font-family="Arial, sans-serif" font-size="18" fill="rgba(255,255,255,0.8)" text-anchor="middle">
        No Image
      </text>
      <circle cx="200" cy="140" r="40" fill="rgba(255,255,255,0.1)"/>
      <path d="M180 140 L220 140 M200 120 L200 160" stroke="white" stroke-width="3" opacity="0.3"/>
    </svg>
  `;
  
  // Encode SVG for data URI
  const encoded = encodeURIComponent(svg);
  return `data:image/svg+xml;charset=UTF-8,${encoded}`;
};

// Fallback product images (working Unsplash images)
export const fallbackProductImages = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
];

export const getFallbackImage = (index = 0) => {
  return fallbackProductImages[index % fallbackProductImages.length];
};