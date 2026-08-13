import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ThreeBackground } from './components/ThreeBackground';
import { DashboardTab } from './components/Dashboard/DashboardTab';
import { TestTrackerTab } from './components/TestTracker/TestTrackerTab';
import { ScheduleTab } from './components/Schedule/ScheduleTab';
import { NotesTab } from './components/Notes/NotesTab';
import { PdfExportTab } from './components/PdfExport/PdfExportTab';

import { storage } from './services/storage';
import type { TestResult, StudySession, StudyGoal, NoteItem, StudentProfile, CoachNote } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Application Data States
  const [profile, setProfile] = useState<StudentProfile>(storage.getProfile());
  const [tests, setTests] = useState<TestResult[]>(storage.getTests());
  const [sessions, setSessions] = useState<StudySession[]>(storage.getSessions());
  const [goals, setGoals] = useState<StudyGoal[]>(storage.getGoals());
  const [notes, setNotes] = useState<NoteItem[]>(storage.getNotes());
  const [coachNotes, setCoachNotes] = useState<CoachNote[]>(storage.getCoachNotes());

  const refreshData = () => {
    setProfile(storage.getProfile());
    setTests(storage.getTests());
    setSessions(storage.getSessions());
    setGoals(storage.getGoals());
    setNotes(storage.getNotes());
    setCoachNotes(storage.getCoachNotes());
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative text-gray-100 selection:bg-amber-500 selection:text-gray-950 font-sans">
      {/* 3D Interactive Particle Background */}
      <ThreeBackground />

      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onDataRefresh={refreshData}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {activeTab === 'dashboard' && (
          <DashboardTab
            tests={tests}
            sessions={sessions}
            goals={goals}
            profile={profile}
            setActiveTab={setActiveTab}
            onDataChange={refreshData}
          />
        )}

        {activeTab === 'tests' && (
          <TestTrackerTab
            tests={tests}
            onDataChange={refreshData}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleTab
            goals={goals}
            onDataChange={refreshData}
          />
        )}

        {activeTab === 'notes' && (
          <NotesTab
            notes={notes}
            onDataChange={refreshData}
          />
        )}

        {activeTab === 'pdf' && (
          <PdfExportTab
            tests={tests}
            sessions={sessions}
            goals={goals}
            profile={profile}
            coachNotes={coachNotes}
          />
        )}
      </main>

      {/* Footer Signature */}
      <Footer />
    </div>
  );
}

export default App;
