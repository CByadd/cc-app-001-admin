import React, { useState, useEffect } from 'react';
import { fetchItems, addItem, editItem, deleteItem } from '../api';
import ProductDetailModal from './ProductDetailModal';
import EditProductModal from './EditProductModal';
import AlertModal from './AlertModal';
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
  FaRuler,
  FaSync,
  FaClock
} from 'react-icons/fa';

const ItemForm = () => {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    shipment: '',
    category: '',
    ringSize: '',
    images: [],
    // Additional fields for better product management
    brief: '',
    type: '',
    beads: '',
    'pendant-size': '',
    'beads-size': '',
    pendant: '',
    color: '',
    attributes: {}
  });
  const [otherCategory, setOtherCategory] = useState('');
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [viewingProduct, setViewingProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [nextRefresh, setNextRefresh] = useState(null);
  const [alertModal, setAlertModal] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  useEffect(() => {
    loadItems();
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(() => {
      loadItems(true); // true indicates auto-refresh
    }, 30000);

    // Set initial next refresh time
    setNextRefresh(new Date(Date.now() + 30000));

    return () => clearInterval(interval);
  }, []);

  // Update countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      // Force re-render to update countdown
      setNextRefresh(prev => prev ? new Date(prev.getTime()) : null);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Compute display category: show custom label when base is 'Other'
  const getDisplayCategory = (item) => {
    if (!item) return '';
    const baseCategory = item.category || '';
    if (baseCategory === 'Other' && item.attributes && item.attributes.customCategory) {
      return item.attributes.customCategory;
    }
    return baseCategory;
  };

  // Previously entered custom categories (from existing items)
  const customCategories = [...new Set(
    items
      .filter(it => it && it.category === 'Other' && it.attributes && it.attributes.customCategory)
      .map(it => it.attributes.customCategory)
      .filter(Boolean)
  )];

  // Map current form selection to dropdown value
  const getCategorySelectValue = () => {
    if (formData.category === 'Other') {
      const trimmed = otherCategory.trim();
      // Only switch to a specific custom option if it already exists in the list
      if (trimmed && customCategories.includes(trimmed)) {
        return `custom:${trimmed}`;
      }
      return 'Other';
    }
    return formData.category || '';
  };

  const handleCategorySelectChange = (value) => {
    if (value.startsWith('custom:')) {
      const label = value.slice(7);
      setFormData({ ...formData, category: 'Other', ringSize: '' });
      setOtherCategory(label);
      return;
    }
    setFormData({ ...formData, category: value, ringSize: '' });
    if (value !== 'Other') {
      setOtherCategory('');
    }
  };

  const loadItems = async (isAutoRefresh = false) => {
    try {
      if (!isAutoRefresh) {
        setIsRefreshing(true);
      }
      
      const { data } = await fetchItems();
      
      // Normalize data structure to ensure consistency
      const normalizedData = data.map(item => ({
        ...item,
        // Ensure images array exists and is properly formatted
        images: item.images || item.image || [],
        // Ensure price is a number
        price: typeof item.price === 'string' ? parseFloat(item.price) || 0 : item.price || 0,
        // Ensure category is properly formatted
        category: item.category || 'Other',
        // Ensure attributes present (for custom categories, etc.)
        attributes: item.attributes || {},
        // Ensure name exists
        name: item.name || 'Unnamed Product',
        // Ensure description exists
        description: item.description || 'No description available',
        // Normalize additional fields
        brief: item.brief || '',
        type: item.type || '',
        beads: item.beads || '',
        color: item.color || '',
        pendantSize: item.pendantSize || item['pendant-size'] || '',
        beadsSize: item.beadsSize || item['beads-size'] || '',
        pendant: item.pendant || '',
        ringSize: item.ringSize || ''
      }));
      
      setItems(normalizedData);
      setLastUpdated(new Date());
      setNextRefresh(new Date(Date.now() + 30000)); // Set next refresh in 30 seconds
      console.log('Fetched and normalized items:', normalizedData);
      
      // Show notification for successful refresh
      if (isAutoRefresh) {
        setNotificationMessage(`Data refreshed automatically - ${normalizedData.length} products loaded`);
      } else {
        setNotificationMessage(`Data refreshed manually - ${normalizedData.length} products loaded`);
      }
      setShowNotification(true);
      
      // Hide notification after 3 seconds
      setTimeout(() => {
        setShowNotification(false);
      }, 3000);
      
    } catch (error) {
      console.error('Error loading items:', error);
      setNotificationMessage('Failed to refresh data');
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
      }, 3000);
    } finally {
      if (!isAutoRefresh) {
        setIsRefreshing(false);
      }
    }
  };

  const handleManualRefresh = () => {
    loadItems(false);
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
      // Send custom category as real category when provided
      const categoryToSend = (formData.category === 'Other' && otherCategory.trim())
        ? otherCategory.trim()
        : formData.category;
      submitData.append('category', categoryToSend);
      
      // Add additional fields
      submitData.append('brief', formData.brief);
      submitData.append('type', formData.type);
      submitData.append('beads', formData.beads);
      submitData.append('pendantSize', formData['pendant-size']);
      submitData.append('beadsSize', formData['beads-size']);
      submitData.append('pendant', formData.pendant);
      submitData.append('color', formData.color);
      
      // Add attributes as JSON (no customCategory needed when real category is used)
      const attributesToSend = { ...formData.attributes };
      submitData.append('attributes', JSON.stringify(attributesToSend));
      
      // Only include ringSize if category is Ring
      if (formData.category === 'Ring') {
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
      
      setFormData({ 
        name: '', 
        description: '', 
        price: '', 
        category: '', 
        ringSize: '', 
        images: [],
        brief: '',
        type: '',
        beads: '',
        'pendant-size': '',
        'beads-size': '',
        pendant: '',
        color: '',
        attributes: {}
      });
      setOtherCategory('');
      setImageFiles([]);
      setImagePreviewUrls([]);
      setEditingItem(null);
      await loadItems(false); // Refresh data after successful submission
    } catch (error) {
      console.error('Error saving item:', error);
      setAlertModal({ 
        isOpen: true, 
        type: 'error', 
        title: 'Error', 
        message: 'Failed to save item. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (itemId) => {
    setAlertModal({ 
      isOpen: true, 
      type: 'warning', 
      title: 'Confirm Delete', 
      message: 'Are you sure you want to delete this item?',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      showCancel: true,
      onConfirm: async () => {
        try {
          await deleteItem(itemId);
          await loadItems(false); // Refresh data after successful deletion
        } catch (error) {
          setAlertModal({ 
            isOpen: true, 
            type: 'error', 
            title: 'Error', 
            message: 'Failed to delete item. Please try again.' 
          });
        }
      }
    });
  };

  const handleCategoryChange = (category) => {
    setFormData({ ...formData, category, ringSize: '' });
    if (category !== 'Other') {
      setOtherCategory('');
    }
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
    setEditingProduct(item);
    setIsEditModalOpen(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData({ 
      name: '', 
      description: '', 
      price: '', 
      shipment: '',
      category: '', 
      ringSize: '', 
      images: [],
      brief: '',
      type: '',
      beads: '',
      'pendant-size': '',
      'beads-size': '',
      pendant: '',
      color: '',
      attributes: {}
    });
    setImageFiles([]);
    setImagePreviewUrls([]);
  };

  const handleViewProduct = (product) => {
    setViewingProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setViewingProduct(null);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingProduct(null);
  };

  const handleEditSave = async (itemId, submitData) => {
    try {
      await editItem(itemId, submitData);
      await loadItems(false); // Refresh data after successful edit
      setShowNotification(true);
      setNotificationMessage('Product updated successfully!');
      setTimeout(() => setShowNotification(false), 3000);
    } catch (error) {
      console.error('Error updating product:', error);
      setAlertModal({ 
        isOpen: true, 
        type: 'error', 
        title: 'Error', 
        message: 'Failed to update product. Please try again.' 
      });
    }
  };

  const filteredAndSortedItems = items
    .filter(item => {
      const displayCategory = getDisplayCategory(item);
      const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           displayCategory?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || displayCategory === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        case 'price':
          return (a.price || 0) - (b.price || 0);
        case 'category':
          return (getDisplayCategory(a) || '').localeCompare(getDisplayCategory(b) || '');
        default:
          return 0;
      }
    });

  const uniqueCategories = [...new Set(items.map(item => getDisplayCategory(item)).filter(Boolean))];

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">Product Management</h1>
              <p className="text-slate-500 mt-1">Manage your jewelry catalog with precision</p>
              {lastUpdated && (
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <FaClock className="text-slate-400 text-xs" />
                    <span className="text-xs text-slate-500">
                      Last updated: {lastUpdated.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 font-medium">Auto-refresh active</span>
                    {nextRefresh && (
                      <span className="text-xs text-slate-500">
                        (Next: {Math.max(0, Math.ceil((nextRefresh - new Date()) / 1000))}s)
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                title="Refresh data"
              >
                <FaSync className={`text-slate-600 text-sm ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="text-sm text-slate-700 hidden sm:inline">
                  {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </span>
              </button>
              <div className="hidden sm:flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                  <FaBox className="text-slate-400 text-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Form - Only show when not editing (editing is done in modal) */}
        {!editingItem && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 mb-8">
          <div className="px-8 py-6 border-b border-slate-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center">
                <FaPlus className="text-blue-500 text-lg" />
              </div>
              <div>
                <h3 className="text-xl font-medium text-slate-800">
                  Add New Product
                </h3>
                <p className="text-slate-500 text-sm mt-0.5">
                  Create a new product entry
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="px-8 pb-8">
            <div className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-lg font-medium text-slate-800">Basic Information</h4>
                  <p className="text-slate-500 text-sm">Essential product details</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="Enter product name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Category
                    </label>
                    <select
                      value={getCategorySelectValue()}
                      onChange={(e) => handleCategorySelectChange(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm appearance-none bg-white"
                      required
                    >
                      <option value="">Select a category</option>
                      <option value="Ring">Ring</option>
                      <option value="Necklaces">Necklaces</option>
                      <option value="Earings">Earings</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="Pendants">Pendants</option>
                      <option value="Pyramid">Pyramid</option>
                      <option value="Other">Other</option>
                      {customCategories.map(cat => (
                        <option key={`custom-${cat}`} value={`custom:${cat}`}>{cat}</option>
                      ))}
                    </select>
                    {formData.category === 'Other' && (
                      <div className="mt-2">
                        <label className="block text-sm font-medium text-slate-700">Enter Category</label>
                        <input
                          type="text"
                          value={otherCategory}
                          onChange={(e) => setOtherCategory(e.target.value)}
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                          placeholder="Type category name"
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Ring Size Field - Only show when category is Ring */}
              {formData.category === 'Ring' && (
                <div className="space-y-6">
                  <div className="border-l-4 border-amber-500 pl-4">
                    <h4 className="text-lg font-medium text-slate-800">Ring Specifications</h4>
                    <p className="text-slate-500 text-sm">Ring size and measurements</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">US Ring Size</label>
                      <select
                        value={formData.ringSize}
                        onChange={(e) => setFormData({ ...formData, ringSize: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm appearance-none bg-white"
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
                      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 text-center w-full">
                        <p className="text-sm text-amber-700 font-medium">Size Guide</p>
                        <p className="text-xs text-amber-600 mt-1">
                          US: 3-13 | Common: 6-8
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Description and Price */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm resize-none bg-white"
                    placeholder="Enter detailed product description"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="Enter price in rupees"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Shipment Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.shipment}
                      onChange={(e) => setFormData({ ...formData, shipment: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="Enter shipment cost"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Product Details */}
              <div className="space-y-6">
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h4 className="text-lg font-medium text-slate-800">Product Details</h4>
                  <p className="text-slate-500 text-sm">Additional specifications and materials</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Brief/Title
                    </label>
                    <input
                      type="text"
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="Short product title"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Type
                    </label>
                    <input
                      type="text"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="Product type"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Beads Material
                    </label>
                    <input
                      type="text"
                      value={formData.beads}
                      onChange={(e) => setFormData({ ...formData, beads: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="e.g., Agate Stone, Crystal"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Color
                    </label>
                    <input
                      type="text"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="e.g., Dark and Light Pink Combination"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Pendant Size
                    </label>
                    <input
                      type="text"
                      value={formData['pendant-size']}
                      onChange={(e) => setFormData({ ...formData, 'pendant-size': e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="e.g., 3 - 4 Inch Approximate"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">
                      Beads Size
                    </label>
                    <input
                      type="text"
                      value={formData['beads-size']}
                      onChange={(e) => setFormData({ ...formData, 'beads-size': e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                      placeholder="e.g., 13 -14 mm , 8mm Tablet Beads"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Pendant Description
                  </label>
                  <input
                    type="text"
                    value={formData.pendant}
                    onChange={(e) => setFormData({ ...formData, pendant: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                    placeholder="e.g., Sliced agate"
                  />
                </div>
              </div>

              {/* Image Upload Section */}
              <div className="space-y-6">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="text-lg font-medium text-slate-800">Product Images</h4>
                  <p className="text-slate-500 text-sm">Upload high-quality product photos</p>
                </div>
                
                <div className="space-y-4">
                  {/* Upload Button */}
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-slate-200 border-dashed rounded-2xl cursor-pointer bg-gradient-to-br from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 transition-all duration-300 group">
                      <div className="flex flex-col items-center justify-center pt-6 pb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                          <FaUpload className="w-6 h-6 text-purple-500" />
                        </div>
                        <p className="mb-2 text-sm text-slate-600 font-medium">
                          <span className="text-purple-600">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-slate-500">PNG, JPG, JPEG up to 10MB each</p>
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
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-medium text-slate-700">
                          New Images ({imagePreviewUrls.length})
                        </p>
                        <span className="text-xs text-slate-500 bg-slate-200 px-2 py-1 rounded-full">
                          Click × to remove
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {imagePreviewUrls.map((url, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={url}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-28 object-cover rounded-xl border border-slate-200 shadow-sm"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm hover:bg-red-600 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg"
                            >
                              ×
                            </button>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent text-white text-xs p-2 rounded-b-xl">
                              {index + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Existing Images (when editing) */}
                  {editingItem && formData.images && formData.images.length > 0 && (
                    <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-medium text-emerald-700">
                          Existing Images ({formData.images.length})
                        </p>
                        <span className="text-xs text-emerald-600 bg-emerald-200 px-2 py-1 rounded-full">
                          These will be kept
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {formData.images.map((imageUrl, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={imageUrl}
                              alt={`Existing ${index + 1}`}
                              className="w-full h-28 object-cover rounded-xl border border-emerald-200 shadow-sm"
                            />
                            <div className="absolute inset-0 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                              <span className="text-emerald-700 text-xs bg-white/90 px-2 py-1 rounded-full font-medium">
                                Existing
                              </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-600/80 to-transparent text-white text-xs p-2 rounded-b-xl">
                              {index + 1}
                            </div>
                            <div className="absolute top-2 left-2">
                              <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">
                                {imageUrl.split('/').pop()?.substring(0, 10)}...
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

          {/* Data Preview Section - Only show when editing */}
          {editingItem && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <FaEye className="text-gray-500" />
                Product Data Preview
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">ID:</span>
                    <span className="text-gray-700 font-mono">{editingItem._id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Name:</span>
                    <span className="text-gray-700">{editingItem.name || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Brief:</span>
                    <span className="text-gray-700">{editingItem.brief || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="text-gray-700">{editingItem.type || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span className="text-gray-700">{editingItem.category || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Price:</span>
                    <span className="text-gray-700">₹{editingItem.price || 'N/A'}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Beads:</span>
                    <span className="text-gray-700">{editingItem.beads || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Color:</span>
                    <span className="text-gray-700">{editingItem.color || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Pendant Size:</span>
                    <span className="text-gray-700">{editingItem['pendant-size'] || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Beads Size:</span>
                    <span className="text-gray-700">{editingItem['beads-size'] || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Pendant:</span>
                    <span className="text-gray-700">{editingItem.pendant || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Ring Size:</span>
                    <span className="text-gray-700">{editingItem.ringSize || 'N/A'}</span>
                  </div>
                </div>
              </div>
              
              {/* Images Array Preview */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-500 text-xs">Images Array ({editingItem.images ? editingItem.images.length : 0}):</span>
                  <span className="text-gray-400 text-xs">Click to view full URL</span>
                </div>
                <div className="bg-white border border-gray-200 rounded p-2 max-h-32 overflow-y-auto">
                  {editingItem.images && editingItem.images.length > 0 ? (
                    editingItem.images.map((url, index) => (
                      <div key={index} className="text-xs text-gray-600 mb-1 p-1 bg-gray-50 rounded cursor-pointer hover:bg-gray-100" 
                           onClick={() => navigator.clipboard.writeText(url)}>
                        [{index}] {url}
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-400 text-xs">No images</span>
                  )}
                </div>
              </div>

              {/* Attributes Object Preview */}
              {editingItem.attributes && Object.keys(editingItem.attributes).length > 0 && (
                <div className="mt-4">
                  <span className="text-gray-500 text-xs">Attributes Object:</span>
                  <div className="bg-white border border-gray-200 rounded p-2 mt-1 max-h-32 overflow-y-auto">
                    <pre className="text-xs text-gray-600 whitespace-pre-wrap">
                      {JSON.stringify(editingItem.attributes, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium text-sm hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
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
                    className="flex items-center justify-center gap-3 px-8 py-3 border border-slate-200 text-slate-700 rounded-xl font-medium text-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
                  >
                    <FaTimes className="text-sm" />
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
        )}

        {/* Controls Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 mb-8">
          <div className="px-8 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-11 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm w-full sm:w-72 bg-white"
                  />
                </div>
                
                <div className="relative">
                  <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm" />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="pl-11 pr-8 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm appearance-none bg-white w-full sm:w-48"
                  >
                    <option value="all">All Categories</option>
                    {uniqueCategories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div className="relative">
                  <FaSort className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="pl-11 pr-8 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm appearance-none bg-white w-full sm:w-48"
                  >
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                    <option value="category">Sort by Category</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-center lg:justify-end">
                {/* <button className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 rounded-xl font-medium text-sm hover:from-slate-200 hover:to-slate-300 transition-all duration-200 border border-slate-200">
                  <FaUpload className="text-sm" />
                  Bulk Upload
                </button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Products List */}
     <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
  {/* Header */}
  <div className="px-4 py-4 md:px-8 md:py-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-slate-100">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <h3 className="text-lg md:text-xl font-medium text-slate-800 flex items-center gap-2">
        <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
          <FaBox className="text-blue-600 text-sm" />
        </div>
        Products ({filteredAndSortedItems.length})
      </h3>
      {isRefreshing && (
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <FaSync className="animate-spin text-blue-500" />
          <span>Updating...</span>
        </div>
      )}
    </div>
  </div>

  {/* Content */}
  <div className="p-4 md:p-8">
    {filteredAndSortedItems.length === 0 ? (
      <div className="text-center py-12 md:py-16">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
          <FaBox className="text-slate-400 text-2xl md:text-3xl" />
        </div>
        <p className="text-slate-600 font-medium mb-1 md:mb-2 text-base md:text-lg">No products found</p>
        <p className="text-slate-500 text-xs md:text-sm">Try adjusting your search or filters</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-4 md:gap-6">
        {filteredAndSortedItems.map((item) => (
          <div
            key={item._id}
            className="bg-white border border-slate-200 rounded-xl md:rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 flex flex-col min-h-[400px]"
          >
            {/* Image */}
            <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center relative overflow-hidden">
              {item.images && item.images.length > 0 ? (
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-200 rounded-xl flex items-center justify-center">
                  <FaImage className="text-slate-400 text-xl md:text-2xl" />
                </div>
              )}
            </div>

            {/* Card Content */}
            <div className="p-4 md:p-6 flex flex-col h-full">
              <h4 className="font-semibold text-slate-800 text-sm md:text-base mb-2 line-clamp-2">
                {item.name}
              </h4>
              {item.brief && (
                <p className="text-slate-600 text-xs md:text-sm mb-2 font-medium">{item.brief}</p>
              )}
              <p className="text-slate-500 text-xs md:text-sm mb-3 line-clamp-2">
                {item.description}
              </p>

              {/* Product Details */}
              <div className="space-y-1 md:space-y-2 mb-3 md:mb-4">
                {item.beads && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Beads:</span>
                    <span className="text-xs text-slate-700 font-medium">{item.beads}</span>
                  </div>
                )}
                {item.color && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Color:</span>
                    <span className="text-xs text-slate-700 font-medium">{item.color}</span>
                  </div>
                )}
                {item.pendantSize && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Size:</span>
                    <span className="text-xs text-slate-700 font-medium">{item.pendantSize}</span>
                  </div>
                )}
              </div>

              {/* Price & Category */}
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <span className="text-lg md:text-xl font-bold text-slate-800">₹{item.price}</span>
                <span className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-xs font-semibold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                  {getDisplayCategory(item)}
                </span>
              </div>

              {/* Ring Size */}
              {item.ringSize && item.category === 'Ring' && (
                <div className="mb-3 md:mb-4 p-2 md:p-3 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg md:rounded-xl">
                  <div className="flex items-center gap-2">
                    <FaRuler className="text-amber-600 text-xs md:text-sm" />
                    <span className="text-xs md:text-sm text-amber-700 font-medium">
                      Size: <span className="font-bold">{item.ringSize}</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Images Count */}
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <div className="flex items-center gap-2">
                  <FaImage className="text-slate-400 text-xs md:text-sm" />
                  <span className="text-xs md:text-sm text-slate-500">
                    {item.images ? item.images.length : 0} image
                    {(item.images ? item.images.length : 0) !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-3">
                <button
                  onClick={() => handleViewProduct(item)}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all duration-200 hover:from-emerald-600 hover:to-green-600 hover:scale-105 shadow-sm font-medium text-xs md:text-sm"
                >
                  <FaEye className="inline mr-1.5" />
                  View
                </button>
                <button
                  onClick={() => handleEdit(item)}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all duration-200 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-sm font-medium text-xs md:text-sm"
                >
                  <FaEdit className="inline mr-1.5" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all duration-200 hover:from-red-600 hover:to-pink-600 hover:scale-105 shadow-sm font-medium text-xs md:text-sm"
                >
                  <FaTrash className="inline mr-1.5" />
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


        {/* Product Detail Modal */}
        <ProductDetailModal
          product={viewingProduct}
          isOpen={isModalOpen}
          onClose={closeModal}
        />

        {/* Edit Product Modal */}
        <EditProductModal
          product={editingProduct}
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          onSave={handleEditSave}
        />

        {/* Notification Toast */}
        {showNotification && (
          <div className="fixed top-4 right-4 z-50 animate-slide-in">
            <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-4 max-w-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <FaSync className="text-green-600 text-sm" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">Data Updated</p>
                  <p className="text-xs text-slate-600">{notificationMessage}</p>
                </div>
                <button
                  onClick={() => setShowNotification(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Alert Modal */}
        <AlertModal
          isOpen={alertModal.isOpen}
          onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
          type={alertModal.type}
          title={alertModal.title}
          message={alertModal.message}
          confirmText={alertModal.confirmText}
          cancelText={alertModal.cancelText}
          showCancel={alertModal.showCancel}
          onConfirm={alertModal.onConfirm}
        />
      </div>
    </div>
  );
};

export default ItemForm;
