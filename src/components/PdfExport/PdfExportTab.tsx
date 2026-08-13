import React, { useState, useRef } from 'react';
import { 
  Download, 
  Sparkles, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  UserCheck
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { TestResult, StudySession, StudyGoal, StudentProfile, CoachNote } from '../../types';

interface PdfExportTabProps {
  tests: TestResult[];
  sessions: StudySession[];
  goals: StudyGoal[];
  profile: StudentProfile;
  coachNotes: CoachNote[];
}

export const PdfExportTab: React.FC<PdfExportTabProps> = ({
  tests,
  sessions,
  goals: _goals,
  profile,
  coachNotes,
}) => {
  const [dateRange, setDateRange] = useState<string>('all'); // '7days', '30days', 'all'
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // Filter tests based on selected date range
  const getFilteredTests = () => {
    if (dateRange === 'all') return tests;
    const now = new Date().getTime();
    const daysLimit = dateRange === '7days' ? 7 : 30;
    const limitTime = now - daysLimit * 24 * 60 * 60 * 1000;
    return tests.filter((t) => new Date(t.date).getTime() >= limitTime);
  };

  const filteredTests = getFilteredTests();

  // Metrics Calculation
  const totalQuestions = filteredTests.reduce((acc, t) => acc + t.totalQuestions, 0);
  const totalCorrect = filteredTests.reduce((acc, t) => acc + t.correct, 0);
  const avgNet = filteredTests.length > 0 ? (filteredTests.reduce((acc, t) => acc + t.net, 0) / filteredTests.length).toFixed(2) : '0';
  const successPercentage = totalQuestions > 0 ? ((totalCorrect / totalQuestions) * 100).toFixed(1) : '0';

  const totalStudyMinutes = Math.round(sessions.reduce((acc, s) => acc + s.durationSeconds, 0) / 60);

  // Automatic System Evaluation / Advice Generator
  const generateAutoRecommendation = () => {
    const successVal = parseFloat(successPercentage);
    if (successVal >= 80) {
      return `SELO'nun performans düzeyi üst seviyede (%${successPercentage} başarı). Özellikle sayısal ve eşit ağırlık soru çözüm hızı sınava hazırlık temposuna tam uyum gösteriyor. Mevcut deneme rutininin korunması ve eksik bırakılan 1-2 zor konu başlığına soru bankası düzeyinde odaklanılması tavsiye edilir.`;
    } else if (successVal >= 60) {
      return `SELO düzenli bir çalışma grafiği çiziyor (%${successPercentage} başarı). Konu kavrama oranı iyi düzeyde olup, yanlış yapılan soruların konularına özel 15'er dakikalık günlük tekrar periyotları eklenmesi ve zaman yönetiminin pekiştirilmesi önerilmektedir.`;
    } else {
      return `SELO'nun temel konu anlatım tekrarlarına ve soru çözerken süre takibine öncelik vermesi gerekmektedir. Yanlış ve boş bırakılan soruların koç/öğretmen eşliğinde çözümlenmesi başarı ivmesini hızla artıracaktır.`;
    }
  };

  const autoRecommendation = generateAutoRecommendation();

  // High Resolution PDF Generation Engine
  const handleExportPDF = async () => {
    const element = reportRef.current;
    if (!element) return;

    setIsGenerating(true);

    try {
      // Use html2canvas with scale 2 for high density rendering
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#0b0f19',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Add extra pages if long content
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`SELO_Gelisim_Raporu_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.error('PDF Export error:', err);
      alert('PDF oluşturulurken bir hata oluştu.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Header & Export Options */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-gray-800">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gelişim Raporu Engine</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Veli & Koç PDF Sunum Raporu</h2>
          <p className="text-xs text-gray-400 mt-1">
            SELO'nun tüm istatistiklerini içeren yüksek kalitede akademik gelişim raporu üret.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
          >
            <option value="all">Tüm Zamanlar Raporu</option>
            <option value="30days">Son 30 Gün Raporu</option>
            <option value="7days">Son 7 Gün Raporu</option>
          </select>

          <button
            onClick={handleExportPDF}
            disabled={isGenerating}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-gray-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            {isGenerating ? (
              <span>PDF Hazırlanıyor...</span>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Tek Tıkla PDF İndir</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Printable Report Canvas Document (Preview & Target for html2canvas) */}
      <div className="flex justify-center">
        <div
          ref={reportRef}
          className="w-full max-w-4xl bg-gray-950 text-gray-100 p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl space-y-8"
        >
          {/* 1. PDF Header & Branding Banner */}
          <div className="border-b border-gray-800 pb-6 flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-wide">
                    SELO AKADEMİK GELİŞİM & TAKİP RAPORU
                  </h1>
                  <p className="text-xs text-amber-400/90 font-medium mt-0.5">
                    Bireysel Performans & Koçluk Değerlendirme Çıktısı
                  </p>
                </div>
              </div>
            </div>

            <div className="text-right text-xs text-gray-400 font-mono">
              <div>Rapor Tarihi: <strong className="text-gray-200">{new Date().toLocaleDateString('tr-TR')}</strong></div>
              <div>Hedef Sınav: <strong className="text-amber-400">{profile.targetExam}</strong></div>
            </div>
          </div>

          {/* 2. Executive Summary Cards Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-gray-900 border border-gray-800">
              <span className="text-[11px] text-gray-400 font-medium">Toplam Soru</span>
              <div className="text-2xl font-black text-white mt-1">{totalQuestions}</div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-900 border border-gray-800">
              <span className="text-[11px] text-gray-400 font-medium">Ortalama Net</span>
              <div className="text-2xl font-black text-amber-400 mt-1">{avgNet}</div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-900 border border-gray-800">
              <span className="text-[11px] text-gray-400 font-medium">Başarı Oranı</span>
              <div className="text-2xl font-black text-emerald-400 mt-1">%{successPercentage}</div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-900 border border-gray-800">
              <span className="text-[11px] text-gray-400 font-medium">Çalışma Süresi</span>
              <div className="text-2xl font-black text-cyan-400 mt-1">{(totalStudyMinutes / 60).toFixed(1)} Saat</div>
            </div>
          </div>

          {/* 3. Coach / System AI Evaluation Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-gray-900 via-amber-950/20 to-gray-900 border border-amber-500/30 space-y-3">
            <div className="flex items-center space-x-2">
              <UserCheck className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold text-white">Koç & Sistem Performans Değerlendirmesi</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              {autoRecommendation}
            </p>

            {coachNotes.length > 0 && (
              <div className="pt-3 border-t border-gray-800/80 text-xs text-gray-400">
                <strong className="text-amber-400">Koç Notu ({coachNotes[0].author}):</strong> "{coachNotes[0].content}"
              </div>
            )}
          </div>

          {/* 4. Detailed Test Dökümü Table */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Çözülen Testler & Net Dağılımı ({filteredTests.length} Test)
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-gray-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-900 text-gray-400 font-semibold border-b border-gray-800">
                  <tr>
                    <th className="py-3 px-4">Tarih</th>
                    <th className="py-3 px-4">Ders</th>
                    <th className="py-3 px-4">Konu</th>
                    <th className="py-3 px-4 text-center">Soru</th>
                    <th className="py-3 px-4 text-center">D / Y / B</th>
                    <th className="py-3 px-4 text-center">Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60 text-gray-300">
                  {filteredTests.map((test) => (
                    <tr key={test.id}>
                      <td className="py-3 px-4 font-mono text-gray-400">{test.date}</td>
                      <td className="py-3 px-4 font-bold text-amber-400">{test.subject}</td>
                      <td className="py-3 px-4 font-medium text-white">{test.topic}</td>
                      <td className="py-3 px-4 text-center font-bold">{test.totalQuestions}</td>
                      <td className="py-3 px-4 text-center font-mono">
                        <span className="text-emerald-400">{test.correct}</span> /{' '}
                        <span className="text-rose-400">{test.wrong}</span> /{' '}
                        <span className="text-gray-400">{test.empty}</span>
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-amber-400">
                        {test.net.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Mandatory Footer Branding Signature */}
          <div className="pt-6 border-t border-gray-800 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SELO Bireysel Takip & Gelişim Analiz Platformu</span>
            </div>
            
            <div className="font-bold text-amber-400 tracking-wide">
              Powered by Sarıbay Yazılım | Sarıbay Studio
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
