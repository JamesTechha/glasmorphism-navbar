import React, { useState } from 'react';
import { Home, Compass, Plus, Heart, User } from 'lucide-react';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  const tabs = [
    { icon: Home, label: 'Home' },
    { icon: Compass, label: 'Explore' },
    { icon: Plus, label: 'Create' },
    { icon: Heart, label: 'Likes' },
    { icon: User, label: 'Profile' },
  ];

  return (
    <div className="relative w-full h-screen flex flex-col justify-between items-center p-6 overflow-hidden bg-[#090d16]">
      
      {/* Arrière-plan coloré (mesh gradient) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 w-96 h-96 bg-cyan-500/30 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-indigo-500/30 rounded-full blur-[100px]"></div>
      </div>

      {/* En-tête */}
      <div className="relative z-10 text-center mt-12">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
          Modèle 3 (React)
        </h1>
        <p className="text-slate-400 text-sm mt-2">Forme organique & Indicateur fluide</p>
      </div>

      {/* Carte centrale */}
      <div className="relative z-10 w-full max-w-sm p-6 bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl text-center text-slate-300">
        <p className="text-sm">L'indicateur se déplace avec une animation fluide sous l'onglet actif !</p>
      </div>

      {/* Barre de Navigation Organique */}
      <div className="relative z-10 w-full max-w-md mb-6">
        <nav className="relative flex items-center justify-around bg-white/[0.06] backdrop-blur-2xl border border-white/[0.12] rounded-[30px] p-2.5 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
          
          {/* Indicateur fluide glissant */}
          <div 
            className="absolute top-2.5 bottom-2.5 w-[20%] bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 rounded-full shadow-[0_8px_20px_rgba(6,182,212,0.25)] transition-all duration-400 ease-out -z-0"
            style={{
              left: `${activeIndex * 20}%`,
              width: '20%',
              padding: '4px'
            }}
          ></div>

          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeIndex === index;

            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-300 ${
                  isActive ? 'text-cyan-400' : 'text-white/40 hover:text-white/70'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? '-translate-y-1 scale-110 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]' : ''}`} />
              </button>
            );
          })}

        </nav>
      </div>

    </div>
  );
}