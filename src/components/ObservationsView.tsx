import { useState } from 'react';
import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Search, Plus, Download, Edit, Star, Save, X } from 'lucide-react';
import { StarRating } from './StarRating';
import { PageHeader } from './PageHeader';

interface ObservationsViewProps {
  observations: Observation[];
  players: Player[];
  onAddObservation: () => void;
  onPlayerSelect: (playerId: string) => void;
  onUpdateObservation?: (observation: Observation) => void;
  onBack?: () => void;
}

export function ObservationsView({ 
  observations, 
  players, 
  onAddObservation, 
  onPlayerSelect,
  onUpdateObservation,
  onBack,
}: ObservationsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingObsId, setEditingObsId] = useState<string | null>(null);
  const [editedObs, setEditedObs] = useState<Observation | null>(null);

  const filteredObservations = observations.filter(obs => {
    const player = players.find(p => p.id === obs.playerId);
    if (!player) return false;
    
    const searchLower = searchTerm.toLowerCase();
    return player.name.toLowerCase().includes(searchLower) ||
           obs.match?.toLowerCase().includes(searchLower) ||
           obs.competition?.toLowerCase().includes(searchLower);
  });

  const getScorePercentage = (score: number) => {
    return (score / 20) * 100;
  };

  const getOverallRating = (obs: Observation) => {
    const avg = (obs.scores.technique + obs.scores.physique + obs.scores.tactique + obs.scores.mental) / 4;
    return (avg / 2).toFixed(1); // Convert to /10 scale
  };

  const handleEdit = (obs: Observation) => {
    setEditingObsId(obs.id);
    setEditedObs({ ...obs });
  };

  const handleSave = () => {
    if (editedObs && onUpdateObservation) {
      onUpdateObservation(editedObs);
      setEditingObsId(null);
      setEditedObs(null);
    }
  };

  const handleCancel = () => {
    setEditingObsId(null);
    setEditedObs(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Observations"
        subtitle="Consultez et ajoutez vos rapports d'observation"
        onBack={onBack}
        actions={
          <Button onClick={onAddObservation} style={{ backgroundColor: '#35AD4F' }} className="hover:opacity-90">
            <Plus size={20} className="mr-2" />
            Nouvelle observation
          </Button>
        }
      />

      {/* Search Bar */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <Input
            placeholder="Rechercher une observation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-0 bg-transparent focus-visible:ring-0"
          />
        </div>
      </Card>

      {/* Observations List */}
      <div className="space-y-4">
        {filteredObservations.map(obs => {
          const player = players.find(p => p.id === obs.playerId);
          if (!player) return null;
          
          const isEditing = editingObsId === obs.id && editedObs;
          const displayObs = isEditing ? editedObs : obs;
          const overallRating = getOverallRating(displayObs);

          return (
            <Card key={obs.id} className="p-6">
              {!isEditing ? (
                <>
                  {/* Player Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white cursor-pointer"
                        onClick={() => onPlayerSelect(player.id)}
                      >
                        {player.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 
                          className="text-lg cursor-pointer hover:text-[#00BB7F]"
                          onClick={() => onPlayerSelect(player.id)}
                        >
                          {player.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                          <span>📍 {obs.match || 'Observation libre'}</span>
                          <span>📅 {obs.date.toLocaleDateString('fr-FR')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[#00BB7F]">
                      <Star size={20} fill="currentColor" />
                      <span className="text-xl">{overallRating}</span>
                      <span className="text-sm text-zinc-500">/10</span>
                    </div>
                  </div>

                  {/* Scores Grid */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">Technique</div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all"
                          style={{ 
                            width: `${getScorePercentage(obs.scores.technique)}%`,
                            backgroundColor: '#35AD4F'
                          }}
                          title={`${obs.scores.technique}/20`}
                          aria-label={`Technique ${obs.scores.technique} sur 20`}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">Physique</div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all"
                          style={{ 
                            width: `${getScorePercentage(obs.scores.physique)}%`,
                            backgroundColor: '#35AD4F'
                          }}
                          title={`${obs.scores.physique}/20`}
                          aria-label={`Physique ${obs.scores.physique} sur 20`}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">Tactique</div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all"
                          style={{ 
                            width: `${getScorePercentage(obs.scores.tactique)}%`,
                            backgroundColor: '#35AD4F'
                          }}
                          title={`${obs.scores.tactique}/20`}
                          aria-label={`Tactique ${obs.scores.tactique} sur 20`}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">Mental</div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all"
                          style={{ 
                            width: `${getScorePercentage(obs.scores.mental)}%`,
                            backgroundColor: '#35AD4F'
                          }}
                          title={`${obs.scores.mental}/20`}
                          aria-label={`Mental ${obs.scores.mental} sur 20`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Strengths and Weaknesses */}
                  <div className="space-y-3 mb-6">
                    {obs.strengths && (
                      <div>
                        <div className="text-sm text-emerald-600 dark:text-emerald-400 mb-1">Points forts</div>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300">{obs.strengths}</p>
                      </div>
                    )}
                    {obs.weaknesses && (
                      <div>
                        <div className="text-sm text-orange-600 dark:text-orange-400 mb-1">Points à améliorer</div>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300">{obs.weaknesses}</p>
                      </div>
                    )}
                  </div>

                  {/* Additional Notes */}
                  {obs.generalComments && (
                    <div className="mb-6">
                      <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">Notes complémentaires</div>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">{obs.generalComments}</p>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <div className="text-sm text-zinc-500">
                      Observé par {obs.scoutName || 'Scout'}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download size={16} className="mr-2" />
                        Exporter PDF
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEdit(obs)}
                      >
                        <Edit size={16} className="mr-2" />
                        Modifier
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-lg">Modifier l'observation</h4>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={handleCancel}>
                        <X size={14} className="mr-1" />
                        Annuler
                      </Button>
                  <Button size="sm" onClick={handleSave} style={{ backgroundColor: '#35AD4F' }} className="text-white hover:opacity-90">
                        <Save size={14} className="mr-1" />
                        Sauvegarder
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Niveau actuel (étoiles)</Label>
                      <div className="mt-2">
                        <StarRating 
                          value={editedObs.currentLevel || 0} 
                          onChange={(value) => setEditedObs({ ...editedObs, currentLevel: value })}
                          size={24}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Scores</Label>
                    <div className="grid grid-cols-4 gap-3 mt-2">
                      <div>
                        <Label className="text-xs">Technique</Label>
                        <Input
                          type="number"
                          min="0"
                          max="20"
                          value={editedObs.scores.technique}
                          onChange={(e) => setEditedObs({
                            ...editedObs,
                            scores: { ...editedObs.scores, technique: parseInt(e.target.value) || 0 }
                          })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Physique</Label>
                        <Input
                          type="number"
                          min="0"
                          max="20"
                          value={editedObs.scores.physique}
                          onChange={(e) => setEditedObs({
                            ...editedObs,
                            scores: { ...editedObs.scores, physique: parseInt(e.target.value) || 0 }
                          })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Tactique</Label>
                        <Input
                          type="number"
                          min="0"
                          max="20"
                          value={editedObs.scores.tactique}
                          onChange={(e) => setEditedObs({
                            ...editedObs,
                            scores: { ...editedObs.scores, tactique: parseInt(e.target.value) || 0 }
                          })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Mental</Label>
                        <Input
                          type="number"
                          min="0"
                          max="20"
                          value={editedObs.scores.mental}
                          onChange={(e) => setEditedObs({
                            ...editedObs,
                            scores: { ...editedObs.scores, mental: parseInt(e.target.value) || 0 }
                          })}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Points forts</Label>
                    <Input
                      value={editedObs.strengths}
                      onChange={(e) => setEditedObs({ ...editedObs, strengths: e.target.value })}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Points à améliorer</Label>
                    <Input
                      value={editedObs.weaknesses}
                      onChange={(e) => setEditedObs({ ...editedObs, weaknesses: e.target.value })}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Notes complémentaires</Label>
                    <Input
                      value={editedObs.generalComments}
                      onChange={(e) => setEditedObs({ ...editedObs, generalComments: e.target.value })}
                      className="mt-2"
                    />
                  </div>
                </div>
              )}
            </Card>
          );
        })}

        {filteredObservations.length === 0 && (
          <Card className="p-12">
            <div className="text-center text-zinc-500">
              <p className="mb-2">Aucune observation trouvée</p>
              <p className="text-sm">Commencez par ajouter votre première observation</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
