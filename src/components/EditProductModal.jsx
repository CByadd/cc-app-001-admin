import React, { useState, useEffect } from 'react';
import { 
  FaTimes, 
  FaSave, 
  FaImage, 
  FaUpload,
  FaRuler,
  FaTag,
  FaBox,
  FaEdit
} from 'react-icons/fa';
import AlertModal from './AlertModal';

const MAX_IMAGE_UPLOAD = 20;

const EditProductModal = ({ product, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    subcategory: '',
    ringSize: '',
    brief: '',
    type: '',
    beads: '',
    color: '',
    'pendant-size': '',
    'beads-size': '',
    pendant: '',
    shipment: '',
    rating: '',
    images: []
  });
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alertModal, setAlertModal] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  // Subcategory options based on category
  const subcategoryOptions = {
    'Necklace': ['Agate', 'Natural stone', 'Corals', 'Pearls', 'Invisible chains'],
    'Earrings': ['Stud', 'Hook type', 'Hanging', 'Premium', 'Jhumkas'],
    'Healing products': ['Pyramids', 'Zibu coin', 'Chakra hanging', 'Pyrite cluster', 'Amythest cluster']
  };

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

  useEffect(() => {
    if (product && isOpen) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        category: product.category || '',
        subcategory: product.subcategory || '',
        ringSize: product.ringSize || '',
        brief: product.brief || '',
        type: product.type || '',
        beads: product.beads || '',
        color: product.color || '',
        'pendant-size': product.pendantSize || product['pendant-size'] || '',
        'beads-size': product.beadsSize || product['beads-size'] || '',
        pendant: product.pendant || '',
        shipment: product.shipment || '',
        rating: product.rating || '',
        images: product.images || []
      });
      // Clear any previous image uploads when opening modal
      setImageFiles([]);
      setImagePreviewUrls([]);
    }
  }, [product, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCategoryChange = (category) => {
    setFormData(prev => ({
      ...prev,
      category,
      subcategory: '', // Reset subcategory when category changes
      ringSize: category !== 'Ring' ? '' : prev.ringSize
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (imageFiles.length + formData.images.length + files.length > MAX_IMAGE_UPLOAD) {
      setAlertModal({
        isOpen: true,
        type: 'warning',
        title: 'Image Limit Reached',
        message: `You can upload up to ${MAX_IMAGE_UPLOAD} images per product. Remove some images and try again.`
      });
      return;
    }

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

  const removeExistingImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const clearAllNewImages = () => {
    setImageFiles([]);
    setImagePreviewUrls([]);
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
      submitData.append('shipment', formData.shipment);
      
      // Add additional fields
      submitData.append('brief', formData.brief);
      submitData.append('type', formData.type);
      submitData.append('beads', formData.beads);
      submitData.append('pendantSize', formData['pendant-size']);
      submitData.append('beadsSize', formData['beads-size']);
      submitData.append('pendant', formData.pendant);
      submitData.append('color', formData.color);
      submitData.append('rating', formData.rating || 0);
      submitData.append('subcategory', formData.subcategory);
      
      // Only include ringSize if category is Ring
      if (formData.category === 'Ring') {
        submitData.append('ringSize', formData.ringSize);
      }
      
      // Add new images
      imageFiles.forEach((file, index) => {
        submitData.append('images', file);
      });
      
      // Add existing images
      if (formData.images) {
        formData.images.forEach((imageUrl, index) => {
          submitData.append('existingImages', imageUrl);
        });
      }
      
      await onSave(product._id, submitData);
      onClose();
    } catch (error) {
      console.error('Error updating product:', error);
      setAlertModal({ 
        isOpen: true, 
        type: 'error', 
        title: 'Error', 
        message: 'Failed to update product. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
              <FaEdit className="text-blue-600 text-lg" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Edit Product</h2>
              <p className="text-sm text-gray-600">Update product information</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FaTimes className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800">Basic Information</h3>
                <p className="text-gray-500 text-sm">Essential product details</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter product name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    {!formData.category && <option value="">Select a category</option>}
                    <option value="Ring">Ring</option>
                    <option value="Necklace">Necklace</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Pendants">Pendants</option>
                    <option value="Healing products">Healing products</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Ring Size Field - Only show when category is Ring */}
              {formData.category === 'Ring' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    US Ring Size
                  </label>
                  <select
                    name="ringSize"
                    value={formData.ringSize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {!formData.ringSize && <option value="">Select ring size</option>}
                    {ringSizes.map(size => (
                      <option key={size.value} value={size.value}>
                        {size.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Enter product description"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter price"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Shipment Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="shipment"
                    value={formData.shipment}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter shipment cost"
                    min="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating (1-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter rating (1-5)"
                    min="0"
                    max="5"
                    step="0.1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter a value between 0 and 5 (e.g., 4.5)</p>
                </div>

                {/* Subcategory Field */}
                {subcategoryOptions[formData.category] && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subcategory
                    </label>
                    <select
                      name="subcategory"
                      value={formData.subcategory}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {!formData.subcategory && <option value="">Select Subcategory</option>}
                      {subcategoryOptions[formData.category].map((subcat) => (
                        <option key={subcat} value={subcat}>
                          {subcat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div className="border-l-4 border-emerald-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800">Product Details</h3>
                <p className="text-gray-500 text-sm">Additional specifications</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brief/Title
                  </label>
                  <input
                    type="text"
                    name="brief"
                    value={formData.brief}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Short product title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <input
                    type="text"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Product type"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Beads Material
                  </label>
                  <input
                    type="text"
                    name="beads"
                    value={formData.beads}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Agate Stone, Crystal"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                  </label>
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Dark and Light Pink Combination"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pendant Size
                  </label>
                  <input
                    type="text"
                    name="pendant-size"
                    value={formData['pendant-size']}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 3 - 4 Inch Approximate"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Beads Size
                  </label>
                  <input
                    type="text"
                    name="beads-size"
                    value={formData['beads-size']}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 13 -14 mm , 8mm Tablet Beads"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pendant Description
                </label>
                <input
                  type="text"
                  name="pendant"
                  value={formData.pendant}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Sliced agate"
                />
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="space-y-4">
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-lg font-medium text-gray-800">Product Images</h3>
                <p className="text-gray-500 text-sm">Upload new images or keep existing ones</p>
              </div>
              
              {/* Upload Button */}
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FaUpload className="w-8 h-8 mb-4 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> new images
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

              {/* New Image Previews */}
              {imagePreviewUrls.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium text-gray-700">
                      New Images ({imagePreviewUrls.length})
                    </p>
                    <button
                      type="button"
                      onClick={clearAllNewImages}
                      className="text-xs text-red-600 hover:text-red-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imagePreviewUrls.map((url, index) => (
                      <div key={index} className="relative">
                        <img
                          src={url}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                          title="Remove this image"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Existing Images */}
              {formData.images && formData.images.length > 0 ? (
                <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                  <p className="text-sm font-medium text-green-700 mb-4">
                    Existing Images ({formData.images.length})
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {formData.images.map((url, index) => (
                      <div key={index} className="relative">
                        <img
                          src={url}
                          alt={`Existing ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border border-green-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                          title="Remove this image"
                        >
                          ×
                        </button>
                        <div className="absolute bottom-1 left-1">
                          <span className="text-green-700 text-xs bg-white px-2 py-1 rounded-full font-medium">
                            Existing
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <p className="text-sm text-gray-500 text-center">
                    No existing images. Upload new images above.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-100 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Saving...
              </>
            ) : (
              <>
                <FaSave />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Alert Modal */}
      <AlertModal
        isOpen={alertModal.isOpen}
        onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
        type={alertModal.type}
        title={alertModal.title}
        message={alertModal.message}
      />
    </div>
  );
};

export default EditProductModal;

