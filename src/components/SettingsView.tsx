import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Moon, Sun, Download, Upload, Database } from 'lucide-react';

interface SettingsViewProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function SettingsView({ darkMode, onToggleDarkMode }: SettingsViewProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1>Paramètres</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Gérez les préférences et la configuration de votre application
        </p>
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Apparence</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon size={20} /> : <Sun size={20} />}
            <div>
              <Label>Mode sombre</Label>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Basculer entre le thème clair et sombre
              </p>
            </div>
          </div>
          <Switch checked={darkMode} onCheckedChange={onToggleDarkMode} />
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Données et synchronisation</h3>
        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Exporter les données</Label>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
              Téléchargez toutes vos données (joueurs, observations, shortlists) au format JSON
            </p>
            <Button variant="outline">
              <Download size={20} className="mr-2" />
              Exporter les données
            </Button>
          </div>
          
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <Label className="mb-2 block">Importer des données</Label>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
              Importez des données depuis un fichier JSON
            </p>
            <Button variant="outline">
              <Upload size={20} className="mr-2" />
              Importer des données
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Compte et permissions</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <Label>Utilisateur</Label>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">scout@footscout.fr</p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
              Admin
            </Badge>
          </div>
          
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <Label className="mb-2 block">Rôle</Label>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
              Accès complet à toutes les fonctionnalités
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Mode hors ligne</h3>
        <div className="flex items-center justify-between">
          <div>
            <Label>Synchronisation automatique</Label>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Les données sont sauvegardées localement et synchronisées automatiquement
            </p>
          </div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Database size={20} />
            <span className="text-sm">Activé</span>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Conformité RGPD</h3>
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Talentis respecte votre vie privée et la protection de vos données personnelles.
          </p>
          <div className="flex gap-3">
            <Button variant="outline">Exporter mes données</Button>
            <Button variant="outline" className="text-red-600 hover:text-red-700">
              Supprimer mon compte
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800">
        <h3 className="mb-2 text-emerald-900 dark:text-emerald-100">💡 Connectez Supabase</h3>
        <p className="text-sm text-emerald-800 dark:text-emerald-200 mb-4">
          Activez la collaboration en temps réel, le stockage cloud sécurisé et la synchronisation multi-appareils en connectant votre base de données Supabase.
        </p>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          Configurer Supabase
        </Button>
      </Card>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${className}`}>
      {children}
    </span>
  );
}
