import { Player, Observation, Shortlist } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Heart, Users, ClipboardList, ListChecks } from 'lucide-react';
import { StarRating } from './StarRating';

interface FavoritesViewProps {
  players: Player[];
  observations: Observation[];
  shortlists: Shortlist[];
  onPlayerSelect: (playerId: string) => void;
  onShortlistSelect: (shortlistId: string) => void;
  onTogglePlayerFavorite: (playerId: string) => void;
  onToggleObservationFavorite: (observationId: string) => void;
  onToggleShortlistFavorite: (shortlistId: string) => void;
}

export function FavoritesView({
  players,
  observations,
  shortlists,
  onPlayerSelect,
  onShortlistSelect,
  onTogglePlayerFavorite,
  onToggleObservationFavorite,
  onToggleShortlistFavorite,
}: FavoritesViewProps) {
  const favoritePlayers = players.filter(p => p.isFavorite && !p.archived);
  const favoriteObservations = observations.filter(o => o.isFavorite);
  const favoriteShortlists = shortlists.filter(s => s.isFavorite);

  const totalFavorites = favoritePlayers.length + favoriteObservations.length + favoriteShortlists.length;

  return (
    <div className="space-y-6">
      <div>
        <h1>Favoris</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Tous vos éléments favoris regroupés en un seul endroit
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Joueurs favoris</p>
              <p className="text-3xl mt-2">{favoritePlayers.length}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <Users className="text-emerald-600 dark:text-emerald-400" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Observations favorites</p>
              <p className="text-3xl mt-2">{favoriteObservations.length}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <ClipboardList className="text-emerald-600 dark:text-emerald-400" size={24} />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Shortlists favorites</p>
              <p className="text-3xl mt-2">{favoriteShortlists.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <ListChecks className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {totalFavorites === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Heart size={48} className="mx-auto text-zinc-300 dark:text-zinc-700 mb-4" />
            <h3 className="mb-2">Aucun favori pour le moment</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Cliquez sur l'icône cœur pour ajouter des joueurs, observations ou shortlists à vos favoris
            </p>
          </div>
        </Card>
      ) : (
        <>
          {/* Favorite Players */}
          {favoritePlayers.length > 0 && (
            <Card className="p-6">
              <h3 className="mb-4">Joueurs favoris</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoritePlayers.map((player) => {
                  const playerObs = observations.filter(obs => obs.playerId === player.id);
                  const avgStars = playerObs.length > 0
                    ? Math.round(playerObs.reduce((acc, obs) => acc + (obs.currentLevel || 0), 0) / playerObs.length)
                    : 0;

                  return (
                    <Card
                      key={player.id}
                      className="p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors relative"
                      onClick={() => onPlayerSelect(player.id)}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTogglePlayerFavorite(player.id);
                        }}
                      >
                        <Heart size={16} className="fill-red-500 text-red-500" />
                      </Button>

                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                          {player.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="truncate">{player.name}</div>
                          <div className="text-xs text-zinc-500">{player.club}</div>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className="text-xs">
                              {player.position}
                            </Badge>
                            <span className="text-xs text-zinc-500">{player.age} ans</span>
                          </div>
                          {avgStars > 0 && (
                            <div className="mt-2">
                              <StarRating value={avgStars} readonly size={14} />
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Favorite Observations */}
          {favoriteObservations.length > 0 && (
            <Card className="p-6">
              <h3 className="mb-4">Observations favorites</h3>
              <div className="space-y-3">
                {favoriteObservations.map((obs) => {
                  const player = players.find(p => p.id === obs.playerId);
                  if (!player) return null;

                  return (
                    <div
                      key={obs.id}
                      className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg relative"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 h-8 w-8 p-0"
                        onClick={() => onToggleObservationFavorite(obs.id)}
                      >
                        <Heart size={16} className="fill-red-500 text-red-500" />
                      </Button>

                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm">{player.name}</span>
                        <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                        {obs.currentLevel && (
                          <div className="ml-auto">
                            <StarRating value={obs.currentLevel} readonly size={14} />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">
                        {obs.match || 'Observation libre'} • {obs.date.toLocaleDateString('fr-FR')}
                      </p>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded text-xs">
                          <div>{obs.scores.technique}</div>
                          <div className="text-zinc-500">Tech.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded text-xs">
                          <div>{obs.scores.physique}</div>
                          <div className="text-zinc-500">Phys.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded text-xs">
                          <div>{obs.scores.tactique}</div>
                          <div className="text-zinc-500">Tact.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded text-xs">
                          <div>{obs.scores.mental}</div>
                          <div className="text-zinc-500">Ment.</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Favorite Shortlists */}
          {favoriteShortlists.length > 0 && (
            <Card className="p-6">
              <h3 className="mb-4">Shortlists favorites</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteShortlists.map((shortlist) => {
                  const getStatusLabel = (status: Shortlist['status']) => {
                    switch (status) {
                      case 'en_cours': return 'En cours';
                      case 'terminee': return 'Terminée';
                      case 'abandonnee': return 'Abandonnée';
                    }
                  };

                  return (
                    <Card
                      key={shortlist.id}
                      className="p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors relative"
                      onClick={() => onShortlistSelect(shortlist.id)}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleShortlistFavorite(shortlist.id);
                        }}
                      >
                        <Heart size={16} className="fill-red-500 text-red-500" />
                      </Button>

                      <div className="mb-2">
                        <h4 className="text-sm truncate pr-8">{shortlist.name}</h4>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {getStatusLabel(shortlist.status)}
                        </Badge>
                      </div>
                      {shortlist.description && (
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-3 line-clamp-2">
                          {shortlist.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Users size={14} />
                        <span>{shortlist.playerIds.length} joueur{shortlist.playerIds.length > 1 ? 's' : ''}</span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
