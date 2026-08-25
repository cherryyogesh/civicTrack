'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Navigation,
  Play,
  Upload,
  CheckCircle2,
  Clock,
  MapPin,
  AlertTriangle,
  Loader2,
  Camera,
  LogOut,
} from 'lucide-react';

interface AssignedTask {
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
  category: { name: string };
  ward?: { name: string } | null;
}

export default function EmployeeDashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<AssignedTask[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Evidence Upload State
  const [selectedTask, setSelectedTask] = useState<AssignedTask | null>(null);
  const [completionPhoto, setCompletionPhoto] = useState<string>(
    'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=600&auto=format&fit=crop&q=60'
  );
  const [workNotes, setWorkNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    fetchAssignedTasks();
  }, []);

  const fetchAssignedTasks = async () => {
    try {
      const res = await fetch('/api/v1/complaints?limit=20');
      const data = await res.json();
      if (data.success) {
        setTasks(data.complaints);
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const handleStartWork = async (taskId: string) => {
    try {
      const res = await fetch(`/api/v1/complaints/${taskId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'START_WORK' }),
      });
      if (res.ok) {
        fetchAssignedTasks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitEvidence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask) return;
    setSubmitting(true);

    try {
      const res = await fetch(`/api/v1/complaints/${selectedTask.id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SUBMIT_COMPLETION',
          photoUrl: completionPhoto,
          notes: workNotes,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSelectedTask(null);
        setWorkNotes('');
        fetchAssignedTasks();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/v1/auth/login', { method: 'DELETE' });
    router.push('/employee/login');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading Assigned Work Schedule...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12 bg-white">
      {/* Employee Top Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md flex justify-between items-center">
        <div>
          <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
            Field Officer Operations Dashboard
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">M. Srinivas (Sanitation Officer)</h1>
          <p className="text-xs text-slate-500">ID: EMP-VZA-001 • Vijayawada Municipal Corp</p>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 transition-colors flex items-center space-x-1"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>

      {/* Task Cards List */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
          <span>Assigned Grievances ({tasks.length})</span>
          <span className="text-xs text-blue-700 font-mono font-bold">Mobile Dispatch Active</span>
        </h2>

        {tasks.map((task) => (
          <div key={task.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">{task.category.name}</span>
                <h3 className="text-sm font-extrabold text-slate-900 font-mono">{task.publicTrackingCode}</h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded text-[11px] font-extrabold border uppercase ${
                  task.status === 'IN_PROGRESS'
                    ? 'bg-blue-100 text-blue-800 border-blue-300'
                    : task.status === 'COMPLETION_SUBMITTED'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}
              >
                {task.status.replace(/_/g, ' ')}
              </span>
            </div>

            <p className="text-xs text-slate-700 italic bg-white p-3 rounded-xl border border-slate-200">
              "{task.description || 'No citizen description provided.'}"
            </p>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="flex items-center space-x-1 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                <span className="truncate font-semibold">{task.addressText}</span>
              </div>
              <div className="flex items-center space-x-1 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                <span>Target: {new Date(task.deadline).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            {/* Task Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
              <a
                href={`https://maps.google.com/?q=${task.latitude},${task.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-xl text-xs font-bold border border-slate-300 transition-colors flex items-center justify-center space-x-1"
              >
                <Navigation className="w-3.5 h-3.5 text-blue-600" />
                <span>Navigate Map</span>
              </a>

              {task.status !== 'IN_PROGRESS' && task.status !== 'COMPLETION_SUBMITTED' && (
                <button
                  onClick={() => handleStartWork(task.id)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1 shadow"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>START WORK</span>
                </button>
              )}

              {task.status === 'IN_PROGRESS' && (
                <button
                  onClick={() => setSelectedTask(task)}
                  className="flex-1 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-xs hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-1 shadow"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>SUBMIT PROOF</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Completion Evidence Submission Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Submit Work Completion Evidence
              </h3>
              <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-slate-700 text-xs font-bold">
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmitEvidence} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Completion Photo Evidence *</label>
                <div className="w-full h-40 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={completionPhoto} alt="Completion Proof" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Work Officer Notes (Optional)</label>
                <textarea
                  value={workNotes}
                  onChange={(e) => setWorkNotes(e.target.value)}
                  rows={3}
                  placeholder="Describe work performed, equipment used, or materials deployed..."
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-[10px] font-mono text-slate-600">
                A SHA-256 cryptographic evidence hash will be generated for immutable evidence verification.
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="w-1/3 bg-slate-100 text-slate-700 py-2.5 rounded-xl text-xs font-bold border border-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-xs hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-2 shadow"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>SUBMIT EVIDENCE</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
