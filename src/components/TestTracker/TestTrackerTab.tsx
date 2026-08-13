import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  BookOpen, 
  Sparkles
} from 'lucide-react';
import type { TestResult, SubjectName } from '../../types';
import { storage } from '../../services/storage';

interface TestTrackerTabProps {
  tests: TestResult[];
  onDataChange: () => void;
}

export const TestTrackerTab: React.FC<TestTrackerTabProps> = ({ tests, onDataChange }) => {
  const [showFormModal, setShowFormModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('Tümü');
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<string>('Tümü');

  // New Test Form State
  const [formData, setFormData] = useState<{
    date: string;
    subject: SubjectName;
    topic: string;
    totalQuestions: number;
    correct: number;
    wrong: number;
    empty: number;
    difficulty: 'Kolay' | 'Orta' | 'Zor';
    durationMinutes: number;
    notes: string;
  }>({
    date: new Date().toISOString().split('T')[0],
    subject: 'Matematik',
    topic: '',
    totalQuestions: 30,
    correct: 25,
    wrong: 4,
    empty: 1,
    difficulty: 'Orta',
    durationMinutes: 35,
    notes: '',
  });

  // Calculate Net automatically: Net = Correct - (Wrong / 4)
  const calculatedNet = parseFloat((formData.correct - formData.wrong / 4).toFixed(2));

  const handleCorrectChange = (val: number) => {
    const c = Math.max(0, val);
    const w = formData.wrong;
    const t = formData.totalQuestions;
    const empty = Math.max(0, t - (c + w));
    setFormData({ ...formData, correct: c, empty });
  };

  const handleWrongChange = (val: number) => {
    const w = Math.max(0, val);
    const c = formData.correct;
    const t = formData.totalQuestions;
    const empty = Math.max(0, t - (c + w));
    setFormData({ ...formData, wrong: w, empty });
  };

  const handleTotalChange = (val: number) => {
    const t = Math.max(1, val);
    const c = Math.min(formData.correct, t);
    const w = Math.min(formData.wrong, t - c);
    const empty = Math.max(0, t - (c + w));
    setFormData({ ...formData, totalQuestions: t, correct: c, wrong: w, empty });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic.trim()) {
      alert('Lütfen konu adını giriniz.');
      return;
    }

    const newTest: TestResult = {
      id: `test-${Date.now()}`,
      date: formData.date,
      subject: formData.subject,
      topic: formData.topic.trim(),
      totalQuestions: formData.totalQuestions,
      correct: formData.correct,
      wrong: formData.wrong,
      empty: formData.empty,
      net: calculatedNet,
      difficulty: formData.difficulty,
      durationMinutes: formData.durationMinutes,
      notes: formData.notes.trim(),
      createdAt: Date.now(),
    };

    storage.addTest(newTest);
    onDataChange();
    setShowFormModal(false);
    // Reset Form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      subject: 'Matematik',
      topic: '',
      totalQuestions: 30,
      correct: 25,
      wrong: 4,
      empty: 1,
      difficulty: 'Orta',
      durationMinutes: 35,
      notes: '',
    });
  };

  const handleDeleteTest = (id: string) => {
    if (confirm('Bu testi silmek istediğinizden emin misiniz?')) {
      storage.deleteTest(id);
      onDataChange();
    }
  };

  // Filter Logic
  const filteredTests = tests.filter((t) => {
    const matchesSearch = 
      t.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.notes && t.notes.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSubject = selectedSubjectFilter === 'Tümü' || t.subject === selectedSubjectFilter;
    const matchesDifficulty = selectedDifficultyFilter === 'Tümü' || t.difficulty === selectedDifficultyFilter;

    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  const subjectsList: SubjectName[] = [
    'Matematik', 'Geometri', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe', 'Paragraf', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'İngilizce'
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Header & New Test Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-gray-800">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Soru Bankası & Analiz Modülü</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Test & Soru Takibi</h2>
          <p className="text-xs text-gray-400 mt-1">
            Çözdüğün testleri ekle, otomatik net formülü ile başarını anlık analiz et.
          </p>
        </div>

        <button
          onClick={() => setShowFormModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-gray-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Test Kaydı Ekle</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="glass-card rounded-2xl p-4 border border-gray-800 flex flex-col md:flex-row items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Konu, ders veya not içeriği ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-900/80 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Subject Filter */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-amber-400" />
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500 w-full md:w-44"
          >
            <option value="Tümü">Tüm Dersler</option>
            {subjectsList.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="w-full md:w-auto">
          <select
            value={selectedDifficultyFilter}
            onChange={(e) => setSelectedDifficultyFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500 w-full md:w-36"
          >
            <option value="Tümü">Tüm Zorluklar</option>
            <option value="Kolay">Kolay</option>
            <option value="Orta">Orta</option>
            <option value="Zor">Zor</option>
          </select>
        </div>
      </div>

      {/* Tests Table */}
      <div className="glass-panel rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-950/80 border-b border-gray-800 text-gray-400 font-semibold">
              <tr>
                <th className="py-4 px-5">Tarih</th>
                <th className="py-4 px-5">Ders</th>
                <th className="py-4 px-5">Konu</th>
                <th className="py-4 px-5 text-center">Soru Sayısı</th>
                <th className="py-4 px-5 text-center">D / Y / B</th>
                <th className="py-4 px-5 text-center">Net</th>
                <th className="py-4 px-5 text-center">Zorluk</th>
                <th className="py-4 px-5 text-center">Süre</th>
                <th className="py-4 px-5 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-300">
              {filteredTests.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-gray-500 font-medium">
                    Kriterlere uygun kaydolmuş test bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredTests.map((test) => {
                  const successRate = (test.correct / test.totalQuestions) * 100;
                  return (
                    <tr key={test.id} className="hover:bg-gray-800/40 transition-colors">
                      <td className="py-4 px-5 font-mono text-gray-400">{test.date}</td>
                      <td className="py-4 px-5 font-bold text-amber-400">{test.subject}</td>
                      <td className="py-4 px-5 font-medium text-white max-w-xs truncate">
                        {test.topic}
                        {test.notes && (
                          <div className="text-[10px] text-gray-400 font-normal italic mt-0.5 truncate">
                            {test.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-5 text-center font-bold">{test.totalQuestions}</td>
                      <td className="py-4 px-5 text-center font-mono">
                        <span className="text-emerald-400 font-bold">{test.correct}</span> /{' '}
                        <span className="text-rose-400 font-bold">{test.wrong}</span> /{' '}
                        <span className="text-gray-400 font-bold">{test.empty}</span>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span
                          className={`px-3 py-1 rounded-full font-black font-mono text-xs inline-block ${
                            successRate >= 80
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 glow-emerald'
                              : successRate >= 50
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {test.net.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                            test.difficulty === 'Zor'
                              ? 'bg-rose-950/40 text-rose-400 border border-rose-500/20'
                              : test.difficulty === 'Orta'
                              ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20'
                              : 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                          }`}
                        >
                          {test.difficulty}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center text-gray-400 font-mono">
                        {test.durationMinutes} dk
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => handleDeleteTest(test.id)}
                          className="p-1.5 rounded-lg bg-gray-800 hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 transition-colors"
                          title="Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Test Input Modal */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Yeni Test Kaydı Ekle</h3>
              </div>
              <button
                onClick={() => setShowFormModal(false)}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-gray-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Tarih</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ders Seçimi</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value as SubjectName })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-amber-400 font-semibold focus:outline-none focus:border-amber-500"
                  >
                    {subjectsList.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Konu Adı</label>
                <input
                  type="text"
                  placeholder="Örn: Türev ve Uygulamaları, Paragraf Hız Testi vb."
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              {/* Questions, Correct, Wrong, Empty Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-950 p-4 rounded-2xl border border-gray-800">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-400 mb-1">Toplam Soru</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.totalQuestions}
                    onChange={(e) => handleTotalChange(parseInt(e.target.value) || 1)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-gray-900 border border-gray-700 text-xs font-bold text-white text-center"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-emerald-400 mb-1">Doğru Sayısı</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.correct}
                    onChange={(e) => handleCorrectChange(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-gray-900 border border-emerald-500/40 text-xs font-bold text-emerald-400 text-center"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-rose-400 mb-1">Yanlış Sayısı</label>
                  <input
                    type="number"
                    min={0}
                    value={formData.wrong}
                    onChange={(e) => handleWrongChange(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-gray-900 border border-rose-500/40 text-xs font-bold text-rose-400 text-center"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-400 mb-1">Boş Sayısı</label>
                  <input
                    type="number"
                    value={formData.empty}
                    disabled
                    className="w-full px-2.5 py-1.5 rounded-lg bg-gray-900/50 border border-gray-800 text-xs font-bold text-gray-400 text-center cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Automatic Calculated Net Preview Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 font-medium">Hesaplanan Otomatik Net ($D - Y/4$)</span>
                  <div className="text-xs text-amber-400 font-medium">
                    {formData.correct} Doğru - ({formData.wrong} / 4) Yanlış
                  </div>
                </div>
                <div className="text-2xl font-black text-amber-400 font-mono">
                  {calculatedNet.toFixed(2)} Net
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Zorluk Seviyesi</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Kolay">Kolay</option>
                    <option value="Orta">Orta</option>
                    <option value="Zor">Zor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Çözüm Süresi (Dakika)</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Özel Notlar & Yanlış Sebepleri</label>
                <textarea
                  rows={3}
                  placeholder="Unutulan formüller, dikkatsizlik yapılan sorular veya tekrar edilecek kısımlar..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-amber-500"
                ></textarea>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-gray-300"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold text-xs shadow-lg shadow-amber-500/20"
                >
                  Testi Kaydet
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
