'use client';

import React, { useState } from 'react';
import { useDemoStore } from '@/lib/store/demoStore';
import { Card, Button, Badge, Input } from '@/components/ui';
import { Program, DifficultyLevel } from '@/types';
import {
  Dumbbell,
  Plus,
  Search,
  Clock,
  Zap,
  CheckCircle2,
  ChevronRight,
  X,
  Play,
  Layers,
  Sparkles,
  Bookmark,
  Trash2
} from 'lucide-react';

interface MockExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: string;
  rest: string;
}

const DEFAULT_EXERCISES: MockExercise[] = [
  { id: 'ex-1', name: 'Barbell Back Squat', sets: 4, reps: '8-10', weight: '100 kg', rest: '90 sec' },
  { id: 'ex-2', name: 'Romanian Deadlift', sets: 3, reps: '10-12', weight: '80 kg', rest: '75 sec' },
  { id: 'ex-3', name: 'Bulgarian Split Squat', sets: 3, reps: '12 / leg', weight: '20 kg DBs', rest: '60 sec' },
  { id: 'ex-4', name: 'Leg Extension', sets: 4, reps: '15', weight: '65 kg', rest: '45 sec' },
  { id: 'ex-5', name: 'Standing Calf Raise', sets: 4, reps: '15-20', weight: '70 kg', rest: '45 sec' },
];

const INITIAL_MOCK_PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    coach_id: 'coach-1',
    name: '12-Week Hypertrophy Mastery',
    description: '4-day upper/lower split optimized for progressive overload, hypertrophy, and muscular endurance.',
    duration_weeks: 12,
    difficulty: 'advanced',
    category: 'Hypertrophy',
    is_template: true,
    created_at: '2025-01-20T10:00:00Z',
    updated_at: '2026-06-15T10:00:00Z',
  },
  {
    id: 'prog-2',
    coach_id: 'coach-1',
    name: 'Functional Core & Mobility',
    description: '3-day bodyweight and kettlebell mobility routine for joint health and longevity.',
    duration_weeks: 6,
    difficulty: 'beginner',
    category: 'Mobility',
    is_template: true,
    created_at: '2025-03-05T10:00:00Z',
    updated_at: '2026-07-01T10:00:00Z',
  },
  {
    id: 'prog-3',
    coach_id: 'coach-1',
    name: '5x5 Pure Power Strength',
    description: 'Heavy compound lift protocol focused on squat, bench press, overhead press, and deadlift peaks.',
    duration_weeks: 8,
    difficulty: 'intermediate',
    category: 'Strength',
    is_template: true,
    created_at: '2025-05-10T10:00:00Z',
    updated_at: '2026-07-10T10:00:00Z',
  },
  {
    id: 'prog-4',
    coach_id: 'coach-1',
    name: 'Metabolic Conditioning & HIIT Blitz',
    description: 'High intensity cardiovascular conditioning for maximal calorie burn & stamina.',
    duration_weeks: 4,
    difficulty: 'elite',
    category: 'Endurance',
    is_template: true,
    created_at: '2025-06-12T10:00:00Z',
    updated_at: '2026-07-22T10:00:00Z',
  },
];

export default function ProgramsPage() {
  const { programs, addProgram } = useDemoStore();

  const allPrograms = programs.length >= 4 ? programs : [...programs, ...INITIAL_MOCK_PROGRAMS.filter(m => !programs.some(p => p.id === m.id))];

  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [exercisesList, setExercisesList] = useState<MockExercise[]>(DEFAULT_EXERCISES);

  // New Exercise inline fields
  const [newExName, setNewExName] = useState('');
  const [newExSets, setNewExSets] = useState('3');
  const [newExReps, setNewExReps] = useState('10');
  const [newExWeight, setNewExWeight] = useState('50 kg');

  // Modal for new program
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProgName, setNewProgName] = useState('');
  const [newProgDesc, setNewProgDesc] = useState('');
  const [newProgWeeks, setNewProgWeeks] = useState('8');
  const [newProgDiff, setNewProgDiff] = useState<DifficultyLevel>('intermediate');
  const [newProgCat, setNewProgCat] = useState('Hypertrophy');

  const filteredPrograms = allPrograms.filter((p) => {
    const matchesDiff = difficultyFilter === 'all' || p.difficulty === difficultyFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDiff && matchesSearch;
  });

  const getDifficultyBadge = (diff: DifficultyLevel) => {
    switch (diff) {
      case 'beginner':
        return <Badge variant="emerald">Beginner</Badge>;
      case 'intermediate':
        return <Badge variant="amber">Intermediate</Badge>;
      case 'advanced':
        return <Badge variant="violet">Advanced</Badge>;
      case 'elite':
        return <Badge variant="rose">Elite</Badge>;
      default:
        return <Badge variant="slate">{diff}</Badge>;
    }
  };

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExName) return;
    setExercisesList([
      ...exercisesList,
      {
        id: `ex-${Date.now()}`,
        name: newExName,
        sets: parseInt(newExSets) || 3,
        reps: newExReps || '10',
        weight: newExWeight || 'Bodyweight',
        rest: '60 sec',
      },
    ]);
    setNewExName('');
  };

  const handleRemoveExercise = (id: string) => {
    setExercisesList(exercisesList.filter((e) => e.id !== id));
  };

  const handleCreateProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProgName) return;

    addProgram({
      coach_id: 'coach-1',
      name: newProgName,
      description: newProgDesc || 'Custom routine created in library',
      duration_weeks: parseInt(newProgWeeks) || 8,
      difficulty: newProgDiff,
      category: newProgCat,
      is_template: true,
    });

    setNewProgName('');
    setNewProgDesc('');
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Dumbbell className="w-7 h-7 text-indigo-400" />
            Program Library & Exercise Builder
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build workout splits, define set/rep targets, and organize templates for client assignment.
          </p>
        </div>

        <Button variant="primary" onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4" />
          <span>Create Program</span>
        </Button>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {(['all', 'beginner', 'intermediate', 'advanced', 'elite'] as const).map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search programs by category or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* PROGRAM GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPrograms.map((prog) => (
          <Card
            key={prog.id}
            variant="card"
            className="flex flex-col justify-between space-y-4 hover:border-violet-500/40 transition-all group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="violet">{prog.category || 'General'}</Badge>
                    {getDifficultyBadge(prog.difficulty)}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                    {prog.name}
                  </h3>
                </div>
                <Bookmark className="w-5 h-5 text-slate-500 hover:text-violet-400 transition-colors cursor-pointer" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {prog.description || 'No description provided.'}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800/60">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-violet-400" /> {prog.duration_weeks || 4} Weeks
                </span>
                <span className="flex items-center gap-1">
                  <Layers className="w-4 h-4 text-indigo-400" /> 5 Exercises / workout
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Template ID: {prog.id}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedProgram(prog)}
                className="text-xs group-hover:bg-violet-500/20 group-hover:text-white"
              >
                <span>Edit Exercise Builder</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* EXERCISE BUILDER DRAWER / MODAL */}
      {selectedProgram && (
        <div className="modal-overlay" onClick={() => setSelectedProgram(null)}>
          <div
            className="modal-content max-w-3xl p-6 space-y-6 animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="violet">{selectedProgram.category}</Badge>
                  {getDifficultyBadge(selectedProgram.difficulty)}
                </div>
                <h2 className="text-xl font-bold text-white mt-1">{selectedProgram.name}</h2>
                <p className="text-xs text-slate-400">{selectedProgram.duration_weeks} Weeks Duration • Exercise Routine Builder</p>
              </div>
              <button onClick={() => setSelectedProgram(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Exercise Builder Roster */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Exercises In Routine ({exercisesList.length})</span>
                <span className="text-[11px] text-violet-400">Order & Volume</span>
              </h3>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {exercisesList.map((ex, idx) => (
                  <div
                    key={ex.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-all text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-violet-500/20 text-violet-300 font-bold flex items-center justify-center text-xs">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-white">{ex.name}</h4>
                        <p className="text-[11px] text-slate-400">
                          {ex.sets} Sets × {ex.reps} Reps • Load: {ex.weight}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-slate-500">Rest: {ex.rest}</span>
                      <button
                        onClick={() => handleRemoveExercise(ex.id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Exercise Form Inline */}
            <form onSubmit={handleAddExercise} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-violet-400 uppercase tracking-wider">
                + Add Exercise to routine
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Exercise Name (e.g. Incline Bench)"
                  value={newExName}
                  onChange={(e) => setNewExName(e.target.value)}
                  className="input-base sm:col-span-2 text-xs"
                  required
                />
                <input
                  type="number"
                  placeholder="Sets"
                  value={newExSets}
                  onChange={(e) => setNewExSets(e.target.value)}
                  className="input-base text-xs"
                />
                <input
                  type="text"
                  placeholder="Reps (e.g. 8-12)"
                  value={newExReps}
                  onChange={(e) => setNewExReps(e.target.value)}
                  className="input-base text-xs"
                />
              </div>
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  placeholder="Target Load (e.g. 75 kg / RPE 8)"
                  value={newExWeight}
                  onChange={(e) => setNewExWeight(e.target.value)}
                  className="input-base text-xs max-w-xs"
                />
                <Button type="submit" variant="secondary" size="sm">
                  Add Exercise
                </Button>
              </div>
            </form>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={() => setSelectedProgram(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedProgram(null)}>
                Save Routine & Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE PROGRAM MODAL */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-md p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-violet-400" />
                Create Program Template
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProgram} className="space-y-4">
              <Input
                label="Program Title *"
                placeholder="e.g. 12-Week Lean Bulk Protocol"
                value={newProgName}
                onChange={(e) => setNewProgName(e.target.value)}
                required
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Program overview and training split notes..."
                  value={newProgDesc}
                  onChange={(e) => setNewProgDesc(e.target.value)}
                  className="input-base"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Duration (Weeks)"
                  type="number"
                  value={newProgWeeks}
                  onChange={(e) => setNewProgWeeks(e.target.value)}
                />

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Category
                  </label>
                  <select
                    value={newProgCat}
                    onChange={(e) => setNewProgCat(e.target.value)}
                    className="input-base bg-slate-900"
                  >
                    <option value="Hypertrophy">Hypertrophy</option>
                    <option value="Strength">Strength</option>
                    <option value="Mobility">Mobility</option>
                    <option value="Endurance">Endurance</option>
                    <option value="Rehab">Rehab</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Difficulty Level
                </label>
                <select
                  value={newProgDiff}
                  onChange={(e) => setNewProgDiff(e.target.value as DifficultyLevel)}
                  className="input-base bg-slate-900"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="elite">Elite</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="ghost" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Create Template
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
