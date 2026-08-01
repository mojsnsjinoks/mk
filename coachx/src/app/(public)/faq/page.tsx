'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, HelpCircle, MessageSquare, ArrowRight, Zap } from 'lucide-react';
import { Card, Badge, Button, Input } from '@/components/ui';

interface FAQItem {
  id: string;
  category: 'General' | 'Pricing & Billing' | 'Features & Tech' | 'Client Management' | 'AI Copilot';
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What is CoachX and who is it designed for?',
    answer:
      'CoachX is an all-in-one software platform created for personal trainers, online fitness coaches, nutritionists, and group fitness leaders. It streamlines client management, workout programming, nutrition plans, check-ins, and automated billing into a single sleek application.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'How long does it take to get started?',
    answer:
      'Setting up your CoachX account takes under 2 minutes. You can instantly create workout program templates, upload custom meal plans, or generate programs using our built-in AI Copilot.',
  },
  {
    id: 'faq-3',
    category: 'Pricing & Billing',
    question: 'Is there a free trial? Do I need a credit card?',
    answer:
      'Yes! We offer a 14-day free trial on all plans. You do not need to provide a credit card to sign up and start exploring the platform.',
  },
  {
    id: 'faq-4',
    category: 'Pricing & Billing',
    question: 'Can I upgrade, downgrade, or cancel at any time?',
    answer:
      'Absolutely. You can change your plan tier or cancel your subscription at any time directly from your account settings with a single click. There are no cancellation fees or lock-in contracts.',
  },
  {
    id: 'faq-5',
    category: 'Pricing & Billing',
    question: 'How does client payment processing work?',
    answer:
      'CoachX integrates directly with Stripe. You can set up recurring monthly client subscriptions or send single-click digital invoices. Payouts are transferred automatically to your linked bank account.',
  },
  {
    id: 'faq-6',
    category: 'Features & Tech',
    question: 'Can my clients view their workouts on mobile?',
    answer:
      'Yes! Clients access a dedicated, mobile-optimized portal where they can view daily workouts, record sets/reps/weights, log meals, track rest timers, and communicate with you.',
  },
  {
    id: 'faq-7',
    category: 'Client Management',
    question: 'How many clients can I manage on CoachX?',
    answer:
      'The Starter Plan supports up to 10 clients, the Professional Plan supports up to 50 active clients, and the Enterprise Plan includes unlimited client capacity.',
  },
  {
    id: 'faq-8',
    category: 'AI Copilot',
    question: 'How does the AI Coach Copilot work?',
    answer:
      'Our AI Copilot assists you in drafting multi-week hypertrophy, strength, or mobility routines based on client parameters. It can also summarize weekly client check-in notes and suggest exercise regressions for injuries.',
  },
  {
    id: 'faq-9',
    category: 'Features & Tech',
    question: 'Can I brand CoachX with my own business logo?',
    answer:
      'Yes! The Professional and Enterprise plans allow you to customize your client portal with your business name, logo, accent colors, and personalized welcome messaging.',
  },
];

const CATEGORIES = ['All', 'General', 'Pricing & Billing', 'Features & Tech', 'Client Management', 'AI Copilot'];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-1', 'faq-3']);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative py-12 lg:py-20">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <Badge variant="violet">HELP CENTER</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Have questions about CoachX? Find quick answers below or reach out to our team.
          </p>

          {/* Real-time search bar */}
          <div className="relative pt-4 max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. billing, AI, mobile portal...)"
              className="input-base pl-12 py-3.5 text-sm glass border-slate-700/60 focus:border-violet-500 shadow-lg"
            />
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                  : 'glass text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion FAQ list */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <Card
                  key={faq.id}
                  variant="glass"
                  className={`p-6 border transition-all cursor-pointer ${
                    isOpen ? 'border-violet-500/50 bg-slate-900/90' : 'border-slate-800/80 hover:border-slate-700'
                  }`}
                  onClick={() => toggleFaq(faq.id)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-violet-400' : 'text-slate-500'}`} />
                      <h3 className="text-base sm:text-lg font-semibold text-white font-[family-name:var(--font-outfit)]">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-violet-400' : ''
                      }`}
                    />
                  </div>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-slate-800 text-slate-300 text-sm leading-relaxed space-y-2 animate-fade-in">
                      <p>{faq.answer}</p>
                      <div className="pt-2">
                        <Badge variant="slate">{faq.category}</Badge>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })
          ) : (
            <Card variant="glass" className="p-12 text-center text-slate-400 space-y-2">
              <p className="text-lg font-semibold text-white">No matching questions found</p>
              <p className="text-xs">Try adjusting your search keyword or selecting a different category.</p>
            </Card>
          )}
        </div>

        {/* Still Have Questions Box */}
        <Card variant="glass" className="p-8 sm:p-10 border-violet-500/40 text-center space-y-4 max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center mx-auto text-violet-400">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">
            Still Have Questions?
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm">
            Can't find the answer you're looking for? Contact our friendly support team for immediate assistance.
          </p>
          <div className="pt-2">
            <Link href="/contact">
              <Button size="md" className="shadow-lg shadow-violet-600/30">
                <span>Contact Support Team</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
