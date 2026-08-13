import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  Target, 
  Sparkles,
  Flame
} from 'lucide-react';
import type { StudyGoal, SubjectName } from '../../types';
import { storage } from '../../services/storage';

interface ScheduleTabProps {
  goals: StudyGoal[];
  onDataChange: () => void;
}

export const ScheduleTab: React.FC<ScheduleTabProps> = ({ goals, onDataChange }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showGoalModal, setShowGoalModal] = useState(false);

  // New Goal Form State
  const [newGoal, setNewGoal] = useState<{
    title: string;
    subject: SubjectName;
    targetQuestions: number;
    targetMinutes: number;
    priority: 'Düşük' | 'Orta' | 'Yüksek';
  }>({
    title: '',
    subject: 'Matematik',
    targetQuestions: 40,
    targetMinutes: 45,
    priority: 'Orta',
  });

  const handleToggleGoal = (id: string) => {
    storage.toggleGoal(id);
    onDataChange();
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm('Bu hedefi silmek istiyor musunuz?')) {
      const current = storage.getGoals();
      const updated = current.filter((g) => g.id !== id);
      storage.saveGoals(updated);
      onDataChange();
    }
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.title.trim()) {
      alert('Lütfen hedef başlığını giriniz.');
      return;
    }

    const created: StudyGoal = {
      id: `g-${Date.now()}`,
      date: selectedDate,
      title: newGoal.title.trim(),
      subject: newGoal.subject,
      targetQuestions: newGoal.targetQuestions > 0 ? newGoal.targetQuestions : undefined,
      targetMinutes: newGoal.targetMinutes > 0 ? newGoal.targetMinutes : undefined,
      completed: false,
      priority: newGoal.priority,
    };

    const current = storage.getGoals();
    storage.saveGoals([...current, created]);
    onDataChange();
    setShowGoalModal(false);
    setNewGoal({
      title: '',
      subject: 'Matematik',
      targetQuestions: 40,
      targetMinutes: 45,
      priority: 'Orta',
    });
  };

  // Generate 7 Days Bar around selected date
  const generateWeekDays = () => {
    const curr = new Date(selectedDate);
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(curr);
      d.setDate(curr.getDate() + i);
      const isoStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('tr-TR', { weekday: 'short' });
      const dayNum = d.getDate();
      days.push({ isoStr, dayName, dayNum });
    }
    return days;
  };

  const weekDays = generateWeekDays();

  // Filter goals for current selected date
  const dateGoals = goals.filter((g) => g.date === selectedDate);
  const completedDateGoals = dateGoals.filter((g) => g.completed).length;

  const subjectsList: SubjectName[] = [
    'Matematik', 'Geometri', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe', 'Paragraf', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'İngilizce'
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-gray-800">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Çalışma Programı & Rutin Planlama</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">İnteraktif Takvim & Günlük Görevler</h2>
          <p className="text-xs text-gray-400 mt-1">
            Günlük çalışma hedeflerini planla, tamamladıkça işaretle ve disiplinli kal.
          </p>
        </div>

        <button
          onClick={() => setShowGoalModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-gray-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Görev / Hedef Ekle</span>
        </button>
      </div>

      {/* Week Selector Ribbon */}
      <div className="glass-panel rounded-3xl p-4 border border-gray-800">
        <div className="flex items-center justify-between mb-3 px-2">
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white">Tarih Seçimi: <strong className="text-emerald-400 font-mono">{selectedDate}</strong></span>
          </div>
          
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((d) => {
            const isSelected = d.isoStr === selectedDate;
            const dayGoalCount = goals.filter((g) => g.date === d.isoStr).length;

            return (
              <button
                key={d.isoStr}
                onClick={() => setSelectedDate(d.isoStr)}
                className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center justify-between ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-md shadow-emerald-500/10'
                    : 'bg-gray-900/60 hover:bg-gray-800/80 border-gray-800 text-gray-300'
                }`}
              >
                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">{d.dayName}</span>
                <span className="text-lg font-black mt-0.5">{d.dayNum}</span>
                {dayGoalCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily Tasks List */}
      <div className="glass-panel rounded-3xl p-6 border border-gray-800 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-gray-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              Seçilen Günün Görevleri ({selectedDate})
            </h3>
            <p className="text-xs text-gray-400">Tamamlanan: {completedDateGoals} / {dateGoals.length}</p>
          </div>

          <div className="w-32 bg-gray-900 rounded-full h-2.5 overflow-hidden border border-gray-800">
            <div
              className="bg-emerald-400 h-full transition-all duration-300"
              style={{
                width: `${dateGoals.length > 0 ? (completedDateGoals / dateGoals.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {dateGoals.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <Flame className="w-10 h-10 text-gray-600 mx-auto" />
            <p className="text-sm font-semibold text-gray-400">Bu tarih için henüz bir görev bulunmuyor.</p>
            <button
              onClick={() => setShowGoalModal(true)}
              className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-emerald-400 inline-flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>İlk Görevi Ekle</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {dateGoals.map((goal) => (
              <div
                key={goal.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                  goal.completed
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-gray-400'
                    : 'bg-gray-900/80 hover:bg-gray-800/90 border-gray-800 text-gray-200'
                }`}
              >
                <div className="flex items-center space-x-4 cursor-pointer flex-1" onClick={() => handleToggleGoal(goal.id)}>
                  <CheckCircle2
                    className={`w-6 h-6 transition-transform ${
                      goal.completed ? 'text-emerald-400 fill-emerald-500/20 scale-110' : 'text-gray-600'
                    }`}
                  />
                  <div>
                    <h4 className={`text-sm font-bold ${goal.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                      {goal.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      {goal.subject && <span className="font-semibold text-amber-400">{goal.subject}</span>}
                      {goal.targetQuestions && <span>🎯 {goal.targetQuestions} Soru</span>}
                      {goal.targetMinutes && <span>⏱️ {goal.targetMinutes} Dakika</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      goal.priority === 'Yüksek'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : goal.priority === 'Orta'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {goal.priority}
                  </span>

                  <button
                    onClick={() => handleDeleteGoal(goal.id)}
                    className="p-2 rounded-xl bg-gray-800 hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Yeni Çalışma Görevi Ekle</h3>
              </div>
              <button onClick={() => setShowGoalModal(false)} className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-gray-800">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Görev / Hedef Başlığı</label>
                <input
                  type="text"
                  placeholder="Örn: 50 Adet Türev Soru Çözümü & Video İncelemesi"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ders</label>
                  <select
                    value={newGoal.subject}
                    onChange={(e) => setNewGoal({ ...newGoal, subject: e.target.value as SubjectName })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-amber-400 font-semibold focus:outline-none focus:border-emerald-500"
                  >
                    {subjectsList.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Öncelik Seviyesi</label>
                  <select
                    value={newGoal.priority}
                    onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Orta">Orta</option>
                    <option value="Yüksek">Yüksek</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Hedef Soru Sayısı</label>
                  <input
                    type="number"
                    min={0}
                    value={newGoal.targetQuestions}
                    onChange={(e) => setNewGoal({ ...newGoal, targetQuestions: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Hedef Süre (Dakika)</label>
                  <input
                    type="number"
                    min={0}
                    value={newGoal.targetMinutes}
                    onChange={(e) => setNewGoal({ ...newGoal, targetMinutes: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setShowGoalModal(false)}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-gray-300"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-gray-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
                >
                  Görevi Kaydet
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
