export interface Player {
  id: string;
  name: string;
  age: number;
  position: string;
  club: string;
  nationality: string;
  preferredFoot: 'Gauche' | 'Droit' | 'Les deux';
  height?: number;
  weight?: number;
  photoUrl?: string;
  createdAt: Date;
  archived?: boolean;
  isFavorite?: boolean;
}

export interface DetailedScores {
  // Technique
  dribbles?: number;
  finition?: number;
  passes?: number;
  controle?: number;
  visionJeu?: number;
  piedFaible?: number;
  
  // Physique
  vitesse?: number;
  acceleration?: number;
  endurance?: number;
  puissance?: number;
  detente?: number;
  agilite?: number;
  
  // Mental
  concentration?: number;
  determination?: number;
  temperament?: number;
  leadership?: number;
  intelligence?: number;
  
  // Tactique
  positionnement?: number;
  marquage?: number;
  anticipation?: number;
  pressing?: number;
  jeuSansBallon?: number;
}

export interface Observation {
  id: string;
  playerId: string;
  date: Date;
  match?: string;
  competition?: string;
  location?: string;
  scores: {
    technique: number;
    physique: number;
    tactique: number;
    mental: number;
    potentiel?: number;
  };
  currentLevel?: number; // 1-5 stars
  detailedScores?: DetailedScores;
  strengths: string;
  weaknesses: string;
  generalComments: string;
  status: 'draft' | 'completed';
  isFavorite?: boolean;
  scoutName?: string;
  videoFiles?: { name: string; url: string; size: number }[];
  audioRecording?: { url: string; duration: number };
}

export interface Shortlist {
  id: string;
  name: string;
  description?: string;
  playerIds: string[];
  status: 'en_cours' | 'terminee' | 'abandonnee';
  createdAt: Date;
  updatedAt: Date;
  isFavorite?: boolean;
}

export type ViewMode = 'dashboard' | 'players' | 'observations' | 'shortlists' | 'comparison' | 'statistics' | 'settings' | 'favorites' | 'planning' | 'chat' | 'archive';

export interface Event {
  id: string;
  type: 'match' | 'tournament' | 'detection';
  title: string;
  date: Date;
  time: string;
  location: string;
  competition?: string;
  description?: string;
  playersToObserve: string[];
  status: 'a_venir' | 'termine';
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  avatar?: string;
}

export interface ChatGroup {
  id: string;
  name: string;
  members: string[];
  messages: ChatMessage[];
  lastMessage?: ChatMessage;
}
