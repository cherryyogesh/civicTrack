'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Languages, User, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

export default function Header() {
  const pathname = usePathname();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="bg-white text-slate-900 border-b border-slate-200 shadow-sm sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-slate-100 py-1.5 px-4 text-xs font-medium text-slate-700 flex justify-between items-center border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
          <span className="font-bold text-slate-900">{t.stateGov}</span>
          <span className="text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-600 font-medium">{t.portalSubtitle}</span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 hover:bg-slate-200 transition-colors px-2.5 py-1 rounded bg-white border border-slate-300 text-xs font-bold text-slate-800 shadow-sm"
          >
            <Languages className="w-3.5 h-3.5 text-blue-600" />
            <span className="font-extrabold">{language === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 font-sans">
                {t.appTitle}
              </span>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-300">
                V2.0
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block font-medium">{t.appSubtitle}</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          <Link
            href="/"
            className={`px-3.5 py-2 rounded-md text-sm font-bold transition-colors ${
              pathname === '/' ? 'bg-blue-50 text-blue-700 font-extrabold border border-blue-200' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navHome}
          </Link>
          <Link
            href="/complaint"
            className={`px-3.5 py-2 rounded-md text-sm font-bold transition-colors ${
              pathname === '/complaint' ? 'bg-blue-50 text-blue-700 font-extrabold border border-blue-200' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navLodge}
          </Link>
          <Link
            href="/track"
            className={`px-3.5 py-2 rounded-md text-sm font-bold transition-colors ${
              pathname.startsWith('/track') ? 'bg-blue-50 text-blue-700 font-extrabold border border-blue-200' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {t.navTrack}
          </Link>
          <Link
            href="/system/health"
            className="px-3.5 py-2 rounded-md text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 flex items-center space-x-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.navHealth}</span>
          </Link>
        </nav>

        {/* Official Portals Login Dropdown */}
        <div className="flex items-center space-x-3">
          <div className="relative group">
            <button className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs px-4 py-2 rounded-md shadow transition-all">
              <User className="w-4 h-4 text-amber-400" />
              <span>{t.navLogin}</span>
            </button>
            <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-2xl py-2 hidden group-hover:block z-50 text-slate-900">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 mb-1">
                {t.selectPortal}
              </div>
              <Link
                href="/employee/login"
                className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
              >
                {t.fieldEmpLoginNav}
              </Link>
              <Link
                href="/municipality/login"
                className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
              >
                {t.muniHeadLoginNav}
              </Link>
              <Link
                href="/state/login"
                className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700"
              >
                {t.stateAdminLoginNav}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
