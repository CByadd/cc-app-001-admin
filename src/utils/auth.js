// Auth utility functions for admin panel

export const isAuthenticated = () => {
  const token = localStorage.getItem('adminToken');
  const user = localStorage.getItem('adminUser');
  
  if (!token || !user) {
    return false;
  }
  
  try {
    // Check if token is expired (if it's a JWT)
    if (token.includes('.')) {
      const tokenData = JSON.parse(atob(token.split('.')[1] || '{}'));
      if (tokenData.exp && tokenData.exp < Date.now() / 1000) {
        // Token expired, clear storage
        clearAuth();
        return false;
      }
    }
    
    return true;
  } catch (error) {
    console.error('Token validation error:', error);
    clearAuth();
    return false;
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('adminToken');
};

export const getAuthUser = () => {
  const user = localStorage.getItem('adminUser');
  return user ? JSON.parse(user) : null;
};

export const setAuth = (token, user) => {
  localStorage.setItem('adminToken', token);
  localStorage.setItem('adminUser', JSON.stringify(user));
};

export const clearAuth = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
};

export const updateAuthUser = (userData) => {
  const currentUser = getAuthUser();
  if (currentUser) {
    const updatedUser = { ...currentUser, ...userData };
    localStorage.setItem('adminUser', JSON.stringify(updatedUser));
    return updatedUser;
  }
  return null;
};
