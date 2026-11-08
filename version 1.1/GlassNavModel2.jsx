import React, { useState } from 'react';
import { Home, Search, Plus, Heart, User } from 'lucide-react';

export default function GlassNavModel2() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', icon: Home, label: 'Accueil' },
    { id: 'search', icon: Search, label: 'Recherche' },
    { id: 'create', icon: Plus, label: 'Créer', isSpecial: true },
    { id: 'likes', icon: Heart, label: 'Favoris' },
    { id: 'profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="relative w-full max-w-md h-[800px] bg-slate-950 flex flex-col justify-between p-6 overflow-hidden rounded-3xl shadow-2xl border border-slate-800 mx-auto">
      
      {/* Arrière-plan coloré pour faire ressortir l'effet de verre givré (Glassmorphism) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      </div>

      {/* Contenu de l'écran */}
      <div className="relative z-10 text-white mt-10 text-center">
        <h2 className="text-2xl font-bold tracking-wider">Modèle 2</h2>
        <p className="text-slate-400 text-sm mt-1">Minimaliste & Effet Glissant</p>
      </div>

      {/* Barre de navigation Glassmorphism */}
      <div className="relative z-10 mb-2">
        <nav className="relative flex items-center justify-around bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 group ${
                  isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {/* Arrière-plan lumineux de l'icône active */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-500 rounded-full blur-md opacity-75 animate-fade-in -z-10"></div>
                )}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-500 rounded-full -z-10 shadow-lg shadow-pink-500/50"></div>
                )}

                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
              </button>
            );
          })}
        </nav>
      </div>

    </div>
  );
}