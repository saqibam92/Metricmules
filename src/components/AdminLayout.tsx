import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Sparkles, 
  Settings, 
  LogOut, 
  Home,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

export const AdminLayout = () => {
  const location = useLocation();
  const handleLogout = () => signOut(auth);

  const sidebarLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Blog Posts', href: '/admin/posts', icon: FileText },
    { name: 'AI Prompts', href: '/admin/prompts', icon: Sparkles },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
        <div className="p-6 border-b border-slate-100">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-xl font-bold text-slate-900">MetricsMule</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-4">
            Management
          </div>
          {sidebarLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all group",
                location.pathname === link.href 
                  ? "bg-indigo-50 text-indigo-600" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
              )}
            >
              <div className="flex items-center">
                <link.icon className={cn("mr-3 h-5 w-5", location.pathname === link.href ? "text-indigo-600" : "text-slate-400 group-hover:text-indigo-600")} />
                {link.name}
              </div>
              {location.pathname === link.href && <ChevronRight className="h-4 w-4" />}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-1">
          <Link
            to="/"
            className="flex items-center px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-all"
          >
            <Home className="mr-3 h-5 w-5 text-slate-400" />
            Back to Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="mr-3 h-5 w-5 text-red-400" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
