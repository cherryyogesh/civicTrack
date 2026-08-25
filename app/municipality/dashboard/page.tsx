'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building,
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  UserPlus,
  RotateCcw,
  Loader2,
  LogOut,
  SlidersHorizontal,
} from 'lucide-react';

interface EmployeeWorkload {
  id: string;
  name: string;
  employeeId: string;
  activeCount: number;
}

interface ComplaintItem {
  id: string;
  publicTrackingCode: string;
  status: string;
  priority: string;
  description: string | null;
  photoUrl: string;
  addressText: string | null;
  slaStatus: string;
  deadline: string;
  category: { name: string };
  ward?: { name: string } | null;
  assignedEmployee?: { id: string; name: string } | null;
}

export default function MunicipalDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<{
    counts: Record<string, number>;
    complaints: ComplaintItem[];
    employees: EmployeeWorkload[];
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Assign Modal State
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintItem | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');
  const [assignPriority, setAssignPriority] = useState<string>('HIGH');
  const [assignSlaHours, setAssignSlaHours] = useState<number>(24);
  const [assigning, setAssigning] = useState<boolean>(false);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await fetch('/api/v1/municipality/dashboard');
      const result = await res.json();
      if (result.success) {
        setData(result);
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const handleAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint || !selectedEmployeeId) return;
    setAssigning(true);

    try {
      const res = await fetch(`/api/v1/complaints/${selectedComplaint.id}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: selectedEmployeeId,
          priority: assignPriority,
          slaHours: assignSlaHours,
        }),
      });

      if (res.ok) {
        setSelectedComplaint(null);
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAssigning(false);
    }
  };

  const handleApproveCompletion = async (complaintId: string) => {
    try {
      const res = await fetch(`/api/v1/complaints/${complaintId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'APPROVE_COMPLETION' }),
      });
      if (res.ok) fetchDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReturnWork = async (complaintId: string) => {
    try {
      const res = await fetch(`/api/v1/complaints/${complaintId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'RETURN_FOR_CORRECTION' }),
      });
      if (res.ok) fetchDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/v1/auth/login', { method: 'DELETE' });
    router.push('/municipality/login');
  };

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading Municipal Head Operations Dashboard...</p>
      </div>
    );
  }

  const { counts, complaints, employees } = data;

  return (
    <div className="space-y-8 pb-12 bg-white">
      {/* Top Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-extrabold text-slate-900">Vijayawada Municipal Corporation (VMC)</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Logged in as: S. Lakshmi Narayana (Municipal Head) • Code: MUNI-VZA
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 transition-colors flex items-center space-x-1"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {[
          { label: 'Total', val: counts.total, color: 'text-slate-900' },
          { label: 'Registered', val: counts.registered, color: 'text-amber-600' },
          { label: 'Assigned', val: counts.assigned, color: 'text-blue-600' },
          { label: 'In Progress', val: counts.inProgress, color: 'text-cyan-600' },
          { label: 'Evidence Review', val: counts.completionSubmitted, color: 'text-purple-600' },
          { label: 'Resolved', val: counts.resolved, color: 'text-emerald-600' },
          { label: 'Overdue SLA', val: counts.overdue, color: 'text-red-600' },
        ].map((card, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">{card.label}</span>
            <span className={`text-xl font-extrabold font-mono ${card.color}`}>{card.val}</span>
          </div>
        ))}
      </div>

      {/* Field Officer Workload Balancing Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Field Officer Active Workload Monitor
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Workload Visibility Active</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {employees.map((emp) => (
            <div key={emp.id} className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm">
              <div>
                <h4 className="text-xs font-bold text-slate-900">{emp.name}</h4>
                <p className="text-[10px] text-slate-500 font-mono">{emp.employeeId}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                  emp.activeCount > 5
                    ? 'bg-red-100 text-red-800 border-red-300'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                }`}
              >
                {emp.activeCount} Active Tasks
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Complaints Table & Action Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">
          Municipal Grievance Dispatch & Review List
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-white text-slate-500 uppercase font-bold border-b border-slate-200 text-[10px]">
              <tr>
                <th className="p-3">Tracking Code</th>
                <th className="p-3">Category</th>
                <th className="p-3">Ward / Area</th>
                <th className="p-3">Status</th>
                <th className="p-3">Assigned Officer</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {complaints.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-bold text-blue-700">{c.publicTrackingCode}</td>
                  <td className="p-3 font-bold text-slate-900">{c.category.name}</td>
                  <td className="p-3">{c.ward?.name || 'General Area'}</td>
                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-bold border uppercase ${
                        c.status === 'RESOLVED'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : c.status === 'COMPLETION_SUBMITTED'
                          ? 'bg-purple-100 text-purple-800 border-purple-300'
                          : 'bg-amber-100 text-amber-900 border-amber-300'
                      }`}
                    >
                      {c.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="p-3">
                    {c.assignedEmployee ? (
                      <span className="text-slate-900 font-bold">{c.assignedEmployee.name}</span>
                    ) : (
                      <span className="text-slate-400 italic">Unassigned</span>
                    )}
                  </td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => setSelectedComplaint(c)}
                      className="bg-slate-100 hover:bg-slate-200 text-blue-700 px-3 py-1.5 rounded-lg text-[11px] font-bold border border-slate-300 transition-colors"
                    >
                      Assign / SLA
                    </button>

                    {c.status === 'COMPLETION_SUBMITTED' && (
                      <>
                        <button
                          onClick={() => handleApproveCompletion(c.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors shadow"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReturnWork(c.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors shadow"
                        >
                          Return
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Assign Field Officer & Set SLA Target
              </h3>
              <button onClick={() => setSelectedComplaint(null)} className="text-slate-400 hover:text-slate-700 text-xs font-bold">
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleAssignSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Field Officer</label>
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  required
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="">-- Choose Field Officer --</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.activeCount} active tasks)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Priority Level</label>
                <select
                  value={assignPriority}
                  onChange={(e) => setAssignPriority(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                  <option value="EMERGENCY">EMERGENCY</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">SLA Target (Hours)</label>
                <input
                  type="number"
                  value={assignSlaHours}
                  onChange={(e) => setAssignSlaHours(parseInt(e.target.value, 10) || 24)}
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-mono font-bold"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  className="w-1/3 bg-slate-100 text-slate-700 py-2.5 rounded-xl text-xs font-bold border border-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={assigning}
                  className="w-2/3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-xs hover:from-amber-500 hover:to-amber-600 transition-all flex items-center justify-center space-x-1 shadow"
                >
                  {assigning ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>CONFIRM ASSIGNMENT</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
