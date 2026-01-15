import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { NavItem } from '../types';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();

  // Unified dark theme across all screens
  const isDarkTheme = true;

  const bgClass = isDarkTheme ? 'bg-brand-navy/95 border-white/10 text-slate-400' : 'bg-white/95 border-slate-200 text-slate-400';
  const activeClass = isDarkTheme ? 'text-brand-coral' : 'text-brand-navy';

  // Define all nav items
  const allNavItems: (NavItem & { id: string, roles: string[] })[] = [
    { id: 'jobs', icon: 'work', label: 'Jobs', path: '/jobs', roles: ['mechanic'] },
    { id: 'tracker', icon: 'speed', label: 'Tracker', path: '/', roles: ['driver'] },
    { id: 'garage', icon: 'directions_car', label: 'Garage', path: '/garage', roles: ['driver'] },
    { id: 'shop', icon: 'storefront', label: 'Parts', path: '/shop', roles: ['driver'] },
    // Profile will be added later for both
  ];

  // Filter based on role
  const navItems = allNavItems.filter(item => user && item.roles.includes(user.role));

  if (!user) return null;

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-lg pb-4 transition-colors duration-300 ${bgClass}`} style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path);
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${isActive ? activeClass : 'hover:text-brand-teal'}`}
            >
              <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-current' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-medium tracking-wide">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;