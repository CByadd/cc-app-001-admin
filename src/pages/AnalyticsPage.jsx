import React from 'react';
import { FaChartBar, FaChartLine, FaChartPie, FaDownload, FaCalendar, FaFilter } from 'react-icons/fa';

const AnalyticsPage = () => {
  const chartData = {
    revenue: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
    orders: [45, 52, 38, 65, 58, 72, 68],
    customers: [120, 135, 128, 150, 142, 165, 158]
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600 text-sm">Business insights, performance metrics, and detailed reports</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Current Period</p>
            <p className="text-sm font-medium text-gray-900">July 2024</p>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <select className="pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm appearance-none bg-white w-full sm:w-40">
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>

            <div className="relative">
              <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <select className="pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm appearance-none bg-white w-full sm:w-40">
                <option value="all">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="books">Books</option>
              </select>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md font-medium text-sm hover:bg-gray-200 transition-colors duration-200">
              <FaDownload className="text-sm" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <FaChartLine className="text-gray-600 text-lg" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Revenue</span>
              <span className="text-lg font-semibold text-gray-900">₹1,71,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Growth</span>
              <span className="text-green-600 font-medium text-sm">+15.2%</span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.revenue.map((value, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-gray-600 rounded-t-sm"
                    style={{ height: `${(value / 30000) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{months[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Order Volume</h3>
            <FaChartBar className="text-gray-600 text-lg" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Orders</span>
              <span className="text-lg font-semibold text-gray-900">417</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Growth</span>
              <span className="text-green-600 font-medium text-sm">+8.7%</span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.orders.map((value, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-gray-600 rounded-t-sm"
                    style={{ height: `${(value / 72) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{months[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Growth */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Customer Growth</h3>
            <FaChartPie className="text-gray-600 text-lg" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Customers</span>
              <span className="text-lg font-semibold text-gray-900">1,008</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Growth</span>
              <span className="text-green-600 font-medium text-sm">+12.3%</span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.customers.map((value, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-gray-600 rounded-t-sm"
                    style={{ height: `${(value / 165) * 100}%` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{months[index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="text-xs text-gray-600">Average Order Value</p>
                <p className="text-sm font-semibold text-gray-900">₹410.07</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">₹</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="text-xs text-gray-600">Customer Retention</p>
                <p className="text-sm font-semibold text-gray-900">78.5%</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="text-xs text-gray-600">Conversion Rate</p>
                <p className="text-sm font-semibold text-gray-900">3.2%</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
