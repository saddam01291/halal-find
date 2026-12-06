'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(subject.trim() || `FindHalal Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:halal.food@findhalalonly.com?subject=${mailSubject}&body=${mailBody}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-emerald-100 shadow-2xl shadow-emerald-500/10 text-center space-y-5">
        <div className="h-14 w-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Ready to Send</h2>
        <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
          Your email app should open with your message pre-addressed to <strong>halal.food@findhalalonly.com</strong>. You can also message us directly on WhatsApp at <strong>+91 8371962838</strong>.
        </p>
        <Button
          type="button"
          onClick={() => setSent(false)}
          variant="outline"
          className="rounded-xl px-6 h-11 font-bold border-slate-200"
        >
          Write Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/60">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Send us a message</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
          <Input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="How can we help?"
            className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full min-h-[200px] p-4 rounded-2xl border border-slate-100 focus:border-emerald-500 bg-slate-50/50 outline-none transition-all resize-none"
            placeholder="Tell us more about what's on your mind..."
          />
        </div>

        <Button
          type="submit"
          className="w-full md:w-auto px-12 h-16 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-lg font-bold shadow-xl shadow-emerald-200 flex items-center gap-3"
        >
          <Send className="h-5 w-5" />
          Send Message
        </Button>

        <p className="text-center text-xs text-slate-400 pt-4">
          By sending a message, you agree to our{' '}
          <Link href="/terms" className="underline hover:text-slate-600">Terms of Service</Link> and{' '}
          <Link href="/privacy" className="underline hover:text-slate-600">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
}
