import { Player, Observation } from '../types';
import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface StatisticsViewProps {
  players: Player[];
  observations: Observation[];
}

export function StatisticsView({ players, observations }: StatisticsViewProps) {
  // Position distribution
  const positionData = players.reduce((acc, player) => {
    acc[player.position] = (acc[player.position] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const positionChartData = Object.entries(positionData).map(([position, count]) => ({
    position,
    count,
  }));

  // Nationality distribution
  const nationalityData = players.reduce((acc, player) => {
    acc[player.nationality] = (acc[player.nationality] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const nationalityChartData = Object.entries(nationalityData).map(([nationality, count]) => ({
    name: nationality,
    value: count,
  }));

  // Age distribution
  const ageRanges = {
    '16-18': 0,
    '19-21': 0,
    '22-24': 0,
    '25+': 0,
  };

  players.forEach(player => {
    if (player.age <= 18) ageRanges['16-18']++;
    else if (player.age <= 21) ageRanges['19-21']++;
    else if (player.age <= 24) ageRanges['22-24']++;
    else ageRanges['25+']++;
  });

  const ageChartData = Object.entries(ageRanges).map(([range, count]) => ({
    range,
    count,
  }));

  // Average scores across all observations
  const avgScores = observations.length > 0 ? {
    technique: Math.round(observations.reduce((acc, obs) => acc + obs.scores.technique, 0) / observations.length),
    physique: Math.round(observations.reduce((acc, obs) => acc + obs.scores.physique, 0) / observations.length),
    tactique: Math.round(observations.reduce((acc, obs) => acc + obs.scores.tactique, 0) / observations.length),
    mental: Math.round(observations.reduce((acc, obs) => acc + obs.scores.mental, 0) / observations.length),
    potentiel: Math.round(observations.reduce((acc, obs) => acc + (obs.scores.potentiel ?? 0), 0) / observations.length),
  } : null;

  const avgScoresData = avgScores ? [
    { critere: 'Technique', score: avgScores.technique },
    { critere: 'Physique', score: avgScores.physique },
    { critere: 'Tactique', score: avgScores.tactique },
    { critere: 'Mental', score: avgScores.mental },
    { critere: 'Potentiel', score: avgScores.potentiel },
  ] : [];

  const COLORS = ['#35AD4F', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Top 5 players by average rating
  const playersWithAvgScores = players.map(player => {
    const playerObs = observations.filter(obs => obs.playerId === player.id);
    if (playerObs.length === 0) return { player, avgScore: 0 };
    
    const totalAvg = playerObs.reduce((acc, obs) => {
      const obsAvg = (obs.scores.technique + obs.scores.physique + obs.scores.tactique + obs.scores.mental) / 4;
      return acc + obsAvg;
    }, 0) / playerObs.length;
    
    return { player, avgScore: Math.round(totalAvg * 10) / 10 };
  });

  const top5Players = playersWithAvgScores
    .filter(p => p.avgScore > 0)
    .sort((a, b) => b.avgScore - a.avgScore)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1>Statistiques</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">
          Analyses et tendances de votre activité de scouting
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="mb-4">Répartition par poste</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={positionChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="position" className="text-xs" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#35AD4F" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Répartition par nationalité</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={nationalityChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {nationalityChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Répartition par âge</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ageChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4">Scores moyens par critère</h3>
          {avgScoresData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={avgScoresData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="critere" />
                <YAxis domain={[0, 20]} />
                <Tooltip />
                <Bar dataKey="score" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-zinc-500">
              Aucune donnée disponible
            </div>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="mb-4">Résumé statistique</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-3xl text-emerald-600 dark:text-emerald-400">{players.length}</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Joueurs au total</div>
          </div>
          <div>
            <div className="text-3xl text-emerald-600 dark:text-emerald-400">{observations.length}</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Observations réalisées</div>
          </div>
          <div>
            <div className="text-3xl text-emerald-600 dark:text-emerald-400">
              {players.length > 0 ? (observations.length / players.length).toFixed(1) : '0'}
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Observations / joueur</div>
          </div>
          <div>
            <div className="text-3xl text-emerald-600 dark:text-emerald-400">
              {Math.round(players.reduce((acc, p) => acc + p.age, 0) / players.length) || 0}
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Âge moyen</div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Top 5 joueurs les mieux notés</h3>
        {top5Players.length > 0 ? (
          <div className="space-y-3">
            {top5Players.map((item, index) => (
              <div key={item.player.id} className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{item.player.name}</div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.player.position} • {item.player.club}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl text-emerald-600 dark:text-emerald-400">{item.avgScore}/20</div>
                  <div className="text-xs text-zinc-500">Note moyenne</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-zinc-500">
            Aucune donnée disponible
          </div>
        )}
      </Card>
    </div>
  );
}
