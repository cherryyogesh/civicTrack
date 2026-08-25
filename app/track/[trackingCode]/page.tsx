'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Shield,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Star,
  RotateCcw,
  Loader2,
  FileCheck,
} from 'lucide-react';
import QRCodeComponent from '@/components/ui/qr-code';
import { useLanguage } from '@/lib/i18n/context';

interface ComplaintDetails {
  id: string;
  publicTrackingCode: string;
  status: string;
  priority: string;
  description: string | null;
  photoUrl: string;
  latitude: number;
  longitude: number;
  addressText: string | null;
  deadline: string;
  slaStatus: string;
  createdAt: string;
  category: { name: string };
  municipality?: { name: string } | null;
  ward?: { name: string } | null;
  workUpdates: Array<{
    id: string;
    status: string;
    notes: string | null;
    photoUrl: string | null;
    evidenceHash: string | null;
    createdAt: string;
    employee?: { name: string } | null;
  }>;
  verifications: Array<{
    id: string;
    isResolved: boolean;
    rating: number | null;
    feedback: string | null;
    rejectionReason: string | null;
    createdAt: string;
  }>;
}

export default function TrackDetailPage() {
  const params = useParams();
  const { t } = useLanguage();
  const trackingCode = params.trackingCode as string;

  const [complaint, setComplaint] = useState<ComplaintDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Citizen Verification Form State
  const [rating, setRating] = useState<number>(5);
  const [feedback, setFeedback] = useState<string>('');
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [verifying, setVerifying] = useState<boolean>(false);
  const [verifySuccess, setVerifySuccess] = useState<string>('');

  useEffect(() => {
    fetchComplaint();
  }, [trackingCode]);

  const fetchComplaint = async () => {
    try {
      const res = await fetch(`/api/v1/complaints/${encodeURIComponent(trackingCode)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Complaint not found');
      }
      setComplaint(data.complaint);
      setLoading(false);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      setErrorMsg(errorMsg);
      setLoading(false);
    }
  };

  const handleVerification = async (isResolved: boolean) => {
    if (!complaint) return;
    setVerifying(true);

    try {
      const res = await fetch(`/api/v1/complaints/${complaint.id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isResolved,
          rating,
          feedback,
          rejectionReason,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit verification');
      }

      setVerifySuccess(data.message);
      setVerifying(false);
      fetchComplaint();
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      alert(`Error: ${errorMsg}`);
      setVerifying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading Public Grievance Records...</p>
      </div>
    );
  }

  if (errorMsg || !complaint) {
    return (
      <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 shadow-md">
        <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
        <h2 className="text-lg font-bold text-slate-900">{t.notFoundTitle}</h2>
        <p className="text-xs text-slate-500">
          {t.notFoundDesc} <span className="font-mono font-bold text-blue-700">{trackingCode}</span>.
        </p>
      </div>
    );
  }

  const completionWorkUpdate = complaint.workUpdates.find(
    (w) => w.status === 'COMPLETION_SUBMITTED' || w.photoUrl
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 bg-white">
      {/* Header Overview Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                {complaint.category.name}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-mono font-bold">{complaint.publicTrackingCode}</span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-1">
              Grievance Details & Workflow Progress
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <span
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase border ${
                complaint.status === 'RESOLVED'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : complaint.status === 'REOPENED'
                  ? 'bg-red-100 text-red-800 border-red-300'
                  : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}
            >
              Status: {complaint.status.replace(/_/g, ' ')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-sm">
            <span className="text-slate-500 block font-medium">Municipal Jurisdiction</span>
            <span className="font-bold text-slate-900">{complaint.municipality?.name || 'Assigned Municipality'}</span>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-sm">
            <span className="text-slate-500 block font-medium">Location & Landmark</span>
            <span className="font-bold text-slate-900 truncate block">{complaint.addressText}</span>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-sm">
            <span className="text-slate-500 block font-medium">{t.targetDeadline}</span>
            <span className="font-bold text-slate-900">
              {new Date(complaint.deadline).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      {/* Verification Widget */}
      {(complaint.status === 'COMPLETION_SUBMITTED' ||
        complaint.status === 'UNDER_VERIFICATION' ||
        complaint.status === 'RESOLVED') && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-6">
          <div className="flex items-center space-x-2 text-blue-700">
            <FileCheck className="w-6 h-6" />
            <h2 className="text-base font-extrabold text-slate-900">{t.verificationTitle}</h2>
          </div>

          {verifySuccess && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3.5 rounded-xl text-xs font-bold">
              {verifySuccess}
            </div>
          )}

          {/* Evidence Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">{t.beforeEvidence}</span>
              <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={complaint.photoUrl} alt="Before Evidence" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-blue-800 block">{t.afterEvidence}</span>
              <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden border border-blue-300">
                {completionWorkUpdate?.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={completionWorkUpdate.photoUrl} alt="After Evidence" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                    Completion evidence submitted
                  </div>
                )}
              </div>
              {completionWorkUpdate?.evidenceHash && (
                <p className="text-[10px] font-mono text-slate-500 truncate">
                  Crypto SHA-256 Hash: {completionWorkUpdate.evidenceHash}
                </p>
              )}
            </div>
          </div>

          {/* Verification Form Actions */}
          {complaint.status !== 'RESOLVED' && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {t.questionResolved}
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-700 font-semibold mb-1">{t.ratingLabel}</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`p-2.5 rounded-lg border transition-colors ${
                          rating >= star ? 'bg-amber-100 border-amber-400 text-amber-600' : 'bg-white border-slate-300 text-slate-400'
                        }`}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder={t.feedbackPlaceholder}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={verifying}
                  onClick={() => handleVerification(true)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2 shadow"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.btnConfirmResolved}</span>
                </button>

                <button
                  type="button"
                  disabled={verifying}
                  onClick={() => {
                    const reason = prompt(t.reopenPrompt);
                    if (reason) {
                      setRejectionReason(reason);
                      handleVerification(false);
                    }
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2 shadow"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.btnReopenComplaint}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Timeline Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3 flex items-center space-x-2">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>{t.workflowTitle}</span>
        </h2>

        <div className="space-y-5 relative pl-4 border-l-2 border-slate-200">
          <div className="relative space-y-1">
            <div className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-blue-600"></div>
            <h4 className="text-xs font-bold text-slate-900">Complaint Registered</h4>
            <p className="text-[11px] text-slate-500">
              Registered by citizen at {new Date(complaint.createdAt).toLocaleString('en-IN')}
            </p>
          </div>

          {complaint.workUpdates.map((update, idx) => (
            <div key={idx} className="relative space-y-1">
              <div className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-amber-500"></div>
              <h4 className="text-xs font-bold text-amber-800">
                {update.status.replace(/_/g, ' ')}
              </h4>
              <p className="text-[11px] text-slate-700 font-medium">{update.notes || 'Status updated.'}</p>
              <span className="text-[10px] text-slate-400 block font-mono">
                {new Date(update.createdAt).toLocaleString('en-IN')}
              </span>
            </div>
          ))}

          {complaint.verifications.map((ver, idx) => (
            <div key={idx} className="relative space-y-1">
              <div className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-emerald-600"></div>
              <h4 className="text-xs font-bold text-emerald-800">
                {ver.isResolved ? 'Citizen Verified Resolution' : 'Citizen Reopened Complaint'}
              </h4>
              {ver.feedback && <p className="text-[11px] text-slate-700 font-medium">"{ver.feedback}"</p>}
              {ver.rating && (
                <div className="flex text-amber-500">
                  {Array.from({ length: ver.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
