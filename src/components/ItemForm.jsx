import React, { useState, useEffect } from 'react';
import { fetchItems, addItem, editItem, deleteItem } from '../api';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaBox, 
  FaImage, 
  FaTag, 
  FaRupeeSign, 
  FaSave, 
  FaTimes,
  FaUpload,
  FaEye,
  FaSearch,
  FaFilter,
  FaSort,
  FaRuler
} from 'react-icons/fa';

const ItemForm = () => {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    ringSize: '',
    images: []
  });
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const { data } = await fetchItems();
      setItems(data);
      console.log('Fetched items:', data);
    } catch (error) {
      console.error('Error loading items:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Prepare data for submission
      const submitData = new FormData();
      
      // Add basic fields
      submitData.append('name', formData.name);
      submitData.append('description', formData.description);
      submitData.append('price', formData.price);
      submitData.append('category', formData.category);
      
      // Only include ringSize if category is ring
      if (formData.category.toLowerCase() === 'ring') {
        submitData.append('ringSize', formData.ringSize);
      }
      
      // Add images
      imageFiles.forEach((file, index) => {
        submitData.append('images', file);
      });
      
      // Add existing images if editing
      if (editingItem && formData.images) {
        formData.images.forEach((imageUrl, index) => {
          submitData.append('existingImages', imageUrl);
        });
      }
      
      if (editingItem) {
        await editItem(editingItem._id, submitData);
      } else {
        await addItem(submitData);
      }
      
      setFormData({ name: '', description: '', price: '', category: '', ringSize: '', images: [] });
      setImageFiles([]);
      setImagePreviewUrls([]);
      setEditingItem(null);
      await loadItems();
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Failed to save item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (itemId) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(itemId);
        await loadItems();
      } catch (error) {
        alert('Failed to delete item');
      }
    }
  };

  const handleCategoryChange = (category) => {
    setFormData({ ...formData, category, ringSize: '' });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(prev => [...prev, ...files]);
    
    // Create preview URLs
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviewUrls(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name || '',
      description: item.description || '',
      price: item.price || '',
      category: item.category || '',
      ringSize: item.ringSize || '',
      images: item.images || []
    });
    // Set existing images as preview URLs
    setImagePreviewUrls(item.images || []);
    setImageFiles([]);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData({ name: '', description: '', price: '', category: '', ringSize: '', images: [] });
    setImageFiles([]);
    setImagePreviewUrls([]);
  };

  const filteredAndSortedItems = items
    .filter(item => {
      const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.category?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        case 'price':
          return (a.price || 0) - (b.price || 0);
        case 'category':
          return (a.category || '').localeCompare(b.category || '');
        default:
          return 0;
      }
    });

  const uniqueCategories = [...new Set(items.map(item => item.category).filter(Boolean))];

  // Ring size options (US sizes)
  const ringSizes = [
    { value: '3', label: '3 (14.1mm)' },
    { value: '3.5', label: '3.5 (14.5mm)' },
    { value: '4', label: '4 (14.9mm)' },
    { value: '4.5', label: '4.5 (15.3mm)' },
    { value: '5', label: '5 (15.7mm)' },
    { value: '5.5', label: '5.5 (16.1mm)' },
    { value: '6', label: '6 (16.5mm)' },
    { value: '6.5', label: '6.5 (16.9mm)' },
    { value: '7', label: '7 (17.3mm)' },
    { value: '7.5', label: '7.5 (17.7mm)' },
    { value: '8', label: '8 (18.1mm)' },
    { value: '8.5', label: '8.5 (18.5mm)' },
    { value: '9', label: '9 (18.9mm)' },
    { value: '9.5', label: '9.5 (19.3mm)' },
    { value: '10', label: '10 (19.7mm)' },
    { value: '10.5', label: '10.5 (20.1mm)' },
    { value: '11', label: '11 (20.5mm)' },
    { value: '11.5', label: '11.5 (20.9mm)' },
    { value: '12', label: '12 (21.3mm)' },
    { value: '12.5', label: '12.5 (21.7mm)' },
    { value: '13', label: '13 (22.1mm)' }
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Product Management</h1>
            <p className="text-gray-600 text-sm">Create, edit, and manage your product catalog</p>
          </div>
          <div className="hidden sm:block">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <FaBox className="text-gray-600 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Form */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <FaPlus className="text-gray-600 text-lg" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {editingItem ? 'Edit Product' : 'Add New Product'}
              </h3>
              <p className="text-gray-600 text-sm">
                {editingItem ? 'Update product information' : 'Create a new product'}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm"
                placeholder="Enter product name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm"
                placeholder="e.g., ring, necklace, bracelet"
                required
              />
            </div>
          </div>

          {/* Ring Size Field - Only show when category is ring */}
          {formData.category.toLowerCase() === 'ring' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ring Size
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">US Ring Size</label>
                  <select
                    value={formData.ringSize}
                    onChange={(e) => setFormData({ ...formData, ringSize: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm"
                    required
                  >
                    <option value="">Select ring size</option>
                    {ringSizes.map(size => (
                      <option key={size.value} value={size.value}>
                        {size.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center">
                  <div className="bg-gray-50 border border-gray-200 rounded-md p-3 text-center w-full">
                    <p className="text-xs text-gray-600 font-medium">Size Guide</p>
                    <p className="text-xs text-gray-500 mt-1">
                      US: 3-13 | Common: 6-8
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm resize-none"
              placeholder="Enter product description"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (₹)
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm"
              placeholder="Enter price"
              required
            />
          </div>

          {/* Image Upload Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Images
            </label>
            <div className="space-y-4">
              {/* Upload Button */}
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FaUpload className="w-8 h-8 mb-3 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, JPEG up to 10MB each</p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Image Previews */}
              {imagePreviewUrls.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagePreviewUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Existing Images (when editing) */}
              {editingItem && formData.images && formData.images.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Existing Images:</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {formData.images.map((imageUrl, index) => (
                      <div key={index} className="relative">
                        <img
                          src={imageUrl}
                          alt={`Existing ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-gray-200"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                          <span className="text-white text-xs bg-black bg-opacity-50 px-2 py-1 rounded">
                            Existing
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-md font-medium text-sm hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FaSave className="text-sm" />
                  {editingItem ? 'Update Product' : 'Add Product'}
                </>
              )}
            </button>

            {editingItem && (
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center justify-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 rounded-md font-medium text-sm hover:bg-gray-50 transition-colors duration-200"
              >
                <FaTimes className="text-sm" />
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Controls Section */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm w-full sm:w-64"
              />
            </div>
            
            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm appearance-none bg-white w-full sm:w-40"
              >
                <option value="all">All Categories</option>
                {uniqueCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <FaSort className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm appearance-none bg-white w-full sm:w-40"
              >
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="category">Sort by Category</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md font-medium text-sm hover:bg-gray-200 transition-colors duration-200">
              <FaUpload className="text-sm" />
              Bulk Upload
            </button>
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <FaBox className="text-gray-600" />
            Products ({filteredAndSortedItems.length})
          </h3>
        </div>

        <div className="p-4">
          {filteredAndSortedItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaBox className="text-gray-400 text-2xl" />
              </div>
              <p className="text-gray-500 font-medium mb-1">No products found</p>
              <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredAndSortedItems.map((item) => (
                <div key={item._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200 group">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center relative overflow-hidden">
                    {item.images && item.images.length > 0 ? (
                      <img 
                        src={item.images[0]} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    
                    ) : (
                      <FaImage className="text-gray-300 text-3xl" />
                    )}
                      {console.log('Rendering image for item:', item.name, item.images[0])}
                    
                    {/* Overlay Actions */}
                    {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="bg-white text-gray-700 p-2 rounded-md transition-all duration-200 hover:scale-105 shadow-sm"
                          title="Edit Product"
                        >
                          <FaEdit className="text-sm" />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="bg-white text-gray-700 p-2 rounded-md transition-all duration-200 hover:scale-105 shadow-sm"
                          title="Delete Product"
                        >
                          <FaTrash className="text-sm" />
                        </button>
                        <button
                          className="bg-white text-gray-700 p-2 rounded-md transition-all duration-200 hover:scale-105 shadow-sm"
                          title="View Details"
                        >
                          <FaEye className="text-sm" />
                        </button>
                      </div>
                    </div> */}
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 text-sm mb-2 line-clamp-2">
                      {item.name}
                    </h4>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-semibold text-gray-900">
                        ₹{item.price}
                      </span>
                      <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                    
                    {/* Ring Size Display */}
                    {item.ringSize && item.category.toLowerCase() === 'ring' && (
                      <div className="mb-3 p-2 bg-gray-50 border border-gray-200 rounded-md">
                        <div className="flex items-center gap-2">
                          <FaRuler className="text-gray-500 text-xs" />
                          <span className="text-xs text-gray-600">
                            Size: <span className="font-medium">{item.ringSize}</span>
                          </span>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-md font-medium text-xs transition-colors duration-200 flex items-center justify-center gap-1"
                      >
                        <FaEdit className="text-xs" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-md font-medium text-xs transition-colors duration-200 flex items-center justify-center gap-1"
                      >
                        <FaTrash className="text-xs" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemForm;
