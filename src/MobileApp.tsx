import { useState, useEffect } from 'react';
import { MobileNav } from './components/mobile/MobileNav';
import { MobileDashboard } from './components/mobile/MobileDashboard';
import { MobilePlayersList } from './components/mobile/MobilePlayersList';
import { MobilePlayerDetail } from './components/mobile/MobilePlayerDetail';
import { AddPlayerForm } from './components/AddPlayerForm';
import { ObservationForm } from './components/ObservationForm';
import { ObservationsView } from './components/ObservationsView';
import { ShortlistsView } from './components/ShortlistsView';
import { ShortlistDetail } from './components/ShortlistDetail';
import { SettingsView } from './components/SettingsView';
import { ViewMode, Player, Observation, Shortlist } from './types';
import { mockPlayers, mockObservations, mockShortlists } from './lib/mockData';
import { Menu } from 'lucide-react';

export default function MobileApp() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [selectedShortlistId, setSelectedShortlistId] = useState<string | null>(null);
  const [showObservationForm, setShowObservationForm] = useState(false);
  const [showAddPlayerForm, setShowAddPlayerForm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [players, setPlayers] = useState<Player[]>(mockPlayers);
  const [observations, setObservations] = useState<Observation[]>(mockObservations);
  const [shortlists, setShortlists] = useState<Shortlist[]>(mockShortlists);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleViewChange = (view: ViewMode | string) => {
    setCurrentView(view as ViewMode);
    setSelectedPlayerId(null);
    setSelectedShortlistId(null);
    setShowObservationForm(false);
    setShowAddPlayerForm(false);
  };

  const handlePlayerSelect = (playerId: string) => {
    setSelectedPlayerId(playerId);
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
      setSelectedPlayerId(null);
    }
  };

  const handleSavePlayer = (player: Player) => {
    setPlayers([...players, player]);
    setShowAddPlayerForm(false);
    handleViewChange('players');
  };

  const handleUpdateObservation = (updatedObservation: Observation) => {
    setObservations(observations.map(o => o.id === updatedObservation.id ? updatedObservation : o));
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
          <MobilePlayerDetail
            player={selectedPlayer}
            observations={observations}
            onBack={() => setSelectedPlayerId(null)}
            onAddObservation={handleAddObservation}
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
          <MobileDashboard
            players={players}
            observations={observations}
            shortlists={shortlists}
            onViewChange={handleViewChange}
          />
        );
      case 'players':
        return (
          <MobilePlayersList
            players={players}
            observations={observations}
            onPlayerSelect={handlePlayerSelect}
            onAddPlayer={handleAddPlayer}
          />
        );
      case 'observations':
        return (
          <ObservationsView 
            observations={observations} 
            players={players} 
            onAddObservation={handleAddObservation} 
            onPlayerSelect={handlePlayerSelect}
            onUpdateObservation={handleUpdateObservation}
          />
        );
      case 'shortlists':
        return <ShortlistsView shortlists={shortlists} players={players} onShortlistSelect={handleShortlistSelect} />;
      case 'settings':
        return <SettingsView darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />;
      default:
        return (
          <MobileDashboard
            players={players}
            observations={observations}
            shortlists={shortlists}
            onViewChange={handleViewChange}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
      <header className="sticky top-0 z-40 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Menu size={24} />
            <h1 className="text-xl text-emerald-600 dark:text-emerald-500">Talentis</h1>
          </div>
          <div className="text-sm text-zinc-500">
            {currentView === 'dashboard' && 'Tableau de bord'}
            {currentView === 'players' && 'Joueurs'}
            {currentView === 'observations' && 'Observations'}
            {currentView === 'shortlists' && 'Shortlists'}
            {currentView === 'settings' && 'Paramètres'}
          </div>
        </div>
      </header>

      <main className="p-4">
        {renderContent()}
      </main>

      <MobileNav currentView={currentView} onViewChange={handleViewChange} />
    </div>
  );
}
