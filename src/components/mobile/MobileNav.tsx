import { ViewMode } from '../../types';
import { LayoutDashboard, Users, ClipboardList, ListChecks, Settings } from 'lucide-react';

interface MobileNavProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function MobileNav({ currentView, onViewChange }: MobileNavProps) {
  const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Accueil', icon: <LayoutDashboard size={20} /> },
    { id: 'players', label: 'Joueurs', icon: <Users size={20} /> },
    { id: 'observations', label: 'Scout', icon: <ClipboardList size={20} /> },
    { id: 'shortlists', label: 'Listes', icon: <ListChecks size={20} /> },
    { id: 'settings', label: 'Plus', icon: <Settings size={20} /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              currentView === item.id
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}