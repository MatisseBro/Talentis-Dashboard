import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import MobileApp from './MobileApp';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PlayersList } from './components/PlayersList';
import { PlayerDetail } from './components/PlayerDetail';
import { ObservationForm } from './components/ObservationForm';
import { ObservationsView } from './components/ObservationsView';
import { PlayerComparison } from './components/PlayerComparison';
import { ShortlistsView } from './components/ShortlistsView';
import { ShortlistDetail } from './components/ShortlistDetail';
import { StatisticsView } from './components/StatisticsView';
import { SettingsView } from './components/SettingsView';
import { AddPlayerForm } from './components/AddPlayerForm';
import { FavoritesView } from './components/FavoritesView';
import { PlanningView } from './components/PlanningView';
import { ChatView } from './components/ChatView';
import { ArchiveView } from './components/ArchiveView';
import { ViewMode, Player, Observation, Shortlist, Event } from './types';
import { mockPlayers, mockObservations, mockShortlists, mockEvents, mockChatGroups } from './lib/mockData';

export default function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return <MobileApp />;
  }

  return <DesktopApp />;
}

function DesktopApp() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [selectedShortlistId, setSelectedShortlistId] = useState<string | null>(null);
  const [showObservationForm, setShowObservationForm] = useState(false);
  const [showAddPlayerForm, setShowAddPlayerForm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [viewHistory, setViewHistory] = useState<ViewMode[]>([]);

  const [players, setPlayers] = useState<Player[]>(mockPlayers);
  const [observations, setObservations] = useState<Observation[]>(mockObservations);
  const [shortlists, setShortlists] = useState<Shortlist[]>(mockShortlists);
  const [events, setEvents] = useState<Event[]>(mockEvents);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleViewChange = (view: ViewMode | string) => {
    setViewHistory(prev => (view === currentView ? prev : [...prev, currentView]));
    setCurrentView(view as ViewMode);
    setSelectedPlayerId(null);
    setSelectedShortlistId(null);
    setShowObservationForm(false);
    setShowAddPlayerForm(false);
  };

  const handleGoBack = () => {
    setViewHistory(prev => {
      if (!prev.length) return prev;
      const history = [...prev];
      const previous = history.pop() as ViewMode;
      setCurrentView(previous);
      setSelectedPlayerId(null);
      setSelectedShortlistId(null);
      setShowObservationForm(false);
      setShowAddPlayerForm(false);
      return history;
    });
  };

  const handlePlayerSelect = (playerId: string) => {
    setSelectedPlayerId(playerId);
    setCurrentView('players');
  };

  const handleShortlistSelect = (shortlistId: string) => {
    setSelectedShortlistId(shortlistId);
  };

  const handleAddObservation = () => {
    setShowObservationForm(true);
  };

  const handleAddPlayer = () => {
    setShowAddPlayerForm(true);
  };

  const handleSaveObservation = (observation: Observation) => {
    setObservations([...observations, observation]);
    setShowObservationForm(false);
    if (selectedPlayerId) {
      handleViewChange('players');
    }
  };

  const handleSavePlayer = (player: Player) => {
    setPlayers([...players, player]);
    setShowAddPlayerForm(false);
    handleViewChange('players');
  };

  const handleUpdatePlayer = (updatedPlayer: Player) => {
    setPlayers(players.map(p => p.id === updatedPlayer.id ? updatedPlayer : p));
  };

  const handleUpdateObservation = (updatedObservation: Observation) => {
    setObservations(observations.map(o => o.id === updatedObservation.id ? updatedObservation : o));
  };

  const handleTogglePlayerFavorite = (playerId: string) => {
    setPlayers(players.map(p => 
      p.id === playerId ? { ...p, isFavorite: !p.isFavorite } : p
    ));
  };

  const handleToggleObservationFavorite = (observationId: string) => {
    setObservations(observations.map(o => 
      o.id === observationId ? { ...o, isFavorite: !o.isFavorite } : o
    ));
  };

  const handleToggleShortlistFavorite = (shortlistId: string) => {
    setShortlists(shortlists.map(s => 
      s.id === shortlistId ? { ...s, isFavorite: !s.isFavorite } : s
    ));
  };

  const handleArchivePlayer = (playerId: string) => {
    setPlayers(players.map(p =>
      p.id === playerId ? { ...p, archived: !p.archived } : p
    ));
  };

  const handleAddShortlist = (shortlist: Shortlist) => {
    setShortlists([...shortlists, shortlist]);
  };

  const handleAddEvent = (event: Event) => {
    setEvents([...events, event]);
  };

  const handleUpdateEvent = (updated: Event) => {
    setEvents(events.map(e => e.id === updated.id ? updated : e));
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(e => e.id !== eventId));
  };

  const renderContent = () => {
    if (showObservationForm) {
      return (
        <ObservationForm
          players={players}
          onBack={() => setShowObservationForm(false)}
          onSave={handleSaveObservation}
          preselectedPlayerId={selectedPlayerId || undefined}
        />
      );
    }

    if (showAddPlayerForm) {
      return (
        <AddPlayerForm
          onBack={() => setShowAddPlayerForm(false)}
          onSave={handleSavePlayer}
        />
      );
    }

    if (currentView === 'players' && selectedPlayerId) {
      const selectedPlayer = players.find(p => p.id === selectedPlayerId);
      if (selectedPlayer) {
        return (
          <PlayerDetail
            player={selectedPlayer}
            observations={observations}
            onBack={() => setSelectedPlayerId(null)}
            onAddObservation={handleAddObservation}
            onUpdatePlayer={handleUpdatePlayer}
            onToggleFavorite={handleTogglePlayerFavorite}
            onUpdateObservation={handleUpdateObservation}
            onCompare={() => setCurrentView('comparison')}
          />
        );
      }
    }

    if (currentView === 'shortlists' && selectedShortlistId) {
      const selectedShortlist = shortlists.find(s => s.id === selectedShortlistId);
      if (selectedShortlist) {
        return (
          <ShortlistDetail
            shortlist={selectedShortlist}
            players={players}
            observations={observations}
            onBack={() => setSelectedShortlistId(null)}
            onPlayerSelect={handlePlayerSelect}
          />
        );
      }
    }

    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            players={players}
            observations={observations}
            shortlists={shortlists}
            onViewChange={handleViewChange}
            onPlayerSelect={handlePlayerSelect}
            events={events}
            onAddEvent={handleAddEvent}
          />
        );
      case 'players':
        return (
          <PlayersList
            players={players}
            observations={observations}
            onPlayerSelect={handlePlayerSelect}
            onAddPlayer={handleAddPlayer}
            onArchivePlayer={handleArchivePlayer}
          />
        );
      case 'observations':
        return (
          <ObservationsView 
            observations={observations} 
            players={players} 
            onPlayerSelect={handlePlayerSelect} 
            onAddObservation={handleAddObservation}
            onUpdateObservation={handleUpdateObservation}
          />
        );
      case 'shortlists':
        return (
          <ShortlistsView 
            shortlists={shortlists} 
            players={players} 
            onShortlistSelect={handleShortlistSelect}
            onToggleFavorite={handleToggleShortlistFavorite}
            onAddShortlist={handleAddShortlist}
            onUpdateShortlist={(updated) => setShortlists(shortlists.map(s => s.id === updated.id ? updated : s))}
          />
        );
      case 'planning':
        return (
          <PlanningView
            events={events}
            players={players}
            onAddEvent={handleAddEvent}
            onUpdateEvent={handleUpdateEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        );
      case 'comparison':
        return <PlayerComparison players={players} observations={observations} />;
      case 'favorites':
        return (
          <FavoritesView
            players={players}
            observations={observations}
            shortlists={shortlists}
            onPlayerSelect={handlePlayerSelect}
            onShortlistSelect={handleShortlistSelect}
            onTogglePlayerFavorite={handleTogglePlayerFavorite}
            onToggleObservationFavorite={handleToggleObservationFavorite}
            onToggleShortlistFavorite={handleToggleShortlistFavorite}
          />
        );
      case 'chat':
        return <ChatView groups={mockChatGroups} />;
      case 'archive':
        return (
          <ArchiveView
            players={players}
            observations={observations}
            onPlayerSelect={handlePlayerSelect}
            onUnarchivePlayer={handleArchivePlayer}
          />
        );
      case 'statistics':
        return <StatisticsView players={players} observations={observations} />;
      case 'settings':
        return <SettingsView darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />;
      default:
        return (
          <Dashboard
            players={players}
            observations={observations}
            shortlists={shortlists}
            onViewChange={handleViewChange}
            onPlayerSelect={handlePlayerSelect}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar currentView={currentView} onViewChange={handleViewChange} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {viewHistory.length > 0 && (
            <button
              className="mb-4 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-700 rounded px-2 py-1 transition-colors"
              onClick={handleGoBack}
            >
              <ArrowLeft size={16} />
              Retour
            </button>
          )}
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
