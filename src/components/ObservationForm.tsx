import { useState } from 'react';
import { Player } from '../types';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { ArrowLeft, Save, Plus, Minus } from 'lucide-react';
import { StarRating } from './StarRating';

interface ObservationFormProps {
  players: Player[];
  onBack: () => void;
  onSave: (observation: any) => void;
  preselectedPlayerId?: string;
}

interface ScoreInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function ScoreInput({ label, value, onChange }: ScoreInputProps) {
  const handleIncrement = () => {
    if (value < 20) onChange(value + 1);
  };

  const handleDecrement = () => {
    if (value > 0) onChange(value - 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value) || 0;
    if (newValue >= 0 && newValue <= 20) {
      onChange(newValue);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 15) return 'text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700';
  if (score >= 12) return 'text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700';
    if (score >= 10) return 'text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-700';
    return 'text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700';
  };

  return (
    <div>
      <Label className="mb-3 block">{label}</Label>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={value <= 0}
          className="h-12 w-12 flex-shrink-0"
        >
          <Minus size={18} />
        </Button>
        
        <div className="flex-1 relative">
          <input
            type="number"
            value={value}
            onChange={handleInputChange}
            min="0"
            max="20"
            className={`w-full h-12 text-center text-2xl border-2 rounded-lg bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors ${getScoreColor(value)}`}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400">/20</span>
        </div>
        
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleIncrement}
          disabled={value >= 20}
          className="h-12 w-12 flex-shrink-0"
        >
          <Plus size={18} />
        </Button>
      </div>
    </div>
  );
}

export function ObservationForm({ players, onBack, onSave, preselectedPlayerId }: ObservationFormProps) {
  const [formData, setFormData] = useState({
    playerId: preselectedPlayerId || '',
    date: new Date().toISOString().split('T')[0],
    match: '',
    competition: '',
    location: '',
    technique: 10,
    physique: 10,
    tactique: 10,
    mental: 10,
    currentLevel: 3,
    strengths: '',
    weaknesses: '',
    generalComments: '',
  });

  const handleSubmit = (status: 'draft' | 'completed') => {
    const observation = {
      id: Date.now().toString(),
      playerId: formData.playerId,
      date: new Date(formData.date),
      match: formData.match,
      competition: formData.competition,
      location: formData.location,
      scores: {
        technique: formData.technique,
        physique: formData.physique,
        tactique: formData.tactique,
        mental: formData.mental,
      },
      currentLevel: formData.currentLevel,
      strengths: formData.strengths,
      weaknesses: formData.weaknesses,
      generalComments: formData.generalComments,
      status,
    };
    onSave(observation);
  };

  const selectedPlayer = players.find(p => p.id === formData.playerId);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft size={20} className="mr-2" />
          Retour
        </Button>
      </div>

      <Card className="p-6">
        <h2 className="mb-6">Nouvelle observation</h2>

        <div className="space-y-6">
          <div>
            <Label htmlFor="player">Joueur observé *</Label>
            <select
              id="player"
              value={formData.playerId}
              onChange={(e) => setFormData({ ...formData, playerId: e.target.value })}
              className="w-full mt-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900"
              required
            >
              <option value="">Sélectionner un joueur</option>
              {players.filter(p => !p.archived).map(player => (
                <option key={player.id} value={player.id}>
                  {player.name} - {player.position} ({player.club})
                </option>
              ))}
            </select>
            {selectedPlayer && (
              <div className="mt-2 p-3 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-sm">
                {selectedPlayer.name} • {selectedPlayer.age} ans • {selectedPlayer.position} • {selectedPlayer.club}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="match">Match</Label>
              <Input
                id="match"
                placeholder="Ex: PSG vs OM"
                value={formData.match}
                onChange={(e) => setFormData({ ...formData, match: e.target.value })}
                className="mt-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="competition">Compétition</Label>
              <Input
                id="competition"
                placeholder="Ex: Ligue 1"
                value={formData.competition}
                onChange={(e) => setFormData({ ...formData, competition: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="location">Lieu</Label>
              <Input
                id="location"
                placeholder="Ex: Parc des Princes"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-2"
              />
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <h3 className="mb-6">Évaluation technique</h3>
            <div className="space-y-6">
              <ScoreInput
                label="Technique"
                value={formData.technique}
                onChange={(value) => setFormData({ ...formData, technique: value })}
              />
              <ScoreInput
                label="Physique"
                value={formData.physique}
                onChange={(value) => setFormData({ ...formData, physique: value })}
              />
              <ScoreInput
                label="Tactique"
                value={formData.tactique}
                onChange={(value) => setFormData({ ...formData, tactique: value })}
              />
              <ScoreInput
                label="Mental"
                value={formData.mental}
                onChange={(value) => setFormData({ ...formData, mental: value })}
              />
              
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 mt-6">
                <Label className="mb-3 block">Niveau actuel</Label>
                <div className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                  <StarRating
                    value={formData.currentLevel}
                    onChange={(value) => setFormData({ ...formData, currentLevel: value })}
                    size={32}
                    showLabel
                  />
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  Évaluez le niveau global actuel du joueur (1 à 5 étoiles)
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <h3 className="mb-4">Analyse qualitative</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="strengths">Points forts</Label>
                <Textarea
                  id="strengths"
                  placeholder="Décrivez les points forts du joueur..."
                  value={formData.strengths}
                  onChange={(e) => setFormData({ ...formData, strengths: e.target.value })}
                  className="mt-2"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="weaknesses">Points faibles</Label>
                <Textarea
                  id="weaknesses"
                  placeholder="Décrivez les points à améliorer..."
                  value={formData.weaknesses}
                  onChange={(e) => setFormData({ ...formData, weaknesses: e.target.value })}
                  className="mt-2"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="comments">Commentaire général</Label>
                <Textarea
                  id="comments"
                  placeholder="Votre analyse globale de la performance..."
                  value={formData.generalComments}
                  onChange={(e) => setFormData({ ...formData, generalComments: e.target.value })}
                  className="mt-2"
                  rows={4}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => handleSubmit('draft')}
              className="flex-1"
              disabled={!formData.playerId}
            >
              Enregistrer en brouillon
            </Button>
            <Button
              onClick={() => handleSubmit('completed')}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              disabled={!formData.playerId}
            >
              <Save size={20} className="mr-2" />
              Enregistrer l'observation
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
