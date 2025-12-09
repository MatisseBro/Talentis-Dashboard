import { Card } from '../ui/card';
import { Users, ClipboardList, ListChecks, TrendingUp, ChevronRight } from 'lucide-react';
import { Player, Observation, Shortlist } from '../../types';
import { Badge } from '../ui/badge';

interface MobileDashboardProps {
  players: Player[];
  observations: Observation[];
  shortlists: Shortlist[];
  onViewChange: (view: string) => void;
}

export function MobileDashboard({ players, observations, shortlists, onViewChange }: MobileDashboardProps) {
  const activePlayers = players.filter(p => !p.archived).length;
  const recentObservations = observations.slice(0, 3);
  const activeShortlists = shortlists.filter(s => s.status === 'en_cours').slice(0, 3);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <Users className="text-emerald-600 dark:text-emerald-400" size={20} />
            </div>
            <div>
              <p className="text-2xl">{activePlayers}</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Joueurs</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <ClipboardList className="text-emerald-600 dark:text-emerald-400" size={20} />
            </div>
            <div>
              <p className="text-2xl">{observations.length}</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Observations</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <ListChecks className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <div>
              <p className="text-2xl">{activeShortlists.length}</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Shortlists</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-amber-600 dark:text-amber-400" size={20} />
            </div>
            <div>
              <p className="text-2xl">87%</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Taux</p>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm">Observations récentes</h3>
          <button 
            onClick={() => onViewChange('observations')}
            className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1"
          >
            Voir tout
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-2">
          {recentObservations.map((obs) => {
            const player = players.find(p => p.id === obs.playerId);
            if (!player) return null;
            
            return (
              <div key={obs.id} className="flex items-center justify-between p-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm truncate">{player.name}</span>
                    <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate mt-1">
                    {obs.match || 'Observation libre'}
                  </p>
                </div>
                <div className="text-xs text-zinc-500 ml-2">
                  {obs.date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm">Shortlists actives</h3>
          <button 
            onClick={() => onViewChange('shortlists')}
            className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1"
          >
            Voir tout
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-2">
          {activeShortlists.map((shortlist) => (
            <div 
              key={shortlist.id} 
              className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm">{shortlist.name}</h4>
                <Badge variant="secondary" className="text-xs">Active</Badge>
              </div>
              {shortlist.description && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2 line-clamp-1">
                  {shortlist.description}
                </p>
              )}
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Users size={12} />
                <span>{shortlist.playerIds.length} joueur{shortlist.playerIds.length > 1 ? 's' : ''}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
