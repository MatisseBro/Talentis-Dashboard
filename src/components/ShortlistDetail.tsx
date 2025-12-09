import { Player, Shortlist, Observation } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Download, Edit, Trash2, UserPlus } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { useState, useEffect } from 'react';

interface ShortlistDetailProps {
  shortlist: Shortlist;
  players: Player[];
  observations: Observation[];
  onBack: () => void;
  onPlayerSelect: (playerId: string) => void;
}

export function ShortlistDetail({ shortlist, players, observations, onBack, onPlayerSelect }: ShortlistDetailProps) {
  const [isMobile, setIsMobile] = useState(false);
  const shortlistPlayers = players.filter(p => shortlist.playerIds.includes(p.id));

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getPlayerAvgScore = (playerId: string): number => {
    const playerObs = observations.filter(obs => obs.playerId === playerId);
    if (playerObs.length === 0) return 0;
    
    const totalScore = playerObs.reduce((acc, obs) => {
      return acc + (obs.scores.technique + obs.scores.physique + obs.scores.tactique + obs.scores.mental) / 4;
    }, 0);
    
    return Math.round((totalScore / playerObs.length) * 10) / 10;
  };

  const getStatusLabel = (status: Shortlist['status']) => {
    switch (status) {
      case 'en_cours': return 'En cours';
      case 'terminee': return 'Terminée';
      case 'abandonnee': return 'Abandonnée';
    }
  };

  const getStatusVariant = (status: Shortlist['status']) => {
    switch (status) {
      case 'en_cours': return 'default';
      case 'terminee': return 'secondary';
      case 'abandonnee': return 'outline';
    }
  };

  const getScoreColor = (avgScore: number) => {
    if (avgScore >= 15) return 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300';
    if (avgScore >= 12) return 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300';
    if (avgScore >= 10) return 'bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300';
    return 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
        <div className="flex gap-2">
          <Button variant="outline">
            <UserPlus size={20} className="mr-2" />
            Ajouter des joueurs
          </Button>
          <Button variant="outline">
            <Edit size={20} className="mr-2" />
            Modifier
          </Button>
          <Button variant="outline">
            <Download size={20} className="mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1>{shortlist.name}</h1>
              <Badge variant={getStatusVariant(shortlist.status)}>
                {getStatusLabel(shortlist.status)}
              </Badge>
            </div>
            {shortlist.description && (
              <p className="text-zinc-600 dark:text-zinc-400">
                {shortlist.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div>
            <span className="text-zinc-500">Créée le:</span>{' '}
            {shortlist.createdAt.toLocaleDateString('fr-FR')}
          </div>
          <div>
            <span className="text-zinc-500">Dernière mise à jour:</span>{' '}
            {shortlist.updatedAt.toLocaleDateString('fr-FR')}
          </div>
          <div>
            <span className="text-zinc-500">Joueurs:</span>{' '}
            {shortlistPlayers.length}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Joueurs de la shortlist</h3>
        
        {shortlistPlayers.length > 0 ? (
          <>
            {/* Version Desktop - Tableau */}
            {!isMobile && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800">
                      <th className="text-left py-3 px-4 w-12">
                        <Checkbox />
                      </th>
                      <th className="text-left py-3 px-4 w-16"></th>
                      <th className="text-left py-3 px-4">Nom</th>
                      <th className="text-left py-3 px-4">Club</th>
                      <th className="text-left py-3 px-4">Position</th>
                      <th className="text-left py-3 px-4">Âge</th>
                      <th className="text-left py-3 px-4">Note moyenne</th>
                      <th className="text-left py-3 px-4 w-24">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shortlistPlayers.map((player) => {
                      const avgScore = getPlayerAvgScore(player.id);
                      
                      return (
                        <tr 
                          key={player.id}
                          className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <Checkbox />
                          </td>
                          <td className="py-3 px-4" onClick={() => onPlayerSelect(player.id)}>
                            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs cursor-pointer">
                              {player.name.split(' ').map(n => n[0]).join('')}
                            </div>
                          </td>
                          <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                            <div>
                              <div>{player.name}</div>
                              <div className="text-xs text-zinc-500">{player.nationality}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                            {player.club}
                          </td>
                          <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                            <Badge variant="secondary" className="text-xs">
                              {player.position}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                            {player.age} ans
                          </td>
                          <td className="py-3 px-4 cursor-pointer" onClick={() => onPlayerSelect(player.id)}>
                            {avgScore > 0 ? (
                              <div className="flex items-center gap-2">
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getScoreColor(avgScore)}`}>
                                  <span>{avgScore}</span>
                                </div>
                                <span className="text-xs text-zinc-500">/20</span>
                              </div>
                            ) : (
                              <span className="text-xs text-zinc-400">Non évalué</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => alert('Retirer de la shortlist')}
                            >
                              <Trash2 size={16} className="text-red-600" />
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Version Mobile - Cartes */}
            {isMobile && (
              <div className="space-y-3">
                {shortlistPlayers.map((player) => {
                  const avgScore = getPlayerAvgScore(player.id);
                  
                  return (
                    <Card 
                      key={player.id}
                      className="p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                      onClick={() => onPlayerSelect(player.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs">
                            {player.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1 min-w-0">
                              <div className="truncate">{player.name}</div>
                              <div className="text-xs text-zinc-500">{player.nationality}</div>
                            </div>
                            {avgScore > 0 ? (
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xs ${getScoreColor(avgScore)}`}>
                                {avgScore}
                              </div>
                            ) : (
                              <div className="text-xs text-zinc-400 flex-shrink-0">N/A</div>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2 flex-wrap text-xs text-zinc-600 dark:text-zinc-400">
                            <span>{player.club}</span>
                            <span>•</span>
                            <Badge variant="secondary" className="text-xs">
                              {player.position}
                            </Badge>
                            <span>•</span>
                            <span>{player.age} ans</span>
                          </div>
                        </div>
                        
                        <div className="flex-shrink-0">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              alert('Retirer de la shortlist');
                            }}
                          >
                            <Trash2 size={16} className="text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 text-zinc-500">
            <p>Aucun joueur dans cette shortlist</p>
            <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700">
              <UserPlus size={20} className="mr-2" />
              Ajouter des joueurs
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
