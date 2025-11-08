import React from 'react';
import { FaTimes, FaImage, FaTag, FaRupeeSign, FaRuler, FaBox } from 'react-icons/fa';

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <FaBox className="text-gray-600 text-lg" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Product Details</h2>
              <p className="text-gray-600 text-sm">Complete product information</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FaTimes className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Images Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaImage className="text-gray-500" />
                Product Images ({product.images ? product.images.length : 0})
              </h3>
              
              {product.images && product.images.length > 0 ? (
                <div className="space-y-4">
                  {/* Main Image */}
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Thumbnail Grid */}
                  {product.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {product.images.slice(1).map((url, index) => (
                        <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={url}
                            alt={`${product.name} ${index + 2}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Image URLs */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Image URLs:</h4>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {product.images.map((url, index) => (
                        <div key={index} className="text-xs text-gray-600 bg-white p-2 rounded border">
                          [{index}] {url}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <FaImage className="text-gray-300 text-4xl mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No images available</p>
                  </div>
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FaTag className="text-gray-500" />
                  Basic Information
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">ID:</span>
                    <span className="text-gray-900 font-mono text-sm">{product._id}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">Name:</span>
                    <span className="text-gray-900">{product.name || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">Brief:</span>
                    <span className="text-gray-900">{product.brief || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">Type:</span>
                    <span className="text-gray-900">{product.type || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">Category:</span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-sm">
                      {product.category || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-gray-500 font-medium">Price:</span>
                    <span className="text-gray-900 font-semibold flex items-center gap-1">
                      <FaRupeeSign className="text-sm" />
                      {product.price || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Description:</h4>
                  <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Product Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="space-y-3">
                  {product.beads && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium">Beads:</span>
                      <span className="text-gray-900">{product.beads}</span>
                    </div>
                  )}
                  {product.color && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium">Color:</span>
                      <span className="text-gray-900">{product.color}</span>
                    </div>
                  )}
                  {product['pendant-size'] && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium">Pendant Size:</span>
                      <span className="text-gray-900">{product['pendant-size']}</span>
                    </div>
                  )}
                  {product['beads-size'] && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium">Beads Size:</span>
                      <span className="text-gray-900">{product['beads-size']}</span>
                    </div>
                  )}
                  {product.pendant && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium">Pendant:</span>
                      <span className="text-gray-900">{product.pendant}</span>
                    </div>
                  )}
                  {product.ringSize && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-500 font-medium flex items-center gap-1">
                        <FaRuler className="text-xs" />
                        Ring Size:
                      </span>
                      <span className="text-gray-900">{product.ringSize}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Attributes */}
              {product.attributes && Object.keys(product.attributes).length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Additional Attributes:</h4>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <pre className="text-xs text-gray-600 whitespace-pre-wrap overflow-x-auto">
                      {JSON.stringify(product.attributes, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;

























