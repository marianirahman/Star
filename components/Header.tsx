
import React from 'react';
import { Plane, Shield, Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-1.5 rounded-lg shadow-lg shadow-amber-500/20">
            <Plane className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-serif font-bold tracking-tight text-slate-100">
            AETHERIS <span className="text-amber-500">SKYLUX</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-amber-500 transition-colors">Fleet</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Design Studio</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Concierge</a>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700 hover:border-amber-500/50 hover:bg-slate-900 transition-all text-slate-200">
            <Shield className="w-4 h-4 text-amber-500" />
            <span>Secure Access</span>
          </button>
        </nav>
        
        <button className="md:hidden text-slate-400">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
