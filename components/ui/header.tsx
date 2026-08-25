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
    <header className="bg-gov-navy text-white border-b border-slate-700 shadow-md sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-[#001D33] py-1.5 px-4 text-xs font-medium text-slate-200 flex justify-between items-center border-b border-slate-700/60">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-semibold text-white">{t.stateGov}</span>
          <span className="text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">{t.portalSubtitle}</span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 hover:text-amber-300 transition-colors px-2.5 py-1 rounded bg-slate-800/90 border border-slate-600 text-xs font-medium"
          >
            <Languages className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold">{language === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center text-slate-950 font-bold shadow-lg group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                {t.appTitle}
              </span>
              <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-400/40">
                V2.0
              </span>
            </div>
            <p className="text-xs text-slate-300 hidden sm:block">{t.appSubtitle}</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          <Link
            href="/"
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              pathname === '/' ? 'bg-slate-800 text-amber-300 font-bold' : 'text-slate-200 hover:text-white hover:bg-slate-800/70'
            }`}
          >
            {t.navHome}
          </Link>
          <Link
            href="/complaint"
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              pathname === '/complaint' ? 'bg-slate-800 text-amber-300 font-bold' : 'text-slate-200 hover:text-white hover:bg-slate-800/70'
            }`}
          >
            {t.navLodge}
          </Link>
          <Link
            href="/track"
            className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
              pathname.startsWith('/track') ? 'bg-slate-800 text-amber-300 font-bold' : 'text-slate-200 hover:text-white hover:bg-slate-800/70'
            }`}
          >
            {t.navTrack}
          </Link>
          <Link
            href="/system/health"
            className="px-3.5 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-800/70 flex items-center space-x-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.navHealth}</span>
          </Link>
        </nav>

        {/* Official Portals Login Dropdown */}
        <div className="flex items-center space-x-3">
          <div className="relative group">
            <button className="flex items-center space-x-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-md shadow transition-all">
              <User className="w-4 h-4" />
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
