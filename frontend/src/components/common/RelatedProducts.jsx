import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from './ProductCard';
import { fetchProducts } from '../../redux/slices/productSlice';

const RelatedProducts = ({ currentProductId, category }) => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts({ category, limit: 4 }));
  }, [dispatch, category]);

  useEffect(() => {
    const filtered = products.filter(p => p._id !== currentProductId && p.category === category);
    setRelated(filtered.slice(0, 4));
  }, [products, currentProductId, category]);

  if (related.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((product, idx) => (
          <div key={product._id} className="animate-scaleIn" style={{ animationDelay: `${idx * 100}ms` }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;