import { useState } from 'react';
import { ChatGroup, ChatMessage } from '../types';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Send, MoreVertical, Users, Search } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

interface ChatViewProps {
  groups: ChatGroup[];
}

export function ChatView({ groups }: ChatViewProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(
    groups.length > 0 ? groups[0].id : null
  );
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const selectedGroup = groups.find(g => g.id === selectedGroupId);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    // Frontend only - would normally send to backend
    console.log('Sending message:', newMessage);
    setNewMessage('');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Aujourd'hui";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hier';
    } else {
      return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Chat Groupe</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-1">
          Communiquez avec votre équipe de recrutement
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-250px)]">
        {/* Groups List */}
        <Card className="col-span-3 p-4 flex flex-col">
          <div className="mb-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {groups.map(group => {
              const isSelected = selectedGroupId === group.id;
              const lastMessage = group.lastMessage;

              return (
                <button
                  key={group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`w-full p-3 rounded-lg text-left transition-colors ${
                    isSelected 
                      ? 'bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800' 
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm">
                      <Users size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm truncate">{group.name}</h4>
                        {lastMessage && (
                          <span className="text-xs text-zinc-500">
                            {formatTime(lastMessage.timestamp)}
                          </span>
                        )}
                      </div>
                      {lastMessage && (
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                          {lastMessage.userName}: {lastMessage.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-500">
                    <Users size={12} />
                    {group.members.length} membres
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Chat Area */}
        {selectedGroup ? (
          <Card className="col-span-9 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-lg">{selectedGroup.name}</h3>
                <div className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <Users size={14} />
                  {selectedGroup.members.length} membres
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MoreVertical size={20} />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedGroup.messages.map((message, index) => {
                const prevMessage = index > 0 ? selectedGroup.messages[index - 1] : null;
                const showDate = !prevMessage || 
                  formatDate(message.timestamp) !== formatDate(prevMessage.timestamp);
                const isCurrentUser = message.userId === 'current-user'; // Mock

                return (
                  <div key={message.id}>
                    {showDate && (
                      <div className="flex items-center justify-center my-4">
                        <Badge variant="secondary" className="text-xs">
                          {formatDate(message.timestamp)}
                        </Badge>
                      </div>
                    )}
                    
                    <div className={`flex gap-3 ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white text-xs">
                          {getInitials(message.userName)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className={`flex-1 max-w-[70%] ${isCurrentUser ? 'items-end' : ''}`}>
                        {!isCurrentUser && (
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">
                            {message.userName}
                          </p>
                        )}
                        <div
                          className={`rounded-lg p-3 border ${
                            isCurrentUser
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 ml-auto'
                              : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1">
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex gap-2">
                <Input
                  placeholder="Écrivez votre message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  <Send size={20} />
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="col-span-9 flex items-center justify-center">
            <div className="text-center text-zinc-500">
              <Users size={48} className="mx-auto mb-4 opacity-50" />
              <p>Sélectionnez un groupe pour commencer</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
