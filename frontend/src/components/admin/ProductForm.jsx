import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import adminService from '../../services/adminService';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../../utils/constants';

const ProductForm = ({ product, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    brand: '',
    stock: '',
    images: [''],
    features: [''],
    isFeatured: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        slug: product.slug || '',
        description: product.description || '',
        price: product.price || '',
        discountPrice: product.discountPrice || '',
        category: product.category || '',
        brand: product.brand || '',
        stock: product.stock || '',
        images: product.images || [''],
        features: product.features || [''],
        isFeatured: product.isFeatured || false
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleArrayChange = (type, index, value) => {
    const newArray = [...formData[type]];
    newArray[index] = value;
    setFormData({ ...formData, [type]: newArray });
  };

  const addArrayItem = (type) => {
    setFormData({
      ...formData,
      [type]: [...formData[type], '']
    });
  };

  const removeArrayItem = (type, index) => {
    const newArray = formData[type].filter((_, i) => i !== index);
    setFormData({ ...formData, [type]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Clean up empty arrays
    const cleanedData = {
      ...formData,
      images: formData.images.filter(img => img.trim()),
      features: formData.features.filter(f => f.trim()),
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };
    
    if (cleanedData.discountPrice) {
      cleanedData.discountPrice = parseFloat(cleanedData.discountPrice);
    } else {
      delete cleanedData.discountPrice;
    }
    
    try {
      if (product) {
        await adminService.updateProduct(product._id, cleanedData);
        toast.success('Product updated successfully');
      } else {
        cleanedData.slug = cleanedData.name.toLowerCase().replace(/ /g, '-');
        await adminService.createProduct(cleanedData);
        toast.success('Product created successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Basic Info */}
          <div>
            <label className="block text-sm font-medium mb-1">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="input-field"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Price *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount Price</label>
              <input
                type="number"
                name="discountPrice"
                value={formData.discountPrice}
                onChange={handleChange}
                step="0.01"
                className="input-field"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="">Select Category</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Brand *</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Stock *</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          
          {/* Images */}
          <div>
            <label className="block text-sm font-medium mb-1">Images (URLs)</label>
            {formData.images.map((img, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="url"
                  value={img}
                  onChange={(e) => handleArrayChange('images', idx, e.target.value)}
                  placeholder="Image URL"
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('images', idx)}
                  className="px-3 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  -
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('images')}
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              + Add Image
            </button>
          </div>
          
          {/* Features */}
          <div>
            <label className="block text-sm font-medium mb-1">Features</label>
            {formData.features.map((feature, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => handleArrayChange('features', idx, e.target.value)}
                  placeholder="Feature"
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('features', idx)}
                  className="px-3 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  -
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('features')}
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              + Add Feature
            </button>
          </div>
          
          {/* Featured */}
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              />
              <span className="text-sm font-medium">Feature this product</span>
            </label>
          </div>
          
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? 'Saving...' : (product ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;