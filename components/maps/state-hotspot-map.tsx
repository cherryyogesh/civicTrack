'use client';

import React from 'react';
import { Flame, MapPin, AlertTriangle } from 'lucide-react';

interface HotspotItem {
  categoryName: string;
  wardName: string;
  muniName: string;
  count: number;
  lat: number;
  lng: number;
}

interface StateHotspotMapProps {
  hotspots: HotspotItem[];
}

export default function StateHotspotMap({ hotspots }: StateHotspotMapProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-md">
      <div className="flex justify-between items-center pb-3 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Statewide Grievance Hotspot Analysis
          </h3>
        </div>
        <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full font-bold">
          {hotspots.length} Density Clusters Detected
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Heatmap Visual Canvas */}
        <div className="relative h-64 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-4 text-white">
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:14px_14px]"></div>
          
          <div className="relative z-10 w-full space-y-3">
            {hotspots.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-800/90 border border-amber-400/30 rounded-xl p-3 flex justify-between items-center shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 font-bold text-xs">
                    #{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.categoryName}</h4>
                    <p className="text-[11px] text-slate-300">
                      {item.wardName} • {item.muniName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-red-500/20 text-red-300 font-bold text-xs px-2.5 py-1 rounded border border-red-500/40">
                    {item.count} Reports
                  </span>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {item.lat.toFixed(3)}°, {item.lng.toFixed(3)}°
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Signal Summary */}
        <div className="space-y-3 flex flex-col justify-between">
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-amber-800 text-xs font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>Operational Intelligence Signal</span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              High density clusters represent operational workload concentration (e.g. monsoon drainage blockage or waste clearance delays). They serve as signals for resource redistribution.
            </p>
          </div>

          <div className="space-y-2">
            {hotspots.slice(3, 6).map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-slate-800 font-semibold flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>{item.categoryName} - {item.wardName}</span>
                </span>
                <span className="text-slate-600 font-mono font-bold">{item.count} cases</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
