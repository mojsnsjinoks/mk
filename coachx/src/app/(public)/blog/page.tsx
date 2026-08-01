'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Clock, ArrowRight, Sparkles, BookOpen, Tag, User } from 'lucide-react';
import { Card, Badge, Button, Avatar } from '@/components/ui';

interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: 'Business Growth' | 'Workout Programming' | 'AI Technology' | 'Client Retention' | 'Nutrition Strategy';
  date: string;
  readTime: string;
  coverImage: string;
  featured?: boolean;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
}

const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'post-1',
    title: 'How to Scale Your Online Coaching Roster from 10 to 50 Clients Without Burnout',
    slug: 'scale-online-coaching-roster',
    excerpt:
      'Discover the exact systems, automated workout templates, and client check-in workflows used by top 1% fitness coaches to 5x their MRR.',
    category: 'Business Growth',
    date: 'July 28, 2026',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
    featured: true,
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Head of Business Strategy',
    },
  },
  {
    id: 'post-2',
    title: 'Leveraging AI Workouts: The Future of High-Volume Personal Training',
    slug: 'leveraging-ai-workouts',
    excerpt:
      'Why top coaches are turning to AI Copilots to draft multi-week hypertrophy blocks and spend more time on 1-on-1 accountability.',
    category: 'AI Technology',
    date: 'July 20, 2026',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
    author: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      role: 'AI Research Lead',
    },
  },
  {
    id: 'post-3',
    title: 'Mastering Progressive Overload in Online Hypertrophy Programs',
    slug: 'mastering-progressive-overload',
    excerpt:
      'A deep dive into periodization methods, set/rep progressions, RPE monitoring, and keeping clients engaged online long-term.',
    category: 'Workout Programming',
    date: 'July 15, 2026',
    readTime: '8 min read',
    coverImage: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80',
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Strength & Performance Coach',
    },
  },
  {
    id: 'post-4',
    title: 'The Blueprint for Automated Recurring Subscription Revenue for Fitness Coaches',
    slug: 'automated-recurring-subscription-revenue',
    excerpt:
      'Stop chasing single-session payments. Learn how to package monthly coaching retainers with auto-invoicing and Stripe sync.',
    category: 'Business Growth',
    date: 'July 10, 2026',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      role: 'Chief Product Officer',
    },
  },
  {
    id: 'post-5',
    title: 'Designing High-Protein Nutrition Plans Clients Will Actually Follow',
    slug: 'designing-high-protein-nutrition-plans',
    excerpt:
      'Practical macro strategies, habit-stacking meal templates, and flexible dieting protocols for maximum compliance.',
    category: 'Nutrition Strategy',
    date: 'July 02, 2026',
    readTime: '7 min read',
    coverImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop&q=80',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      role: 'Nutrition Specialist',
    },
  },
  {
    id: 'post-6',
    title: 'Reducing Client Churn: 5 Communication Tactics That Keep Clients For Years',
    slug: 'reducing-client-churn-tactics',
    excerpt:
      'How weekly async check-in audio responses, voice notes, and milestone rewards build ironclad client loyalty.',
    category: 'Client Retention',
    date: 'June 25, 2026',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      role: 'VP of Coach Success',
    },
  },
];

const CATEGORIES = [
  'All',
  'Business Growth',
  'Workout Programming',
  'AI Technology',
  'Client Retention',
  'Nutrition Strategy',
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="relative py-12 lg:py-20">
      {/* Glow background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="violet">COACHX JOURNAL & INSIGHTS</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
            Strategies & Science for Modern Coaches
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Tactical advice, business growth blueprints, and tech innovations to help you scale your fitness practice.
          </p>

          {/* Search bar */}
          <div className="relative pt-4 max-w-xl mx-auto">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. scale, programming, AI, retention...)"
              className="input-base pl-12 py-3.5 text-sm glass border-slate-700/60 focus:border-violet-500 shadow-lg"
            />
          </div>
        </div>

        {/* Category Tag Filters */}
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

        {/* Featured Post Banner (Visible when no specific search is active) */}
        {selectedCategory === 'All' && searchQuery === '' && featuredPost && (
          <Card variant="glass" className="p-0 border-violet-500/40 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 h-64 lg:h-auto relative overflow-hidden">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="violet" className="shadow-lg">FEATURED ARTICLE</Badge>
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="font-semibold text-violet-400">{featuredPost.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-[family-name:var(--font-outfit)] leading-tight hover:text-violet-300 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                  <div className="flex items-center gap-3">
                    <Avatar name={featuredPost.author.name} src={featuredPost.author.avatar} size="sm" />
                    <div>
                      <p className="text-xs font-semibold text-white">{featuredPost.author.name}</p>
                      <p className="text-[10px] text-slate-400">{featuredPost.author.role}</p>
                    </div>
                  </div>

                  <Link href={`/blog#${featuredPost.slug}`}>
                    <Button size="sm" className="shadow-md shadow-violet-600/20">
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Card key={post.id} variant="outline" className="p-0 overflow-hidden flex flex-col justify-between hover:border-violet-500/40 transition-all group">
              <div>
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="violet" className="bg-slate-900/90 backdrop-blur-md">
                      {post.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-[family-name:var(--font-outfit)] leading-snug group-hover:text-violet-300 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4">
                <div className="flex items-center gap-2">
                  <Avatar name={post.author.name} src={post.author.avatar} size="sm" />
                  <span className="text-xs text-slate-300 font-medium">{post.author.name}</span>
                </div>
                <Link href={`/blog#${post.slug}`} className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1">
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
