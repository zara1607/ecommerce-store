import Product from '../models/Product.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Get all products
// @route   GET /api/products
export const getProducts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;
  const search = req.query.search || '';
  const category = req.query.category || '';
  const brand = req.query.brand || '';
  const sort = req.query.sort || '-createdAt';
  const minPrice = parseFloat(req.query.minPrice) || 0;
  const maxPrice = parseFloat(req.query.maxPrice) || Infinity;
  const rating = parseFloat(req.query.rating) || 0;

  let query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (category) {
    const categories = category.split(',').map(c => c.trim()).filter(Boolean);
    query.category = {
      $in: categories.map(c => new RegExp(`^${escapeRegex(c)}$`, 'i'))
    };
  }

  if (brand) {
    const brands = brand.split(',').map(b => b.trim()).filter(Boolean);
    query.brand = {
      $in: brands.map(b => new RegExp(`^${escapeRegex(b)}$`, 'i'))
    };
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = minPrice;
    if (maxPrice) query.price.$lte = maxPrice;
  }

  if (rating > 0) {
    query.averageRating = { $gte: rating };
  }

  const products = await Product.find(query)
    .sort(sort)
    .skip(skip)
    .limit(limit);

  const total = await Product.countDocuments(query);

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
};

// @desc    Get single product
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Get products by category
// @route   GET /api/products/category/:category
export const getProductsByCategory = async (req, res) => {
  const category = req.params.category;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;
  const sort = req.query.sort || '-createdAt';

  const query = {
    category: new RegExp(`^${escapeRegex(category)}$`, 'i')
  };

  const products = await Product.find(query)
    .sort(sort)
    .skip(skip)
    .limit(limit);
  
  const total = await Product.countDocuments(query);

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit),
    total,
    category
  });
};

// @desc    Get featured products
// @route   GET /api/products/featured
export const getFeaturedProducts = async (req, res) => {
  const products = await Product.find({ isFeatured: true }).limit(8);
  res.json(products);
};

// @desc    Get categories with counts
// @route   GET /api/products/categories
export const getCategories = async (req, res) => {
  const categories = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  
  const categoryMap = categories.map(c => ({
    name: c._id,
    count: c.count
  }));
  
  res.json(categoryMap);
};

// @desc    Get brands with counts
// @route   GET /api/products/brands
export const getBrands = async (req, res) => {
  const brands = await Product.aggregate([
    { $group: { _id: '$brand', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  
  const brandMap = brands.map(b => ({
    name: b._id,
    count: b.count
  }));
  
  res.json(brandMap);
};

// @desc    Add product review
// @route   POST /api/products/:id/reviews
export const addProductReview = async (req, res) => {
  const { rating, comment, images } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    // Check if user already reviewed
    const alreadyReviewed = product.reviews.find(
      r => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400).json({ message: 'Product already reviewed' });
      return;
    }

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
      images: images || [],
      verifiedPurchase: true
    };

    product.reviews.push(review);
    product.updateRating();
    await product.save();

    res.status(201).json({ message: 'Review added successfully', review });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Get product reviews
// @route   GET /api/products/:id/reviews
export const getProductReviews = async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (product) {
    res.json({
      reviews: product.reviews,
      averageRating: product.averageRating,
      numReviews: product.numReviews
    });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Get related products
// @route   GET /api/products/:id/related
export const getRelatedProducts = async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (product) {
    const related = await Product.find({
      _id: { $ne: product._id },
      category: product.category
    }).limit(4);
    
    res.json(related);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};