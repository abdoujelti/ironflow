
import React from 'react';
import { HashRouter as Router, Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-black italic text-white group-hover:scale-110 transition-transform">IF</div>
              <span className="text-xl font-extrabold tracking-tighter text-white">IRON<span className="text-red-600">FLOW</span></span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Accueil</Link>
              <Link to="/workouts" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Programmes</Link>
              <Link to="/tools" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Calculateurs</Link>
              <Link to="/shop" className="text-zinc-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Boutique</Link>
              <Link to="/coach" className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">Coach IA</Link>
            </div>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button could go here */}
            <button className="text-zinc-400 p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
