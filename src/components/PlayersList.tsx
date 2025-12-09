import { useMemo, useState } from 'react';
import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Search, Plus, Archive, MoreVertical } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { PageHeader } from './PageHeader';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface PlayersListProps {
  players: Player[];
  observations: Observation[];
  onPlayerSelect: (playerId: string) => void;
  onAddPlayer: () => void;
  onArchivePlayer?: (playerId: string) => void;
  onBack?: () => void;
}

// Helper to compute average score for a player
const getAvgScore = (playerId: string, observations: Observation[]) => {
  const obs = observations.filter(o => o.playerId === playerId);
  if (!obs.length) return null;
  const avg = obs.reduce((acc, o) => acc + (o.scores.technique + o.scores.physique + o.scores.tactique + o.scores.mental) / 4, 0) / obs.length;
  return Math.round(avg * 10) / 10;
};

export function PlayersList({ players, observations, onPlayerSelect, onAddPlayer, onArchivePlayer, onBack }: PlayersListProps) {
  if (!Array.isArray(players)) {
    return <div className="p-6">Impossible de charger les joueurs.</div>;
  }

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState<Set<string>>(new Set());
  const [positionFilter, setPositionFilter] = useState<string>('all');
  const [ageMin, setAgeMin] = useState<string>('');
  const [ageMax, setAgeMax] = useState<string>('');
  const [ratingFilter, setRatingFilter] = useState<'all' | 'excellent' | 'good' | 'average' | 'low'>('all');

  const positions = useMemo(
    () => Array.from(new Set(players.filter(p => !p.archived).map(p => p.position))),
    [players]
  );

  const filteredPlayers = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return players.filter(p => {
      if (p.archived) return false;
      const matchesSearch =
        p.name.toLowerCase().includes(term) ||
        p.club.toLowerCase().includes(term) ||
        p.position.toLowerCase().includes(term);

      const matchesPosition = positionFilter === 'all' || p.position === positionFilter;
      const matchesAgeMin = !ageMin || p.age >= Number(ageMin);
      const matchesAgeMax = !ageMax || p.age <= Number(ageMax);

      const avg = getAvgScore(p.id, observations);
      let matchesRating = true;
      if (ratingFilter !== 'all') {
        switch (ratingFilter) {
          case 'excellent':
            matchesRating = (avg ?? 0) >= 16;
            break;
          case 'good':
            matchesRating = avg !== null && avg >= 12 && avg < 16;
            break;
          case 'average':
            matchesRating = avg !== null && avg >= 8 && avg < 12;
            break;
          case 'low':
            matchesRating = avg !== null && avg < 8;
            break;
        }
      }

      return matchesSearch && matchesPosition && matchesAgeMin && matchesAgeMax && matchesRating;
    });
  }, [players, searchTerm, positionFilter, ageMin, ageMax, ratingFilter, observations]);

  const toggleSelection = (id: string) => {
    const next = new Set(selectedPlayers);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedPlayers(next);
  };

  const handleArchiveSelected = () => {
    if (!onArchivePlayer) return;
    selectedPlayers.forEach(pid => onArchivePlayer(pid));
    setSelectedPlayers(new Set());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Joueurs"
        subtitle="Tous vos joueurs suivis"
        onBack={onBack}
        actions={
          <Button onClick={onAddPlayer} className="bg-emerald-600 hover:bg-emerald-700">
            <Plus size={20} className="mr-2" />
            Ajouter un joueur
          </Button>
        }
      />

      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <Input
            placeholder="Rechercher par nom, club ou poste..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {selectedPlayers.size > 0 && (
        <Card className="p-4 bg-emerald-50 dark:bg-emerald-950 border-emerald-100 dark:border-emerald-900">
          <div className="flex items-center justify-between">
            <span className="text-sm text-emerald-800 dark:text-emerald-200">
              {selectedPlayers.size} joueur{selectedPlayers.size > 1 ? 's' : ''} sélectionné{selectedPlayers.size > 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Ajouter à une shortlist</Button>
              <Button size="sm" variant="outline">Exporter</Button>
              {onArchivePlayer && (
                <Button size="sm" variant="destructive" onClick={handleArchiveSelected}>
                  <Archive size={14} className="mr-1" />
                  Archiver
                </Button>
              )}
            </div>
          </div>
        </Card>
      )}

      <div className="flex gap-6">
        <Card className="p-0 overflow-hidden flex-1">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-50 dark:bg-zinc-900">
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th className="w-12 text-left py-3 px-4">
                    <Checkbox
                      checked={filteredPlayers.length > 0 && selectedPlayers.size === filteredPlayers.length}
                      onCheckedChange={() => {
                        if (selectedPlayers.size === filteredPlayers.length) {
                          setSelectedPlayers(new Set());
                        } else {
                          setSelectedPlayers(new Set(filteredPlayers.map(p => p.id)));
                        }
                      }}
                    />
                  </th>
                  <th className="text-left py-3 px-4">Joueur</th>
                  <th className="text-left py-3 px-4">Club</th>
                  <th className="text-left py-3 px-4">Poste</th>
                  <th className="text-left py-3 px-4">Âge</th>
                  <th className="text-left py-3 px-4">Note moy.</th>
                  <th className="w-12 py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map(player => {
                  const avg = getAvgScore(player.id, observations);
                  return (
                    <tr key={player.id} className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                      <td className="py-3 px-4">
                        <Checkbox
                          checked={selectedPlayers.has(player.id)}
                          onCheckedChange={() => toggleSelection(player.id)}
                        />
                      </td>
                      <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs">
                            {player.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm">{player.name}</div>
                            <div className="text-xs text-zinc-500">{player.nationality}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">{player.club}</td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary">{player.position}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm">{player.age}</td>
                      <td className="py-3 px-4 text-sm">
                        {avg !== null ? `${avg}/20` : <span className="text-zinc-400">-</span>}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onPlayerSelect(player.id)}>Voir</DropdownMenuItem>
                            {onArchivePlayer && (
                              <DropdownMenuItem onClick={() => onArchivePlayer(player.id)}>
                                Archiver
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredPlayers.length === 0 && (
            <div className="p-10 text-center text-zinc-500">Aucun joueur trouvé</div>
          )}
        </Card>

        <Card className="w-80 p-4 h-fit">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm">Filtres</h3>
            <Button variant="ghost" size="sm" className="text-xs" onClick={() => {
              setPositionFilter('all');
              setAgeMin('');
              setAgeMax('');
              setRatingFilter('all');
            }}>
              Réinitialiser
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs">Poste</Label>
              <select
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
                className="w-full border border-zinc-200 dark:border-zinc-800 rounded px-3 py-2 bg-white dark:bg-zinc-900 text-sm"
              >
                <option value="all">Tous</option>
                {positions.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Âge</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input type="number" placeholder="Min" value={ageMin} onChange={(e) => setAgeMin(e.target.value)} />
                <Input type="number" placeholder="Max" value={ageMax} onChange={(e) => setAgeMax(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Évaluation</Label>
              <div className="space-y-2 text-sm">
                {[
                  { value: 'all', label: 'Toutes' },
                  { value: 'excellent', label: 'Excellent (16-20)' },
                  { value: 'good', label: 'Bien (12-15)' },
                  { value: 'average', label: 'Moyen (8-11)' },
                  { value: 'low', label: 'Faible (<8)' },
                ].map(opt => (
                  <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      value={opt.value}
                      checked={ratingFilter === opt.value}
                      onChange={() => setRatingFilter(opt.value as typeof ratingFilter)}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
