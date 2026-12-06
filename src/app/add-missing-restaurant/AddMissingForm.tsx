'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { submitVerificationRequest } from '@/lib/api';
import { buildRestaurantUrl } from '@/lib/utils';
import { LoginModal } from '@/components/auth/LoginModal';

export function AddMissingForm() {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duplicatePlace, setDuplicatePlace] = useState<{ name: string; city: string; slug?: string } | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setDuplicatePlace(null);

    if (!name.trim() || !city.trim()) {
      setError('Please enter both the restaurant name and city.');
      return;
    }

    if (!user) {
      setIsLoginOpen(true);
      return;
    }

    setSubmitting(true);
    try {
      const combinedAddress = [address.trim(), area.trim(), city.trim()].filter(Boolean).join(', ');
      await submitVerificationRequest({
        restaurant_name: name.trim(),
        owner_name: user.full_name || 'Community Member',
        certificate_url: '',
        type: 'community_addition',
        city: city.trim(),
        address: combinedAddress || city.trim(),
        cuisine: 'Halal',
        halal_status: 'Community Submitted',
        halal_source: details.trim() || 'Community Submission',
        initial_review: details.trim() || undefined,
        initial_rating: 5,
      });
      setSubmitted(true);
      setName('');
      setCity('');
      setArea('');
      setAddress('');
      setDetails('');
    } catch (err: unknown) {
      const typedErr = err as { code?: string; existingPlace?: { name: string; city: string; slug?: string }; message?: string };
      if (typedErr?.code === 'DUPLICATE_PLACE_FOUND' && typedErr?.existingPlace) {
        setDuplicatePlace(typedErr.existingPlace);
      } else {
        setError(typedErr?.message || 'Could not submit restaurant. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-emerald-100 shadow-2xl shadow-emerald-500/10 text-center space-y-6">
        <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Submission Received!</h2>
        <p className="text-slate-600 max-w-md mx-auto">
          Thank you for helping the community. Our team will review your submission and verify its halal status before publishing it.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => setSubmitted(false)} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6 h-12 font-bold">
            Submit Another Place
          </Button>
          <Link href="/search">
            <Button variant="outline" className="rounded-xl px-6 h-12 font-bold border-slate-200">
              Explore Directory
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/60">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Restaurant Details</h2>
            <p className="text-slate-500 text-sm">Tell us everything you know about this place.</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {duplicatePlace && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm space-y-2">
            <p className="font-bold">This restaurant is already listed!</p>
            <p>{duplicatePlace.name} ({duplicatePlace.city}) is already in our directory.</p>
            <Link
              href={buildRestaurantUrl(duplicatePlace.city, duplicatePlace.slug)}
              className="inline-block font-bold text-emerald-700 underline"
            >
              View or review this listing →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Restaurant Name <span className="text-red-500">*</span></label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arsalan, Kebabistan..."
              className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">City <span className="text-red-500">*</span></label>
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. London, Dubai, Kolkata"
                className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Neighborhood / Area</label>
              <Input
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Park Circus, Whitechapel"
                className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Full Address or Google Maps Link</label>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Paste Google Maps URL or type full address"
              className="h-14 rounded-2xl border-slate-100 focus:border-emerald-500 bg-slate-50/50"
            />
          </div>

          <div className="space-y-2 pt-4">
            <label className="text-sm font-bold text-slate-700 ml-1">Halal Status &amp; Additional Info</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full min-h-[120px] p-4 rounded-2xl border border-slate-100 focus:border-emerald-500 bg-slate-50/50 outline-none transition-all resize-none"
              placeholder="Is it certified? Muslim-owned? Do they serve alcohol? Share any details..."
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4">
            <Button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto px-10 h-16 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-lg font-bold shadow-xl shadow-emerald-200 flex items-center justify-center gap-3"
            >
              <Send className="h-5 w-5" />
              {submitting ? 'Submitting...' : user ? 'Submit Restaurant' : 'Sign In & Submit'}
            </Button>
            {!user && (
              <p className="text-xs text-slate-500">Quick Google sign-in required to prevent spam submissions.</p>
            )}
          </div>
        </form>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
