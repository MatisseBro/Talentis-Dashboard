import { Card } from './ui/card';
import { Users, ClipboardList, ListChecks, TrendingUp, Calendar, Plus } from 'lucide-react';
import { Player, Observation, Shortlist, Event } from '../types';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { PageHeader } from './PageHeader';

interface DashboardProps {
  players: Player[];
  observations: Observation[];
  shortlists: Shortlist[];
  events?: Event[];
  onViewChange: (view: string) => void;
  onPlayerSelect: (playerId: string) => void;
  onBack?: () => void;
  onAddEvent?: (event: Event) => void;
}

export function Dashboard({ players, observations, shortlists, events = [], onViewChange, onPlayerSelect, onBack, onAddEvent }: DashboardProps) {
  const activePlayers = players.filter(p => !p.archived).length;
  const recentObservations = observations.slice(0, 5);
  const activeShortlists = shortlists.filter(s => s.status === 'en_cours');

  const avgRating = observations.length > 0
    ? Math.round((observations.reduce((acc, obs) => {
        const avg = (obs.scores.technique + obs.scores.physique + obs.scores.tactique + obs.scores.mental) / 4;
        return acc + avg;
      }, 0) / observations.length) * 10) / 10
    : 0;

  const getStatusLabel = (status: Shortlist['status']) => {
    switch (status) {
      case 'en_cours': return 'En cours';
      case 'terminee': return 'Terminée';
      case 'abandonnee': return 'Abandonnée';
    }
  };

  const handleQuickAddEvent = () => {
    const newEvent: Event = {
      id: `dash-${Date.now()}`,
      type: 'match',
      title: 'Nouveau match',
      date: new Date(),
      time: '20:00',
      location: 'À définir',
      playersToObserve: [],
      status: 'a_venir',
    };
    onAddEvent?.(newEvent);
    onViewChange('planning');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tableau de bord"
        subtitle="Vue d'ensemble de votre activité de scouting"
        onBack={onBack}
        actions={
          <Button variant="outline" onClick={() => onViewChange('planning')}>
            <Calendar size={18} className="mr-2" />
            Ouvrir le planning
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Joueurs actifs</p>
              <p className="text-3xl mt-2">{activePlayers}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <Users className="text-emerald-600 dark:text-emerald-400" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Observations</p>
              <p className="text-3xl mt-2">{observations.length}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <ClipboardList className="text-emerald-600 dark:text-emerald-400" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Shortlists actives</p>
              <p className="text-3xl mt-2">{activeShortlists.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <ListChecks className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Note Moyenne</p>
              <p className="text-3xl mt-2">{avgRating}/20</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-amber-600 dark:text-amber-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="mb-4">Dernières observations</h3>
          <div className="space-y-3">
            {recentObservations.map((obs) => {
              const player = players.find(p => p.id === obs.playerId);
              if (!player) return null;
              
              return (
                <div 
                  key={obs.id} 
                  className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer transition-colors"
                  onClick={() => onPlayerSelect(player.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{player.name}</span>
                      <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {obs.match || 'Observation libre'}
                    </p>
                  </div>
                  <div className="text-xs text-zinc-500">
                    {obs.date.toLocaleDateString('fr-FR')}
                  </div>
                </div>
              );
            })}
          </div>
          <button 
            onClick={() => onViewChange('observations')}
            className="w-full mt-4 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Voir toutes les observations →
          </button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Événements</h3>
            <Button 
              size="sm" 
              variant="outline"
              onClick={handleQuickAddEvent}
            >
              <Plus size={16} className="mr-1" />
              Ajouter
            </Button>
          </div>
          <div className="space-y-3">
            {events.slice(0, 3).map(ev => (
              <div
                key={ev.id}
                className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg border-l-4 border-emerald-500 cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                onClick={() => onViewChange('planning')}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm">{ev.title}</div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {ev.competition || ev.location}
                    </p>
                  </div>
                  <div className="text-xs text-zinc-500 flex items-center gap-1">
                    <Calendar size={12} />
                    {ev.date.toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>
            ))}
            {events.length === 0 && (
              <div className="text-sm text-zinc-500">Aucun événement à venir</div>
            )}
          </div>
          <button 
            onClick={() => onViewChange('planning')}
            className="w-full mt-4 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Ouvrir le planning →
          </button>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Shortlists actives</h3>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onViewChange('shortlists')}
          >
            Voir tout
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeShortlists.slice(0, 3).map((shortlist) => (
            <div 
              key={shortlist.id} 
              className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer transition-colors"
              onClick={() => onViewChange('shortlists')}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm">{shortlist.name}</h4>
                <Badge variant="secondary" className="text-xs">
                  {getStatusLabel(shortlist.status)}
                </Badge>
              </div>
              {shortlist.description && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-2">
                  {shortlist.description}
                </p>
              )}
              <div className="flex items-center gap-2">
                <Users size={14} className="text-zinc-500" />
                <span className="text-xs text-zinc-600 dark:text-zinc-400">
                  {shortlist.playerIds.length} joueur{shortlist.playerIds.length > 1 ? 's' : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
        {activeShortlists.length === 0 && (
          <div className="text-center py-8 text-zinc-500">
            <p className="text-sm">Aucune shortlist active</p>
          </div>
        )}
      </Card>
    </div>
  );
}
