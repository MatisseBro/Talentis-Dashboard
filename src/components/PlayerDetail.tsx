import { useEffect, useMemo, useState } from 'react';
import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ArrowLeft, Plus, Download, Edit, Save, X, Heart, GitCompare, Crosshair, ListChecks } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { StarRating } from './StarRating';

interface PlayerDetailProps {
  player: Player;
  observations: Observation[];
  onBack: () => void;
  onAddObservation: () => void;
  onUpdatePlayer?: (player: Player) => void;
  onToggleFavorite?: (playerId: string) => void;
  onArchivePlayer?: (playerId: string) => void;
  onUpdateObservation?: (observation: Observation) => void;
  onCompare?: (playerId: string) => void;
}

const detailedFields = [
  { key: 'dribbles', label: 'Dribbles' },
  { key: 'finition', label: 'Finition' },
  { key: 'passes', label: 'Passes' },
  { key: 'controle', label: 'Controle' },
  { key: 'visionJeu', label: 'Vision du jeu' },
  { key: 'piedFaible', label: 'Pied faible' },
  { key: 'vitesse', label: 'Vitesse' },
  { key: 'acceleration', label: 'Acceleration' },
  { key: 'endurance', label: 'Endurance' },
  { key: 'puissance', label: 'Puissance' },
  { key: 'detente', label: 'Detente' },
  { key: 'agilite', label: 'Agilite' },
  { key: 'concentration', label: 'Concentration' },
  { key: 'determination', label: 'Determination' },
  { key: 'temperament', label: 'Temperament' },
  { key: 'leadership', label: 'Leadership' },
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'positionnement', label: 'Positionnement' },
  { key: 'marquage', label: 'Marquage' },
  { key: 'anticipation', label: 'Anticipation' },
  { key: 'pressing', label: 'Pressing' },
  { key: 'jeuSansBallon', label: 'Jeu sans ballon' },
];

const detailedGroups: Record<
  'Technique' | 'Physique' | 'Mental' | 'Tactique',
  { key: string; label: string }[]
> = {
  Technique: [
    { key: 'dribbles', label: 'Dribbles' },
    { key: 'finition', label: 'Finition' },
    { key: 'passes', label: 'Passes' },
    { key: 'controle', label: 'Controle' },
    { key: 'visionJeu', label: 'Vision du jeu' },
    { key: 'piedFaible', label: 'Pied faible' },
  ],
  Physique: [
    { key: 'vitesse', label: 'Vitesse' },
    { key: 'acceleration', label: 'Acceleration' },
    { key: 'endurance', label: 'Endurance' },
    { key: 'puissance', label: 'Puissance' },
    { key: 'detente', label: 'Detente' },
    { key: 'agilite', label: 'Agilite' },
  ],
  Mental: [
    { key: 'concentration', label: 'Concentration' },
    { key: 'determination', label: 'Determination' },
    { key: 'temperament', label: 'Temperament' },
    { key: 'leadership', label: 'Leadership' },
    { key: 'intelligence', label: 'Intelligence' },
  ],
  Tactique: [
    { key: 'positionnement', label: 'Positionnement' },
    { key: 'marquage', label: 'Marquage' },
    { key: 'anticipation', label: 'Anticipation' },
    { key: 'pressing', label: 'Pressing' },
    { key: 'jeuSansBallon', label: 'Jeu sans ballon' },
  ],
};

const buildDetailedScores = (obs?: Observation) => {
  const init: Record<string, number> = {};
  detailedFields.forEach(({ key }) => {
    const val = obs?.detailedScores?.[key as keyof Observation['detailedScores']] as number | undefined;
    if (typeof val === 'number') {
      init[key] = val;
    }
  });
  return init;
};

export function PlayerDetail({
  player,
  observations,
  onBack,
  onAddObservation,
  onUpdatePlayer,
  onToggleFavorite,
  onArchivePlayer,
  onUpdateObservation,
  onCompare,
}: PlayerDetailProps) {
  const [isEditingPlayer, setIsEditingPlayer] = useState(false);
  const [editedPlayer, setEditedPlayer] = useState<Player>(player);
  const [editingObsId, setEditingObsId] = useState<string | null>(null);
  const [editedObs, setEditedObs] = useState<Observation | null>(null);
  const [viewMode, setViewMode] = useState<'radar' | 'detailed'>('radar');
  const playerObservations = useMemo(
    () => observations.filter((obs) => obs.playerId === player.id),
    [observations, player.id]
  );
  const baseDetailedObs = playerObservations[0];
  const [detailedScores, setDetailedScores] = useState<Record<string, number>>(
    () => buildDetailedScores(baseDetailedObs)
  );
  const [isEditingDetailed, setIsEditingDetailed] = useState(false);

  useEffect(() => {
    setDetailedScores(buildDetailedScores(baseDetailedObs));
    setIsEditingDetailed(false);
  }, [baseDetailedObs]);

  useEffect(() => {
    setEditedPlayer(player);
  }, [player]);

  const avgScores = playerObservations.length > 0
    ? {
        technique: Math.round(
          playerObservations.reduce((acc, obs) => acc + obs.scores.technique, 0) /
            playerObservations.length
        ),
        physique: Math.round(
          playerObservations.reduce((acc, obs) => acc + obs.scores.physique, 0) /
            playerObservations.length
        ),
        tactique: Math.round(
          playerObservations.reduce((acc, obs) => acc + obs.scores.tactique, 0) /
            playerObservations.length
        ),
        mental: Math.round(
          playerObservations.reduce((acc, obs) => acc + obs.scores.mental, 0) /
            playerObservations.length
        ),
      }
    : { technique: 0, physique: 0, tactique: 0, mental: 0 };

  const avgStars = playerObservations.length > 0
    ? Math.round(
        playerObservations.reduce((acc, obs) => acc + (obs.currentLevel || 0), 0) /
          playerObservations.length
      )
    : 0;

  const radarData = [
    { attribute: 'Technique', value: avgScores.technique, fullMark: 20 },
    { attribute: 'Physique', value: avgScores.physique, fullMark: 20 },
    { attribute: 'Tactique', value: avgScores.tactique, fullMark: 20 },
    { attribute: 'Mental', value: avgScores.mental, fullMark: 20 },
  ];

  const handleSavePlayer = () => {
    onUpdatePlayer?.(editedPlayer);
    setIsEditingPlayer(false);
  };

  const handleEditObservation = (obs: Observation) => {
    setEditingObsId(obs.id);
    setEditedObs({ ...obs });
  };

  const handleSaveObservation = () => {
    if (editedObs) {
      onUpdateObservation?.(editedObs);
      setEditingObsId(null);
      setEditedObs(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft size={20} className="mr-2" />
          Retour
        </Button>
        <div className="flex gap-2 flex-wrap justify-end">
          {!isEditingPlayer ? (
            <>
              <Button variant="outline" onClick={() => onToggleFavorite?.(player.id)}>
                <Heart
                  size={20}
                  className={`mr-2 ${player.isFavorite ? 'fill-red-500 text-red-500' : ''}`}
                />
                {player.isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              </Button>
              <Button variant="outline" onClick={() => setIsEditingPlayer(true)}>
                <Edit size={20} className="mr-2" />
                Modifier
              </Button>
              <Button variant="outline">
                <Download size={20} className="mr-2" />
                Exporter
              </Button>
              <Button variant="outline">Joindre videos</Button>
              <Button variant="outline" onClick={() => onArchivePlayer?.(player.id)}>
                Archiver
              </Button>
              <Button onClick={onAddObservation} className="bg-emerald-600 hover:bg-emerald-700">
                <Plus size={20} className="mr-2" />
                Nouvelle observation
              </Button>
              <Button size="sm" variant="outline" onClick={() => onCompare?.(player.id)}>
                <GitCompare size={16} className="mr-2" />
                Comparer
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditingPlayer(false);
                  setEditedPlayer(player);
                }}
              >
                <X size={20} className="mr-2" />
                Annuler
              </Button>
              <Button onClick={handleSavePlayer} className="bg-emerald-600 hover:bg-emerald-700">
                <Save size={20} className="mr-2" />
                Enregistrer
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-1">
          {!isEditingPlayer ? (
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-4xl mb-4">
                {player.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <h2 className="text-center">{player.name}</h2>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">{player.club}</p>
              <div className="flex gap-2 mt-4 flex-wrap justify-center">
                <Badge>{player.position}</Badge>
                <Badge variant="outline">{player.age} ans</Badge>
              </div>
              <div className="mt-6 p-4 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 rounded-lg w-full">
                <div className="text-center text-xs text-zinc-600 dark:text-zinc-400 mb-2">Niveau actuel</div>
                <div className="flex justify-center">
                  <StarRating value={avgStars} readonly size={28} />
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-6 w-full">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Nationalite</span>
                  <span>{player.nationality}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Pied fort</span>
                  <span>{player.preferredFoot}</span>
                </div>
                {player.height && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Taille</span>
                    <span>{player.height} cm</span>
                  </div>
                )}
                {player.weight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Poids</span>
                    <span>{player.weight} kg</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Observations</span>
                  <span>{playerObservations.length}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>Nom complet</Label>
                <Input
                  value={editedPlayer.name}
                  onChange={(e) => setEditedPlayer({ ...editedPlayer, name: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Club</Label>
                <Input
                  value={editedPlayer.club}
                  onChange={(e) => setEditedPlayer({ ...editedPlayer, club: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label>Poste</Label>
                <Input
                  value={editedPlayer.position}
                  onChange={(e) => setEditedPlayer({ ...editedPlayer, position: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Age</Label>
                  <Input
                    type="number"
                    value={editedPlayer.age}
                    onChange={(e) =>
                      setEditedPlayer({ ...editedPlayer, age: parseInt(e.target.value, 10) || 0 })
                    }
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Nationalite</Label>
                  <Input
                    value={editedPlayer.nationality}
                    onChange={(e) => setEditedPlayer({ ...editedPlayer, nationality: e.target.value })}
                    className="mt-2"
                  />
                </div>
              </div>
              <div>
                <Label>Pied fort</Label>
                <select
                  value={editedPlayer.preferredFoot}
                  onChange={(e) =>
                    setEditedPlayer({ ...editedPlayer, preferredFoot: e.target.value as any })
                  }
                  className="w-full mt-2 px-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900"
                >
                  <option value="Gauche">Gauche</option>
                  <option value="Droit">Droit</option>
                  <option value="Les deux">Les deux</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Taille (cm)</Label>
                  <Input
                    type="number"
                    value={editedPlayer.height || ''}
                    onChange={(e) =>
                      setEditedPlayer({
                        ...editedPlayer,
                        height: parseInt(e.target.value, 10) || undefined,
                      })
                    }
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Poids (kg)</Label>
                  <Input
                    type="number"
                    value={editedPlayer.weight || ''}
                    onChange={(e) =>
                      setEditedPlayer({
                        ...editedPlayer,
                        weight: parseInt(e.target.value, 10) || undefined,
                      })
                    }
                    className="mt-2"
                  />
                </div>
              </div>
            </div>
          )}
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3>Performances</h3>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant={viewMode === 'radar' ? 'default' : 'outline'}
                onClick={() => setViewMode('radar')}
              >
                <Crosshair size={16} className="mr-2" />
                Radar
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'detailed' ? 'default' : 'outline'}
                onClick={() => setViewMode('detailed')}
              >
                <ListChecks size={16} className="mr-2" />
                Detaille
              </Button>
            </div>
          </div>

          {viewMode === 'radar' ? (
            <>
              {playerObservations.length > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e4e4e7" />
                    <PolarAngleAxis dataKey="attribute" className="text-sm" />
                    <Radar
                      name={player.name}
                      dataKey="value"
                      stroke="#35AD4F"
                      fill="#35AD4F"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[400px] flex items-center justify-center text-zinc-500">
                  Aucune observation disponible pour generer le radar
                </div>
              )}

              <div className="grid grid-cols-4 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">{avgScores.technique}/20</div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Technique</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">{avgScores.physique}/20</div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Physique</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">{avgScores.tactique}/20</div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Tactique</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">{avgScores.mental}/20</div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Mental</div>
                </div>
              </div>
            </>
          ) : (
            baseDetailedObs &&
            onUpdateObservation && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm text-emerald-600 dark:text-emerald-400">Notes detaillees</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Barre /20 par attribut - clique pour ajuster
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {isEditingDetailed ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setIsEditingDetailed(false);
                            setDetailedScores(buildDetailedScores(baseDetailedObs));
                          }}
                        >
                          <X size={14} className="mr-1" />
                          Annuler
                        </Button>
                        <Button
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700"
                          onClick={() => {
                            const updated: Observation = {
                              ...baseDetailedObs,
                              detailedScores: { ...(baseDetailedObs.detailedScores || {}), ...detailedScores },
                            };
                            onUpdateObservation(updated);
                            setIsEditingDetailed(false);
                          }}
                        >
                          <Save size={14} className="mr-1" />
                          Sauvegarder
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => setIsEditingDetailed(true)}>
                        Modifier
                      </Button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(detailedGroups).map(([group, fields]) => (
                    <div key={group} className="p-3 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                      <div className="flex items-center justify-between text-sm font-medium mb-3 text-emerald-700 dark:text-emerald-300">
                        <span>{group}</span>
                        <span className="text-xs text-zinc-600 dark:text-zinc-400">
                          {Math.round(
                            fields.reduce((acc, { key }) => {
                              const val =
                                detailedScores[key] ??
                                baseDetailedObs?.detailedScores?.[key as keyof Observation['detailedScores']] ??
                                0;
                              return acc + val;
                            }, 0) / fields.length
                          )}
                          /20
                        </span>
                      </div>
                      <div className="space-y-3">
                        {fields.map(({ key, label }) => {
                          const val =
                            detailedScores[key] ??
                            baseDetailedObs?.detailedScores?.[key as keyof Observation['detailedScores']] ??
                            0;
                          return (
                            <div key={key} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
                                <span className="text-emerald-600 dark:text-emerald-400">{val}/20</span>
                              </div>
                              {isEditingDetailed ? (
                                <Input
                                  type="number"
                                  min={0}
                                  max={20}
                                  value={val}
                                  onChange={(e) => {
                                    const num = Math.min(20, Math.max(0, parseInt(e.target.value, 10) || 0));
                                    setDetailedScores((prev) => ({ ...prev, [key]: num }));
                                  }}
                                />
                              ) : (
                                <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                                    style={{ width: `${(val / 20) * 100}%` }}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Historique des observations</h3>
        {playerObservations.length > 0 ? (
          <div className="space-y-4">
            {playerObservations.map((obs) => {
              const isEditingThis = editingObsId === obs.id && editedObs;
              const obsDate =
                obs.date instanceof Date
                  ? obs.date
                  : typeof obs.date === 'string'
                  ? new Date(obs.date)
                  : null;

              return (
                <div key={obs.id} className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                  {!isEditingThis ? (
                    <>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-sm">{obs.match || 'Observation libre'}</h4>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                            {obs.competition} {obs.location}{' '}
                            {obsDate ? obsDate.toLocaleDateString('fr-FR') : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {obs.currentLevel && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900 rounded">
                              <StarRating value={obs.currentLevel} readonly size={16} />
                            </div>
                          )}
                          <Badge variant={obs.status === 'completed' ? 'default' : 'secondary'}>
                            {obs.status === 'completed' ? 'Completee' : 'Brouillon'}
                          </Badge>
                          <Button size="sm" variant="ghost" onClick={() => handleEditObservation(obs)}>
                            <Edit size={14} />
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 mb-3">
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded">
                          <div className="text-sm">{obs.scores.technique}/20</div>
                          <div className="text-xs text-zinc-500">Tech.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded">
                          <div className="text-sm">{obs.scores.physique}/20</div>
                          <div className="text-xs text-zinc-500">Phys.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded">
                          <div className="text-sm">{obs.scores.tactique}/20</div>
                          <div className="text-xs text-zinc-500">Tact.</div>
                        </div>
                        <div className="text-center p-2 bg-white dark:bg-zinc-900 rounded">
                          <div className="text-sm">{obs.scores.mental}/20</div>
                          <div className="text-xs text-zinc-500">Ment.</div>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-emerald-600 dark:text-emerald-400">Points forts:</span>{' '}
                          {obs.strengths}
                        </div>
                        <div>
                          <span className="text-red-600 dark:text-red-400">Points faibles:</span>{' '}
                          {obs.weaknesses}
                        </div>
                        <div>
                          <span className="text-zinc-600 dark:text-zinc-400">Commentaire:</span>{' '}
                          {obs.generalComments}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm">Modifier l'observation</h4>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingObsId(null);
                              setEditedObs(null);
                            }}
                          >
                            <X size={14} className="mr-1" />
                            Annuler
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleSaveObservation}
                            className="bg-emerald-600 hover:bg-emerald-700"
                          >
                            <Save size={14} className="mr-1" />
                            Sauvegarder
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label>Niveau actuel (etoiles)</Label>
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
                              onChange={(e) =>
                                setEditedObs({
                                  ...editedObs,
                                  scores: {
                                    ...editedObs.scores,
                                    technique: parseInt(e.target.value, 10) || 0,
                                  },
                                })
                              }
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
                              onChange={(e) =>
                                setEditedObs({
                                  ...editedObs,
                                  scores: {
                                    ...editedObs.scores,
                                    physique: parseInt(e.target.value, 10) || 0,
                                  },
                                })
                              }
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
                              onChange={(e) =>
                                setEditedObs({
                                  ...editedObs,
                                  scores: {
                                    ...editedObs.scores,
                                    tactique: parseInt(e.target.value, 10) || 0,
                                  },
                                })
                              }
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
                              onChange={(e) =>
                                setEditedObs({
                                  ...editedObs,
                                  scores: {
                                    ...editedObs.scores,
                                    mental: parseInt(e.target.value, 10) || 0,
                                  },
                                })
                              }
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
                        <Label>Points faibles</Label>
                        <Input
                          value={editedObs.weaknesses}
                          onChange={(e) => setEditedObs({ ...editedObs, weaknesses: e.target.value })}
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label>Commentaire general</Label>
                        <Input
                          value={editedObs.generalComments}
                          onChange={(e) =>
                            setEditedObs({ ...editedObs, generalComments: e.target.value })
                          }
                          className="mt-2"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-zinc-500">Aucune observation pour ce joueur</div>
        )}
      </Card>
    </div>
  );
}
