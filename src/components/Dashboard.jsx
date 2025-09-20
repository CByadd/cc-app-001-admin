import React, { useState, useEffect } from 'react';
import { 
  FaChartBar, 
  FaBoxes, 
  FaShoppingBag, 
  FaUsers, 
  FaPlus,
  FaEye,
  FaDownload,
  FaSpinner,
  FaSyncAlt
} from 'react-icons/fa';
import { getAnalytics, fetchItems } from '../api';

const Dashboard = ({ setActiveTab }) => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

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

  const formatTimeAgo = (date) => {
    if (!date) return 'Unknown';
    const now = new Date();
    const diffInMinutes = Math.floor((now - new Date(date)) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const statsData = analyticsData ? [
    {
      title: 'Total Products',
      value: analyticsData.overview.totalProducts.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: FaBoxes,
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Total Orders',
      value: analyticsData.overview.totalOrders.toString(),
      change: '+8%',
      changeType: 'positive',
      icon: FaShoppingBag,
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Revenue',
      value: formatCurrency(analyticsData.overview.totalRevenue),
      change: '+15%',
      changeType: 'positive',
      icon: FaChartBar,
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      title: 'Customers',
      value: analyticsData.overview.totalCustomers.toString(),
      change: '+5%',
      changeType: 'positive',
      icon: FaUsers,
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ] : [];

  const quickActions = [
    {
      title: "Add New Product",
      description: "Create a new product listing",
      icon: FaPlus,
      color: "bg-blue-600",
      action: () => setActiveTab("products"), // Navigate to products page
    },
    {
      title: "View Recent Orders",
      description: "Check latest customer orders",
      icon: FaEye,
      color: "bg-green-600",
      action: () => setActiveTab("orders"), // Navigate to orders page
    }
  ];

  const recentActivities = analyticsData?.recentActivity || [];

  if (loading && !analyticsData) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading dashboard data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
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
      {/* Welcome Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome back, Admin! 👋</h1>
            <p className="text-gray-600">Here's what's happening with your store today.</p>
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
            <div className="hidden lg:block">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <FaChartBar className="text-2xl text-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className={`${stat.iconColor} text-lg`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className={`p-4 ${action.color} text-white rounded-lg hover:opacity-90 transition-opacity text-left flex flex-col items-center justify-center text-sm min-h-[100px]`}
                >
                  <Icon className="text-2xl mb-2" />
                  <span className="font-medium">{action.title}</span>
                  <span className="text-xs opacity-80 mt-1">{action.description}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <FaShoppingBag className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(activity.time)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FaShoppingBag className="text-4xl mx-auto mb-2 opacity-50" />
                <p>No recent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;




