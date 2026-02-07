import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, User, Bell, Menu, X } from 'lucide-react';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();

  // Mock Notification Data
  const notifications = [
    { id: 1, text: "New project 'Alpha' assigned", time: "2 mins ago" },
    { id: 2, text: "Invoice #1023 paid", time: "1 hour ago" },
    { id: 3, text: "Meeting scheduled for tomorrow", time: "3 hours ago" }
  ];

  const navItems = [
    { path: '/', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { path: '/projects', label: 'Projects', icon: <FolderKanban size={20} /> },
    { path: '/profile', label: 'Profile Settings', icon: <User size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shadow-lg">
        <div className="p-6 text-2xl font-bold tracking-wide border-b border-slate-700">
          Lance<span className="text-blue-400">Dash</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path 
                ? 'bg-blue-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
            <h2 className="text-xl font-semibold text-gray-800 capitalize">
              {location.pathname === '/' ? 'Overview' : location.pathname.substring(1)}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            {/* Notification Dropdown (Bonus) */}
            <div className="relative">
              <button 
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
                  <div className="px-4 py-3 bg-gray-50 border-b">
                    <h3 className="text-sm font-semibold text-gray-700">Notifications</h3>
                  </div>
                  <ul className="divide-y divide-gray-100">
                    {notifications.map(notif => (
                      <li key={notif.id} className="px-4 py-3 hover:bg-gray-50 text-sm">
                        <p className="text-gray-800">{notif.text}</p>
                        <span className="text-xs text-gray-500">{notif.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                JD
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700">John Doe</span>
            </div>
          </div>
        </header>

        {/* Mobile Sidebar (Overlay) */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0 bg-slate-900 bg-opacity-95 z-50 p-6 md:hidden">
            <div className="flex justify-between items-center mb-8">
              <span className="text-2xl font-bold text-white">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
                <X size={24} />
              </button>
            </div>
            <nav className="space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-lg text-slate-300 hover:text-white"
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 bg-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;