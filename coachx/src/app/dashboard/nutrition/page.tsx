'use client';

import React, { useState } from 'react';
import { Card, Button, Badge, Input } from '@/components/ui';
import {
  Apple,
  Plus,
  Flame,
  Zap,
  Target,
  PieChart as PieIcon,
  Search,
  Clock,
  Trash2,
  X,
  ChevronRight,
  CheckCircle2,
  Utensils
} from 'lucide-react';

interface MealItem {
  id: string;
  name: string;
  time: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface MealPlanTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  daily_calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  mealsCount: number;
  meals: MealItem[];
}

const MOCK_MEAL_PLANS: MealPlanTemplate[] = [
  {
    id: 'mp-1',
    name: 'High Protein Muscle Building Plan',
    description: 'Designed for hyper-trophy with 4 balanced meals + post-workout recovery shake.',
    category: 'Hypertrophy',
    daily_calories: 2800,
    protein_g: 210,
    carbs_g: 300,
    fat_g: 80,
    mealsCount: 5,
    meals: [
      { id: 'm-1', name: 'Oatmeal with Whey & Berries', time: '8:00 AM', calories: 600, protein: 45, carbs: 75, fat: 12 },
      { id: 'm-2', name: 'Grilled Chicken & Rice Bowl', time: '12:30 PM', calories: 750, protein: 55, carbs: 85, fat: 20 },
      { id: 'm-3', name: 'Post-Workout Anabolic Shake', time: '4:00 PM', calories: 400, protein: 40, carbs: 45, fat: 5 },
      { id: 'm-4', name: 'Sirloin Steak, Sweet Potato & Asparagus', time: '7:30 PM', calories: 850, protein: 60, carbs: 70, fat: 35 },
      { id: 'm-5', name: 'Casein & Almond Butter', time: '10:00 PM', calories: 200, protein: 10, carbs: 25, fat: 8 },
    ],
  },
  {
    id: 'mp-2',
    name: 'Keto Lean Fat-Loss Blueprint',
    description: 'Low carb, healthy fat distribution aimed at rapid glycogen depletion and ketosis.',
    category: 'Fat Loss',
    daily_calories: 2000,
    protein_g: 160,
    carbs_g: 30,
    fat_g: 135,
    mealsCount: 4,
    meals: [
      { id: 'm-21', name: 'Scrambled Eggs with Avocado & Bacon', time: '9:00 AM', calories: 550, protein: 35, carbs: 5, fat: 42 },
      { id: 'm-22', name: 'Salmon Salad with Olive Oil Dressing', time: '1:30 PM', calories: 650, protein: 45, carbs: 10, fat: 48 },
      { id: 'm-23', name: 'Handful of Macadamia Nuts', time: '5:00 PM', calories: 250, protein: 5, carbs: 5, fat: 25 },
      { id: 'm-24', name: 'Ribeye Steak & Sauteed Spinach', time: '8:00 PM', calories: 550, protein: 75, carbs: 10, fat: 20 },
    ],
  },
  {
    id: 'mp-3',
    name: 'Endurance & Carb-Cycle Protocol',
    description: 'Structured carb refeed days for marathon runners and endurance athletes.',
    category: 'Endurance',
    daily_calories: 2500,
    protein_g: 150,
    carbs_g: 350,
    fat_g: 55,
    mealsCount: 4,
    meals: [
      { id: 'm-31', name: 'Bagel with Peanut Butter & Honey', time: '7:00 AM', calories: 550, protein: 20, carbs: 90, fat: 14 },
      { id: 'm-32', name: 'Turkey Breast Sub & Quinoa', time: '12:00 PM', calories: 700, protein: 50, carbs: 95, fat: 15 },
      { id: 'm-33', name: 'Bananas & Energy Gel', time: '4:00 PM', calories: 300, protein: 5, carbs: 70, fat: 2 },
      { id: 'm-34', name: 'Pasta Primivera with Grilled Shrimp', time: '7:30 PM', calories: 950, protein: 75, carbs: 95, fat: 24 },
    ],
  },
];

export default function NutritionPage() {
  const [mealPlans, setMealPlans] = useState<MealPlanTemplate[]>(MOCK_MEAL_PLANS);
  const [selectedPlan, setSelectedPlan] = useState<MealPlanTemplate>(MOCK_MEAL_PLANS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showBuilderModal, setShowBuilderModal] = useState(false);

  // Custom Plan Builder State
  const [planName, setPlanName] = useState('');
  const [planDesc, setPlanDesc] = useState('');
  const [planCat, setPlanCat] = useState('Hypertrophy');
  const [customMeals, setCustomMeals] = useState<MealItem[]>([
    { id: 'cm-1', name: 'Breakfast Protein Oatmeal', time: '8:00 AM', calories: 500, protein: 40, carbs: 60, fat: 10 },
    { id: 'cm-2', name: 'Lunch Chicken & Rice', time: '1:00 PM', calories: 700, protein: 50, carbs: 80, fat: 15 },
  ]);

  // Inline Meal Item fields
  const [newMealName, setNewMealName] = useState('');
  const [newMealTime, setNewMealTime] = useState('6:00 PM');
  const [newMealCals, setNewMealCals] = useState('500');
  const [newMealP, setNewMealP] = useState('40');
  const [newMealC, setNewMealC] = useState('50');
  const [newMealF, setNewMealF] = useState('12');

  const filteredPlans = mealPlans.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCustomMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName) return;
    setCustomMeals([
      ...customMeals,
      {
        id: `cm-${Date.now()}`,
        name: newMealName,
        time: newMealTime,
        calories: parseInt(newMealCals) || 400,
        protein: parseInt(newMealP) || 30,
        carbs: parseInt(newMealC) || 40,
        fat: parseInt(newMealF) || 10,
      },
    ]);
    setNewMealName('');
  };

  const handleSaveMealPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName) return;

    const totalCals = customMeals.reduce((acc, m) => acc + m.calories, 0);
    const totalP = customMeals.reduce((acc, m) => acc + m.protein, 0);
    const totalC = customMeals.reduce((acc, m) => acc + m.carbs, 0);
    const totalF = customMeals.reduce((acc, m) => acc + m.fat, 0);

    const newPlan: MealPlanTemplate = {
      id: `mp-${Date.now()}`,
      name: planName,
      description: planDesc || 'Custom nutrition plan',
      category: planCat,
      daily_calories: totalCals || 2400,
      protein_g: totalP || 180,
      carbs_g: totalC || 250,
      fat_g: totalF || 70,
      mealsCount: customMeals.length,
      meals: customMeals,
    };

    setMealPlans([newPlan, ...mealPlans]);
    setSelectedPlan(newPlan);
    setShowBuilderModal(false);
    setPlanName('');
    setPlanDesc('');
  };

  // Macro math for selected plan
  const totalCalories = selectedPlan.daily_calories;
  const pCals = selectedPlan.protein_g * 4;
  const cCals = selectedPlan.carbs_g * 4;
  const fCals = selectedPlan.fat_g * 9;
  const grandTotalMacroCals = pCals + cCals + fCals || 1;

  const proteinPct = Math.round((pCals / grandTotalMacroCals) * 100);
  const carbsPct = Math.round((cCals / grandTotalMacroCals) * 100);
  const fatPct = Math.round((fCals / grandTotalMacroCals) * 100);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Apple className="w-7 h-7 text-emerald-400" />
            Meal Plans & Macro Calculator
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create macro targets, structure meal timings, and export dietary templates for clients.
          </p>
        </div>

        <Button variant="primary" onClick={() => setShowBuilderModal(true)}>
          <Plus className="w-4 h-4" />
          <span>Build Custom Plan</span>
        </Button>
      </div>

      {/* MACRO DISTRIBUTION CARDS FOR ACTIVE TEMPLATE */}
      <Card variant="card" className="p-6 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-violet-500/20 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="emerald">{selectedPlan.category}</Badge>
              <span className="text-xs text-slate-400">• {selectedPlan.mealsCount} Daily Meals</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{selectedPlan.name}</h2>
            <p className="text-xs text-slate-400">{selectedPlan.description}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-4 shrink-0">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">Total Daily Target</p>
              <p className="text-2xl font-extrabold text-white">{totalCalories} <span className="text-xs font-normal text-slate-400">kcal</span></p>
            </div>
          </div>
        </div>

        {/* 3 MACRO CARDS (Protein, Carbs, Fats) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Protein */}
          <div className="p-4 rounded-xl bg-violet-950/20 border border-violet-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-300">Protein</span>
              <span className="text-xs font-bold text-violet-400">{proteinPct}% of cals</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white">{selectedPlan.protein_g} <span className="text-sm text-slate-400">g</span></span>
              <span className="text-xs text-slate-400">{pCals} kcal</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-violet-500 h-full rounded-full" style={{ width: `${proteinPct}%` }} />
            </div>
          </div>

          {/* Carbs */}
          <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Carbohydrates</span>
              <span className="text-xs font-bold text-indigo-400">{carbsPct}% of cals</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white">{selectedPlan.carbs_g} <span className="text-sm text-slate-400">g</span></span>
              <span className="text-xs text-slate-400">{cCals} kcal</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${carbsPct}%` }} />
            </div>
          </div>

          {/* Fats */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Dietary Fats</span>
              <span className="text-xs font-bold text-emerald-400">{fatPct}% of cals</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-white">{selectedPlan.fat_g} <span className="text-sm text-slate-400">g</span></span>
              <span className="text-xs text-slate-400">{fCals} kcal</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${fatPct}%` }} />
            </div>
          </div>
        </div>
      </Card>

      {/* TEMPLATES LIBRARY & MEAL BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Templates Selector (1 Col) */}
        <Card variant="card" className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Utensils className="w-4 h-4 text-emerald-400" />
              Meal Plan Library
            </h3>
            <span className="text-xs text-slate-400">{mealPlans.length} Saved</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200"
            />
          </div>

          <div className="space-y-3">
            {filteredPlans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                  selectedPlan.id === plan.id
                    ? 'bg-violet-950/30 border-violet-500/50 shadow-md shadow-violet-500/10'
                    : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{plan.name}</h4>
                  <Badge variant="violet">{plan.category}</Badge>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="text-amber-400 font-semibold">{plan.daily_calories} kcal</span>
                  <span>P:{plan.protein_g}g | C:{plan.carbs_g}g | F:{plan.fat_g}g</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Selected Plan Meal Schedule (2 Cols) */}
        <Card variant="card" className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div>
              <h3 className="text-base font-bold text-white">Daily Meal Schedule</h3>
              <p className="text-xs text-slate-400">Individual meal items, portion sizes, and macro breakdowns</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => alert(`Assigned ${selectedPlan.name} to active client!`)}>
              Assign to Client
            </Button>
          </div>

          <div className="space-y-3">
            {selectedPlan.meals.map((meal, index) => (
              <div
                key={meal.id}
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold flex items-center justify-center text-xs shrink-0">
                    M{index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white">{meal.name}</h4>
                      <span className="text-[10px] text-slate-500 font-mono">({meal.time})</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Calories: <span className="text-amber-400 font-semibold">{meal.calories} kcal</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-violet-300">P: {meal.protein}g</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-indigo-300">C: {meal.carbs}g</span>
                  <span className="text-slate-600">|</span>
                  <span className="text-emerald-300">F: {meal.fat}g</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* CUSTOM MEAL PLAN BUILDER MODAL */}
      {showBuilderModal && (
        <div className="modal-overlay">
          <div className="modal-content max-w-2xl p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Apple className="w-5 h-5 text-emerald-400" />
                Build Custom Nutrition Plan
              </h3>
              <button onClick={() => setShowBuilderModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMealPlan} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Plan Name *"
                  placeholder="e.g. 3000 kcal Bulking Plan"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  required
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Category
                  </label>
                  <select
                    value={planCat}
                    onChange={(e) => setPlanCat(e.target.value)}
                    className="input-base bg-slate-900"
                  >
                    <option value="Hypertrophy">Hypertrophy</option>
                    <option value="Fat Loss">Fat Loss</option>
                    <option value="Endurance">Endurance</option>
                    <option value="Keto">Keto / Low-Carb</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              {/* Added Meals */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Meals in Plan ({customMeals.length})
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {customMeals.map((m, idx) => (
                    <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="font-bold text-white">{idx + 1}. {m.name} ({m.time})</span>
                      <div className="flex items-center gap-3">
                        <span className="text-amber-400">{m.calories} kcal</span>
                        <span className="text-slate-400">P:{m.protein}g C:{m.carbs}g F:{m.fat}g</span>
                        <button
                          type="button"
                          onClick={() => setCustomMeals(customMeals.filter(item => item.id !== m.id))}
                          className="text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add meal inline */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-emerald-400">+ Add Meal Entry</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Meal Title"
                    value={newMealName}
                    onChange={(e) => setNewMealName(e.target.value)}
                    className="input-base text-xs sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Time (e.g. 2:00 PM)"
                    value={newMealTime}
                    onChange={(e) => setNewMealTime(e.target.value)}
                    className="input-base text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Calories"
                    value={newMealCals}
                    onChange={(e) => setNewMealCals(e.target.value)}
                    className="input-base text-xs"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <input type="number" placeholder="Prot (g)" value={newMealP} onChange={(e) => setNewMealP(e.target.value)} className="w-20 input-base text-xs" />
                    <input type="number" placeholder="Carb (g)" value={newMealC} onChange={(e) => setNewMealC(e.target.value)} className="w-20 input-base text-xs" />
                    <input type="number" placeholder="Fat (g)" value={newMealF} onChange={(e) => setNewMealF(e.target.value)} className="w-20 input-base text-xs" />
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={handleAddCustomMeal}>
                    Add Meal
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button type="button" variant="ghost" onClick={() => setShowBuilderModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Save Nutrition Template
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
