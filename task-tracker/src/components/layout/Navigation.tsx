'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckSquare, Settings, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthContext } from '@/providers/AuthProvider';

export function Navigation() {
  const pathname = usePathname();
  const { user, signOut } = useAuthContext();

  // Debug: Log user object to see what attributes are available
  console.log('Navigation - User object:', user);
  console.log('Navigation - User attributes:', user?.attributes);
  console.log('Navigation - User username:', user?.username);
  console.log('Navigation - User signInDetails:', user?.signInDetails);

  // Helper function to check if a string looks like an email
  const isEmail = (str: string) => {
    return /\S+@\S+\.\S+/.test(str);
  };

  // Try to get email from various sources
  const userEmail = user?.signInDetails?.loginId || user?.attributes?.email;
  const userName = userEmail || (user?.username && isEmail(user.username) ? user.username : user?.username) || 'User';

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const navItems = pathname === '/' ? [
    // Landing page navigation
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: CheckSquare,
    },
  ] : [
    // Dashboard/Settings page navigation
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: CheckSquare,
    },
    {
      href: '/settings',
      label: 'Settings',
      icon: Settings,
    },
  ];

  const isAuthenticated = !!user;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-lg shadow-slate-200/20">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <motion.div 
            className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
          >
            <CheckSquare className="h-6 w-6 text-white" />
          </motion.div>
          <Link href="/">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity">
              TickOff
            </span>
          </Link>
        </motion.div>

        {/* Navigation Links */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500/15 to-indigo-500/15 text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100/60'
                  }`}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <item.icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                      layoutId="activeTab"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* User Menu - Only show when authenticated */}
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <motion.div 
              className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-slate-100/80 to-slate-200/80 rounded-lg border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-200"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-sm">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-medium text-slate-700 max-w-32 truncate">
                {userName}
              </span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                className="text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Sign In Button - Only show when not authenticated and on landing page */}
        {!isAuthenticated && pathname === '/' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link href="/signin">
              <Button
                variant="outline"
                size="sm"
                className="text-slate-600 hover:text-slate-800 border-slate-300 hover:border-slate-400 transition-all duration-200"
              >
                Sign In
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
