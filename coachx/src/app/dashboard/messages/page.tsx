'use client';

import React, { useState } from 'react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Avatar, Badge } from '@/components/ui';
import {
  MessageSquare,
  Search,
  Send,
  Sparkles,
  Paperclip,
  CheckCheck,
  Zap,
  Phone,
  Video,
  MoreVertical,
  Clock,
  ThumbsUp
} from 'lucide-react';

interface ChatConversation {
  id: string;
  clientId: string;
  clientName: string;
  avatar: string;
  unreadCount: number;
  lastMessage: string;
  lastTime: string;
  isOnline: boolean;
  messages: Array<{
    id: string;
    sender: 'coach' | 'client';
    text: string;
    time: string;
  }>;
}

const INITIAL_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'conv-1',
    clientId: 'client-1',
    clientName: 'David Miller',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    unreadCount: 2,
    lastMessage: 'Hey Coach! Should I swap bench press for dumbbell press today?',
    lastTime: '10:42 AM',
    isOnline: true,
    messages: [
      { id: 'm-1', sender: 'client', text: 'Hey Coach Alex! Hope you are having a great week.', time: '10:30 AM' },
      { id: 'm-2', sender: 'coach', text: 'Hey David! Going great. Ready for today’s upper body hypertrophy session?', time: '10:35 AM' },
      { id: 'm-3', sender: 'client', text: 'Definitely! My right shoulder felt a tiny bit stiff yesterday though.', time: '10:40 AM' },
      { id: 'm-4', sender: 'client', text: 'Should I swap bench press for dumbbell press today?', time: '10:42 AM' },
    ],
  },
  {
    id: 'conv-2',
    clientId: 'client-2',
    clientName: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    unreadCount: 0,
    lastMessage: 'Logged my 15km run! Macro target was hit 100%.',
    lastTime: 'Yesterday',
    isOnline: false,
    messages: [
      { id: 'm-21', sender: 'coach', text: 'Hi Elena! How was the 15km outdoor run yesterday?', time: 'Yesterday 6:00 PM' },
      { id: 'm-22', sender: 'client', text: 'Logged my 15km run! Macro target was hit 100%. Feeling great!', time: 'Yesterday 6:15 PM' },
      { id: 'm-23', sender: 'coach', text: 'Awesome stamina! Keep up the electrolyte hydration.', time: 'Yesterday 6:30 PM' },
    ],
  },
  {
    id: 'conv-3',
    clientId: 'client-3',
    clientName: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    unreadCount: 0,
    lastMessage: 'Uploaded video of the 220kg deadlift for form check.',
    lastTime: 'Jul 29',
    isOnline: true,
    messages: [
      { id: 'm-31', sender: 'client', text: 'Uploaded video of the 220kg deadlift for form check.', time: 'Jul 29 4:15 PM' },
      { id: 'm-32', sender: 'coach', text: 'Reviewed it! Lockout speed was insane. Bar path stayed tight.', time: 'Jul 29 4:45 PM' },
    ],
  },
];

const FAST_REPLY_PRESETS = [
  "🔥 Great job on today's workout! Keep up the momentum.",
  "🥗 Don't forget to log your nutrition & macros today!",
  "💤 Checking in on your recovery & sleep quality today.",
  "💪 Let's adjust dumbbell load by +2.5kg for progressive overload.",
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState<ChatConversation[]>(INITIAL_CONVERSATIONS);
  const [selectedConvId, setSelectedConvId] = useState<string>('conv-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [inputText, setInputText] = useState('');

  const activeConv = conversations.find((c) => c.id === selectedConvId) || conversations[0];

  const filteredConversations = conversations.filter((c) =>
    c.clientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'coach' as const,
      text: text.trim(),
      time: 'Just now',
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === selectedConvId) {
          return {
            ...c,
            lastMessage: text.trim(),
            lastTime: 'Just now',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );

    setInputText('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <MessageSquare className="w-7 h-7 text-violet-400" />
            Client In-App Messenger
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time chat, fast reply triggers, and direct coach-to-client communication.
          </p>
        </div>

        <Badge variant="violet" className="self-start sm:self-auto py-1 px-3">
          <Zap className="w-3.5 h-3.5 mr-1" /> Live Socket Connected
        </Badge>
      </div>

      {/* MESSENGER INTERFACE CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[680px] bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* CLIENT LIST SIDEBAR (4 Cols) */}
        <div className="lg:col-span-4 border-r border-slate-800 flex flex-col h-full bg-slate-950/50">
          {/* Search Header */}
          <div className="p-4 border-b border-slate-800 space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search messages & clients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40">
            {filteredConversations.map((conv) => {
              const isSelected = conv.id === selectedConvId;

              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    setSelectedConvId(conv.id);
                    // Clear unread
                    setConversations((prev) =>
                      prev.map((c) => (c.id === conv.id ? { ...c, unreadCount: 0 } : c))
                    );
                  }}
                  className={`p-4 flex items-start gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-violet-950/30 border-l-4 border-violet-500'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Avatar src={conv.avatar} name={conv.clientName} size="md" />
                    {conv.isOnline && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-white truncate">{conv.clientName}</h4>
                      <span className="text-[10px] text-slate-500 shrink-0">{conv.lastTime}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 truncate leading-relaxed">
                      {conv.lastMessage}
                    </p>
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-violet-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CHAT BUBBLE STREAM (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col h-full bg-slate-900/40">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar src={activeConv.avatar} name={activeConv.clientName} size="md" />
                {activeConv.isOnline && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{activeConv.clientName}</h3>
                <p className="text-[11px] text-slate-400">
                  {activeConv.isOnline ? 'Active Now' : 'Offline'} • Client ID: {activeConv.clientId}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800">
                <Phone className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800">
                <Video className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeConv.messages.map((msg) => {
              const isCoach = msg.sender === 'coach';

              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2.5 ${isCoach ? 'justify-end' : 'justify-start'}`}
                >
                  {!isCoach && <Avatar src={activeConv.avatar} name={activeConv.clientName} size="sm" />}
                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                      isCoach
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-br-none shadow-lg shadow-violet-500/10'
                        : 'bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700/60'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`text-[10px] text-right ${
                        isCoach ? 'text-violet-200' : 'text-slate-400'
                      }`}
                    >
                      {msg.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FAST REPLY PRESET TRIGGERS */}
          <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800/60 overflow-x-auto flex items-center gap-2">
            <span className="text-[11px] font-bold text-violet-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Quick Replies:
            </span>
            {FAST_REPLY_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(preset)}
                className="px-3 py-1 rounded-full text-[11px] font-medium bg-slate-800/80 text-slate-300 hover:text-white hover:bg-violet-600/30 hover:border-violet-500/40 border border-slate-700 transition-all shrink-0 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-4 border-t border-slate-800 bg-slate-950 flex items-center gap-3"
          >
            <button type="button" className="p-2 text-slate-400 hover:text-white">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Type your message to client..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
            <Button type="submit" variant="primary" size="sm">
              <Send className="w-4 h-4" />
              <span>Send</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
