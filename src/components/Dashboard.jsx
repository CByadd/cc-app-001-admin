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
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Total Orders',
      value: '156',
      change: '+8%',
      changeType: 'positive',
      icon: FaShoppingBag,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      title: 'Revenue',
      value: '₹89.2K',
      change: '+15%',
      changeType: 'positive',
      icon: FaChartBar,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      title: 'Customers',
      value: '89',
      change: '+5%',
      changeType: 'positive',
      icon: FaUsers,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Product',
      description: 'Create a new product listing',
      icon: FaPlus,
      color: 'from-blue-500 to-indigo-600',
      action: () => console.log('Add Product')
    },
    {
      title: 'View Recent Orders',
      description: 'Check latest customer orders',
      icon: FaEye,
      color: 'from-emerald-500 to-emerald-600',
      action: () => console.log('View Orders')
    },
    {
      title: 'Generate Report',
      description: 'Create business analytics report',
      icon: FaDownload,
      color: 'from-purple-500 to-purple-600',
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
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">Welcome back, Admin! 👋</h1>
            <p className="text-xl text-blue-100">Here's what's happening with your store today.</p>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
              <FaChartBar className="text-6xl text-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-800">{stat.value}</p>
                  <p className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center`}>
                  <Icon className={`${stat.iconColor} text-2xl`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className="w-full p-4 bg-gradient-to-r text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200 text-left flex items-center justify-between group"
                  style={{ background: `linear-gradient(to right, ${action.color.split(' ')[1]}, ${action.color.split(' ')[3]})` }}
                >
                  <span>{action.title}</span>
                  <Icon className="text-xl group-hover:scale-110 transition-transform duration-200" />
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl">
                  <div className={`w-10 h-10 ${activity.color} rounded-xl flex items-center justify-center`}>
                    <Icon className={activity.iconColor} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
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

