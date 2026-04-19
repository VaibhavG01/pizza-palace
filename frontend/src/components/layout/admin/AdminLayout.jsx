import {  Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, CalendarDays, ImageIcon, Tag, MessageSquare, Settings, LogOut } from 'lucide-react';
import useAuthStore from '../../../store/authStore';

const AdminLayout = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Categories', path: '/admin/categories', icon: <Tag size={20} /> },
    { name: 'Menu', path: '/admin/menu', icon: <UtensilsCrossed size={20} /> },
    { name: 'Bookings', path: '/admin/bookings', icon: <CalendarDays size={20} /> },
    { name: 'Gallery', path: '/admin/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Offers', path: '/admin/offers', icon: <Tag size={20} /> },
    { name: 'Messages & Reviews', path: '/admin/messages', icon: <MessageSquare size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      {/* Sidebar */}
      <div className="w-64 bg-dark-surface border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800 flex items-center justify-center">
             <span className="text-xl font-bold font-serif text-white tracking-widest uppercase">
              <span className="text-primary text-2xl">P</span>izza <span className="text-secondary text-2xl">P</span>alace
            </span>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                      isActive ? 'bg-primary/10 text-primary border-r-4 border-primary' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={logout}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-[#121212] p-8">
        <header className="mb-8 flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, Admin!</h1>
                <p className="text-gray-400 text-sm">Manage your restaurant operations effectively.</p>
            </div>
            <div className="bg-dark-surface px-4 py-2 rounded-full border border-gray-800 text-sm text-gray-300">
              {user.email}
            </div>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
