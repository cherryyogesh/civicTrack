'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Printer, Search, Shield, ArrowRight, Copy, Check } from 'lucide-react';
import QRCodeComponent from '@/components/ui/qr-code';
import { useLanguage } from '@/lib/i18n/context';

function SuccessContent() {
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const trackingCode = searchParams.get('code') || 'CT-AP-2026-000101';
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const trackUrl = `${origin}/track/${trackingCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Printable Receipt Container */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-xl print:shadow-none print:border-none">
        <div className="text-center space-y-2 border-b border-slate-200 pb-6">
          <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto print:hidden">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <span className="text-xs font-bold text-amber-700 tracking-wider uppercase">
            {t.successTitle}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {t.successHeader}
          </h1>
          <p className="text-xs text-slate-500">
            {t.stateGov} • {t.appSubtitle}
          </p>
        </div>

        {/* Tracking Code Highlight */}
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-5 text-center space-y-2">
          <span className="text-xs text-amber-800 uppercase font-bold tracking-wider">
            {t.trackingCodeLabel}
          </span>
          <div className="flex items-center justify-center space-x-3">
            <span className="text-2xl sm:text-3xl font-mono font-extrabold text-slate-900 tracking-wider">
              {trackingCode}
            </span>
            <button
              onClick={handleCopy}
              className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold print:hidden border border-slate-300 transition-colors shadow-sm"
              title="Copy Tracking Code"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* QR Code & Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center border-b border-slate-200 pb-6">
          <div className="flex flex-col items-center justify-center space-y-2">
            <QRCodeComponent value={trackUrl} size={150} />
            <span className="text-[11px] text-slate-500 font-mono">
              {t.scanQrNotice}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">{t.regDateLabel}</span>
              <span className="font-bold text-slate-900">
                {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">{t.jurisdictionLabel}</span>
              <span className="font-bold text-slate-900">
                Vijayawada Municipal Corp.
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">{t.initialStatusLabel}</span>
              <span className="font-bold text-amber-700">{t.statusRegistered}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">{t.slaConfigLabel}</span>
              <span className="font-bold text-slate-900">24 to 48 Hours</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="w-full sm:w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-xl border border-slate-300 transition-colors flex items-center justify-center space-x-2 text-xs"
          >
            <Printer className="w-4 h-4" />
            <span>{t.btnPrintReceipt}</span>
          </button>

          <Link
            href={`/track/${trackingCode}`}
            className="w-full sm:w-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-3 rounded-xl hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 text-xs shadow-md"
          >
            <Search className="w-4 h-4" />
            <span>{t.btnTrackTimeline}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="text-center text-xs text-slate-500 py-12">Loading acknowledgement...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
