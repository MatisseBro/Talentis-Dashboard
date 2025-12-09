import { useMemo, useState } from 'react';
import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Legend } from 'recharts';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface PlayerComparisonProps {
  players: Player[];
  observations: Observation[];
}

export function PlayerComparison({ players, observations }: PlayerComparisonProps) {
  const [selectedPlayer1, setSelectedPlayer1] = useState<string>('');
  const [selectedPlayer2, setSelectedPlayer2] = useState<string>('');
  const [search1, setSearch1] = useState('');
  const [search2, setSearch2] = useState('');

  const filteredPlayers1 = useMemo(
    () => players.filter(p => !p.archived && (p.id === selectedPlayer2 ? false : p.name.toLowerCase().includes(search1.toLowerCase()))),
    [players, search1, selectedPlayer2]
  );
  const filteredPlayers2 = useMemo(
    () => players.filter(p => !p.archived && (p.id === selectedPlayer1 ? false : p.name.toLowerCase().includes(search2.toLowerCase()))),
    [players, search2, selectedPlayer1]
  );

  const getPlayerAvgScores = (playerId: string) => {
    const playerObs = observations.filter(obs => obs.playerId === playerId);
    if (playerObs.length === 0) return null;

    return {
      technique: Math.round(playerObs.reduce((acc, obs) => acc + obs.scores.technique, 0) / playerObs.length),
      physique: Math.round(playerObs.reduce((acc, obs) => acc + obs.scores.physique, 0) / playerObs.length),
      tactique: Math.round(playerObs.reduce((acc, obs) => acc + obs.scores.tactique, 0) / playerObs.length),
      mental: Math.round(playerObs.reduce((acc, obs) => acc + obs.scores.mental, 0) / playerObs.length),
      potentiel: Math.round(playerObs.reduce((acc, obs) => acc + (obs.scores.potentiel ?? 0), 0) / playerObs.length),
    };
  };

  const getDetailedAvgScores = (playerId: string) => {
    const playerObs = observations.filter(obs => obs.playerId === playerId && obs.detailedScores);
    if (playerObs.length === 0) {
      // Return mock detailed scores based on general scores for demo
      const generalScores = getPlayerAvgScores(playerId);
      if (!generalScores) return null;
      
      return {
        // Technique
        dribbles: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 1)),
        finition: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 1)),
        passes: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 1)),
        controle: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 1)),
        visionJeu: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 1)),
        piedFaible: Math.max(0, generalScores.technique + Math.floor(Math.random() * 3 - 2)),
        // Physique
        vitesse: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        acceleration: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        endurance: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        puissance: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        detente: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        agilite: Math.max(0, generalScores.physique + Math.floor(Math.random() * 3 - 1)),
        // Mental
        concentration: Math.max(0, generalScores.mental + Math.floor(Math.random() * 3 - 1)),
        determination: Math.max(0, generalScores.mental + Math.floor(Math.random() * 3 - 1)),
        temperament: Math.max(0, generalScores.mental + Math.floor(Math.random() * 3 - 1)),
        leadership: Math.max(0, generalScores.mental + Math.floor(Math.random() * 3 - 1)),
        intelligence: Math.max(0, generalScores.mental + Math.floor(Math.random() * 3 - 1)),
        // Tactique
        positionnement: Math.max(0, generalScores.tactique + Math.floor(Math.random() * 3 - 1)),
        marquage: Math.max(0, generalScores.tactique + Math.floor(Math.random() * 3 - 1)),
        anticipation: Math.max(0, generalScores.tactique + Math.floor(Math.random() * 3 - 1)),
        pressing: Math.max(0, generalScores.tactique + Math.floor(Math.random() * 3 - 1)),
        jeuSansBallon: Math.max(0, generalScores.tactique + Math.floor(Math.random() * 3 - 1)),
      };
    }

    const avgDetailed: any = {};
    const keys = Object.keys(playerObs[0].detailedScores!);
    
    keys.forEach(key => {
      const values = playerObs
        .map(obs => obs.detailedScores?.[key as keyof typeof obs.detailedScores])
        .filter(v => v !== undefined) as number[];
      
      if (values.length > 0) {
        avgDetailed[key] = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
      }
    });

    return avgDetailed;
  };

  const player1 = players.find(p => p.id === selectedPlayer1);
  const player2 = players.find(p => p.id === selectedPlayer2);
  const scores1 = selectedPlayer1 ? getPlayerAvgScores(selectedPlayer1) : null;
  const scores2 = selectedPlayer2 ? getPlayerAvgScores(selectedPlayer2) : null;
  const detailedScores1 = selectedPlayer1 ? getDetailedAvgScores(selectedPlayer1) : null;
  const detailedScores2 = selectedPlayer2 ? getDetailedAvgScores(selectedPlayer2) : null;

  const radarData = scores1 && scores2 ? [
    {
      attribute: 'Technique',
      [player1?.name || 'Joueur 1']: scores1.technique,
      [player2?.name || 'Joueur 2']: scores2.technique,
      fullMark: 20,
    },
    {
      attribute: 'Physique',
      [player1?.name || 'Joueur 1']: scores1.physique,
      [player2?.name || 'Joueur 2']: scores2.physique,
      fullMark: 20,
    },
    {
      attribute: 'Tactique',
      [player1?.name || 'Joueur 1']: scores1.tactique,
      [player2?.name || 'Joueur 2']: scores2.tactique,
      fullMark: 20,
    },
    {
      attribute: 'Mental',
      [player1?.name || 'Joueur 1']: scores1.mental,
      [player2?.name || 'Joueur 2']: scores2.mental,
      fullMark: 20,
    },
    {
      attribute: 'Potentiel',
      [player1?.name || 'Joueur 1']: scores1.potentiel,
      [player2?.name || 'Joueur 2']: scores2.potentiel,
      fullMark: 20,
    },
  ] : null;

  const ComparisonIcon = ({ diff }: { diff: number }) => {
    if (diff > 0) return <ArrowUp size={16} className="text-emerald-600 dark:text-emerald-400" />;
    if (diff < 0) return <ArrowDown size={16} className="text-red-600 dark:text-red-400" />;
    return <Minus size={16} className="text-zinc-400" />;
  };

  const attributeCategories = {
    technique: [
      { key: 'dribbles', label: 'Dribbles' },
      { key: 'finition', label: 'Finition' },
      { key: 'passes', label: 'Passes' },
      { key: 'controle', label: 'Contrôle' },
      { key: 'visionJeu', label: 'Vision du jeu' },
      { key: 'piedFaible', label: 'Pied faible' },
    ],
    physique: [
      { key: 'vitesse', label: 'Vitesse' },
      { key: 'acceleration', label: 'Accélération' },
      { key: 'endurance', label: 'Endurance' },
      { key: 'puissance', label: 'Puissance' },
      { key: 'detente', label: 'Détente' },
      { key: 'agilite', label: 'Agilité' },
    ],
    mental: [
      { key: 'concentration', label: 'Concentration' },
      { key: 'determination', label: 'Détermination' },
      { key: 'temperament', label: 'Tempérament' },
      { key: 'leadership', label: 'Leadership' },
      { key: 'intelligence', label: 'Intelligence' },
    ],
    tactique: [
      { key: 'positionnement', label: 'Positionnement' },
      { key: 'marquage', label: 'Marquage' },
      { key: 'anticipation', label: 'Anticipation' },
      { key: 'pressing', label: 'Pressing' },
      { key: 'jeuSansBallon', label: 'Jeu sans ballon' },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Comparaison de joueurs</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Comparez les profils et performances de deux joueurs
        </p>
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Sélection des joueurs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2">Joueur 1</label>
            <Input
              value={search1}
              placeholder="Rechercher un joueur"
              onChange={(e) => setSearch1(e.target.value)}
              className="mb-2"
            />
            <div className="max-h-40 overflow-y-auto border border-zinc-200 dark:border-zinc-700 rounded-lg divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredPlayers1.map(player => (
                <button
                  key={player.id}
                  onClick={() => {
                    setSelectedPlayer1(player.id);
                    setSearch1(player.name);
                  }}
                  className={`w-full text-left px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 ${selectedPlayer1 === player.id ? 'bg-emerald-50 dark:bg-emerald-900/40' : ''}`}
                >
                  {player.name} - {player.position} ({player.club})
                </button>
              ))}
              {filteredPlayers1.length === 0 && (
                <div className="px-3 py-2 text-sm text-zinc-500">Aucun joueur</div>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2">Joueur 2</label>
            <Input
              value={search2}
              placeholder="Rechercher un joueur"
              onChange={(e) => setSearch2(e.target.value)}
              className="mb-2"
            />
            <div className="max-h-40 overflow-y-auto border border-zinc-200 dark:border-zinc-700 rounded-lg divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredPlayers2.map(player => (
                <button
                  key={player.id}
                  onClick={() => {
                    setSelectedPlayer2(player.id);
                    setSearch2(player.name);
                  }}
                  className={`w-full text-left px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 ${selectedPlayer2 === player.id ? 'bg-emerald-50 dark:bg-emerald-900/30' : ''}`}
                >
                  {player.name} - {player.position} ({player.club})
                </button>
              ))}
              {filteredPlayers2.length === 0 && (
                <div className="px-3 py-2 text-sm text-zinc-500">Aucun joueur</div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {player1 && player2 && scores1 && scores2 && detailedScores1 && detailedScores2 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl mb-4">
                  {player1.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3>{player1.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1">{player1.club}</p>
                <div className="flex gap-2 mt-3">
                  <Badge>{player1.position}</Badge>
                  <Badge variant="outline">{player1.age} ans</Badge>
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Nationalité</span>
                  <span>{player1.nationality}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Pied fort</span>
                  <span>{player1.preferredFoot}</span>
                </div>
                {player1.height && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Taille</span>
                    <span>{player1.height} cm</span>
                  </div>
                )}
                {player1.weight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Poids</span>
                    <span>{player1.weight} kg</span>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl mb-4">
                  {player2.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3>{player2.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mt-1">{player2.club}</p>
                <div className="flex gap-2 mt-3">
                  <Badge>{player2.position}</Badge>
                  <Badge variant="outline">{player2.age} ans</Badge>
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Nationalité</span>
                  <span>{player2.nationality}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">Pied fort</span>
                  <span>{player2.preferredFoot}</span>
                </div>
                {player2.height && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Taille</span>
                    <span>{player2.height} cm</span>
                  </div>
                )}
                {player2.weight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400">Poids</span>
                    <span>{player2.weight} kg</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="mb-6">Comparaison radar</h3>
            {radarData && (
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e4e4e7" />
                  <PolarAngleAxis dataKey="attribute" />
                  <Radar
                    name={player1.name}
                    dataKey={player1.name}
                    stroke="#35AD4F"
                    fill="#35AD4F"
                    fillOpacity={0.5}
                  />
                  <Radar
                    name={player2.name}
                    dataKey={player2.name}
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.5}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">Comparaison détaillée des attributs</h3>
            
            <div className="space-y-6">
              {/* Technique */}
              <div>
                <h4 className="text-sm text-emerald-600 dark:text-emerald-400 mb-3 pb-2 border-b border-emerald-200 dark:border-emerald-800">
                  Technique
                </h4>
                <div className="space-y-2">
                  {attributeCategories.technique.map(({ key, label }) => {
                    const val1 = detailedScores1[key] || 0;
                    const val2 = detailedScores2[key] || 0;
                    const diff = val1 - val2;
                    
                    return (
                      <div key={key} className="grid grid-cols-7 gap-4 items-center py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded px-2">
                        <div className="col-span-2 text-sm">{label}</div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val1 > val2 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val1 < val2 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val1}/20
                          </span>
                        </div>
                        <div className="text-center flex items-center justify-center gap-2">
                          <ComparisonIcon diff={diff} />
                          <span className={`text-sm ${
                            diff > 0 ? 'text-emerald-600 dark:text-emerald-400' :
                            diff < 0 ? 'text-red-600 dark:text-red-400' :
                            'text-zinc-500'
                          }`}>
                            {diff > 0 ? `+${diff}` : diff}
                          </span>
                        </div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val2 > val1 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val2 < val1 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val2}/20
                          </span>
                        </div>
                        <div className="col-span-2"></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Physique */}
              <div>
                <h4 className="text-sm text-emerald-600 dark:text-emerald-400 mb-3 pb-2 border-b border-emerald-200 dark:border-emerald-800">
                  Physique
                </h4>
                <div className="space-y-2">
                  {attributeCategories.physique.map(({ key, label }) => {
                    const val1 = detailedScores1[key] || 0;
                    const val2 = detailedScores2[key] || 0;
                    const diff = val1 - val2;
                    
                    return (
                      <div key={key} className="grid grid-cols-7 gap-4 items-center py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded px-2">
                        <div className="col-span-2 text-sm">{label}</div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val1 > val2 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val1 < val2 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val1}/20
                          </span>
                        </div>
                        <div className="text-center flex items-center justify-center gap-2">
                          <ComparisonIcon diff={diff} />
                          <span className={`text-sm ${
                            diff > 0 ? 'text-emerald-600 dark:text-emerald-400' :
                            diff < 0 ? 'text-red-600 dark:text-red-400' :
                            'text-zinc-500'
                          }`}>
                            {diff > 0 ? `+${diff}` : diff}
                          </span>
                        </div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val2 > val1 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val2 < val1 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val2}/20
                          </span>
                        </div>
                        <div className="col-span-2"></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mental */}
              <div>
                <h4 className="text-sm text-purple-600 dark:text-purple-400 mb-3 pb-2 border-b border-purple-200 dark:border-purple-800">
                  Mental
                </h4>
                <div className="space-y-2">
                  {attributeCategories.mental.map(({ key, label }) => {
                    const val1 = detailedScores1[key] || 0;
                    const val2 = detailedScores2[key] || 0;
                    const diff = val1 - val2;
                    
                    return (
                      <div key={key} className="grid grid-cols-7 gap-4 items-center py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded px-2">
                        <div className="col-span-2 text-sm">{label}</div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val1 > val2 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val1 < val2 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val1}/20
                          </span>
                        </div>
                        <div className="text-center flex items-center justify-center gap-2">
                          <ComparisonIcon diff={diff} />
                          <span className={`text-sm ${
                            diff > 0 ? 'text-emerald-600 dark:text-emerald-400' :
                            diff < 0 ? 'text-red-600 dark:text-red-400' :
                            'text-zinc-500'
                          }`}>
                            {diff > 0 ? `+${diff}` : diff}
                          </span>
                        </div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val2 > val1 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val2 < val1 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val2}/20
                          </span>
                        </div>
                        <div className="col-span-2"></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tactique */}
              <div>
                <h4 className="text-sm text-amber-600 dark:text-amber-400 mb-3 pb-2 border-b border-amber-200 dark:border-amber-800">
                  Tactique
                </h4>
                <div className="space-y-2">
                  {attributeCategories.tactique.map(({ key, label }) => {
                    const val1 = detailedScores1[key] || 0;
                    const val2 = detailedScores2[key] || 0;
                    const diff = val1 - val2;
                    
                    return (
                      <div key={key} className="grid grid-cols-7 gap-4 items-center py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded px-2">
                        <div className="col-span-2 text-sm">{label}</div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val1 > val2 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val1 < val2 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val1}/20
                          </span>
                        </div>
                        <div className="text-center flex items-center justify-center gap-2">
                          <ComparisonIcon diff={diff} />
                          <span className={`text-sm ${
                            diff > 0 ? 'text-emerald-600 dark:text-emerald-400' :
                            diff < 0 ? 'text-red-600 dark:text-red-400' :
                            'text-zinc-500'
                          }`}>
                            {diff > 0 ? `+${diff}` : diff}
                          </span>
                        </div>
                        <div className="text-center">
                          <span className={`inline-block px-3 py-1 rounded ${
                            val2 > val1 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300' :
                            val2 < val1 ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' :
                            'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {val2}/20
                          </span>
                        </div>
                        <div className="col-span-2"></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {(!player1 || !player2) && (
        <Card className="p-12 text-center">
          <p className="text-zinc-600 dark:text-zinc-400">
            Sélectionnez deux joueurs pour commencer la comparaison
          </p>
        </Card>
      )}
    </div>
  );
}
