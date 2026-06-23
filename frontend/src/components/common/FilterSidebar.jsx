import { useState, useEffect } from 'react';
import { FiX, FiFilter, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  onFilterChange, 
  categories, 
  brands, 
  currentFilters 
}) => {
  const [priceRange, setPriceRange] = useState({
    min: currentFilters.minPrice || 0,
    max: currentFilters.maxPrice || 1000
  });
  const [selectedCategories, setSelectedCategories] = useState(
    currentFilters.category ? [currentFilters.category] : []
  );
  const [selectedBrands, setSelectedBrands] = useState(
    currentFilters.brand ? [currentFilters.brand] : []
  );
  const [selectedRating, setSelectedRating] = useState(currentFilters.rating || 0);
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    brands: true,
    rating: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const applyFilters = () => {
    const filters = {
      category: selectedCategories.length > 0 ? selectedCategories.join(',') : '',
      brand: selectedBrands.length > 0 ? selectedBrands.join(',') : '',
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      rating: selectedRating
    };
    onFilterChange(filters);
    onClose();
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange({ min: 0, max: 1000 });
    setSelectedRating(0);
    onFilterChange({
      category: '',
      brand: '',
      minPrice: 0,
      maxPrice: 1000,
      rating: 0
    });
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'block' : 'hidden'}`}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      {/* Sidebar */}
      <div className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white dark:bg-gray-800 shadow-2xl transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FiFilter className="text-primary-600" />
            <h2 className="text-xl font-bold">Filters</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>

        {/* Filter Content */}
        <div className="overflow-y-auto h-[calc(100vh-150px)] p-4">
          {/* Categories */}
          <div className="mb-6 border-b pb-4">
            <button 
              onClick={() => toggleSection('categories')}
              className="flex justify-between items-center w-full text-left font-semibold"
            >
              <span>Categories</span>
              {expandedSections.categories ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {expandedSections.categories && (
              <div className="mt-2 space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="rounded text-primary-600"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="mb-6 border-b pb-4">
            <button 
              onClick={() => toggleSection('price')}
              className="flex justify-between items-center w-full text-left font-semibold"
            >
              <span>Price Range</span>
              {expandedSections.price ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {expandedSections.price && (
              <div className="mt-2">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-sm text-gray-600">Min</label>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({...priceRange, min: parseFloat(e.target.value) || 0})}
                      className="input-field mt-1"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm text-gray-600">Max</label>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({...priceRange, max: parseFloat(e.target.value) || 1000})}
                      className="input-field mt-1"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Brands */}
          <div className="mb-6 border-b pb-4">
            <button 
              onClick={() => toggleSection('brands')}
              className="flex justify-between items-center w-full text-left font-semibold"
            >
              <span>Brands</span>
              {expandedSections.brands ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {expandedSections.brands && (
              <div className="mt-2 space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandToggle(brand)}
                      className="rounded text-primary-600"
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Rating Filter */}
          <div className="mb-6">
            <button 
              onClick={() => toggleSection('rating')}
              className="flex justify-between items-center w-full text-left font-semibold"
            >
              <span>Rating</span>
              {expandedSections.rating ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {expandedSections.rating && (
              <div className="mt-2 space-y-2">
                {[4, 3, 2, 1].map(star => (
                  <label key={star} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === star}
                      onChange={() => setSelectedRating(star)}
                      className="text-primary-600"
                    />
                    <span className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} className={i < star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} size={14} />
                      ))}
                      <span className="text-sm ml-1">& Up</span>
                    </span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === 0}
                    onChange={() => setSelectedRating(0)}
                    className="text-primary-600"
                  />
                  <span className="text-sm">All Ratings</span>
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white dark:bg-gray-800 border-t flex gap-3">
          <button onClick={clearFilters} className="btn-secondary flex-1">
            Clear All
          </button>
          <button onClick={applyFilters} className="btn-primary flex-1">
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;