import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Tag, 
  Trash2, 
  Pin, 
  Sparkles, 
  Folder, 
  Edit3, 
  BookOpen
} from 'lucide-react';
import type { NoteItem, SubjectName } from '../../types';
import { storage } from '../../services/storage';

interface NotesTabProps {
  notes: NoteItem[];
  onDataChange: () => void;
}

export const NotesTab: React.FC<NotesTabProps> = ({ notes, onDataChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('Tümü');
  const [activeNote, setActiveNote] = useState<NoteItem | null>(notes.length > 0 ? notes[0] : null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [showNewModal, setShowNewModal] = useState<boolean>(false);

  // Form State for Editing/Creating
  const [editorTitle, setEditorTitle] = useState('');
  const [editorSubject, setEditorSubject] = useState<SubjectName>('Matematik');
  const [editorTags, setEditorTags] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [editorPinned, setEditorPinned] = useState(false);

  const openNewNoteModal = () => {
    setEditorTitle('');
    setEditorSubject('Matematik');
    setEditorTags('AYT, Formül');
    setEditorContent('# Ders Notu Başlığı\n\n- Buraya notlarını ve önemli kısımları yazabilirsin.\n- Formüller: $f(x) = x^2$');
    setEditorPinned(false);
    setShowNewModal(true);
  };

  const openEditMode = (note: NoteItem) => {
    setActiveNote(note);
    setEditorTitle(note.title);
    setEditorSubject(note.subject);
    setEditorTags(note.tags.join(', '));
    setEditorContent(note.content);
    setEditorPinned(note.isPinned || false);
    setIsEditing(true);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editorTitle.trim()) {
      alert('Lütfen not başlığını giriniz.');
      return;
    }

    const tagArray = editorTags.split(',').map((t) => t.trim()).filter((t) => t.length > 0);

    let updatedList: NoteItem[];

    if (isEditing && activeNote) {
      updatedList = notes.map((n) =>
        n.id === activeNote.id
          ? {
              ...n,
              title: editorTitle.trim(),
              subject: editorSubject,
              tags: tagArray,
              content: editorContent,
              isPinned: editorPinned,
              updatedAt: Date.now(),
            }
          : n
      );
    } else {
      const newNote: NoteItem = {
        id: `n-${Date.now()}`,
        title: editorTitle.trim(),
        subject: editorSubject,
        tags: tagArray,
        date: new Date().toISOString().split('T')[0],
        content: editorContent,
        isPinned: editorPinned,
        updatedAt: Date.now(),
      };
      updatedList = [newNote, ...notes];
      setActiveNote(newNote);
    }

    storage.saveNotes(updatedList);
    onDataChange();
    setIsEditing(false);
    setShowNewModal(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm('Bu ders notunu silmek istediğinizden emin misiniz?')) {
      const updated = notes.filter((n) => n.id !== id);
      storage.saveNotes(updated);
      if (activeNote?.id === id) {
        setActiveNote(updated.length > 0 ? updated[0] : null);
      }
      onDataChange();
    }
  };

  const togglePin = (note: NoteItem) => {
    const updated = notes.map((n) => (n.id === note.id ? { ...n, isPinned: !n.isPinned } : n));
    storage.saveNotes(updated);
    onDataChange();
  };

  // Filter logic
  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSubject = selectedSubject === 'Tümü' || n.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned);

  const subjectsList: SubjectName[] = [
    'Matematik', 'Geometri', 'Fizik', 'Kimya', 'Biyoloji', 'Türkçe', 'Paragraf', 'Tarih', 'Coğrafya', 'Felsefe', 'Din Kültürü', 'İngilizce'
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-gray-800">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tarihli Not Defteri & Dijital Klasörler</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Ders Notları & Formüller</h2>
          <p className="text-xs text-gray-400 mt-1">
            Önemli ders formüllerini, püf noktaları ve konu özetlerini etiketleyerek sakla.
          </p>
        </div>

        <button
          onClick={openNewNoteModal}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-gray-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Not Ekle</span>
        </button>
      </div>

      {/* Main Grid: Left Notes Sidebar + Right Reader/Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Folders, Search, and Note Items */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Search & Subject Selector */}
          <div className="glass-card rounded-2xl p-4 border border-gray-800 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Notlarda ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-900 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Folder className="w-4 h-4 text-cyan-400" />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-700 text-xs text-cyan-400 font-semibold focus:outline-none focus:border-cyan-500"
              >
                <option value="Tümü">Tüm Ders Klasörleri</option>
                {subjectsList.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes List Container */}
          <div className="glass-panel rounded-3xl p-4 border border-gray-800 space-y-3 max-h-[600px] overflow-y-auto">
            {filteredNotes.length === 0 ? (
              <div className="py-12 text-center text-gray-500 text-xs font-medium">
                Kayıtlı not bulunamadı.
              </div>
            ) : (
              <>
                {/* Pinned Notes */}
                {pinnedNotes.length > 0 && (
                  <div className="space-y-2 mb-4">
                    <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 px-2">
                      <Pin className="w-3.5 h-3.5 fill-current" />
                      Pinlenmiş Notlar
                    </div>
                    {pinnedNotes.map((note) => (
                      <div
                        key={note.id}
                        onClick={() => {
                          setActiveNote(note);
                          setIsEditing(false);
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                          activeNote?.id === note.id
                            ? 'bg-cyan-950/40 border-cyan-500/50 text-white shadow-md shadow-cyan-500/10'
                            : 'bg-gray-900/80 hover:bg-gray-800/80 border-gray-800 text-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            {note.subject}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">{note.date}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white mt-1.5 truncate">{note.title}</h4>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {note.tags.map((tag) => (
                            <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Unpinned Notes */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-2">
                    Tüm Notlar ({unpinnedNotes.length})
                  </div>
                  {unpinnedNotes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => {
                        setActiveNote(note);
                        setIsEditing(false);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        activeNote?.id === note.id
                          ? 'bg-cyan-950/40 border-cyan-500/50 text-white shadow-md shadow-cyan-500/10'
                          : 'bg-gray-900/80 hover:bg-gray-800/80 border-gray-800 text-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {note.subject}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">{note.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-white mt-1.5 truncate">{note.title}</h4>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {note.tags.map((tag) => (
                          <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: Note Content Viewer & Editor */}
        <div className="lg:col-span-7">
          {activeNote ? (
            <div className="glass-panel rounded-3xl p-6 border border-gray-800 space-y-6 h-full flex flex-col justify-between">
              
              {/* Note Header */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-gray-800">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                        {activeNote.subject}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">{activeNote.date}</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white mt-1">{activeNote.title}</h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => togglePin(activeNote)}
                      className={`p-2 rounded-xl border transition-all ${
                        activeNote.isPinned
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                          : 'bg-gray-900 text-gray-400 border-gray-800 hover:text-white'
                      }`}
                      title={activeNote.isPinned ? 'Pin Kaldır' : 'Başa İğnele'}
                    >
                      <Pin className="w-4 h-4 fill-current" />
                    </button>

                    <button
                      onClick={() => openEditMode(activeNote)}
                      className="p-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-800"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDeleteNote(activeNote.id)}
                      className="p-2 rounded-xl bg-gray-900 hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 border border-gray-800"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tags Bar */}
                <div className="flex flex-wrap gap-1.5 my-4">
                  {activeNote.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-lg bg-gray-900 text-cyan-400 border border-gray-800 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Content Viewer Body */}
                <div className="prose prose-invert max-w-none text-xs text-gray-200 leading-relaxed bg-gray-950/60 p-5 rounded-2xl border border-gray-800/80 whitespace-pre-wrap font-mono">
                  {activeNote.content}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-800 text-[11px] text-gray-500 flex items-center justify-between">
                <span>Son Güncelleme: {new Date(activeNote.updatedAt).toLocaleString('tr-TR')}</span>
                <span className="text-cyan-400">SELO Ders Not Defteri</span>
              </div>

            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-12 border border-gray-800 text-center text-gray-500 space-y-3">
              <BookOpen className="w-12 h-12 text-gray-600 mx-auto" />
              <p className="text-sm font-semibold">Görüntülemek için soldaki listeden bir not seçin veya yenisini oluşturun.</p>
            </div>
          )}
        </div>

      </div>

      {/* New Note / Edit Note Modal */}
      {(showNewModal || isEditing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {isEditing ? 'Ders Notunu Düzenle' : 'Yeni Ders Notu Oluştur'}
                </h3>
              </div>
              <button
                onClick={() => { setShowNewModal(false); setIsEditing(false); }}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-gray-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Not Başlığı</label>
                <input
                  type="text"
                  placeholder="Örn: Türev Formülleri & Püf Noktaları"
                  value={editorTitle}
                  onChange={(e) => setEditorTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ders Klasörü</label>
                  <select
                    value={editorSubject}
                    onChange={(e) => setEditorSubject(e.target.value as SubjectName)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-cyan-400 font-semibold focus:outline-none focus:border-cyan-500"
                  >
                    {subjectsList.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Etiketler (Virgülle Ayırın)</label>
                  <input
                    type="text"
                    placeholder="AYT, Formül, Önemli, Sınav"
                    value={editorTags}
                    onChange={(e) => setEditorTags(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Not İçeriği & Formüller (Markdown / Text)</label>
                <textarea
                  rows={8}
                  placeholder="Notlarınızı ve matematiksel formülleri buraya giriniz..."
                  value={editorContent}
                  onChange={(e) => setEditorContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-gray-700 text-xs text-gray-200 font-mono focus:outline-none focus:border-cyan-500"
                  required
                ></textarea>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={editorPinned}
                  onChange={(e) => setEditorPinned(e.target.checked)}
                  className="rounded bg-gray-950 border-gray-700 text-cyan-500 focus:ring-0"
                />
                <label htmlFor="pinCheck" className="text-xs text-gray-300 font-semibold cursor-pointer">
                  Bu notu en üste iğnele (Pin)
                </label>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => { setShowNewModal(false); setIsEditing(false); }}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-gray-300"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-gray-950 font-bold text-xs shadow-lg shadow-cyan-500/20"
                >
                  Kaydet
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
