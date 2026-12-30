import React, { useRef, useState } from 'react';
import {
  ImagePlus,
  Trash2,
  Pin,
  Search,
  Check,
  Plus,
  X,
  Dumbbell,
  Calendar,
} from 'lucide-react';
import {
  CalmNote,
  DailyEntry,
  HobbyKey,
  JournalEntry,
  Language,
  MoodKey,
  NoteTint,
  SportKey,
  SportSession,
} from '../../types';
import { ALL_HOBBY_KEYS, ALL_SPORT_KEYS, CONTENT } from '../../i18n/content';
import { getDateKey } from '../../utils/wellness';
import { ConcentricArcs } from '../DecorativeArcs';

function resizeImageToDataUrl(file: File, maxWidth = 900, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('img_error'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas_error'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/* =====================================================================
 * 1. PHOTO JOURNAL & DIARY
 * ===================================================================== */
interface JournalSlideProps {
  language: Language;
  entries: JournalEntry[];
  onAddEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  onDeleteEntry: (id: string) => void;
}

export const JournalSlide: React.FC<JournalSlideProps> = ({
  language,
  entries,
  onAddEntry,
  onDeleteEntry,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState<MoodKey | null>('calm');
  const [photos, setPhotos] = useState<string[]>([]);
  const [photoError, setPhotoError] = useState('');
  const [search, setSearch] = useState('');

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const files = Array.from(e.target.files || []).slice(0, 3 - photos.length);
    for (const file of files) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const dataUrl = await resizeImageToDataUrl(file);
        setPhotos((prev) => (prev.length < 3 ? [...prev, dataUrl] : prev));
      } catch {
        setPhotoError(t.journal.photoError);
      }
    }
    e.target.value = '';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !body.trim() && photos.length === 0) return;
    onAddEntry({
      dateKey: getDateKey(),
      title: title.trim() || getDateKey(),
      body: body.trim(),
      mood,
      photos,
    });
    setTitle('');
    setBody('');
    setPhotos([]);
    setPhotoError('');
  };

  const filtered = entries.filter((entry) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.body.toLowerCase().includes(q) ||
      entry.dateKey.includes(q)
    );
  });

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <ConcentricArcs
        className="absolute -top-28 -right-28 w-[520px] h-[520px]"
        strokeColor="#7b8799"
        opacity={0.22}
      />

      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-8"
      >
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#35534e] leading-tight">
            {t.journal.title}
          </h1>
          <p className="text-base sm:text-lg text-[#566764]">{t.journal.subtitle}</p>
          <p className="text-sm italic text-[#607572]">{t.journal.quote}</p>
        </div>

        {/* Compose Diary Entry Card */}
        <form onSubmit={handleSave} className="rounded-3xl bg-white/92 p-6 shadow-md space-y-4">
          <h2 className="font-display text-xl font-extrabold text-[#35534e]">{t.journal.newEntry}</h2>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.journal.entryTitlePlaceholder}
            className="w-full rounded-2xl bg-[#f4f6fd] text-[#324a46] placeholder:text-[#748481] px-4 py-3 text-base font-bold focus:outline-2 focus:outline-[#0d7c8b]"
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            placeholder={t.journal.entryBodyPlaceholder}
            className="w-full rounded-2xl bg-[#f4f6fd] text-[#324a46] placeholder:text-[#748481] p-4 text-sm sm:text-base leading-relaxed focus:outline-2 focus:outline-[#0d7c8b]"
          />

          {/* Attached Photos Preview */}
          {photos.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {photos.map((src, idx) => (
                <div key={idx} className="relative h-24 w-32 rounded-2xl overflow-hidden shadow-sm">
                  <img src={src} alt="Journal attachment" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove photo"
                    className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {photoError && <p className="text-xs font-bold text-[#a14545]">{photoError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#5c6d6a]">{t.journal.moodLabel}:</span>
              {(['calm', 'happy', 'tired', 'stressed', 'anxious'] as MoodKey[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(mood === m ? null : m)}
                  className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                    mood === m ? 'bg-[#35534e] text-white' : 'bg-[#eef0fb] text-[#35534e]'
                  }`}
                >
                  {t.habits.moods[m]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                className="hidden"
              />
              <button
                type="button"
                disabled={photos.length >= 3}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0fb] hover:bg-[#e1e5f8] disabled:opacity-50 text-[#35534e] px-4 py-2 text-sm font-bold cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>{t.journal.addPhotos}</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#35534e] hover:bg-[#29413d] text-white px-6 py-2 text-sm font-bold cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.journal.saveEntry}</span>
              </button>
            </div>
          </div>

          <p className="text-[11px] text-[#6a7a77]">{t.journal.photoLimitNote}</p>
        </form>

        {/* Search bar */}
        {entries.length > 0 && (
          <div className="relative max-w-md">
            <Search className="h-4 w-4 text-[#6d7e7b] absolute top-1/2 -translate-y-1/2 start-4" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.journal.searchPlaceholder}
              className="w-full rounded-full bg-white/90 text-[#324a46] placeholder:text-[#748481] ps-10 pe-4 py-2.5 text-sm shadow-xs focus:outline-2 focus:outline-[#0d7c8b]"
            />
          </div>
        )}

        {/* Saved Diary Entries */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white/75 p-10 text-center text-[#596a67] text-sm sm:text-base">
            {t.journal.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((entry) => (
              <article key={entry.id} className="rounded-3xl bg-white/92 p-6 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#61716e]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="tabular-nums">{entry.dateKey}</span>
                      {entry.mood && <span>· {t.habits.moods[entry.mood]}</span>}
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#35534e] mt-1">
                      {entry.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={t.journal.deleteEntry}
                    className="p-1.5 text-[#7a8b88] hover:text-[#9c3e3e] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {entry.body && (
                  <p dir="auto" className="text-sm sm:text-base leading-relaxed text-[#4f615e] whitespace-pre-wrap">
                    {entry.body}
                  </p>
                )}

                {entry.photos.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5">
                    {entry.photos.map((src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt={entry.title}
                        className={`w-full object-cover rounded-2xl ${
                          entry.photos.length === 1 ? 'col-span-2 max-h-72' : 'h-40'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 2. CALM QUICK NOTES BOARD
 * ===================================================================== */
const NOTE_TINTS: Record<NoteTint, string> = {
  lavender: 'bg-[#eceefd] text-[#2f3d56]',
  teal: 'bg-[#dff2f4] text-[#17484f]',
  sage: 'bg-[#e5f1ea] text-[#26473b]',
  sand: 'bg-[#f8f0e1] text-[#56442c]',
};

interface NotesSlideProps {
  language: Language;
  notes: CalmNote[];
  onAddNote: (title: string, body: string, tint: NoteTint) => void;
  onTogglePin: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesSlide: React.FC<NotesSlideProps> = ({
  language,
  notes,
  onAddNote,
  onTogglePin,
  onDeleteNote,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tint, setTint] = useState<NoteTint>('lavender');
  const [search, setSearch] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;
    onAddNote(title.trim(), body.trim(), tint);
    setTitle('');
    setBody('');
  };

  const filtered = notes.filter((n) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
  });

  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);

  const renderNoteCard = (note: CalmNote) => (
    <article
      key={note.id}
      className={`rounded-3xl p-5 shadow-sm flex flex-col justify-between gap-4 ${NOTE_TINTS[note.tint]}`}
    >
      <div className="space-y-1.5">
        {note.title && (
          <h3 dir="auto" className="font-display text-lg font-extrabold leading-snug">
            {note.title}
          </h3>
        )}
        {note.body && (
          <p dir="auto" className="text-sm leading-relaxed whitespace-pre-wrap opacity-90">
            {note.body}
          </p>
        )}
      </div>
      <div className="flex items-center justify-end gap-2 pt-2 border-t border-black/10">
        <button
          type="button"
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? t.notes.unpin : t.notes.pin}
          className="inline-flex items-center gap-1 text-xs font-bold opacity-80 hover:opacity-100 cursor-pointer"
        >
          <Pin className={`h-3.5 w-3.5 ${note.pinned ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{note.pinned ? t.notes.unpin : t.notes.pin}</span>
        </button>
        <button
          type="button"
          onClick={() => onDeleteNote(note.id)}
          aria-label={t.notes.deleteNote}
          className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-8"
      >
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#35534e] leading-tight">
            {t.notes.title}
          </h1>
          <p className="text-base sm:text-lg text-[#566764]">{t.notes.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl bg-white/92 p-6 shadow-md space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.notes.newTitlePlaceholder}
            className="w-full rounded-2xl bg-[#f4f6fd] text-[#324a46] placeholder:text-[#748481] px-4 py-2.5 text-base font-bold focus:outline-2 focus:outline-[#0d7c8b]"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            placeholder={t.notes.newBodyPlaceholder}
            className="w-full rounded-2xl bg-[#f4f6fd] text-[#324a46] placeholder:text-[#748481] p-4 text-sm sm:text-base focus:outline-2 focus:outline-[#0d7c8b]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {(['lavender', 'teal', 'sage', 'sand'] as NoteTint[]).map((tn) => (
                <button
                  key={tn}
                  type="button"
                  onClick={() => setTint(tn)}
                  aria-label={tn}
                  className={`h-7 w-7 rounded-full border-2 cursor-pointer ${NOTE_TINTS[tn]} ${
                    tint === tn ? 'border-[#35534e] scale-110' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#35534e] hover:bg-[#29413d] text-white px-6 py-2 text-sm font-bold cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.notes.addNote}</span>
            </button>
          </div>
        </form>

        {notes.length > 0 && (
          <div className="relative max-w-md">
            <Search className="h-4 w-4 text-[#6d7e7b] absolute top-1/2 -translate-y-1/2 start-4" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.notes.searchPlaceholder}
              className="w-full rounded-full bg-white/90 text-[#324a46] placeholder:text-[#748481] ps-10 pe-4 py-2.5 text-sm shadow-xs focus:outline-2 focus:outline-[#0d7c8b]"
            />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white/75 p-10 text-center text-[#596a67] text-sm sm:text-base">
            {t.notes.emptyState}
          </div>
        ) : (
          <div className="space-y-6">
            {pinned.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#5a6c69]">
                  {t.notes.pinnedLabel}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pinned.map(renderNoteCard)}
                </div>
              </div>
            )}
            {others.length > 0 && (
              <div className="space-y-3">
                {pinned.length > 0 && (
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#5a6c69]">
                    {t.notes.othersLabel}
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {others.map(renderNoteCard)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 3. SPORTS, MOVEMENT & HOBBY RECHARGE
 * ===================================================================== */
interface SportsSlideProps {
  language: Language;
  todayEntry: DailyEntry;
  selectedSports: SportKey[];
  selectedHobbies: HobbyKey[];
  sessions: SportSession[];
  onLogSession: (activity: SportKey, minutes: number, note: string) => void;
  onDeleteSession: (id: string) => void;
  onToggleHobbyDone: (hobby: HobbyKey) => void;
}

export const SportsSlide: React.FC<SportsSlideProps> = ({
  language,
  todayEntry,
  selectedSports,
  selectedHobbies,
  sessions,
  onLogSession,
  onDeleteSession,
  onToggleHobbyDone,
}) => {
  const t = CONTENT[language];
  const isRtl = language === 'ar';
  const [activity, setActivity] = useState<SportKey>(selectedSports[0] ?? 'walking');
  const [minutes, setMinutes] = useState<number>(30);
  const [note, setNote] = useState('');

  const displayHobbies = selectedHobbies.length > 0 ? selectedHobbies : ALL_HOBBY_KEYS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (minutes <= 0) return;
    onLogSession(activity, minutes, note.trim());
    setNote('');
  };

  return (
    <div dir="ltr" className="relative flex-1 w-full overflow-hidden">
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 pt-6 pb-16 space-y-8 text-white"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              {t.sports.title}
            </h1>
            <p className="text-base sm:text-lg text-white/85">{t.sports.subtitle}</p>
            <p className="text-sm italic text-[#cdeae2]">{t.sports.quote}</p>
          </div>

          <div className="rounded-2xl bg-white/15 border border-white/20 px-5 py-3 text-white">
            <p className="text-xs text-white/80">{t.sports.todayTotal}</p>
            <p className="font-display text-3xl font-extrabold tabular-nums">
              {todayEntry.sportMinutes || 0} {t.timer.minutesUnit}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Log Sport Session */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 rounded-3xl bg-white/14 border border-white/20 backdrop-blur-xs p-6 space-y-5"
          >
            <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-[#9ce0cc]" aria-hidden="true" />
              <span>{t.sports.logTitle}</span>
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-bold text-white/80">{t.sports.activityLabel}</p>
              <div className="flex flex-wrap gap-2">
                {ALL_SPORT_KEYS.map((sk) => (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => setActivity(sk)}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
                      activity === sk
                        ? 'bg-white text-[#35534e]'
                        : 'bg-white/12 text-white hover:bg-white/22'
                    }`}
                  >
                    {t.sportsLabels[sk]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{t.sports.minutesLabel}</span>
                <span className="tabular-nums text-sm">{minutes} {t.timer.minutesUnit}</span>
              </div>
              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.sports.notePlaceholder}
              className="w-full rounded-full bg-white/95 text-[#324a46] placeholder:text-[#748481] px-4 py-2.5 text-sm focus:outline-2 focus:outline-[#9ce0cc]"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-white text-[#35534e] hover:bg-[#eaf6f2] py-3 text-sm font-extrabold shadow-md cursor-pointer"
            >
              {t.sports.saveSession}
            </button>
          </form>

          {/* Recharge Hobbies Checklist */}
          <section className="lg:col-span-6 rounded-3xl bg-white/14 border border-white/20 backdrop-blur-xs p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-extrabold">{t.sports.hobbiesTitle}</h2>
              <p className="text-sm text-white/80">{t.sports.hobbiesSubtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {displayHobbies.map((hk) => {
                const done = todayEntry.hobbiesDone?.[hk] === true;
                return (
                  <button
                    key={hk}
                    type="button"
                    onClick={() => onToggleHobbyDone(hk)}
                    className={`rounded-2xl px-4 py-3.5 text-start flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      done
                        ? 'bg-white text-[#35534e] shadow-md'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span className="text-sm font-bold">{t.hobbiesLabels[hk]}</span>
                    {done && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Recent Sport Sessions */}
        <section className="rounded-3xl bg-white/12 border border-white/18 p-6 space-y-4">
          <h2 className="font-display text-xl font-extrabold">{t.sports.recentTitle}</h2>
          {sessions.length === 0 ? (
            <p className="text-sm text-white/75">{t.sports.noSessions}</p>
          ) : (
            <ul className="space-y-2.5">
              {sessions.slice(0, 12).map((s) => (
                <li
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-bold">
                      {t.sportsLabels[s.activity]} · {s.minutes} {t.timer.minutesUnit}
                    </p>
                    <p className="text-xs text-white/75">
                      {s.dateKey}
                      {s.note ? ` · ${s.note}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteSession(s.id)}
                    aria-label="Delete session"
                    className="p-1 text-white/65 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
