// This utility helps fix product images by providing better alternatives

export const getBetterProductImages = (product) => {
  const { name, brand, category } = product;
  const lowerName = name.toLowerCase();
  const lowerBrand = brand.toLowerCase();

  // ===== WATCHES =====
  if (category === 'Watches' || lowerName.includes('rolex') || lowerName.includes('omega') || lowerName.includes('watch')) {
    // Better watch images that show the full watch
    if (lowerName.includes('rolex')) {
      return [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
      ];
    }
    if (lowerName.includes('omega')) {
      return [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop'
      ];
    }
    if (lowerName.includes('apple watch')) {
      return [
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop'
      ];
    }
  }

  // ===== SMARTPHONES =====
  if (category === 'Smartphones' || lowerName.includes('iphone') || lowerName.includes('samsung') || lowerName.includes('pixel')) {
    if (lowerName.includes('iphone')) {
      return [
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        'https://images.unsplash.com/photo-1510557880104-60a2f185bf02?w=500'
      ];
    }
    if (lowerName.includes('samsung')) {
      return [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
      ];
    }
  }

  // ===== ELECTRONICS =====
  if (category === 'Electronics' || lowerName.includes('headphones') || lowerName.includes('speaker')) {
    if (lowerName.includes('sony') || lowerName.includes('wh-1000')) {
      return [
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop'
      ];
    }
    if (lowerName.includes('bose')) {
      return [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
      ];
    }
  }

  // ===== SHOES =====
  if (category === 'Shoes' || lowerName.includes('nike') || lowerName.includes('adidas') || lowerName.includes('jordan')) {
    if (lowerName.includes('jordan') || lowerName.includes('nike')) {
      return [
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&h=500&fit=crop'
      ];
    }
    if (lowerName.includes('adidas') || lowerName.includes('ultraboost')) {
      return [
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
      ];
    }
  }

  // ===== FASHION =====
  if (category === 'Fashion' || lowerName.includes('jacket') || lowerName.includes('suit') || lowerName.includes('dress')) {
    if (lowerName.includes('jacket') || lowerName.includes('leather')) {
      return [
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
      ];
    }
    if (lowerName.includes('suit')) {
      return [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop'
      ];
    }
  }

  // ===== BOOKS =====
  if (category === 'Books') {
    return [
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=500&fit=crop'
    ];
  }

  // Default - return original images if no match
  return null;
};