'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

export default function TrackPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [trackingCode, setTrackingCode] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingCode.trim()) {
      router.push(`/track/${encodeURIComponent(trackingCode.trim())}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-8 bg-white">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-xl text-center">
        <div className="w-12 h-12 rounded-full bg-blue-100 border border-blue-300 text-blue-700 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7" />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t.trackerTitle}</h1>
          <p className="text-xs text-slate-500 mt-1">
            {t.trackerSubtitle}
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4 max-w-lg mx-auto">
          <div className="relative">
            <input
              type="text"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              placeholder={t.trackPlaceholder}
              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-mono text-center font-bold"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gov-navy hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm shadow-md"
          >
            <Search className="w-4 h-4 text-amber-400" />
            <span>{t.searchTimelineBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
