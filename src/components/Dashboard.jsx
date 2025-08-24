import React from 'react';
import { 
  FaChartBar, 
  FaBoxes, 
  FaShoppingBag, 
  FaUsers, 
  FaPlus,
  FaEye,
  FaDownload
} from 'react-icons/fa';

const Dashboard = () => {
  const statsData = [
    {
      title: 'Total Products',
      value: '24',
      change: '+12%',
      changeType: 'positive',
      icon: FaBoxes,
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Total Orders',
      value: '156',
      change: '+8%',
      changeType: 'positive',
      icon: FaShoppingBag,
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Revenue',
      value: '₹89.2K',
      change: '+15%',
      changeType: 'positive',
      icon: FaChartBar,
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      title: 'Customers',
      value: '89',
      change: '+5%',
      changeType: 'positive',
      icon: FaUsers,
      color: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Product',
      description: 'Create a new product listing',
      icon: FaPlus,
      color: 'bg-blue-600',
      action: () => console.log('Add Product')
    },
    {
      title: 'View Recent Orders',
      description: 'Check latest customer orders',
      icon: FaEye,
      color: 'bg-green-600',
      action: () => console.log('View Orders')
    },
    {
      title: 'Generate Report',
      description: 'Create business analytics report',
      icon: FaDownload,
      color: 'bg-purple-600',
      action: () => console.log('Generate Report')
    }
  ];

  const recentActivities = [
    {
      type: 'product',
      title: 'New product added',
      description: 'Product "Premium Watch" was added to catalog',
      time: '2 hours ago',
      icon: FaBoxes,
      color: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      type: 'order',
      title: 'Order #1234 completed',
      description: 'Customer order has been successfully delivered',
      time: '4 hours ago',
      icon: FaShoppingBag,
      color: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      type: 'customer',
      title: 'New customer registered',
      description: 'Customer "John Doe" created new account',
      time: '6 hours ago',
      icon: FaUsers,
      color: 'bg-purple-100',
      iconColor: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Welcome back, Admin! 👋</h1>
            <p className="text-gray-600">Here's what's happening with your store today.</p>
          </div>
          <div className="hidden lg:block">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaChartBar className="text-2xl text-blue-600" />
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
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className={`w-full p-3 ${action.color} text-white rounded-lg hover:opacity-90 transition-opacity text-left flex items-center justify-between text-sm`}
                >
                  <span>{action.title}</span>
                  <Icon className="text-lg" />
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 ${activity.color} rounded-lg flex items-center justify-center`}>
                    <Icon className={activity.iconColor} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



