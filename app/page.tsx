'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FilePlus,
  Search,
  Trash2,
  Droplets,
  GlassWater,
  Construction,
  Lightbulb,
  Building2,
  TreePine,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

export default function HomePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [trackingInput, setTrackingInput] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      router.push(`/track/${encodeURIComponent(trackingInput.trim())}`);
    }
  };

  const serviceCategories = [
    { name: t.catGarbage, desc: t.catGarbageDesc, icon: Trash2, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: t.catDrainage, desc: t.catDrainageDesc, icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: t.catWater, desc: t.catWaterDesc, icon: GlassWater, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { name: t.catRoad, desc: t.catRoadDesc, icon: Construction, color: 'text-orange-600', bg: 'bg-orange-50' },
    { name: t.catStreetlight, desc: t.catStreetlightDesc, icon: Lightbulb, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { name: t.catSanitation, desc: t.catSanitationDesc, icon: Building2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: t.catFallenTree, desc: t.catFallenTreeDesc, icon: TreePine, color: 'text-green-600', bg: 'bg-green-50' },
    { name: t.catOther, desc: t.catOtherDesc, icon: HelpCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-10 pb-8 bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 border border-blue-600 p-8 sm:p-12 shadow-xl text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-amber-300 border border-amber-300/40 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.heroBanner}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t.heroTitle1} <br />
            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
              {t.heroTitle2}
            </span>
          </h1>

          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Link
              href="/complaint"
              className="flex items-center justify-center space-x-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm"
            >
              <FilePlus className="w-5 h-5" />
              <span>{t.btnLodge}</span>
            </Link>

            <Link
              href="/track"
              className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm backdrop-blur-md"
            >
              <Search className="w-4 h-4 text-amber-300" />
              <span>{t.btnTrack}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Track Complaint Quick Form */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="text-center space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900">{t.trackSectionTitle}</h2>
            <p className="text-xs text-slate-500">{t.trackSectionSubtitle}</p>
          </div>
          <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder={t.trackPlaceholder}
              className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-mono"
            />
            <button
              type="submit"
              className="bg-gov-navy hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center space-x-2 shadow"
            >
              <span>{t.btnSearchStatus}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </form>
        </div>
      </section>

      {/* Services Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">{t.servicesTitle}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.servicesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {serviceCategories.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={idx}
                href="/complaint"
                className="bg-white border border-slate-200 hover:border-blue-500 hover:shadow-lg rounded-2xl p-5 transition-all group shadow-sm"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`p-2.5 rounded-xl ${item.bg} group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How CivicTrack Works */}
      <section className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-sm">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900">{t.howItWorksTitle}</h2>
          <p className="text-xs text-slate-500">{t.howItWorksSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
          {[
            { step: t.step1Title, icon: FilePlus, text: t.step1Desc },
            { step: t.step2Title, icon: MapPin, text: t.step2Desc },
            { step: t.step3Title, icon: ArrowRight, text: t.step3Desc },
            { step: t.step4Title, icon: Clock, text: t.step4Desc },
            { step: t.step5Title, icon: CheckCircle2, text: t.step5Desc },
            { step: t.step6Title, icon: ShieldCheck, text: t.step6Desc },
          ].map((item, idx) => {
            const StepIcon = item.icon;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center mx-auto text-xs font-bold">
                  <StepIcon className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">{item.step}</h4>
                <p className="text-[11px] text-slate-600 leading-tight">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
