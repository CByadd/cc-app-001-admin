import React, { useState, useEffect } from 'react';
import { FaChartBar, FaChartLine, FaChartPie, FaDownload, FaCalendar, FaFilter, FaSpinner, FaSyncAlt } from 'react-icons/fa';
import { getAnalytics } from '../api';

const AnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [timeRange, setTimeRange] = useState('30d');

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAnalytics();
      setAnalyticsData(response.data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error loading analytics:', err);
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const formatCurrency = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount}`;
  };

  const getChartData = () => {
    if (!analyticsData?.monthlyTrend) {
      return {
        revenue: [0, 0, 0, 0, 0, 0, 0],
        orders: [0, 0, 0, 0, 0, 0, 0],
        customers: [0, 0, 0, 0, 0, 0, 0]
      };
    }

    const monthlyData = analyticsData.monthlyTrend.slice(-7); // Last 7 months
    return {
      revenue: monthlyData.map(item => item.revenue || 0),
      orders: monthlyData.map(item => item.orders || 0),
      customers: monthlyData.map(item => item.customers || 0)
    };
  };

  const chartData = getChartData();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].slice(-chartData.revenue.length);

  if (loading && !analyticsData) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading analytics data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="text-red-600 text-4xl mb-4">⚠️</div>
              <p className="text-gray-600 mb-4">{error}</p>
              <button 
                onClick={loadAnalytics}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600 text-sm">Business insights, performance metrics, and detailed reports</p>
            {lastUpdated && (
              <p className="text-xs text-gray-500 mt-2">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={loadAnalytics}
              disabled={loading}
              className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors disabled:opacity-50"
            >
              <FaSyncAlt className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
            <div className="text-right">
              <p className="text-xs text-gray-500">Current Period</p>
              <p className="text-sm font-medium text-gray-900">
                {timeRange === '7d' ? 'Last 7 days' : 
                 timeRange === '30d' ? 'Last 30 days' : 
                 timeRange === '90d' ? 'Last 90 days' : 'Last year'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-sm appearance-none bg-white w-full sm:w-40"
              >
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
                <option value="Ring">Ring</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earings">Earings</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Pendants">Pendants</option>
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
              <span className="text-lg font-semibold text-gray-900">
                {formatCurrency(analyticsData?.overview?.totalRevenue || 0)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last 30 Days</span>
              <span className="text-green-600 font-medium text-sm">
                {formatCurrency(analyticsData?.trends?.last30Days?.revenue || 0)}
              </span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.revenue.map((value, index) => {
                const maxValue = Math.max(...chartData.revenue) || 1;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-6 bg-blue-600 rounded-t-sm"
                      style={{ height: `${(value / maxValue) * 100}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">{months[index] || `M${index + 1}`}</span>
                  </div>
                );
              })}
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
              <span className="text-lg font-semibold text-gray-900">
                {analyticsData?.overview?.totalOrders || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last 30 Days</span>
              <span className="text-green-600 font-medium text-sm">
                {analyticsData?.trends?.last30Days?.orders || 0}
              </span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.orders.map((value, index) => {
                const maxValue = Math.max(...chartData.orders) || 1;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-6 bg-green-600 rounded-t-sm"
                      style={{ height: `${(value / maxValue) * 100}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">{months[index] || `M${index + 1}`}</span>
                  </div>
                );
              })}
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
              <span className="text-lg font-semibold text-gray-900">
                {analyticsData?.overview?.totalCustomers || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last 7 Days</span>
              <span className="text-green-600 font-medium text-sm">
                {analyticsData?.trends?.last7Days?.orders || 0} orders
              </span>
            </div>
            <div className="h-24 bg-gray-100 rounded-md flex items-end justify-between p-3">
              {chartData.customers.map((value, index) => {
                const maxValue = Math.max(...chartData.customers) || 1;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-6 bg-purple-600 rounded-t-sm"
                      style={{ height: `${(value / maxValue) * 100}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">{months[index] || `M${index + 1}`}</span>
                  </div>
                );
              })}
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
                <p className="text-sm font-semibold text-gray-900">
                  {formatCurrency(analyticsData?.overview?.avgOrderValue || 0)}
                </p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">₹</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="text-xs text-gray-600">Total Products</p>
                <p className="text-sm font-semibold text-gray-900">
                  {analyticsData?.overview?.totalProducts || 0}
                </p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">#</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="text-xs text-gray-600">Order Status Distribution</p>
                <p className="text-sm font-semibold text-gray-900">
                  {analyticsData?.orderStatusDistribution?.length || 0} statuses
                </p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center">
                <span className="text-gray-600 font-medium text-sm">📊</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
