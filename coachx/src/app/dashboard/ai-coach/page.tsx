'use client';

import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Zap, Dumbbell, Apple, Mail } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

const PRESET_PROMPTS = [
  { label: 'Generate 4-Week Leg Program', icon: Dumbbell, prompt: 'Create a 4-week hypertrophy leg program for an intermediate lifter training 4x/week with a focus on quad development.' },
  { label: 'Calculate Macros for 80kg Athlete', icon: Apple, prompt: 'Calculate optimal macros for an 80kg male athlete on a lean bulk aiming for 0.5kg/week gain with 4x training sessions.' },
  { label: 'Draft Weekly Check-in Email', icon: Mail, prompt: 'Draft a professional but friendly weekly check-in email template for a client who has been making great progress on their fat loss phase.' },
];

const AI_RESPONSES: Record<string, string> = {
  'leg': `**4-Week Hypertrophy Leg Program (Intermediate)**

**Week 1-2 (Accumulation — RPE 7-8)**
Day 1 — Quad Focus:
• Back Squat: 4×8 @ 70% 1RM (RPE 7)
• Leg Press: 3×12 (RPE 8)
• Walking Lunges: 3×12 each leg
• Leg Extension: 3×15 (RPE 8)
• Seated Calf Raise: 4×15

Day 2 — Posterior Chain:
• Romanian Deadlift: 4×8 @ 70% 1RM
• Bulgarian Split Squat: 3×10 each
• Leg Curl: 4×12
• Hip Thrust: 3×12
• Standing Calf Raise: 4×12

**Week 3-4 (Intensification — RPE 8-9)**
Progress by adding 5% load or 1-2 reps per set.`,

  'macro': `**Macro Calculation for 80kg Male Athlete (Lean Bulk)**

**Target:** +0.5kg/week → ~500 kcal surplus
**TDEE Estimate:** ~2,800 kcal (4x training)
**Bulk Calories:** 3,300 kcal/day

**Macro Split:**
• Protein: 176g (2.2g/kg) — 704 kcal
• Carbs: 413g (5.2g/kg) — 1,652 kcal  
• Fat: 105g (1.3g/kg) — 944 kcal

**Meal Timing:**
• Pre-workout: 50g carbs + 30g protein (90 min before)
• Post-workout: 60g carbs + 40g protein (within 60 min)
• Remaining distributed across 3-4 meals`,

  'check-in': `**Subject: Week 8 Check-in — You're Crushing It! 💪**

Hi [Client Name],

Hope you're having a great week! I wanted to check in and go over your progress from the past 7 days.

Looking at your training logs and weigh-ins, you're right on track with your fat loss phase. Your consistency has been outstanding — 96% workout compliance this month!

**This Week's Highlights:**
✅ Hit a squat PR at 140kg
✅ Weight trending down 0.4kg (right on target)
✅ Sleep averaging 7.5 hours

**For Next Week:**
• Let's push bench press volume up by 1 set
• Keep protein at 180g+ on training days
• Try adding 10 min walks post-dinner

Keep up the incredible work. You're ahead of schedule!

Best,
Coach Alex`,
};

export default function AICoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', content: "Hey Coach! 👋 I'm your AI coaching assistant. I can help you generate workout programs, calculate macros, draft client communications, and more. Try a preset prompt below or type your own question!" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (prompt?: string) => {
    const text = prompt || input;
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = "I'd be happy to help with that! Here's my recommendation based on current exercise science literature and best practices for your coaching context. Let me know if you'd like me to adjust any parameters.";

      if (text.toLowerCase().includes('leg') || text.toLowerCase().includes('program')) {
        response = AI_RESPONSES['leg'];
      } else if (text.toLowerCase().includes('macro') || text.toLowerCase().includes('calori')) {
        response = AI_RESPONSES['macro'];
      } else if (text.toLowerCase().includes('email') || text.toLowerCase().includes('check-in')) {
        response = AI_RESPONSES['check-in'];
      }

      setMessages((prev) => [...prev, { role: 'ai', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-violet-400" /> AI Coach Assistant
        </h1>
        <p className="text-slate-400 text-sm mt-1">Your AI-powered copilot for program design, nutrition, and client communication.</p>
      </div>

      {/* Preset Prompts */}
      <div className="flex flex-wrap gap-2">
        {PRESET_PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSend(p.prompt)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 hover:bg-violet-500/20 hover:border-violet-500/40 transition-all"
          >
            <p.icon className="w-3.5 h-3.5" />
            {p.label}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div
              className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-violet-600 text-white rounded-br-sm'
                  : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-bl-sm'
              }`}
            >
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="p-4 rounded-2xl rounded-bl-sm bg-slate-800 border border-slate-700">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2 pt-2 border-t border-slate-800">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI Coach anything..."
          className="input-base flex-1"
        />
        <Button onClick={() => handleSend()} disabled={!input.trim() || isTyping}>
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
