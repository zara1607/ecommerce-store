import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true
  },
  images: [String],
  helpful: {
    type: Number,
    default: 0
  },
  verifiedPurchase: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discountPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: ['Electronics', 'Smartphones', 'Laptops', 'Fashion', 'Shoes', 'Watches', 'Books', 'Home & Kitchen', 'Gaming', 'Beauty', 'Sports', 'Accessories'],
    },
    brand: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    images: [String],
    reviews: [reviewSchema],
    averageRating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    features: [String],
    specifications: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {}
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    warranty: {
      type: String,
    },
    returnPolicy: {
      type: String,
    },
    colors: [String],
    sizes: [String],
    deliveryInfo: {
      type: String,
      default: 'Free delivery on orders over $50'
    }
  },
  {
    timestamps: true,
  }
);

// Update average rating when a review is added
productSchema.methods.updateRating = function() {
  if (this.reviews.length === 0) {
    this.averageRating = 0;
    this.numReviews = 0;
    return;
  }
  
  const total = this.reviews.reduce((sum, review) => sum + review.rating, 0);
  this.averageRating = total / this.reviews.length;
  this.numReviews = this.reviews.length;
};

const Product = mongoose.model('Product', productSchema);
export default Product;