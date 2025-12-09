import { useState } from 'react';
import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Archive, Search, RotateCcw } from 'lucide-react';
import { StarRating } from './StarRating';

interface ArchiveViewProps {
  players: Player[];
  observations: Observation[];
  onPlayerSelect?: (playerId: string) => void;
  onUnarchivePlayer?: (playerId: string) => void;
}

export function ArchiveView({ players, observations, onPlayerSelect, onUnarchivePlayer }: ArchiveViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<string>('Tous');

  const archivedPlayers = players.filter(p => p.archived);
  
  const positions = ['Tous', ...Array.from(new Set(archivedPlayers.map(p => p.position)))];

  const filteredPlayers = archivedPlayers.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      player.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = selectedPosition === 'Tous' || player.position === selectedPosition;
    return matchesSearch && matchesPosition;
  });

  const getPlayerStats = (playerId: string) => {
    const playerObs = observations.filter(o => o.playerId === playerId);
    if (playerObs.length === 0) return null;

    const avgStars = Math.round(
      playerObs.reduce((acc, obs) => acc + (obs.currentLevel || 0), 0) / playerObs.length
    );

    return {
      observationCount: playerObs.length,
      avgStars,
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Archive</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-1">
            Joueurs archivés ({archivedPlayers.length})
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Rechercher un joueur archivé..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <select
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
          className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900"
        >
          {positions.map(pos => (
            <option key={pos} value={pos}>{pos}</option>
          ))}
        </select>
      </div>

      {/* Players Grid */}
      {filteredPlayers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlayers.map(player => {
            const stats = getPlayerStats(player.id);
            
            return (
              <Card 
                key={player.id} 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-zinc-400 to-zinc-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="truncate">{player.name}</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                      {player.club}
                    </p>
                    
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <Badge variant="secondary">{player.position}</Badge>
                      <Badge variant="outline">{player.age} ans</Badge>
                    </div>

                    {stats && (
                      <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-zinc-600 dark:text-zinc-400">
                            {stats.observationCount} observation{stats.observationCount > 1 ? 's' : ''}
                          </span>
                          <StarRating value={stats.avgStars} readonly size={16} />
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayerSelect?.(player.id);
                        }}
                        className="flex-1"
                      >
                        Voir
                      </Button>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onUnarchivePlayer?.(player.id);
                        }}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                      >
                        <RotateCcw size={14} className="mr-1" />
                        Restaurer
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center">
            <Archive size={48} className="mx-auto mb-4 text-zinc-400" />
            <h3 className="text-zinc-500 mb-2">Aucun joueur archivé</h3>
            <p className="text-sm text-zinc-400">
              {searchTerm || selectedPosition !== 'Tous'
                ? 'Aucun joueur ne correspond à vos critères'
                : 'Les joueurs archivés apparaîtront ici'}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
