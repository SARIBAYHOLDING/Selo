import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpenCheck, 
  CalendarDays, 
  FileText, 
  FileSpreadsheet, 
  Sparkles, 
  Download, 
  Upload, 
  RotateCcw,
  GraduationCap
} from 'lucide-react';
import type { StudentProfile } from '../types';
import { storage } from '../services/storage';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: StudentProfile;
  onDataRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  profile,
  onDataRefresh,
}) => {
  const [showDataMenu, setShowDataMenu] = useState(false);

  // Calculate days remaining until target exam
  const calculateDaysLeft = () => {
    const examDate = new Date(profile.examDate).getTime();
    const today = new Date().getTime();
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tests', label: 'Test & Soru Takibi', icon: BookOpenCheck },
    { id: 'schedule', label: 'Program & Takvim', icon: CalendarDays },
    { id: 'notes', label: 'Ders Notları', icon: FileText },
    { id: 'pdf', label: 'PDF Gelişim Raporu', icon: FileSpreadsheet },
  ];

  const handleExportJSON = () => {
    const jsonStr = storage.exportDataJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SELO_Ogrenci_Veri_Yedegi_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowDataMenu(false);
  };

  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        if (storage.importDataJson(content)) {
          alert('Veriler başarıyla yükledi!');
          onDataRefresh();
        } else {
          alert('Yükleme hatası! Geçersiz JSON dosyası.');
        }
      };
      reader.readAsText(file);
    }
    setShowDataMenu(false);
  };

  const handleReset = () => {
    if (confirm('Tüm veriler varsayılana sıfırlanacak. Emin misiniz?')) {
      storage.resetToDefault();
      onDataRefresh();
      setShowDataMenu(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-800 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand & Profile Welcome */}
          <div className="flex items-center space-x-4">
            <div className="relative group cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-300 p-[2px] shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-amber-400" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-gray-950 rounded-full" />
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
                  SELO TAKİP
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Sparkles className="w-3 h-3 mr-1 animate-pulse" />
                  Bireysel Takip
                </span>
              </div>
              <p className="text-xs text-gray-400 font-medium flex items-center gap-1.5 mt-0.5">
                <span>Öğrenci: <strong className="text-gray-200">{profile.name}</strong></span>
                <span className="text-gray-600">•</span>
                <span className="text-amber-400/90 font-medium">{profile.targetExam}</span>
              </p>
            </div>
          </div>

          {/* Exam Countdown & Data Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Target Exam Countdown Badge */}
            <div className="px-3.5 py-1.5 rounded-xl bg-gray-900/80 border border-gray-800 flex items-center space-x-2">
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Sınava Kalan</div>
                <div className="text-sm font-bold text-amber-400">{calculateDaysLeft()} Gün</div>
              </div>
            </div>

            {/* Backup / Data Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDataMenu(!showDataMenu)}
                className="px-3 py-1.5 text-xs font-medium text-gray-300 bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-xl transition-all flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>Veri Yönetimi</span>
              </button>

              {showDataMenu && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-gray-900 border border-gray-800 shadow-xl py-1 z-50 animate-in fade-in slide-in-from-top-2">
                  <button
                    onClick={handleExportJSON}
                    className="w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-gray-800 flex items-center space-x-2"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Yedek İndir (JSON)</span>
                  </button>
                  
                  <label className="w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-gray-800 flex items-center space-x-2 cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Yedek Yükle</span>
                    <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                  </label>

                  <div className="border-t border-gray-800 my-1"></div>

                  <button
                    onClick={handleReset}
                    className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 flex items-center space-x-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Varsayılana Sıfırla</span>
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-gray-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 shadow-md shadow-amber-500/5'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400 animate-bounce' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
