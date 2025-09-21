import React from 'react';
import Orders from '../components/Orders';

const OrdersPage = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      {/* <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 mb-2">Order Management</h1>
            <p className="text-gray-600 text-sm">Track customer orders, update statuses, and manage fulfillment</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Total Orders</p>
            <p className="text-lg font-semibold text-gray-900">156</p>
          </div>
        </div>
      </div> */}

      {/* Orders Content */}
      <Orders />
    </div>
  );
};

export default OrdersPage;
