import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wallet, Sun, Moon, Search, Grid, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar({ theme, toggleTheme, walletBalance }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Categories', path: '/categories' },
    { label: 'Amazon Store', path: '/store/amazon' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Refer', path: '/refer' },
    { label: 'Help', path: '/help' }
  ];


  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="glass-header docked full-width top-0 z-50 sticky border-b border-outline-variant/30 shadow-sm transition-colors duration-300">
        <div className="flex items-center justify-between px-margin-mobile h-16 w-full max-w-container-max mx-auto gap-gutter">
          
          {/* Left Brand and Navigation */}
          <div className="flex items-center gap-stack-lg">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-surface-container-high/60 transition-colors text-primary"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <Link 
              to="/" 
              className="font-headline-md text-headline-md font-extrabold text-primary flex items-center gap-2.5 tracking-tight"
            >
              <img src={logo} alt="Nainix Logo" className="w-8 h-8 rounded-lg object-contain" />
              <span>Nainix</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-stack-md">
              {navLinks.map(link => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-2 rounded-lg font-label-mono text-xs uppercase tracking-wider transition-all hover:bg-surface-container-high/50 ${
                      isActive 
                        ? 'text-primary font-bold' 
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Search Bar (Desktop) */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className={`relative transition-transform duration-300 ${searchFocused ? 'scale-[1.02]' : ''}`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
              <input 
                type="text" 
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search 5000+ stores & coupons..."
                className="w-full bg-surface-container-low border border-transparent focus:border-outline-variant focus:bg-surface rounded-full pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary/20 text-sm transition-all focus:outline-none placeholder-outline/70"
              />
            </div>
          </div>

          {/* Right Wallet, User & Mode Controls */}
          <div className="flex items-center gap-stack-md">
            {/* Theme Mode Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-surface-container-high/60 text-primary transition-all active:scale-95 cursor-pointer"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Wallet balance linking to Dashboard */}
            <Link 
              to="/dashboard"
              className="flex items-center gap-2 p-2 px-3 rounded-full hover:bg-surface-container-high/50 border border-outline-variant/40 bg-surface-container-lowest transition-all hover:shadow-sm active:scale-95"
            >
              <Wallet className="w-4 h-4 text-primary" />
              <div className="flex flex-col items-end">
                <span className="font-label-mono text-[9px] text-outline leading-none uppercase">Balance</span>
                <span className="font-mono text-xs font-bold text-primary">₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </Link>

            {/* User Profile Avatar */}
            <Link 
              to="/dashboard"
              className="h-9 w-9 rounded-full bg-primary-container flex items-center justify-center cursor-pointer overflow-hidden border border-outline-variant shadow-sm active:scale-95 shrink-0"
            >
              <img 
                alt="Deepak Kumar Avatar" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAALU56T26w4F4K4G9jrZNxXJPNMdrsiQXCe2nE-JP6mu_Lj-_SIYkSh12KM78Kyy54vaJzWp5R-3-5a8aAt6TLj-SMRgN8z9Ezy-2knLBwAsBxADFvQ2hozTYmEX3PR5N9R6whqnJVmsb-t3YS-tDHoaPhjLbxp87d3adTE0zxxLQRGX4phfuEc-3DKyBjUdG8XkeOt8GTMPh0pGgNFoSwGE2gqDRFqocaS4IQ_VwG4L6PfSaX964YPZVze5bX-NOefGHj5_ElSBc"
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Sliding Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
          />
          
          {/* Drawer Panel */}
          <div className="relative flex flex-col w-80 max-w-xs bg-[#fcf8ff] dark:bg-[#1b1b21] border-r border-outline-variant h-full p-6 shadow-2xl transition-transform duration-300 animate-in slide-in-from-left">
            <div className="flex items-center justify-between mb-8">
              <span className="font-headline-md text-headline-md font-extrabold text-primary flex items-center gap-2 tracking-tight">
                <img src={logo} alt="Nainix Logo" className="w-7 h-7 rounded-lg object-contain" />
                <span>Nainix</span>
              </span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-surface-container-high/60 text-primary transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Search input */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search coupons..." 
                className="w-full bg-surface-container-low border border-outline-variant/60 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <nav className="flex-1 space-y-2">
              {navLinks.map(link => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all hover:bg-surface-container-high/60 ${
                      isActive 
                        ? 'bg-primary-container/20 text-primary font-bold' 
                        : 'text-on-surface-variant'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Wallet Indicator in Menu */}
            <div className="mt-auto p-4 bg-surface-container-low rounded-2xl border border-outline-variant/40 text-center">
              <p className="font-label-mono text-[10px] text-outline uppercase tracking-wider mb-1">Confirmed Balance</p>
              <p className="text-xl font-bold text-primary">₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
              <Link 
                to="/dashboard"
                onClick={handleLinkClick}
                className="block text-xs font-semibold text-secondary hover:underline mt-2"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
