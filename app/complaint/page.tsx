'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, MapPin, AlertCircle, FileText, CheckCircle2, ArrowRight, Shield, Loader2 } from 'lucide-react';
import GISPicker from '@/components/maps/gis-picker';
import { useLanguage } from '@/lib/i18n/context';

interface Category {
  id: string;
  code: string;
  name: string;
  defaultSlaHours: number;
}

export default function LodgeComplaintPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Form State
  const [photoUrl, setPhotoUrl] = useState<string>(
    'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=60'
  );
  const [categoryId, setCategoryId] = useState<string>('');
  const [latitude, setLatitude] = useState<number>(16.5062);
  const [longitude, setLongitude] = useState<number>(80.648);
  const [accuracy, setAccuracy] = useState<number | null>(8.5);
  const [addressText, setAddressText] = useState<string>('Governorpet, Vijayawada Municipal Corporation');
  const [description, setDescription] = useState<string>('');

  const [step, setStep] = useState<number>(1);

  useEffect(() => {
    setCategories([
      { id: 'cat-1', code: 'GARBAGE', name: t.catGarbage, defaultSlaHours: 24 },
      { id: 'cat-2', code: 'DRAINAGE', name: t.catDrainage, defaultSlaHours: 36 },
      { id: 'cat-3', code: 'WATER', name: t.catWater, defaultSlaHours: 24 },
      { id: 'cat-4', code: 'ROAD', name: t.catRoad, defaultSlaHours: 72 },
      { id: 'cat-5', code: 'STREETLIGHT', name: t.catStreetlight, defaultSlaHours: 24 },
      { id: 'cat-6', code: 'PUBLIC_SANITATION', name: t.catSanitation, defaultSlaHours: 12 },
      { id: 'cat-7', code: 'FALLEN_TREE', name: t.catFallenTree, defaultSlaHours: 12 },
      { id: 'cat-8', code: 'OTHER', name: t.catOther, defaultSlaHours: 48 },
    ]);
    setLoading(false);
  }, [language, t]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Invalid file format. Only JPEG, PNG, and WebP images are permitted.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File size exceeds maximum limit of 10MB.');
      return;
    }

    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleLocationChange = (lat: number, lng: number, addr?: string) => {
    setLatitude(lat);
    setLongitude(lng);
    if (addr) setAddressText(addr);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId) {
      setErrorMsg('Please select a complaint category');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/v1/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryId,
          photoUrl,
          latitude,
          longitude,
          accuracy,
          addressText,
          description,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit complaint');
      }

      router.push(`/complaint/success?code=${data.complaint.publicTrackingCode}`);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setErrorMsg(errorMsg);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading Municipal Grievance Portal...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 bg-white">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-extrabold text-slate-900">{t.lodgeTitle}</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {t.lodgeSubtitle}
          </p>
        </div>
        <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full font-bold">
          {t.stepCountPrefix} {step} of 4
        </span>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-md">
        {/* Step 1: Photo Evidence */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
              <Camera className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t.step1Header}
              </h2>
            </div>

            <div className="space-y-3">
              <div className="relative w-full h-56 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center">
                {photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photoUrl} alt="Complaint Evidence" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-slate-400 text-xs">No photo selected</div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <label className="flex-1 w-full flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-300 px-4 py-3 rounded-xl cursor-pointer text-xs font-bold transition-colors">
                  <Camera className="w-4 h-4" />
                  <span>{t.choosePhotoBtn}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
              <p className="text-[11px] text-slate-500">{t.photoGuide}</p>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 shadow"
            >
              <span>{t.nextConfirmLocation}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Location / GIS */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t.step2Header}
              </h2>
            </div>

            <GISPicker
              latitude={latitude}
              longitude={longitude}
              accuracy={accuracy}
              addressText={addressText}
              onLocationChange={handleLocationChange}
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-sm border border-slate-300"
              >
                {t.btnBack}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 shadow"
              >
                <span>{t.nextCategory}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Category & Description */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t.step3Header}
              </h2>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">{t.selectCategoryLabel}</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    className={`p-3.5 rounded-xl border text-left text-xs transition-all flex justify-between items-center ${
                      categoryId === cat.id
                        ? 'bg-blue-50 border-blue-600 text-blue-900 font-extrabold shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] font-mono font-bold text-blue-700">SLA: {cat.defaultSlaHours}h</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold text-slate-700">{t.descriptionLabel}</label>
                <span className="text-[10px] text-slate-500 font-mono">{description.length} / 500</span>
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 500))}
                rows={3}
                placeholder={t.descriptionPlaceholder}
                className="w-full bg-white border border-slate-300 rounded-xl p-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-sm border border-slate-300"
              >
                {t.btnBack}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!categoryId) {
                    setErrorMsg('Please select a category before proceeding');
                    return;
                  }
                  setErrorMsg('');
                  setStep(4);
                }}
                className="w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 shadow"
              >
                <span>{t.btnReviewSubmission}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Final Review & Submit */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                {t.step4Header}
              </h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">{t.reviewCategory}</span>
                <span className="font-extrabold text-blue-900">
                  {categories.find((c) => c.id === categoryId)?.name || 'Selected'}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">{t.reviewCoords}</span>
                <span className="font-mono font-bold text-slate-800">
                  {latitude.toFixed(4)}° N, {longitude.toFixed(4)}° E
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">{t.reviewAddress}</span>
                <span className="text-slate-900 font-bold">{addressText}</span>
              </div>
              <div>
                <span className="text-slate-500 font-medium block mb-1">{t.reviewDesc}</span>
                <p className="text-slate-800 italic">{description || 'No description provided.'}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={submitting}
                className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-sm border border-slate-300"
              >
                {t.btnBack}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 shadow-lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.submittingText}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.btnSubmitComplaint}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
