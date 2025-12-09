import { useState } from 'react';
import { Player, Observation } from '../../types';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Search, Plus, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Checkbox } from '../ui/checkbox';

interface MobilePlayersListProps {
  players: Player[];
  observations: Observation[];
  onPlayerSelect: (playerId: string) => void;
  onAddPlayer: () => void;
}

export function MobilePlayersList({ players, observations, onPlayerSelect, onAddPlayer }: MobilePlayersListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilters, setPositionFilters] = useState<Set<string>>(new Set());

  const positions = Array.from(new Set(players.map(p => p.position)));

  const togglePositionFilter = (position: string) => {
    const newFilters = new Set(positionFilters);
    if (newFilters.has(position)) {
      newFilters.delete(position);
    } else {
      newFilters.add(position);
    }
    setPositionFilters(newFilters);
  };

  const getPlayerAvgScore = (playerId: string): number => {
    const playerObs = observations.filter(obs => obs.playerId === playerId);
    if (playerObs.length === 0) return 0;
    
    const totalScore = playerObs.reduce((acc, obs) => {
      return acc + (obs.scores.technique + obs.scores.physique + obs.scores.tactique + obs.scores.mental) / 4;
    }, 0);
    
    return Math.round((totalScore / playerObs.length) * 10) / 10;
  };

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = positionFilters.size === 0 || positionFilters.has(player.position);
    return matchesSearch && matchesPosition && !player.archived;
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <Input
            placeholder="Search players..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <SlidersHorizontal size={18} />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-4">
              <div>
                <h4 className="text-sm mb-3">Position</h4>
                <div className="space-y-3">
                  {positions.map(position => (
                    <div key={position} className="flex items-center gap-2">
                      <Checkbox
                        id={`mobile-position-${position}`}
                        checked={positionFilters.has(position)}
                        onCheckedChange={() => togglePositionFilter(position)}
                      />
                      <label 
                        htmlFor={`mobile-position-${position}`}
                        className="text-sm cursor-pointer flex-1"
                      >
                        {position}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => setPositionFilters(new Set())}
              >
                Reset Filters
              </Button>
            </div>
          </SheetContent>
        </Sheet>
        <Button onClick={onAddPlayer} size="icon" className="bg-emerald-600 hover:bg-emerald-700">
          <Plus size={18} />
        </Button>
      </div>

      <div className="space-y-3">
        {filteredPlayers.map((player) => {
          const avgScore = getPlayerAvgScore(player.id);
          
          return (
            <Card 
              key={player.id}
              className="p-4 active:scale-98 transition-transform cursor-pointer"
              onClick={() => onPlayerSelect(player.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <span className="text-sm">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm truncate">{player.name}</h4>
                    {avgScore > 0 && (
                      <div className="flex items-center gap-1 text-xs">
                        <span className="text-yellow-500">⭐</span>
                        <span>{avgScore}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                    {player.club}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                    <Badge variant="outline" className="text-xs">{player.age} ans</Badge>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredPlayers.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">No players found</p>
        </Card>
      )}
    </div>
  );
}