'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Phone,
  Sparkles,
  Headphones,
  Zap
} from 'lucide-react';
import { Card, Badge, Button, Input } from '@/components/ui';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Sales Inquiry',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="relative py-12 lg:py-20">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-violet-600/20 via-indigo-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="violet">WE'RE HERE TO HELP</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-[family-name:var(--font-outfit)] tracking-tight">
            Contact the CoachX Team
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Have questions about our platform, need a custom demo, or want technical assistance? Drop us a line below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="glass" className="p-8 space-y-6 border-violet-500/30">
              <div className="space-y-2">
                <Badge variant="emerald">RESPONSIVE SUPPORT</Badge>
                <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">
                  Reach Out Directly
                </h3>
                <p className="text-xs text-slate-400">
                  Our dedicated support and sales specialists respond in under 2 hours during active business windows.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-violet-600/10 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">General & Support Email</p>
                    <p className="text-slate-400">support@coachx.app</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Sales & Enterprise Line</p>
                    <p className="text-slate-400">+1 (800) 555-0199</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-600/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Support Hours</p>
                    <p className="text-slate-400">Monday - Friday: 8am - 8pm EST</p>
                    <p className="text-slate-500 text-[11px]">24/7 Monitoring for Enterprise</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Headquarters</p>
                    <p className="text-slate-400">500 Tech Plaza, Suite 400<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="outline" className="p-6 border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold">
                <Headphones className="w-4 h-4" />
                <span>Looking for immediate self-serve answers?</span>
              </div>
              <p className="text-xs text-slate-400">
                Check out our interactive FAQ search for answers regarding billing, client setup, and AI tools.
              </p>
              <Link href="/faq" className="text-xs text-violet-400 hover:underline font-semibold block pt-1">
                Browse FAQ Directory &rarr;
              </Link>
            </Card>
          </div>

          {/* Right Column: Contact Form or Confirmation */}
          <div className="lg:col-span-7">
            <Card variant="glass" className="p-8 sm:p-10 border-violet-500/30 relative">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)] mb-1">
                      Send Us a Message
                    </h3>
                    <p className="text-xs text-slate-400">
                      Fill out the details below and we will get back to you promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Your Full Name"
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="input-base"
                    >
                      <option value="Sales Inquiry">Sales Inquiry & Enterprise Demo</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Billing & Plans">Billing & Subscription Questions</option>
                      <option value="Partnership & Press">Partnership & Media</option>
                      <option value="Other">Other / General Feedback</option>
                    </select>
                  </div>

                  <Input
                    label="Subject"
                    type="text"
                    required
                    placeholder="Questions about Enterprise team plan"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Your Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us how we can help your coaching practice..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-base py-3 resize-none"
                    />
                  </div>

                  <Button type="submit" disabled={loading} className="w-full shadow-lg shadow-violet-600/30">
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-1" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                /* Instant Confirmation Feedback Banner */
                <div className="text-center py-10 space-y-6 animate-scale-in">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <Badge variant="emerald">MESSAGE DELIVERED</Badge>
                    <h3 className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-white">
                      Thank You, {formData.name}!
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      We've received your message regarding <span className="text-violet-300 font-semibold">"{formData.subject || formData.category}"</span>. A CoachX specialist will reply to <span className="text-emerald-400 font-medium">{formData.email}</span> shortly.
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-center gap-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', category: 'Sales Inquiry', subject: '', message: '' });
                      }}
                    >
                      Send Another Message
                    </Button>
                    <Link href="/">
                      <Button size="sm">
                        Return to Home
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
