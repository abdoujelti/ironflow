
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkoutCard from './components/WorkoutCard';
import ProductCard from './components/ProductCard';
import AICoach from './components/AICoach';
import Calculator from './components/Calculator';
import { WORKOUTS, PRODUCTS } from './constants';

const Home: React.FC = () => (
  <>
    <Hero />
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-black text-white mb-2">Programmes Populaires</h2>
          <p className="text-zinc-500 font-medium">Les routines les plus efficaces testées par la communauté.</p>
        </div>
        <Link to="/workouts" className="hidden sm:flex items-center gap-2 text-red-600 font-bold hover:text-red-500 transition-colors">
          Voir tout <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {WORKOUTS.map(w => <WorkoutCard key={w.id} workout={w} />)}
      </div>
    </section>

    <section className="bg-zinc-950/50 py-20 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-black text-white mb-6 italic">BESOIN D'UN PLAN <span className="text-red-600 underline">SUR MESURE</span> ?</h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Notre intelligence artificielle analyse ton profil, tes objectifs et ton matériel disponible pour te créer une routine optimale en quelques secondes.
            </p>
            <Link to="/coach" className="inline-block px-10 py-4 bg-white text-black font-black rounded-full hover:bg-zinc-200 transition-all text-sm uppercase tracking-widest shadow-xl shadow-white/10">
              Lancer le Coach IA
            </Link>
          </div>
          <div className="flex-1 w-full max-w-md">
            <div className="glass rounded-3xl p-1 overflow-hidden">
               <div className="bg-zinc-900 rounded-[calc(1.5rem-2px)] p-6 aspect-video flex items-center justify-center border border-zinc-800">
                  <div className="flex items-center gap-4">
                     <div className="flex gap-1">
                        <div className="w-1.5 h-6 bg-red-600 animate-[bounce_1s_infinite]"></div>
                        <div className="w-1.5 h-10 bg-red-600 animate-[bounce_1.2s_infinite]"></div>
                        <div className="w-1.5 h-8 bg-red-600 animate-[bounce_0.8s_infinite]"></div>
                     </div>
                     <span className="text-white font-bold tracking-tighter text-xl italic">ANALYSING GOALS...</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-white mb-4">Équipement & Nutrition</h2>
        <p className="text-zinc-500 font-medium">Sélectionnés avec soin pour maximiser tes résultats.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
        <div className="bg-red-600 rounded-xl p-6 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-red-700 transition-all">
          <h3 className="font-black text-white text-xl mb-4 uppercase leading-tight italic">Accède à toute la boutique</h3>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  </>
);

const Footer: React.FC = () => (
  <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-black italic text-white">IF</div>
        <span className="text-xl font-extrabold tracking-tighter text-white">IRON<span className="text-red-600">FLOW</span></span>
      </div>
      <p className="text-zinc-500 text-sm">© 2024 IronFlow. Tous droits réservés. Design minimaliste par Gemini.</p>
      <div className="flex gap-6">
        <a href="#" className="text-zinc-500 hover:text-white transition-colors">Instagram</a>
        <a href="#" className="text-zinc-500 hover:text-white transition-colors">YouTube</a>
        <a href="#" className="text-zinc-500 hover:text-white transition-colors">Discord</a>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/workouts" element={
              <div className="max-w-7xl mx-auto px-4 pt-32 pb-20">
                <h1 className="text-4xl font-black text-white mb-12">Tous les Programmes</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {WORKOUTS.map(w => <WorkoutCard key={w.id} workout={w} />)}
                  {/* Reuse mock data multiple times to fill space */}
                  {WORKOUTS.map(w => <WorkoutCard key={w.id + '-2'} workout={{...w, id: w.id + '-2'}} />)}
                </div>
              </div>
            } />
            <Route path="/coach" element={
              <div className="max-w-7xl mx-auto px-4 pt-32 pb-20 h-screen flex flex-col">
                <div className="mb-10 text-center">
                  <h1 className="text-4xl font-black text-white mb-2">Coach IA Personnel</h1>
                  <p className="text-zinc-500">Pose tes questions sur l'entraînement et la nutrition.</p>
                </div>
                <AICoach />
              </div>
            } />
            <Route path="/tools" element={
              <div className="max-w-7xl mx-auto px-4 pt-32 pb-20">
                <div className="mb-12 text-center">
                  <h1 className="text-4xl font-black text-white mb-2">Outils de Calcul</h1>
                  <p className="text-zinc-500">Évalue ton état physique pour mieux cibler tes efforts.</p>
                </div>
                <Calculator />
              </div>
            } />
            <Route path="/shop" element={
              <div className="max-w-7xl mx-auto px-4 pt-32 pb-20">
                <h1 className="text-4xl font-black text-white mb-12">Notre Boutique</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
                  {PRODUCTS.map(p => <ProductCard key={p.id + '-2'} product={{...p, id: p.id + '-2'}} />)}
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
