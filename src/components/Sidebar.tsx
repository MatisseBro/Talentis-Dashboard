import talentisLogo from '../TalentisFootball.png';
import { ViewMode } from '../types';
import { LayoutDashboard, Users, ClipboardList, ListChecks, GitCompare, BarChart3, Settings, Heart, Calendar, MessageSquare, Archive } from 'lucide-react';
import { cn } from './ui/utils';

interface SidebarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Tableau de bord', icon: <LayoutDashboard size={20} /> },
    { id: 'players', label: 'Joueurs', icon: <Users size={20} /> },
    { id: 'observations', label: 'Observations', icon: <ClipboardList size={20} /> },
    { id: 'shortlists', label: 'Shortlists', icon: <ListChecks size={20} /> },
    { id: 'planning', label: 'Planning', icon: <Calendar size={20} /> },
    { id: 'favorites', label: 'Favoris', icon: <Heart size={20} /> },
    { id: 'comparison', label: 'Comparaison', icon: <GitCompare size={20} /> },
    { id: 'statistics', label: 'Statistiques', icon: <BarChart3 size={20} /> },
    { id: 'chat', label: 'Chat', icon: <MessageSquare size={20} /> },
    { id: 'archive', label: 'Archive', icon: <Archive size={20} /> },
    { id: 'settings', label: 'Paramètres', icon: <Settings size={20} /> },
  ];

  return (
    <div className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 h-screen flex flex-col">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
        <img
          src={talentisLogo}
          alt="Talentis"
          className="h-16 w-auto max-w-[140px] object-contain"
        />
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                  currentView === item.id
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
            SC
          </div>
          <div>
            <div className="text-sm text-zinc-900 dark:text-zinc-100">Scout Demo</div>
            <div className="text-xs text-zinc-500">scout@footscout.fr</div>
          </div>
        </div>
      </div>
    </div>
  );
}
