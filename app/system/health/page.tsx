'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, RefreshCw, Shield, Server, Database, HardDrive, Bell, Map } from 'lucide-react';
import { SystemHealthReport } from '@/lib/monitoring/health';

export default function SystemHealthPage() {
  const [health, setHealth] = useState<SystemHealthReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchHealth();
  }, []);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealth(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: 'GREEN' | 'YELLOW' | 'RED') => {
    if (status === 'GREEN') {
      return (
        <span className="inline-flex items-center space-x-1 bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>HEALTHY (GREEN)</span>
        </span>
      );
    }
    if (status === 'YELLOW') {
      return (
        <span className="inline-flex items-center space-x-1 bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-1 rounded-full">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>DEGRADED (YELLOW)</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center space-x-1 bg-red-100 text-red-800 border border-red-300 text-xs font-bold px-3 py-1 rounded-full">
        <XCircle className="w-3.5 h-3.5" />
        <span>CRITICAL (RED)</span>
      </span>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md flex justify-between items-center">
        <div>
          <div className="flex items-center space-x-2">
            <Server className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-extrabold text-slate-900">Infrastructure & Operational System Health</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time Subsystem Monitoring & Health Diagnostic Status
          </p>
        </div>

        <button
          onClick={fetchHealth}
          className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Check</span>
        </button>
      </div>

      {health && (
        <div className="space-y-6">
          {/* Overall Health Status Banner */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex justify-between items-center shadow-md">
            <div>
              <span className="text-xs text-slate-500 font-bold block uppercase">Overall Platform Health</span>
              <div className="mt-1">{getStatusBadge(health.overallStatus)}</div>
            </div>
            <div className="text-right text-xs text-slate-500 space-y-0.5 font-mono font-medium">
              <p>System Uptime: {health.uptimeSeconds} seconds</p>
              <p>Timestamp: {new Date(health.timestamp).toLocaleString('en-IN')}</p>
            </div>
          </div>

          {/* Subsystem Component Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Next.js App Server', key: 'application', icon: Server },
              { title: 'Prisma / Database Layer', key: 'database', icon: Database },
              { title: 'Object Storage Abstraction', key: 'storage', icon: HardDrive },
              { title: 'Notification System', key: 'notifications', icon: Bell },
              { title: 'GIS & Leaflet Map Provider', key: 'maps', icon: Map },
              { title: 'Session & Auth Service', key: 'authentication', icon: Shield },
            ].map((sub, idx) => {
              const comp = health.components[sub.key as keyof typeof health.components];
              const IconComp = sub.icon;
              return (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 shadow-sm">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <IconComp className="w-4 h-4 text-blue-600" />
                      <h3 className="text-xs font-extrabold text-slate-900 uppercase">{sub.title}</h3>
                    </div>
                    {getStatusBadge(comp.status)}
                  </div>
                  <p className="text-xs text-slate-600 italic">{comp.message}</p>
                  {comp.latencyMs !== undefined && (
                    <p className="text-[11px] font-mono text-emerald-700 font-bold">Response Latency: {comp.latencyMs}ms</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
