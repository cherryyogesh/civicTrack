'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, Navigation, CheckCircle2 } from 'lucide-react';

interface GISPickerProps {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  addressText?: string;
  onLocationChange: (lat: number, lng: number, addressText?: string) => void;
}

export default function GISPicker({
  latitude,
  longitude,
  accuracy,
  addressText,
  onLocationChange,
}: GISPickerProps) {
  const [currentLat, setCurrentLat] = useState<number>(latitude);
  const [currentLng, setCurrentLng] = useState<number>(longitude);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [manualAddress, setManualAddress] = useState<string>(addressText || '');

  useEffect(() => {
    setCurrentLat(latitude);
    setCurrentLng(longitude);
  }, [latitude, longitude]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = parseFloat(pos.coords.latitude.toFixed(6));
        const lng = parseFloat(pos.coords.longitude.toFixed(6));
        setCurrentLat(lat);
        setCurrentLng(lng);
        setIsDetecting(false);
        onLocationChange(lat, lng, manualAddress);
      },
      (err) => {
        console.error('Geolocation error:', err);
        setIsDetecting(false);
        alert('Could not retrieve GPS coordinates. Please use manual location input below.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleManualApply = () => {
    onLocationChange(currentLat, currentLng, manualAddress);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
      <div className="flex justify-between items-center pb-3 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900">Location & Ward Jurisdiction Detection</h3>
        </div>
        <button
          type="button"
          onClick={detectLocation}
          disabled={isDetecting}
          className="flex items-center space-x-1.5 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-300 px-3 py-1.5 rounded-lg font-bold transition-colors"
        >
          <Navigation className={`w-3.5 h-3.5 ${isDetecting ? 'animate-spin' : ''}`} />
          <span>{isDetecting ? 'Detecting GPS...' : 'Use Auto GPS'}</span>
        </button>
      </div>

      {/* Simulated Map / Coordinates Card */}
      <div className="relative w-full h-44 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-between p-3.5 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 flex justify-between items-start">
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold px-2 py-0.5 rounded flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>GIS Grid Active</span>
          </span>
          {accuracy && (
            <span className="text-[10px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
              GPS Accuracy: ±{accuracy}m
            </span>
          )}
        </div>

        <div className="relative z-10 text-center space-y-1 my-auto">
          <div className="inline-flex p-2.5 bg-amber-400/20 text-amber-300 rounded-full border border-amber-400/40 shadow-lg animate-bounce">
            <MapPin className="w-6 h-6" />
          </div>
          <p className="text-xs font-mono font-bold text-amber-300">
            {currentLat.toFixed(4)}° N, {currentLng.toFixed(4)}° E
          </p>
        </div>

        <p className="relative z-10 text-[11px] text-slate-300 truncate text-center font-medium">
          {manualAddress || 'Vijayawada Municipal Corporation - Ward Boundaries Identified'}
        </p>
      </div>

      {/* Manual Latitude/Longitude Override Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label className="block text-slate-700 mb-1 font-semibold">Latitude Coordinate</label>
          <input
            type="number"
            step="0.000001"
            value={currentLat}
            onChange={(e) => setCurrentLat(parseFloat(e.target.value) || 0)}
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-600 font-mono"
          />
        </div>
        <div>
          <label className="block text-slate-700 mb-1 font-semibold">Longitude Coordinate</label>
          <input
            type="number"
            step="0.000001"
            value={currentLng}
            onChange={(e) => setCurrentLng(parseFloat(e.target.value) || 0)}
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-600 font-mono"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-slate-700 mb-1 font-semibold">Address / Landmark (Manual Correction)</label>
          <input
            type="text"
            value={manualAddress}
            onChange={(e) => setManualAddress(e.target.value)}
            placeholder="e.g. Near PNBS Gate 2, Governorpet, Vijayawada"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleManualApply}
        className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-lg text-xs font-bold border border-slate-300 transition-colors"
      >
        Apply Manual Location Correction
      </button>
    </div>
  );
}
