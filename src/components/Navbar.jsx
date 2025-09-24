import React from 'react';
import { 
  FaBars, 
  FaSearch, 
  FaBell, 
  FaUserCircle, 
  FaSignInAlt,
  FaCog,
  FaQuestionCircle
} from 'react-icons/fa';

const Navbar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  activeTab, 
  onLogout,
  onSearch,
  searchQuery,
  setSearchQuery,
  user,
  onTabChange
}) => {
  const getPageTitle = (tab) => {
    const titles = {
      'dashboard': 'Dashboard',
      'products': 'Product Management',
      'orders': 'Order Management',
      'customers': 'Customer Management',
      'analytics': 'Analytics',
      'settings': 'Settings'
    };
    return titles[tab] || 'Dashboard';
  };

  const getPageDescription = (tab) => {
    const descriptions = {
      'dashboard': 'Welcome to your admin dashboard',
      'products': 'Manage your product catalog',
      'orders': 'Track and manage customer orders',
      'customers': 'Manage customer relationships',
      'analytics': 'View business insights and reports',
      'settings': 'Configure your system settings'
    };
    return descriptions[tab] || 'Welcome to your admin dashboard';
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="flex justify-between items-center px-8 py-4">
        {/* Left Section - Menu Toggle & Page Info */}
        <div className="flex items-center space-x-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-2xl transition-all duration-200"
          >
            <FaBars className="text-xl" />
          </button>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-800 capitalize">
              {getPageTitle(activeTab)}
            </h2>
            {/* <p className="text-gray-500 mt-1">
              {getPageDescription(activeTab)}
            </p> */}
          </div>
        </div>
        
        {/* Right Section - Search, Notifications, User Menu */}
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          {/* <div className="relative hidden md:block">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  onSearch(searchQuery);
                }
              }}
              className="pl-12 pr-6 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 text-lg transition-all duration-200"
            />
          </div> */}
          
          {/* Notifications */}
          {/* <button className="relative p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-2xl transition-all duration-200 group">
            <FaBell className="text-2xl group-hover:scale-110 transition-transform duration-200" />
            <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
          </button> */}
          
          {/* Quick Actions */}
          {/* <div className="flex items-center space-x-3">
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Quick Add
            </button>
          </div> */}
          
          {/* User Menu */}
          <div className="relative group hidden lg:block">
            <button className="flex items-center space-x-3 p-2 rounded-2xl hover:bg-gray-100 transition-all duration-200">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <FaUserCircle className="text-white text-lg" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-gray-800">
                  {user ? user.name : 'Admin User'}
                </p>
                <p className="text-xs text-gray-500">
                  {user ? user.email : 'admin@admin.com'}
                </p>
              </div>
            </button>
            
            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="ml-3 px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 flex items-center gap-2"
            >
              <FaSignInAlt className="text-sm" />
              Logout
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              <div className="py-2">
                {/* <button className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors duration-200">
                  <FaUserCircle className="text-gray-500" />
                  Profile
                </button> */}
                <button 
                  onClick={() => onTabChange('settings')}
                  className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors duration-200"
                >
                  <FaCog className="text-gray-500" />
                  Settings
                </button>
                {/* <button className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors duration-200">
                  <FaQuestionCircle className="text-gray-500" />
                  Help
                </button> */}
                <hr className="my-2 border-gray-200" />
                <button 
                  onClick={onLogout}
                  className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors duration-200"
                >
                  <FaSignInAlt className="text-red-500" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;




