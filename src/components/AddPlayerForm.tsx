import { useState } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { ArrowLeft, Save } from 'lucide-react';

interface AddPlayerFormProps {
  onBack: () => void;
  onSave: (player: any) => void;
}

export function AddPlayerForm({ onBack, onSave }: AddPlayerFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    position: '',
    club: '',
    nationality: '',
    preferredFoot: 'Droit' as 'Gauche' | 'Droit' | 'Les deux',
    height: '',
    weight: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPlayer = {
      id: Date.now().toString(),
      name: formData.name,
      age: parseInt(formData.age),
      position: formData.position,
      club: formData.club,
      nationality: formData.nationality,
      preferredFoot: formData.preferredFoot,
      height: formData.height ? parseInt(formData.height) : undefined,
      weight: formData.weight ? parseInt(formData.weight) : undefined,
      createdAt: new Date(),
      archived: false,
    };
    
    onSave(newPlayer);
  };

  const isFormValid = formData.name && formData.age && formData.position && formData.club && formData.nationality;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft size={20} className="mr-2" />
          Retour
        </Button>
      </div>

      <Card className="p-6">
        <h2 className="mb-6">Ajouter un nouveau joueur</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Nom complet *</Label>
              <Input
                id="name"
                placeholder="Ex: Lucas Dubois"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2"
                required
              />
            </div>

            <div>
              <Label htmlFor="age">Âge *</Label>
              <Input
                id="age"
                type="number"
                placeholder="Ex: 19"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="mt-2"
                min="10"
                max="50"
                required
              />
            </div>

            <div>
              <Label htmlFor="position">Position *</Label>
              <select
                id="position"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full mt-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900"
                required
              >
                <option value="">Sélectionner une position</option>
                <option value="Gardien">Gardien</option>
                <option value="Défenseur central">Défenseur central</option>
                <option value="Défenseur latéral gauche">Défenseur latéral gauche</option>
                <option value="Défenseur latéral droit">Défenseur latéral droit</option>
                <option value="Milieu défensif">Milieu défensif</option>
                <option value="Milieu central">Milieu central</option>
                <option value="Milieu offensif">Milieu offensif</option>
                <option value="Ailier gauche">Ailier gauche</option>
                <option value="Ailier droit">Ailier droit</option>
                <option value="Attaquant">Attaquant</option>
              </select>
            </div>

            <div>
              <Label htmlFor="club">Club *</Label>
              <Input
                id="club"
                placeholder="Ex: AS Monaco"
                value={formData.club}
                onChange={(e) => setFormData({ ...formData, club: e.target.value })}
                className="mt-2"
                required
              />
            </div>

            <div>
              <Label htmlFor="nationality">Nationalité *</Label>
              <Input
                id="nationality"
                placeholder="Ex: France"
                value={formData.nationality}
                onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                className="mt-2"
                required
              />
            </div>

            <div>
              <Label htmlFor="preferredFoot">Pied fort *</Label>
              <select
                id="preferredFoot"
                value={formData.preferredFoot}
                onChange={(e) => setFormData({ ...formData, preferredFoot: e.target.value as any })}
                className="w-full mt-2 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900"
                required
              >
                <option value="Droit">Droit</option>
                <option value="Gauche">Gauche</option>
                <option value="Les deux">Les deux</option>
              </select>
            </div>

            <div>
              <Label htmlFor="height">Taille (cm)</Label>
              <Input
                id="height"
                type="number"
                placeholder="Ex: 178"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="mt-2"
                min="140"
                max="220"
              />
            </div>

            <div>
              <Label htmlFor="weight">Poids (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="Ex: 72"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="mt-2"
                min="40"
                max="120"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="flex-1"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              disabled={!isFormValid}
            >
              <Save size={20} className="mr-2" />
              Enregistrer le joueur
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
