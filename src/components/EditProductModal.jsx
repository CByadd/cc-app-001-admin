import React, { useState, useEffect } from 'react';
import { 
  FaTimes, 
  FaSave, 
  FaUpload, 
  FaImage, 
  FaTag, 
  FaRupeeSign, 
  FaRuler,
  FaBox,
  FaTrash,
  FaEdit
} from 'react-icons/fa';

const EditProductModal = ({ product, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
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
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ring sizes for dropdown
  const ringSizes = [
    { value: '3', label: '3' },
    { value: '3.5', label: '3.5' },
    { value: '4', label: '4' },
    { value: '4.5', label: '4.5' },
    { value: '5', label: '5' },
    { value: '5.5', label: '5.5' },
    { value: '6', label: '6' },
    { value: '6.5', label: '6.5' },
    { value: '7', label: '7' },
    { value: '7.5', label: '7.5' },
    { value: '8', label: '8' },
    { value: '8.5', label: '8.5' },
    { value: '9', label: '9' },
    { value: '9.5', label: '9.5' },
    { value: '10', label: '10' },
    { value: '10.5', label: '10.5' },
    { value: '11', label: '11' },
    { value: '11.5', label: '11.5' },
    { value: '12', label: '12' },
    { value: '12.5', label: '12.5' },
    { value: '13', label: '13' }
  ];

  useEffect(() => {
    if (product && isOpen) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        shipment: product.shipment || '',
        category: product.category || '',
        ringSize: product.ringSize || '',
        images: product.images || [],
        brief: product.brief || '',
        type: product.type || '',
        beads: product.beads || '',
        'pendant-size': product.pendantSize || product['pendant-size'] || '',
        'beads-size': product.beadsSize || product['beads-size'] || '',
        pendant: product.pendant || '',
        color: product.color || '',
        attributes: product.attributes || {}
      });
      // Set existing images as preview URLs
      setImagePreviewUrls(product.images || []);
      setImageFiles([]);
    }
  }, [product, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData = new FormData();
      
      // Add form fields
      Object.keys(formData).forEach(key => {
        if (key !== 'images' && key !== 'attributes') {
          submitData.append(key, formData[key]);
        }
      });

      // Add new image files
      imageFiles.forEach(file => {
        submitData.append('images', file);
      });

      // Add existing images
      if (formData.images) {
        console.log('Sending existing images:', formData.images);
        formData.images.forEach(imageUrl => {
          submitData.append('existingImages', imageUrl);
        });
      }

      // Add attributes
      if (formData.attributes) {
        submitData.append('attributes', JSON.stringify(formData.attributes));
      }

      await onSave(product._id, submitData);
      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product');
    } finally {
      setIsSubmitting(false);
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
    // Remove from preview arrays
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviewUrls(prev => prev.filter((_, i) => i !== index));
    
    // Also remove from formData.images to ensure it's not sent to backend
    const updatedImages = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, images: updatedImages }));
  };

  const handleCategoryChange = (category) => {
    setFormData({ ...formData, category, ringSize: '' });
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <FaEdit className="text-white text-lg" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">Edit Product</h2>
              <p className="text-slate-600 text-sm">Update product information</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <FaTimes className="text-slate-500" />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6">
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
                    value={formData.category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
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
                  </select>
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
                    placeholder="e.g., Blue, Red, Green"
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
                    placeholder="e.g., 2cm x 1.5cm"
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
                    placeholder="e.g., 6mm, 8mm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">
                  Pendant
                </label>
                <input
                  type="text"
                  value={formData.pendant}
                  onChange={(e) => setFormData({ ...formData, pendant: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
                  placeholder="Pendant description"
                />
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-6">
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="text-lg font-medium text-slate-800">Product Images</h4>
                <p className="text-slate-500 text-sm">Upload product photos</p>
              </div>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center space-y-2"
                  >
                    <FaUpload className="text-slate-400 text-2xl" />
                    <span className="text-slate-600 font-medium">Upload Images</span>
                    <span className="text-slate-500 text-sm">Click to select multiple images</span>
                  </label>
                </div>

                {/* Image Previews */}
                {imagePreviewUrls.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imagePreviewUrls.map((url, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={url}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 font-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaSave className="text-sm" />
              <span>{isSubmitting ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;
