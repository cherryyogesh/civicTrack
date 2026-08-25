import React from 'react';
import './globals.css';
import Header from '@/components/ui/header';
import { LanguageProvider } from '@/lib/i18n/context';

export const metadata = {
  title: 'CivicTrack V2.0 - Municipal Public Grievance & Service Monitoring System',
  description: 'Report civic issues, track progress in real-time, and verify resolution with municipal administration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className="bg-white text-slate-900 flex flex-col min-h-screen">
        <LanguageProvider>
          <Header />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <footer className="bg-white border-t border-slate-200 py-8 px-4 text-center text-xs text-slate-600">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div>
                <p className="font-semibold text-slate-900">
                  CivicTrack V2.0 — Municipal Public Grievance & Service Monitoring System
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Government of Andhra Pradesh • Official Public Service Workflow Portal
                </p>
              </div>
              <div className="flex space-x-6 text-slate-600 font-medium">
                <a href="#" className="hover:text-blue-700">Privacy Policy</a>
                <a href="#" className="hover:text-blue-700">Terms of Service</a>
                <a href="#" className="hover:text-blue-700">Accessibility</a>
                <a href="/system/health" className="hover:text-emerald-700 font-semibold text-emerald-700">System Health</a>
              </div>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
