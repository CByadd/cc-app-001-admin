import React, { useState, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import OrdersPage from './pages/OrdersPage';
import CustomersPage from './pages/CustomersPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import { adminLogin } from './api';
import { isAuthenticated, getAuthUser, setAuth, clearAuth } from './utils/auth';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);

  // Check for existing token on app startup
  useEffect(() => {
    const checkAuthStatus = async () => {
      if (isAuthenticated()) {
        const userData = getAuthUser();
        setIsLoggedIn(true);
        setUser(userData);
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const handleLogin = async (email, password, rememberMe = true) => {
    try {
      // Try to authenticate with backend first
      const response = await adminLogin(email, password);
      
      if (response.data.success) {
        const { token, user: userData } = response.data;
        
        // Store token and user data using utility function
        setAuth(token, userData);
        
        // If remember me is false, we could implement session storage instead
        // For now, we'll always use localStorage for persistence
        
        setIsLoggedIn(true);
        setUser(userData);
        return;
      }
    } catch (error) {
      console.log('Backend login failed, trying hardcoded credentials:', error.message);
    }

    // Fallback to hardcoded admin credentials
    const adminEmail = 'vijos60@admin.com';
    const adminPassword = 'Vijomani60##@@**';
    
    if (email === adminEmail && password === adminPassword) {
      // Create a fake token and user data for consistency
      const fakeToken = 'hardcoded-admin-token-' + Date.now();
      const fakeUser = {
        id: 'admin-001',
        name: 'Admin Vijos 60',
        email: email,
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      
      setAuth(fakeToken, fakeUser);
      
      setIsLoggedIn(true);
      setUser(fakeUser);
    } else {
      alert('Login failed. Please check your credentials.');
      throw new Error('Invalid credentials');
    }
  };

  const handleLogout = () => {
    // Clear all stored data using utility function
    clearAuth();
    
    // Reset state
    setIsLoggedIn(false);
    setUser(null);
    setActiveTab('dashboard');
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    console.log('Searching for:', query);
    // Implement search functionality here
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage setActiveTab={setActiveTab} />;
      case 'products':
        return <ProductsPage />;
      case 'orders':
        return <OrdersPage />;
      case 'customers':
        return <CustomersPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Layout
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
      onSearch={handleSearch}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      user={user}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
