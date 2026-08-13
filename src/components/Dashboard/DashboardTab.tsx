import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Save, 
  CheckCircle2, 
  Target, 
  Clock, 
  BarChart3, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Zap, 
  ArrowUpRight,
  Sparkles,
  CalendarCheck,
  Plus
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import type { TestResult, StudySession, StudyGoal, StudentProfile, SubjectName } from '../../types';
import { storage } from '../../services/storage';

interface DashboardTabProps {
  tests: TestResult[];
  sessions: StudySession[];
  goals: StudyGoal[];
  profile: StudentProfile;
  setActiveTab: (tab: string) => void;
  onDataChange: () => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  tests,
  sessions,
  goals,
  profile,
  setActiveTab,
  onDataChange,
}) => {
  // Chronometer Timer State
  const [timerSubject, setTimerSubject] = useState<SubjectName>('Matematik');
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const formatTimerTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveSession = () => {
    if (timerSeconds < 60) {
      alert('Çalışma süresi en az 1 dakika olmalıdır.');
      return;
    }
    const newSession: StudySession = {
      id: `s-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      subject: timerSubject,
      durationSeconds: timerSeconds,
      completedAt: Date.now(),
    };
    storage.addSession(newSession);
    setIsTimerRunning(false);
    setTimerSeconds(0);
    onDataChange();
    alert(`Tebrikler ${profile.name}! ${Math.round(timerSeconds / 60)} dakikalık ${timerSubject} çalışma oturumu kaydedildi.`);
  };

  // Metrics Calculations
  const totalQuestions = tests.reduce((acc, t) => acc + t.totalQuestions, 0);
  const totalCorrect = tests.reduce((acc, t) => acc + t.correct, 0);
  const totalWrong = tests.reduce((acc, t) => acc + t.wrong, 0);
  const totalEmpty = tests.reduce((acc, t) => acc + t.empty, 0);
  const avgNet = tests.length > 0 ? (tests.reduce((acc, t) => acc + t.net, 0) / tests.length).toFixed(1) : '0';
  
  const totalSessionSeconds = sessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const totalStudyHours = (totalSessionSeconds / 3600).toFixed(1);

  const completedGoalsCount = goals.filter((g) => g.completed).length;

  // Chart Data Preparation: Subject Net Averages
  const subjectMap: Record<string, { totalNet: number; count: number; totalQ: number }> = {};
  tests.forEach((t) => {
    if (!subjectMap[t.subject]) {
      subjectMap[t.subject] = { totalNet: 0, count: 0, totalQ: 0 };
    }
    subjectMap[t.subject].totalNet += t.net;
    subjectMap[t.subject].count += 1;
    subjectMap[t.subject].totalQ += t.totalQuestions;
  });

  const subjectChartData = Object.keys(subjectMap).map((sub) => ({
    subject: sub,
    avgNet: parseFloat((subjectMap[sub].totalNet / subjectMap[sub].count).toFixed(1)),
    totalQuestions: subjectMap[sub].totalQ,
  }));

  // Chart Data: Net Progression over time
  const sortedTests = [...tests].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const trendChartData = sortedTests.map((t) => ({
    date: t.date.slice(5), // MM-DD
    net: t.net,
    subject: t.subject,
  }));

  // Pie chart data: Correct, Wrong, Empty
  const pieData = [
    { name: 'Doğru', value: totalCorrect, color: '#10b981' },
    { name: 'Yanlış', value: totalWrong, color: '#f43f5e' },
    { name: 'Boş', value: totalEmpty, color: '#9ca3af' },
  ];

  const subjectsList: SubjectName[] = [
    'Matematik', 'Geometri', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe', 'Paragraf', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'İngilizce'
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Welcome & Motivational Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-amber-950/40 to-gray-900 border border-amber-500/20 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>YKS Yüksek Hedef Modu</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Hoş Geldin, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">{profile.name}!</span> 🚀
            </h2>
            <p className="text-gray-300 text-sm max-w-2xl leading-relaxed">
              Bugün hedeflerine ulaşmak için mükemmel bir gün. Çözdüğün testleri kaydet, net analizlerini incele ve çalışma kronometresi ile zamanını en verimli şekilde yönet.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center space-x-3 bg-gray-950/70 backdrop-blur-md p-4 rounded-2xl border border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <Award className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs text-gray-400 font-medium">Genel Başarı Oranı</div>
              <div className="text-xl font-extrabold text-white">
                %{totalQuestions > 0 ? ((totalCorrect / totalQuestions) * 100).toFixed(1) : 0}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Top Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glass-card rounded-2xl p-5 border border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Toplam Çözülen Soru</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-white">{totalQuestions}</div>
            <span className="text-xs text-amber-400/90 font-medium bg-amber-500/10 px-2 py-0.5 rounded-full">
              Soru Bankası
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ortalama Net</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-white">{avgNet} <span className="text-xs font-normal text-gray-400">Net</span></div>
            <span className="text-xs text-cyan-400 font-medium bg-cyan-500/10 px-2 py-0.5 rounded-full">
              D - Y/4
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Toplam Çalışma Süresi</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Clock className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-white">{totalStudyHours} <span className="text-xs font-normal text-gray-400">Saat</span></div>
            <span className="text-xs text-indigo-400 font-medium bg-indigo-500/10 px-2 py-0.5 rounded-full">
              Zaman Takibi
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tamamlanan Hedefler</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Target className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-2xl font-black text-white">{completedGoalsCount} / {goals.length}</div>
            <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
              %{goals.length > 0 ? Math.round((completedGoalsCount / goals.length) * 100) : 0}
            </span>
          </div>
        </div>

      </div>

      {/* 3. Middle Grid: Interactive Pomodoro Chronometer & Goal Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Study Chronometer Widget */}
        <div className="glass-panel rounded-3xl p-6 border border-gray-800 relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="text-base font-bold text-white">Canlı Çalışma Kronometresi</h3>
            </div>
            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${isTimerRunning ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse' : 'bg-gray-800 text-gray-400'}`}>
              {isTimerRunning ? 'Oturum Çalışıyor...' : 'Hazır'}
            </span>
          </div>

          <div className="my-4 text-center space-y-3">
            {/* Subject Selector */}
            <select
              value={timerSubject}
              onChange={(e) => setTimerSubject(e.target.value as SubjectName)}
              disabled={isTimerRunning}
              className="w-full px-3 py-2 rounded-xl bg-gray-900 border border-gray-700 text-xs font-semibold text-amber-400 focus:outline-none focus:border-amber-500"
            >
              {subjectsList.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>

            {/* Timer Display */}
            <div className="py-4 bg-gray-950/80 rounded-2xl border border-gray-800/80 shadow-inner">
              <div className="text-4xl md:text-5xl font-mono font-black text-amber-400 tracking-wider">
                {formatTimerTime(timerSeconds)}
              </div>
            </div>

            {/* Timer Controls */}
            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all ${
                  isTimerRunning
                    ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-gray-950 shadow-lg shadow-amber-500/20'
                }`}
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isTimerRunning ? 'Duraklat' : 'Başlat'}</span>
              </button>

              <button
                onClick={() => { setIsTimerRunning(false); setTimerSeconds(0); }}
                className="p-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl transition-all border border-gray-700"
                title="Sıfırla"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={handleSaveSession}
                className="p-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all shadow-md shadow-emerald-600/20"
                title="Oturumu Kaydet"
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-[11px] text-gray-400 text-center pt-2 border-t border-gray-800/60">
            Çalışmanı tamamladığında oturumu kaydederek istatistiklerine aktarabilirsin.
          </div>
        </div>

        {/* Daily Study Goals Preview List */}
        <div className="glass-panel rounded-3xl p-6 border border-gray-800 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                  <CalendarCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-base font-bold text-white">Günün Hedefleri & Rutini</h3>
              </div>
              <button
                onClick={() => setActiveTab('schedule')}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1"
              >
                <span>Tüm Programı Gör</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 mt-4">
              {goals.slice(0, 4).map((goal) => (
                <div
                  key={goal.id}
                  onClick={() => {
                    storage.toggleGoal(goal.id);
                    onDataChange();
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    goal.completed
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-gray-400 line-through'
                      : 'bg-gray-900/60 hover:bg-gray-800/80 border-gray-800 text-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        goal.completed ? 'text-emerald-400 fill-emerald-500/20' : 'text-gray-600'
                      }`}
                    />
                    <div>
                      <div className="text-xs font-semibold text-gray-200">{goal.title}</div>
                      <div className="text-[10px] text-gray-400 flex items-center gap-2 mt-0.5">
                        {goal.subject && <span className="text-amber-400">{goal.subject}</span>}
                        {goal.targetQuestions && <span>{goal.targetQuestions} Soru</span>}
                        {goal.targetMinutes && <span>{goal.targetMinutes} Dk</span>}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      goal.priority === 'Yüksek'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : goal.priority === 'Orta'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {goal.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-800/60 flex items-center justify-between">
            <span className="text-xs text-gray-400">Gelişim hedeflerini tamamladıkça kutucuklara tıkla.</span>
            <button
              onClick={() => setActiveTab('schedule')}
              className="px-3 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs text-gray-200 font-medium flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Yeni Hedef Ekle</span>
            </button>
          </div>
        </div>

      </div>

      {/* 4. Interactive Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Net Progression Line Trend */}
        <div className="glass-panel rounded-3xl p-6 border border-gray-800 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                Zaman İçinde Net Gelişim Eğrisi
              </h3>
              <p className="text-xs text-gray-400">Çözülen testlerin tarihsel gelişim grafiği</p>
            </div>
            <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Gelişim Analizi
            </span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendChartData}>
                <defs>
                  <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} domain={[0, 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '12px',
                    color: '#f3f4f6',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="net"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#netGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Correct/Wrong/Empty Breakdown Pie Chart */}
        <div className="glass-panel rounded-3xl p-6 border border-gray-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              Soru Dağılım Oranları
            </h3>
            <p className="text-xs text-gray-400">Doğru, Yanlış ve Boş oranları</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-gray-800/60">
            <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
              <div className="text-[10px] text-gray-400 font-medium">Doğru</div>
              <div className="text-sm font-bold text-emerald-400">{totalCorrect}</div>
            </div>
            <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/20">
              <div className="text-[10px] text-gray-400 font-medium">Yanlış</div>
              <div className="text-sm font-bold text-rose-400">{totalWrong}</div>
            </div>
            <div className="p-2 rounded-xl bg-gray-900 border border-gray-800">
              <div className="text-[10px] text-gray-400 font-medium">Boş</div>
              <div className="text-sm font-bold text-gray-300">{totalEmpty}</div>
            </div>
          </div>
        </div>

      </div>

      {/* 5. Subject Net Averages Bar Chart */}
      <div className="glass-panel rounded-3xl p-6 border border-gray-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              Ders Bazlı Ortalama Netler
            </h3>
            <p className="text-xs text-gray-400">Her ders için çözülen testlerin net ortalaması</p>
          </div>
          <button
            onClick={() => setActiveTab('tests')}
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1"
          >
            <span>Test Girişi Yap</span>
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectChartData}>
              <XAxis dataKey="subject" stroke="#6b7280" fontSize={11} tickLine={false} />
              <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  borderColor: '#374151',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="avgNet" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
