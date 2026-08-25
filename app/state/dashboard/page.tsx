'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield,
  MapPin,
  TrendingUp,
  Download,
  Building2,
  AlertOctagon,
  Award,
  Loader2,
  LogOut,
  Flame,
} from 'lucide-react';
import StateHotspotMap from '@/components/maps/state-hotspot-map';

interface MuniComparison {
  id: string;
  name: string;
  districtName: string;
  totalComplaints: number;
  resolutionRate: number;
  slaComplianceRate: number;
  avgRating: number;
}

interface Hotspot {
  categoryName: string;
  wardName: string;
  muniName: string;
  count: number;
  lat: number;
  lng: number;
}

export default function StateDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<{
    districtsCount: number;
    municipalitiesCount: number;
    statusCounts: Record<string, number>;
    overallResolutionRate: number;
    avgSatisfaction: string;
    municipalComparison: MuniComparison[];
    hotspots: Hotspot[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStateData();
  }, []);

  const fetchStateData = async () => {
    try {
      const res = await fetch('/api/v1/state/dashboard');
      const result = await res.json();
      if (result.success) {
        setData(result);
      }
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (!data) return;
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Municipality,District,TotalComplaints,ResolutionRate,SLAComplianceRate,Rating\n' +
      data.municipalComparison
        .map(
          (m) =>
            `"${m.name}","${m.districtName}",${m.totalComplaints},${m.resolutionRate}%,${m.slaComplianceRate}%,${m.avgRating.toFixed(1)}`
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CivicTrack_State_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogout = async () => {
    await fetch('/api/v1/auth/login', { method: 'DELETE' });
    router.push('/state/login');
  };

  if (loading || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3 bg-white">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Loading State Monitoring Dashboard...</p>
      </div>
    );
  }

  const { statusCounts, municipalComparison, hotspots } = data;

  return (
    <div className="space-y-8 pb-12 bg-white">
      {/* Top Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-extrabold text-slate-900">Government of Andhra Pradesh • State Portal</h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Logged in as: K. Rajeshwar Rao (IAS) • State Municipal Commissioner
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-gov-navy hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors shadow"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Export Analytics CSV</span>
          </button>
          <button
            onClick={handleLogout}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-300 transition-colors flex items-center space-x-1"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Statewide Overview Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Registered</span>
          <span className="text-2xl font-extrabold text-slate-900 font-mono">{statusCounts.total}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">In Progress</span>
          <span className="text-2xl font-extrabold text-cyan-700 font-mono">{statusCounts.inProgress}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Statewide Resolution Rate</span>
          <span className="text-2xl font-extrabold text-emerald-700 font-mono">{data.overallResolutionRate}%</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">SLA Breaches</span>
          <span className="text-2xl font-extrabold text-red-600 font-mono">{statusCounts.slaViolations}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Reopened Cases</span>
          <span className="text-2xl font-extrabold text-amber-700 font-mono">{statusCounts.reopened}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1 shadow-sm">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Avg Citizen Rating</span>
          <span className="text-2xl font-extrabold text-amber-600 font-mono">{data.avgSatisfaction} / 5</span>
        </div>
      </div>

      {/* Hotspots Component */}
      <StateHotspotMap hotspots={hotspots} />

      {/* Municipal Performance Comparison Matrix */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex justify-between items-center border-b border-slate-200 pb-3">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Municipal Corporation Comparative Performance Matrix
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Audited Compliance Rules</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-white text-slate-500 uppercase font-bold border-b border-slate-200 text-[10px]">
              <tr>
                <th className="p-3">Municipality</th>
                <th className="p-3">District</th>
                <th className="p-3">Total Grievances</th>
                <th className="p-3">Resolution Rate</th>
                <th className="p-3">SLA Compliance Rate</th>
                <th className="p-3">Citizen Satisfaction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {municipalComparison.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-bold text-slate-900">{m.name}</td>
                  <td className="p-3 text-slate-500">{m.districtName}</td>
                  <td className="p-3 font-mono font-bold text-slate-900">{m.totalComplaints}</td>
                  <td className="p-3">
                    <span className="font-extrabold text-emerald-700">{m.resolutionRate}%</span>
                  </td>
                  <td className="p-3">
                    <span className="font-extrabold text-blue-700">{m.slaComplianceRate}%</span>
                  </td>
                  <td className="p-3 font-bold text-amber-600">★ {m.avgRating.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
