import React from 'react';
import { 
  FaChartBar, 
  FaHome, 
  FaBoxes, 
  FaShoppingBag, 
  FaUsers, 
  FaCog, 
  FaTimes, 
  FaUserCircle, 
  FaSignInAlt 
} from 'react-icons/fa';

const Sidebar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  activeTab, 
  setActiveTab, 
  onLogout 
}) => {
  const navigationItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: FaHome, 
      color: 'from-blue-500 to-blue-600',
      description: 'Overview and analytics'
    },
    { 
      id: 'products', 
      label: 'Products', 
      icon: FaBoxes, 
      color: 'from-emerald-500 to-emerald-600',
      description: 'Manage product catalog'
    },
    { 
      id: 'orders', 
      label: 'Orders', 
      icon: FaShoppingBag, 
      color: 'from-purple-500 to-purple-600',
      description: 'Track customer orders'
    },
    // { 
    //   id: 'customers', 
    //   label: 'Customers', 
    //   icon: FaUsers, 
    //   color: 'from-orange-500 to-orange-600',
    //   description: 'Customer management'
    // },
    // { 
    //   id: 'analytics', 
    //   label: 'Analytics', 
    //   icon: FaChartBar, 
    //   color: 'from-pink-500 to-pink-600',
    //   description: 'Business insights'
    // },
    // { 
    //   id: 'settings', 
    //   label: 'Settings', 
    //   icon: FaCog, 
    //   color: 'from-gray-500 to-gray-600',
    //   description: 'System configuration'
    // }
  ];

  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-100">
            <div className="flex items-center space-x-4">
              {/* <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <FaChartBar className="text-white text-xl" />
              </div> */}
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Vijosbeadivaa</h1>
                <p className="text-sm text-gray-500">Admin Dashboard</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 rounded-2xl hover:bg-gray-100 transition-all duration-200"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-6 py-8 space-y-3">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-lg scale-105' 
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-4 px-6 py-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? 'bg-white/20' 
                        : 'bg-gray-100 group-hover:bg-gray-200'
                    }`}>
                      <Icon className={`text-lg transition-all duration-300 ${
                        isActive ? 'text-white' : 'text-gray-600'
                      }`} />
                    </div>
                    <div className="flex-1 text-left">
                      <span className="font-semibold text-lg block">{item.label}</span>
                      <span className={`text-sm transition-all duration-300 ${
                        isActive ? 'text-white/80' : 'text-gray-500'
                      }`}>
                        {item.description}
                      </span>
                    </div>
                  </div>
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-l-full"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-6 border-t border-gray-100">
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-2xl border border-gray-200">
              {/* <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <FaUserCircle className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">Admin User</p>
                  <p className="text-sm text-gray-500">admin@admin.com</p>
                </div>
              </div> */}
              
              <div className="space-y-2">
                {/* <button className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium text-sm">
                  View Profile
                </button> */}
                <button 
                  onClick={onLogout}
                  className="w-full px-4 py-2 bg-red-50 border border-red-200 rounded-xl text-red-600 hover:bg-red-100 transition-colors duration-200 font-medium text-sm flex items-center justify-center gap-2"
                >
                  <FaSignInAlt />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;






