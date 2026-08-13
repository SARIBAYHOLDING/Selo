import React from 'react';
import { ShieldCheck, Sparkles, Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-gray-800/80 bg-gray-950/80 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: App title & Copyright */}
          <div className="flex items-center space-x-3 text-xs text-gray-400">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="font-semibold text-gray-200">SELO - Bireysel Öğrenci Takip & Gelişim Analiz Sistemi</p>
              <p className="text-gray-500 text-[11px]">© {new Date().getFullYear()} Sarıbay Studio. Tüm Hakları Saklıdır.</p>
            </div>
          </div>

          {/* Center: System Status Badge */}
          <div className="flex items-center space-x-2 text-xs bg-gray-900/90 px-3 py-1.5 rounded-full border border-gray-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-gray-300 font-medium">Çevrimdışı Depolama Aktif</span>
            <span className="text-gray-600">|</span>
            <span className="text-amber-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Güvenli Mod
            </span>
          </div>

          {/* Right: Mandatory Branding Signature */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-gray-400">Geliştirici & Tasarım:</span>
            <div className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/30 flex items-center space-x-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-amber-200">
                Powered by Sarıbay Yazılım
              </span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
