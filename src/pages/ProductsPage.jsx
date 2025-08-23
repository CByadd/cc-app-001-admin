import React from 'react';
import ItemForm from '../components/ItemForm';

const ProductsPage = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Product Management</h1>
            <p className="text-gray-600 text-sm">Manage your product catalog, add new products, and update existing ones</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Total Products</p>
            <p className="text-lg font-semibold text-gray-900">24</p>
          </div>
        </div>
      </div>

      {/* Products Content */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <ItemForm />
      </div>
    </div>
  );
};

export default ProductsPage;
