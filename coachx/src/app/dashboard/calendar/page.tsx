'use client';

import React, { useState } from 'react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Badge, Input } from '@/components/ui';
import { CalendarEvent, EventType } from '@/types';
import {
  Calendar as CalendarIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  MapPin,
  X,
  CheckCircle2,
  Filter,
  Video,
  AlertCircle
} from 'lucide-react';

const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'evt-1',
    coach_id: 'coach-1',
    client_id: 'client-1',
    title: '1-on-1 Upper Body Session — David Miller',
    description: 'Focus on bench technique & neutral dumbbell presses.',
    event_type: 'session',
    start_time: '2026-07-31T16:00:00Z',
    end_time: '2026-07-31T17:00:00Z',
    is_recurring: false,
    recurrence_rule: null,
    color: '#7C3AED',
    location: 'Gym Floor A / Zoom',
    created_at: '2026-07-28T10:00:00Z',
    updated_at: '2026-07-28T10:00:00Z',
  },
  {
    id: 'evt-2',
    coach_id: 'coach-1',
    client_id: 'client-2',
    title: 'Weekly Nutrition Consultation — Elena Rostova',
    description: 'Review marathon carb cycling and post-workout recovery.',
    event_type: 'appointment',
    start_time: '2026-07-31T18:30:00Z',
    end_time: '2026-07-31T19:00:00Z',
    is_recurring: true,
    recurrence_rule: 'FREQ=WEEKLY',
    color: '#10B981',
    location: 'CoachX Video Call',
    created_at: '2026-07-25T10:00:00Z',
    updated_at: '2026-07-25T10:00:00Z',
  },
  {
    id: 'evt-3',
    coach_id: 'coach-1',
    client_id: 'client-3',
    title: 'Deadlift PR Check & Video Form Analysis',
    description: 'Review camera recording of 220kg deadlift lockout.',
    event_type: 'session',
    start_time: '2026-08-01T10:00:00Z',
    end_time: '2026-08-01T11:00:00Z',
    is_recurring: false,
    recurrence_rule: null,
    color: '#7C3AED',
    location: 'Powerlifting Rack 2',
    created_at: '2026-07-29T10:00:00Z',
    updated_at: '2026-07-29T10:00:00Z',
  },
  {
    id: 'evt-4',
    coach_id: 'coach-1',
    client_id: null,
    title: 'Team Content Strategy & Video Filming',
    description: 'Record 5 YouTube Shorts on shoulder health.',
    event_type: 'other',
    start_time: '2026-08-02T14:00:00Z',
    end_time: '2026-08-02T16:00:00Z',
    is_recurring: false,
    recurrence_rule: null,
    color: '#F43F5E',
    location: 'Apex Studio',
    created_at: '2026-07-29T10:00:00Z',
    updated_at: '2026-07-29T10:00:00Z',
  },
  {
    id: 'evt-5',
    coach_id: 'coach-1',
    client_id: null,
    title: 'Quarterly Business Review & Financials',
    description: 'Review monthly recurring revenue and subscription churn.',
    event_type: 'reminder',
    start_time: '2026-08-03T09:00:00Z',
    end_time: '2026-08-03T10:00:00Z',
    is_recurring: false,
    recurrence_rule: null,
    color: '#F59E0B',
    location: 'Office',
    created_at: '2026-07-29T10:00:00Z',
    updated_at: '2026-07-29T10:00:00Z',
  },
];

export default function CalendarPage() {
  const { clients } = useDemoStore();

  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [typeFilter, setTypeFilter] = useState<'all' | EventType>('all');
  const [showSchedulerModal, setShowSchedulerModal] = useState(false);

  // Form fields for new event session
  const [evtTitle, setEvtTitle] = useState('');
  const [evtClient, setEvtClient] = useState('');
  const [evtType, setEvtType] = useState<EventType>('session');
  const [evtDate, setEvtDate] = useState('2026-08-01');
  const [evtStartTime, setEvtStartTime] = useState('14:00');
  const [evtDuration, setEvtDuration] = useState('60');
  const [evtLocation, setEvtLocation] = useState('CoachX Video Room');
  const [evtNotes, setEvtNotes] = useState('');

  const filteredEvents = events.filter(
    (e) => typeFilter === 'all' || e.event_type === typeFilter
  );

  const getEventTypeBadge = (type: EventType) => {
    switch (type) {
      case 'session':
        return <Badge variant="violet">1-on-1 Session</Badge>;
      case 'appointment':
        return <Badge variant="emerald">Appointment</Badge>;
      case 'reminder':
        return <Badge variant="amber">Reminder</Badge>;
      case 'other':
        return <Badge variant="rose">Other</Badge>;
    }
  };

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle) return;

    const startIso = `${evtDate}T${evtStartTime}:00Z`;
    const durMinutes = parseInt(evtDuration) || 60;

    const newEvt: CalendarEvent = {
      id: `evt-${Date.now()}`,
      coach_id: 'coach-1',
      client_id: evtClient || null,
      title: evtTitle,
      description: evtNotes || null,
      event_type: evtType,
      start_time: startIso,
      end_time: startIso,
      is_recurring: false,
      recurrence_rule: null,
      color:
        evtType === 'session'
          ? '#7C3AED'
          : evtType === 'appointment'
          ? '#10B981'
          : evtType === 'reminder'
          ? '#F59E0B'
          : '#F43F5E',
      location: evtLocation || 'Video Call',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setEvents([newEvt, ...events]);
    setShowSchedulerModal(false);
    setEvtTitle('');
    setEvtNotes('');
  };

  // Week View Days mock
  const weekDays = [
    { day: 'Mon', date: 'Jul 27' },
    { day: 'Tue', date: 'Jul 28' },
    { day: 'Wed', date: 'Jul 29' },
    { day: 'Thu', date: 'Jul 30' },
    { day: 'Fri', date: 'Jul 31', isToday: true },
    { day: 'Sat', date: 'Aug 1' },
    { day: 'Sun', date: 'Aug 2' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <CalendarIcon className="w-7 h-7 text-amber-400" />
            Session Calendar & Scheduler
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your client appointments, training sessions, and video calls.
          </p>
        </div>

        <Button variant="primary" onClick={() => setShowSchedulerModal(true)}>
          <Plus className="w-4 h-4" />
          <span>Schedule Session</span>
        </Button>
      </div>

      {/* CONTROLS BAR: VIEW TOGGLE & EVENT TYPE FILTERS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('week')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'week' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Week View
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'month' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Month View
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-white px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
            <ChevronLeft className="w-4 h-4 text-slate-400 cursor-pointer hover:text-white" />
            <span>July 27 - August 2, 2026</span>
            <ChevronRight className="w-4 h-4 text-slate-400 cursor-pointer hover:text-white" />
          </div>
        </div>

        {/* Color-Coded Event Type Legend Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {(['all', 'session', 'appointment', 'reminder', 'other'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                typeFilter === t
                  ? 'bg-slate-800 text-white border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  t === 'session'
                    ? 'bg-violet-500'
                    : t === 'appointment'
                    ? 'bg-emerald-500'
                    : t === 'reminder'
                    ? 'bg-amber-500'
                    : t === 'other'
                    ? 'bg-rose-500'
                    : 'bg-slate-400'
                }`}
              />
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* CALENDAR BOARD / GRID */}
      {viewMode === 'week' ? (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {weekDays.map((wd, i) => (
            <div
              key={i}
              className={`min-h-[360px] p-3 rounded-2xl border flex flex-col justify-between ${
                wd.isToday
                  ? 'bg-violet-950/20 border-violet-500/50 shadow-xl shadow-violet-500/10'
                  : 'bg-slate-900/50 border-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{wd.day}</span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    wd.isToday ? 'bg-violet-500 text-white' : 'text-slate-300'
                  }`}
                >
                  {wd.date}
                </span>
              </div>

              <div className="space-y-2 my-2 flex-1 overflow-y-auto">
                {wd.isToday && (
                  <>
                    <div className="p-2.5 rounded-xl bg-violet-600/20 border border-violet-500/40 text-xs space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold text-violet-300">
                        <span>4:00 PM</span>
                        <span>Session</span>
                      </div>
                      <p className="font-bold text-white leading-tight">David Miller</p>
                      <p className="text-[10px] text-slate-400 truncate">Upper Body Strength</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-xs space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold text-emerald-300">
                        <span>6:30 PM</span>
                        <span>Consult</span>
                      </div>
                      <p className="font-bold text-white leading-tight">Elena Rostova</p>
                      <p className="text-[10px] text-slate-400 truncate">Nutrition Check-in</p>
                    </div>
                  </>
                )}

                {wd.day === 'Sat' && (
                  <div className="p-2.5 rounded-xl bg-violet-600/20 border border-violet-500/40 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-violet-300">
                      <span>10:00 AM</span>
                      <span>Session</span>
                    </div>
                    <p className="font-bold text-white leading-tight">Marcus Vance</p>
                    <p className="text-[10px] text-slate-400 truncate">Deadlift PR Peak</p>
                  </div>
                )}

                {wd.day === 'Sun' && (
                  <div className="p-2.5 rounded-xl bg-rose-600/20 border border-rose-500/40 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-rose-300">
                      <span>2:00 PM</span>
                      <span>Other</span>
                    </div>
                    <p className="font-bold text-white leading-tight">Content Filming</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowSchedulerModal(true)}
                className="w-full py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-[11px] font-semibold text-slate-400 hover:text-white transition-colors border border-slate-800"
              >
                + Add Event
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* Month View Grid */
        <Card variant="card" className="p-4 space-y-4">
          <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 uppercase py-2 border-b border-slate-800">
            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 31 }).map((_, idx) => {
              const dayNum = idx + 1;
              const isToday = dayNum === 31;
              return (
                <div
                  key={idx}
                  className={`min-h-[70px] p-2 rounded-xl border text-xs flex flex-col justify-between ${
                    isToday ? 'bg-violet-950/40 border-violet-500/60' : 'bg-slate-950/40 border-slate-800'
                  }`}
                >
                  <span className={`font-bold ${isToday ? 'text-violet-400' : 'text-slate-400'}`}>{dayNum}</span>
                  {dayNum === 31 && <span className="w-2 h-2 rounded-full bg-violet-400 glow-sm self-end" />}
                  {dayNum === 15 && <span className="w-2 h-2 rounded-full bg-emerald-400 self-end" />}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* UPCOMING SESSIONS STREAM */}
      <Card variant="card" className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-400" />
              Scheduled Upcoming Sessions ({filteredEvents.length})
            </h3>
            <p className="text-xs text-slate-400">Detailed timetable of client consultations & training blocks</p>
          </div>
        </div>

        <div className="space-y-3">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-700 transition-all"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-1.5 h-12 rounded-full shrink-0 mt-0.5"
                  style={{ backgroundColor: evt.color }}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{evt.title}</h4>
                    {getEventTypeBadge(evt.event_type)}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{evt.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 shrink-0">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-violet-400" /> Today at 4:00 PM
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {evt.location}
                </span>
                <Button variant="secondary" size="sm">
                  <Video className="w-3.5 h-3.5" /> Launch Call
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* SESSION SCHEDULER MODAL */}
      {showSchedulerModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-lg p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-amber-400" />
                Schedule Session or Appointment
              </h3>
              <button onClick={() => setShowSchedulerModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScheduleSession} className="space-y-4">
              <Input
                label="Session Title *"
                placeholder="e.g. 1-on-1 Hypertrophy Session"
                value={evtTitle}
                onChange={(e) => setEvtTitle(e.target.value)}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Select Client
                  </label>
                  <select
                    value={evtClient}
                    onChange={(e) => setEvtClient(e.target.value)}
                    className="input-base bg-slate-900"
                  >
                    <option value="">No Client (Personal / Team)</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.full_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Event Type
                  </label>
                  <select
                    value={evtType}
                    onChange={(e) => setEvtType(e.target.value as EventType)}
                    className="input-base bg-slate-900"
                  >
                    <option value="session">1-on-1 Session</option>
                    <option value="appointment">Consultation Appointment</option>
                    <option value="reminder">Reminder</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="Date"
                  type="date"
                  value={evtDate}
                  onChange={(e) => setEvtDate(e.target.value)}
                />
                <Input
                  label="Start Time"
                  type="time"
                  value={evtStartTime}
                  onChange={(e) => setEvtStartTime(e.target.value)}
                />
                <Input
                  label="Duration (mins)"
                  type="number"
                  value={evtDuration}
                  onChange={(e) => setEvtDuration(e.target.value)}
                />
              </div>

              <Input
                label="Location / Link"
                placeholder="e.g. Gym Floor A or Zoom URL"
                value={evtLocation}
                onChange={(e) => setEvtLocation(e.target.value)}
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Focus areas, equipment needed..."
                  value={evtNotes}
                  onChange={(e) => setEvtNotes(e.target.value)}
                  className="input-base"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="ghost" onClick={() => setShowSchedulerModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Confirm & Schedule
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
