import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, Bookmark, Compass, Home, Plus, Sparkles } from 'lucide-react';
import './index.css';

const tabs = [
  { id: 'home', icon: Home, label: 'Accueil' },
  { id: 'discover', icon: Compass, label: 'Découvrir' },
  { id: 'create', icon: Plus, label: 'Créer', isSpecial: true },
  { id: 'alerts', icon: Bell, label: 'Alertes' },
  { id: 'saved', icon: Bookmark, label: 'Sauvegardés' },
];

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="glass-app">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="glass-panel">
        <header className="topbar">
          <div className="brand">
            <Sparkles size={18} />
            Flux
          </div>
          <button type="button" className="user-pill" aria-label="Profil utilisateur">
            A
          </button>
        </header>

        
        <nav className="floating-nav" aria-label="Navigation principale">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.isSpecial) {
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-item nav-item--special ${isActive ? 'is-active' : ''}`}
                >
                  <Icon size={20} />
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                type="button"
                aria-label={tab.label}
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-item ${isActive ? 'is-active' : ''}`}
              >
                <Icon size={18} />
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);