
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-red-600/10 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6">
          SCULPTE TON <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">CORPS</span>,<br />
          FORGE TON <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">DESTIN</span>.
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed">
          Découvre des programmes d'entraînement sur-mesure, des conseils d'experts et un coach IA disponible 24/7 pour t'aider à atteindre tes objectifs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/workouts" className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 text-lg">
            Commencer l'Entraînement
          </Link>
          <Link to="/coach" className="w-full sm:w-auto px-8 py-4 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 transition-all text-lg border border-zinc-700">
            Parler au Coach IA
          </Link>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-zinc-800 pt-12">
          <div>
            <div className="text-3xl font-bold text-white">50+</div>
            <div className="text-sm text-zinc-500 uppercase tracking-widest mt-1">Programmes</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">10k+</div>
            <div className="text-sm text-zinc-500 uppercase tracking-widest mt-1">Membres</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">100%</div>
            <div className="text-sm text-zinc-500 uppercase tracking-widest mt-1">Science-Based</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-sm text-zinc-500 uppercase tracking-widest mt-1">Support IA</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
