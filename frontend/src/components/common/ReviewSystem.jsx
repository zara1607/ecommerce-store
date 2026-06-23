import { useState } from 'react';
import { useSelector } from 'react-redux';
import { 
  FiStar, FiUser, FiCalendar, FiThumbsUp, FiCamera,
  FiChevronDown, FiChevronUp, FiCheckCircle
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const ReviewSystem = ({ productId, reviews = [], onAddReview }) => {
  const { user } = useSelector((state) => state.auth);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showAll, setShowAll] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const ratingBreakdown = [5, 4, 3, 2, 1].map(star => {
    const count = reviews.filter(r => Math.floor(r.rating) === star).length;
    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
    return { star, count, percentage };
  });

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length 
    : 0;

  const sortedReviews = [...reviews].sort((a, b) => {
    switch(sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'highest':
        return b.rating - a.rating;
      case 'lowest':
        return a.rating - b.rating;
      default:
        return 0;
    }
  });

  const displayedReviews = showAll ? sortedReviews : sortedReviews.slice(0, 5);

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
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="text-center">
          <div className="text-5xl font-bold text-primary-600">{averageRating.toFixed(1)}</div>
          <div className="flex justify-center text-yellow-400 mt-2">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={i < Math.round(averageRating) ? 'fill-current' : ''} size={20} />
            ))}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
          </div>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="btn-primary mt-4"
          >
            Write a Review
          </button>
        </div>

        <div className="space-y-2">
          {ratingBreakdown.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-2">
              <span className="text-sm w-16">{star} Stars</span>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-500 w-12">{count}</span>
            </div>
          ))}
        </div>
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
                    className="text-2xl focus:outline-none transition-transform hover:scale-110"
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

      {/* Sort Controls */}
      {reviews.length > 0 && (
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {displayedReviews.length} of {reviews.length} reviews
          </p>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-40"
          >
            <option value="newest">Newest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-6xl mb-4">📝</div>
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          displayedReviews.map((review, idx) => (
            <div key={idx} className="border-b pb-4 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="flex flex-col sm:flex-row justify-between items-start mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                      <FiUser className="text-primary-600" />
                    </div>
                    <span className="font-semibold">{review.name || review.user?.name || 'Anonymous'}</span>
                    {review.verifiedPurchase && (
                      <span className="flex items-center gap-1 text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                        <FiCheckCircle size={10} /> Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={i < review.rating ? 'fill-current' : ''} size={14} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2 sm:mt-0">
                  <FiCalendar size={12} />
                  <span>{formatDate(review.createdAt || new Date())}</span>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mt-2">{review.comment}</p>
              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {review.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Review" className="w-16 h-16 object-cover rounded" />
                  ))}
                </div>
              )}
              <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors">
                <FiThumbsUp size={12} /> Helpful ({review.helpful || 0})
              </button>
            </div>
          ))
        )}
      </div>

      {reviews.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-primary-600 hover:text-primary-700 flex items-center gap-1 mx-auto"
        >
          {showAll ? (
            <>Show Less <FiChevronUp /></>
          ) : (
            <>Show All Reviews <FiChevronDown /></>
          )}
        </button>
      )}
    </div>
  );
};

export default ReviewSystem;