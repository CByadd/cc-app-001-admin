import React from 'react';
import Dashboard from '../components/Dashboard';

const DashboardPage = ({ setActiveTab }) => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600 text-sm">Monitor your business performance and key metrics</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Last updated</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <Dashboard setActiveTab={setActiveTab} />
    </div>
  );
};

export default DashboardPage;
