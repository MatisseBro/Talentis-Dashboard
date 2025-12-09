import { useState } from 'react';
import { Event, Player } from '../types';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar, CalendarPlus, Clock, MapPin, Pencil, Plus, Target, Trophy, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { PageHeader } from './PageHeader';

interface PlanningViewProps {
  events: Event[];
  players: Player[];
  onAddEvent?: (event: Event) => void;
  onDeleteEvent?: (eventId: string) => void;
  onUpdateEvent?: (event: Event) => void;
  onBack?: () => void;
}

export function PlanningView({ events, players, onAddEvent, onDeleteEvent, onUpdateEvent, onBack }: PlanningViewProps) {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<Event['type']>('match');
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    competition: '',
    description: '',
  });

  const resetForm = () => {
    setFormData({
      title: '',
      date: '',
      time: '',
      location: '',
      competition: '',
      description: '',
    });
    setEditingEventId(null);
  };

  const openFormForType = (type: Event['type']) => {
    setSelectedEventType(type);
    resetForm();
    setShowAddModal(true);
  };

  const handleCreateOrUpdateEvent = () => {
    if (!formData.title || !formData.date || !formData.time || !formData.location) {
      return;
    }

    const baseEvent: Event = {
      id: editingEventId || `event-${Date.now()}`,
      type: selectedEventType,
      title: formData.title,
      date: new Date(formData.date),
      time: formData.time,
      location: formData.location,
      competition: formData.competition || undefined,
      description: formData.description || undefined,
      playersToObserve: [],
      status: 'a_venir',
    };

    if (editingEventId) {
      onUpdateEvent?.(baseEvent);
    } else {
      onAddEvent?.(baseEvent);
    }
    resetForm();
    setShowAddModal(false);
  };

  // Calendar view - simple month grid with badges
  const renderCalendarView = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const monthName = new Date(currentYear, currentMonth).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    const dayNames = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

    // Adjust for Monday start
    const adjustedStartDay = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
    const eventsByDay = events.reduce<Record<number, Event[]>>((acc, event) => {
      if (event.date.getMonth() === currentMonth && event.date.getFullYear() === currentYear) {
        const day = event.date.getDate();
        acc[day] = acc[day] ? [...acc[day], event] : [event];
      }
      return acc;
    }, {});

    const days = [];
    for (let i = 0; i < adjustedStartDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-zinc-200 dark:border-zinc-800 rounded-lg" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === today.getDate() && currentMonth === today.getMonth();
      const dayEvents = eventsByDay[day] || [];
      days.push(
        <div
          key={day}
          className={`h-24 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors ${
            isToday ? 'bg-emerald-600 text-white border-emerald-600' : ''
          }`}
        >
          <div className={isToday ? 'text-white' : ''}>{day}</div>
          <div className="space-y-1 mt-2 overflow-y-auto max-h-14">
            {dayEvents.map((ev) => (
              <Badge key={ev.id} variant="secondary" className="w-full justify-between">
                <span className="truncate">{ev.title}</span>
                <span className="text-[10px] uppercase tracking-wide">
                  {ev.type === 'match' ? 'Match' : ev.type === 'tournament' ? 'Tournoi' : 'Detection'}
                </span>
              </Badge>
            ))}
          </div>
        </div>
      );
    }

    return (
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="capitalize">{monthName}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Evenements planifies ce mois-ci</p>
        </div>
        <div className="grid grid-cols-7 gap-2 mb-2">
          {dayNames.map((day) => (
            <div key={day} className="text-center text-sm text-zinc-600 dark:text-zinc-400 pb-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">{days}</div>
      </Card>
    );
  };

  const renderListView = () => {
    const upcomingEvents = events
      .filter((e) => e.status === 'a_venir')
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    return (
      <div className="space-y-4">
        <h3>Evenements a venir</h3>
        {upcomingEvents.map((event) => {
          const playersToObserve = players.filter((p) => event.playersToObserve.includes(p.id));

          return (
            <Card key={event.id} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h4>{event.title}</h4>
                    <Badge className="bg-emerald-600 hover:bg-emerald-700">
                      {event.status === 'a_venir' ? 'A venir' : 'Termine'}
                    </Badge>
                    <Badge variant="outline">
                      {event.type === 'match' ? 'Match' : event.type === 'tournament' ? 'Tournoi' : 'Detection'}
                    </Badge>
                  </div>
                  {event.competition && <Badge variant="outline" className="mb-3">{event.competition}</Badge>}
                  {event.description && <p className="text-sm text-zinc-600 dark:text-zinc-400">{event.description}</p>}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingEventId(event.id);
                      setSelectedEventType(event.type);
                      setFormData({
                        title: event.title,
                        date: event.date.toISOString().slice(0, 10),
                        time: event.time,
                        location: event.location,
                        competition: event.competition || '',
                        description: event.description || '',
                      });
                      setShowAddModal(true);
                    }}
                  >
                    <Pencil size={16} className="mr-1" />
                    Modifier
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700" size="sm">
                    Creer observation
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => onDeleteEvent?.(event.id)}>
                    Supprimer
                  </Button>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Calendar size={16} />
                  {event.date.toLocaleDateString('fr-FR')}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Clock size={16} />
                  {event.time}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <MapPin size={16} />
                  {event.location}
                </div>
              </div>

              {playersToObserve.length > 0 && (
                <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Users size={16} className="text-zinc-600 dark:text-zinc-400" />
                    <span className="text-sm">Joueurs a observer</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {playersToObserve.map((player) => (
                      <Badge key={player.id} variant="secondary">
                        {player.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })}

        {upcomingEvents.length === 0 && (
          <Card className="p-12">
            <div className="text-center text-zinc-500">Aucun evenement planifie</div>
          </Card>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Planning"
        subtitle="Gerez votre calendrier de matchs, tournois et detections"
        onBack={onBack}
        actions={
          <div className="flex gap-2">
            <Button
              variant={selectedEventType === 'match' ? 'default' : 'outline'}
              onClick={() => setSelectedEventType('match')}
            >
              <Plus size={18} className="mr-2" />
              Match
            </Button>
            <Button
              variant={selectedEventType === 'tournament' ? 'default' : 'outline'}
              onClick={() => setSelectedEventType('tournament')}
            >
              <Trophy size={18} className="mr-2" />
              Tournoi
            </Button>
            <Button
              variant={selectedEventType === 'detection' ? 'default' : 'outline'}
              onClick={() => setSelectedEventType('detection')}
            >
              <Target size={18} className="mr-2" />
              Detection
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => openFormForType(selectedEventType)}>
              <CalendarPlus size={20} className="mr-2" />
              Ajouter
            </Button>
          </div>
        }
      />

      <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800">
        <button
          className={`px-4 py-2 text-sm transition-colors ${
            viewMode === 'calendar' ? 'border-b-2 border-zinc-900 dark:border-zinc-100' : 'text-zinc-600 dark:text-zinc-400'
          }`}
          onClick={() => setViewMode('calendar')}
        >
          Vue calendrier
        </button>
        <button
          className={`px-4 py-2 text-sm transition-colors ${
            viewMode === 'list' ? 'border-b-2 border-zinc-900 dark:border-zinc-100' : 'text-zinc-600 dark:text-zinc-400'
          }`}
          onClick={() => setViewMode('list')}
        >
          Vue liste
        </button>
      </div>

      {viewMode === 'calendar' ? renderCalendarView() : renderListView()}

      <Dialog
        open={showAddModal}
        onOpenChange={(open) => {
          setShowAddModal(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingEventId ? 'Modifier un evenement' : 'Ajouter un evenement'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Type d'evenement</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  type="button"
                  variant={selectedEventType === 'match' ? 'default' : 'outline'}
                  onClick={() => setSelectedEventType('match')}
                  className="flex-1"
                >
                  <CalendarPlus size={16} className="mr-2" />
                  Match
                </Button>
                <Button
                  type="button"
                  variant={selectedEventType === 'tournament' ? 'default' : 'outline'}
                  onClick={() => setSelectedEventType('tournament')}
                  className="flex-1"
                >
                  <Trophy size={16} className="mr-2" />
                  Tournoi
                </Button>
                <Button
                  type="button"
                  variant={selectedEventType === 'detection' ? 'default' : 'outline'}
                  onClick={() => setSelectedEventType('detection')}
                  className="flex-1"
                >
                  <Target size={16} className="mr-2" />
                  Detection
                </Button>
              </div>
            </div>

            <div>
              <Label>Titre</Label>
              <Input
                className="mt-2"
                placeholder="Ex: FC Nantes vs Lille OSC"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Input
                  type="date"
                  className="mt-2"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <Label>Heure</Label>
                <Input
                  type="time"
                  className="mt-2"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label>Lieu</Label>
              <Input
                className="mt-2"
                placeholder="Ex: Stade de la Beaujoire"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            <div>
              <Label>Competition</Label>
              <Input
                className="mt-2"
                placeholder="Ex: Ligue 1"
                value={formData.competition}
                onChange={(e) => setFormData({ ...formData, competition: e.target.value })}
              />
            </div>

            <div>
              <Label>Description / points d'observation</Label>
              <Textarea
                className="mt-2"
                placeholder="Quoi observer, contexte du match..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
              >
                Annuler
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleCreateOrUpdateEvent}>
                {editingEventId ? 'Mettre a jour' : "Creer l'evenement"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
