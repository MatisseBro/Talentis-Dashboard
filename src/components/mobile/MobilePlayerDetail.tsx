import { useState } from 'react';
import { Player, Observation } from '../../types';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ArrowLeft, Plus, BarChart3, Radar as RadarIcon } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { StarRating } from '../StarRating';

interface MobilePlayerDetailProps {
  player: Player;
  observations: Observation[];
  onBack: () => void;
  onAddObservation: () => void;
}

export function MobilePlayerDetail({ player, observations, onBack, onAddObservation }: MobilePlayerDetailProps) {
  const [viewMode, setViewMode] = useState<'radar' | 'detailed'>('radar');
  const playerObservations = observations.filter(obs => obs.playerId === player.id);
  
  const avgScores = playerObservations.length > 0
    ? {
        technique: Math.round(playerObservations.reduce((acc, obs) => acc + obs.scores.technique, 0) / playerObservations.length),
        physique: Math.round(playerObservations.reduce((acc, obs) => acc + obs.scores.physique, 0) / playerObservations.length),
        tactique: Math.round(playerObservations.reduce((acc, obs) => acc + obs.scores.tactique, 0) / playerObservations.length),
        mental: Math.round(playerObservations.reduce((acc, obs) => acc + obs.scores.mental, 0) / playerObservations.length),
      }
    : { technique: 0, physique: 0, tactique: 0, mental: 0 };

  // Calculate average star rating
  const avgStars = playerObservations.length > 0
    ? Math.round(playerObservations.reduce((acc, obs) => acc + (obs.currentLevel || 0), 0) / playerObservations.length)
    : 0;

  const radarData = [
    { attribute: 'Tech', value: avgScores.technique, fullMark: 20 },
    { attribute: 'Phys', value: avgScores.physique, fullMark: 20 },
    { attribute: 'Tact', value: avgScores.tactique, fullMark: 20 },
    { attribute: 'Ment', value: avgScores.mental, fullMark: 20 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h2 className="text-lg">Player Profile</h2>
      </div>

      <Card className="p-4">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl flex-shrink-0">
            {player.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg truncate">{player.name}</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{player.club}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge>{player.position}</Badge>
              <Badge variant="outline">{player.age} ans</Badge>
            </div>
          </div>
        </div>

        {/* Star Rating Display */}
        {avgStars > 0 && (
          <div className="mb-4 p-3 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 rounded-lg">
            <div className="text-center text-xs text-zinc-600 dark:text-zinc-400 mb-2">
              Niveau actuel
            </div>
            <div className="flex justify-center">
              <StarRating value={avgStars} readonly size={24} />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-600 dark:text-zinc-400">Nationality</span>
            <span>{player.nationality}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-600 dark:text-zinc-400">Foot</span>
            <span>{player.preferredFoot}</span>
          </div>
          {player.height && (
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Height</span>
              <span>{player.height} cm</span>
            </div>
          )}
          {player.weight && (
            <div className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Weight</span>
              <span>{player.weight} kg</span>
            </div>
          )}
          <div className="flex justify-between col-span-2">
            <span className="text-zinc-600 dark:text-zinc-400">Scouts</span>
            <span>{playerObservations.length}</span>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm">Performance</h3>
          <div className="flex gap-1">
            <Button
              size="sm"
              variant={viewMode === 'radar' ? 'default' : 'outline'}
              onClick={() => setViewMode('radar')}
              className="h-8 px-2"
            >
              <RadarIcon size={14} />
            </Button>
            <Button
              size="sm"
              variant={viewMode === 'detailed' ? 'default' : 'outline'}
              onClick={() => setViewMode('detailed')}
              className="h-8 px-2"
            >
              <BarChart3 size={14} />
            </Button>
          </div>
        </div>

        {viewMode === 'radar' ? (
          <>
            {playerObservations.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e4e4e7" />
                  <PolarAngleAxis dataKey="attribute" className="text-xs" />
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
              <div className="h-[250px] flex items-center justify-center text-zinc-500 text-sm">
                No data available
              </div>
            )}
            
            <div className="grid grid-cols-4 gap-2 mt-4">
              {[
                { label: 'Tech', value: avgScores.technique },
                { label: 'Phys', value: avgScores.physique },
                { label: 'Tact', value: avgScores.tactique },
                { label: 'Ment', value: avgScores.mental },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className="text-lg text-emerald-600 dark:text-emerald-400">{value}</div>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400">{label}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {[
              { label: 'Technique', value: avgScores.technique },
              { label: 'Physique', value: avgScores.physique },
              { label: 'Tactique', value: avgScores.tactique },
              { label: 'Mental', value: avgScores.mental },
            ].map(({ label, value }) => (
              <div key={label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{value}/20</span>
                </div>
                <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                    style={{ width: `${(value / 20) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Button onClick={onAddObservation} className="w-full bg-emerald-600 hover:bg-emerald-700">
        <Plus size={20} className="mr-2" />
        New Scout Report
      </Button>

      <Card className="p-4">
        <h3 className="text-sm mb-3">Scout History</h3>
        {playerObservations.length > 0 ? (
          <div className="space-y-3">
            {playerObservations.slice(0, 3).map((obs) => (
              <div key={obs.id} className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm truncate flex-1">{obs.match || 'Free scout'}</h4>
                  <Badge variant={obs.status === 'completed' ? 'default' : 'secondary'} className="text-xs ml-2">
                    {obs.status === 'completed' ? 'Done' : 'Draft'}
                  </Badge>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2">
                  {obs.date.toLocaleDateString('fr-FR')}
                </p>
                <div className="flex gap-2 mb-2">
                  {obs.currentLevel && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 dark:bg-amber-900 rounded">
                      <StarRating value={obs.currentLevel} readonly size={12} />
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  {[
                    { label: 'T', value: obs.scores.technique },
                    { label: 'P', value: obs.scores.physique },
                    { label: 'Tc', value: obs.scores.tactique },
                    { label: 'M', value: obs.scores.mental },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex-1 text-center p-1 bg-white dark:bg-zinc-900 rounded text-xs">
                      <div>{value}</div>
                      <div className="text-zinc-500">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-zinc-500 text-sm">
            No scout reports yet
          </div>
        )}
      </Card>
    </div>
  );
}
