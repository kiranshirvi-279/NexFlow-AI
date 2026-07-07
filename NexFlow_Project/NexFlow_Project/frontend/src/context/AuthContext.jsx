import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('nexflow_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);
  const [timeSaved, setTimeSaved] = useState({ hours: 42, minutes: 15, seconds: 12 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSaved(prev => {
        let nextSec = prev.seconds + 1;
        let nextMin = prev.minutes;
        let nextHour = prev.hours;
        if (nextSec >= 60) {
          nextSec = 0;
          nextMin += 1;
        }
        if (nextMin >= 60) {
          nextMin = 0;
          nextHour += 1;
        }
        return { hours: nextHour, minutes: nextMin, seconds: nextSec };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API request latency
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Simple demo validation
    if (email && password) {
      const userData = { email, role: 'Administrator', name: 'Vivaswath' };
      setUser(userData);
      localStorage.setItem('nexflow_user', JSON.stringify(userData));
      setLoading(false);
      return { success: true };
    }
    
    setLoading(false);
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexflow_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, loading, timeSaved }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
