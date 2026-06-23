import { useState } from 'react';
import { useSelector } from 'react-redux';
import { FiStar, FiUser, FiCalendar, FiThumbsUp } from 'react-icons/fi';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const ProductReviews = ({ productId, reviews = [], onAddReview }) => {
  const { user } = useSelector((state) => state.auth);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length 
    : 0;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to leave a review');
      return;
    }
    if (!comment.trim()) {
      toast.error('Please write a review');
      return;
    }
    
    onAddReview({ rating, comment });
    setShowReviewForm(false);
    setComment('');
    setRating(5);
    toast.success('Review submitted successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="text-center">
          <div className="text-5xl font-bold text-primary-600">{averageRating.toFixed(1)}</div>
          <div className="flex text-yellow-400 mt-2">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={i < Math.round(averageRating) ? 'fill-current' : ''} />
            ))}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Based on {reviews.length} reviews
          </div>
        </div>
        
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="btn-primary"
        >
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg animate-fadeInUp">
          <h3 className="text-xl font-bold mb-4">Write Your Review</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="text-2xl focus:outline-none"
                  >
                    <FiStar
                      className={`transition-colors ${
                        star <= (hoverRating || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Your Review</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                className="input-field"
                placeholder="Share your experience with this product..."
                required
              />
            </div>
            
            <div className="flex gap-3">
              <button type="submit" className="btn-primary">Submit Review</button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No reviews yet. Be the first to review this product!
          </div>
        ) : (
          reviews.map((review, idx) => (
            <div key={idx} className="border-b pb-4 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <FiUser className="text-primary-600" />
                    </div>
                    <span className="font-semibold">{review.user?.name || 'Anonymous'}</span>
                  </div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={i < review.rating ? 'fill-current' : ''} size={14} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiCalendar size={12} />
                  <span>{format(new Date(review.createdAt), 'MMM dd, yyyy')}</span>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mt-2">{review.comment}</p>
              <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
                <FiThumbsUp size={12} /> Helpful
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;