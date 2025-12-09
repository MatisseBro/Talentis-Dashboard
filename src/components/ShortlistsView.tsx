import { useMemo, useState } from 'react';
import { Shortlist, Player } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Plus, Users, Heart, Pencil } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { PageHeader } from './PageHeader';
import { Checkbox } from './ui/checkbox';

interface ShortlistsViewProps {
  shortlists: Shortlist[];
  players: Player[];
  onShortlistSelect?: (shortlistId: string) => void;
  onToggleFavorite?: (shortlistId: string) => void;
  onAddShortlist?: (shortlist: Shortlist) => void;
  onUpdateShortlist?: (shortlist: Shortlist) => void;
  onBack?: () => void;
}

export function ShortlistsView({ shortlists, players, onShortlistSelect, onToggleFavorite, onAddShortlist, onUpdateShortlist, onBack }: ShortlistsViewProps) {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Shortlist | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPlayerIds, setSelectedPlayerIds] = useState<Set<string>>(new Set());

  const resetForm = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setSelectedPlayerIds(new Set());
  };

  const openCreate = () => {
    resetForm();
    setShowModal(true);
  };

  const openEdit = (shortlist: Shortlist) => {
    setEditing(shortlist);
    setName(shortlist.name);
    setDescription(shortlist.description || '');
    setSelectedPlayerIds(new Set(shortlist.playerIds));
    setShowModal(true);
  };

  const handleSave = () => {
    if (!name.trim()) return;
    const base: Shortlist = {
      id: editing?.id ?? Date.now().toString(),
      name,
      description: description || undefined,
      playerIds: Array.from(selectedPlayerIds),
      status: editing?.status ?? 'en_cours',
      createdAt: editing?.createdAt ?? new Date(),
      updatedAt: new Date(),
      isFavorite: editing?.isFavorite,
    };
    if (editing) onUpdateShortlist?.(base);
    else onAddShortlist?.(base);
    setShowModal(false);
    resetForm();
  };

  const playerOptions = useMemo(() => players.filter(p => !p.archived), [players]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shortlists"
        subtitle="Organisez vos joueurs par priorités"
        onBack={onBack}
        actions={
          <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={openCreate}>
            <Plus size={18} className="mr-2" />
            Nouvelle shortlist
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shortlists.map((shortlist) => (
          <Card 
            key={shortlist.id} 
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer relative group"
            onClick={() => onShortlistSelect?.(shortlist.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users size={20} className="text-zinc-600 dark:text-zinc-400" />
                <h3>{shortlist.name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite?.(shortlist.id);
                  }}
                  className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors"
                >
                  <Heart 
                    size={18} 
                    className={shortlist.isFavorite ? 'fill-red-500 text-red-500' : 'text-zinc-400'}
                  />
                </button>
                <Badge variant="secondary">
                  {shortlist.status === 'en_cours' ? 'En cours' : shortlist.status === 'terminee' ? 'Terminée' : 'Abandonnée'}
                </Badge>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEdit(shortlist);
                  }}
                >
                  <Pencil size={16} />
                </Button>
              </div>
            </div>
            
            {shortlist.description && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                {shortlist.description}
              </p>
            )}

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center justify-between">
                <span className="text-zinc-600 dark:text-zinc-400">
                  {shortlist.playerIds.length} joueur{shortlist.playerIds.length > 1 ? 's' : ''}
                </span>
                <span className="text-xs text-zinc-500">
                  Créée le {shortlist.createdAt.toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>

            {shortlist.playerIds.length > 0 && (
              <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-wrap gap-2">
                  {shortlist.playerIds.slice(0, 3).map(playerId => {
                    const player = players.find(p => p.id === playerId);
                    return player ? (
                      <Badge key={playerId} variant="outline" className="text-xs">
                        {player.name}
                      </Badge>
                    ) : null;
                  })}
                  {shortlist.playerIds.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{shortlist.playerIds.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {shortlists.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="text-emerald-600 dark:text-emerald-400" size={32} />
          </div>
          <h3 className="mb-2">Aucune shortlist</h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            Créez votre première shortlist pour organiser vos campagnes de recrutement
          </p>
          <Button 
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={openCreate}
          >
            <Plus size={20} className="mr-2" />
            Créer une shortlist
          </Button>
        </Card>
      )}

      <Dialog open={showModal} onOpenChange={(open) => { setShowModal(open); if (!open) resetForm(); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? 'Modifier la shortlist' : 'Créer une shortlist'}</DialogTitle>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Ajoutez ou mettez à jour vos listes de cibles
            </p>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label>Nom de la shortlist</Label>
              <Input
                placeholder="Ex: Attaquants prioritaires"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                placeholder="Détails, priorités, contexte..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Joueurs</Label>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto border border-zinc-200 dark:border-zinc-800 rounded p-2">
                {playerOptions.map(player => (
                  <label key={player.id} className="flex items-center gap-2 text-sm cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded px-2 py-1">
                    <Checkbox
                      checked={selectedPlayerIds.has(player.id)}
                      onCheckedChange={() => {
                        const next = new Set(selectedPlayerIds);
                        next.has(player.id) ? next.delete(player.id) : next.add(player.id);
                        setSelectedPlayerIds(next);
                      }}
                    />
                    <span>{player.name} • {player.position}</span>
                  </label>
                ))}
                {playerOptions.length === 0 && (
                  <div className="text-sm text-zinc-500 px-2 py-1">Aucun joueur disponible</div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => { setShowModal(false); resetForm(); }}>
                Annuler
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleSave}>
                {editing ? 'Mettre à jour' : 'Créer'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
