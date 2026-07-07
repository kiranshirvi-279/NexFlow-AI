import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import CommandSearch from '../components/CommandSearch';
import NotificationDrawer from '../components/NotificationDrawer';
import { 
  FiLayout, 
  FiCpu, 
  FiCheckSquare, 
  FiClock, 
  FiSettings, 
  FiRadio 
} from 'react-icons/fi';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Layout States
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Modal/Drawer States
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Mock pending approvals count
  const pendingApprovalsCount = 3;

  // Keyboard shortcut listener (Ctrl + K or Cmd + K to open search)
  useEffect(() => {
    const handleShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const menuItems = [
    { path: '/', name: 'Dashboard', icon: FiLayout },
    { path: '/live-events', name: 'Live Events', icon: FiRadio, badge: 'Live' },
    { path: '/agent-monitor', name: 'Agent Monitor', icon: FiCpu },
    { path: '/human-approval', name: 'Human Approval', icon: FiCheckSquare, count: pendingApprovalsCount },
    { path: '/event-history', name: 'Event History', icon: FiClock },
    { path: '/settings', name: 'Settings', icon: FiSettings }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#05050a] text-slate-200 select-none">
      {/* Background ambient glows */}
      <div className="absolute top-[-30%] left-[-10%] h-[700px] w-[700px] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-10%] h-[700px] w-[700px] rounded-full bg-cyber-blue/5 blur-[150px] pointer-events-none" />

      {/* Top Navbar */}
      <Navbar 
        onSearchClick={() => setSearchOpen(true)}
        onNotificationClick={() => setNotificationOpen(true)}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <div className="flex-1 flex w-full overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar 
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          menuItems={menuItems}
          user={user}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          {children}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <AnimatePresence>
        {searchOpen && (
          <CommandSearch 
            isOpen={searchOpen} 
            onClose={() => setSearchOpen(false)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {notificationOpen && (
          <NotificationDrawer 
            isOpen={notificationOpen} 
            onClose={() => setNotificationOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardLayout;
