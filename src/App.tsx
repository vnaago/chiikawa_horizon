import { useEffect, useState, type FormEvent } from "react";
import { AppModals } from "./components/AppModals";
import { Icon } from "./components/Icons";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { articles, topics } from "./data/content";
import { ContactPage } from "./pages/ContactPage";
import { FaqPage } from "./pages/FaqPage";
import { HomePage } from "./pages/HomePage";
import { LearnPage } from "./pages/LearnPage";
import { ParentsPage } from "./pages/ParentsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProgressPage } from "./pages/ProgressPage";
import type { Page, Preferences, Profile, Session } from "./types";

function useLocal<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }, [key, value]);

  return [value, setValue] as const;
}

function getLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [profile, setProfile] = useLocal<Profile | null>("tumbuh-profile", null);
  const [sessions, setSessions] = useLocal<Session[]>("tumbuh-sessions", []);
  const [prefs, setPrefs] = useLocal<Preferences>("tumbuh-preferences", {
    sound: false,
    large: false,
    lexend: false,
    reduced: true,
    calm: true,
  });

  const [modal, setModal] = useState<"login" | "settings" | "break" | "article" | null>(null);
  const [authStep, setAuthStep] = useState(0);
  const [pendingLearn, setPendingLearn] = useState(false);
  const [draft, setDraft] = useState<Profile>({
    parent: "",
    email: "",
    child: "",
    age: "5",
    preference: "visual",
  });

  const [topic, setTopic] = useState("buah");
  const [mode, setMode] = useState("visual");
  const [level, setLevel] = useState(1);
  const [learning, setLearning] = useState<"select" | "mode" | "activity" | "done">("select");
  const [question, setQuestion] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [mood, setMood] = useState("");

  const [selectedArticle, setSelectedArticle] = useState(articles[0]);
  const [search, setSearch] = useState("");
  const [articleFilter, setArticleFilter] = useState("Semua artikel");
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [contactSent, setContactSent] = useState(false);
  const [notice, setNotice] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const childName = profile?.child || "Si Kecil";
  const points = sessions.reduce((sum, s) => sum + s.points, 0);
  const days = [...new Set(sessions.map((s) => s.date))].sort().reverse();

  let streak = 0;
  const cursor = new Date();
  if (!days.includes(getLocalDate(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.includes(getLocalDate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i);
    return getLocalDate(d);
  });
  const weekSessions = sessions.filter((s) => week.includes(s.date));
  const currentTopic = topics.find((t) => t.id === topic)!;

  // Navigasi antar halaman
  function go(nextPage: Page) {
    setPage(nextPage);
    setMenuOpen(false);
    setNotice("");
    if (nextPage === "learn") setLearning("select");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openLogin(forLearn = false) {
    setPendingLearn(forLearn);
    setAuthStep(0);
    setModal("login");
  }

  function startLearning(selectedMode?: string) {
    if (selectedMode) setMode(selectedMode);
    if (!profile) {
      openLogin(true);
      return;
    }
    go("learn");
    if (selectedMode) setLearning("mode");
  }

  // Pembaca suara (Text-to-Speech) opsional
  function speak(text: string) {
    if (!prefs.sound) {
      setNotice("Suara masih nonaktif. Aktifkan melalui tombol suara di atas.");
      return;
    }
    if (!("speechSynthesis" in window)) {
      setNotice(
        "Pembaca suara belum tersedia di browser ini. Instruksi tetap dapat dibaca di layar."
      );
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "id-ID";
    speech.rate = 0.95;
    speech.pitch = 1;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith("id"));
    if (voice) speech.voice = voice;
    window.speechSynthesis.speak(speech);
  }

  function toggleSound() {
    if (prefs.sound && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setPrefs({ ...prefs, sound: !prefs.sound });
    setNotice("");
  }

  function openArticle(article: (typeof articles)[number]) {
    setSelectedArticle(article);
    setModal("article");
  }

  function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    if (authStep === 0) {
      setAuthStep(1);
      return;
    }
    setProfile(draft);
    setModal(null);
    if (pendingLearn) go("learn");
  }

  // Logika latihan 3 soal
  const target = mode === "reflektif" ? (question + 1) % 3 : question;
  const labels =
    topic === "buah"
      ? ["Apel", "Pisang", "Brokoli"]
      : topic === "angka"
        ? ["1", "2", "3"]
        : topic === "warna"
          ? ["Lingkaran", "Persegi", "Segitiga"]
          : topic === "emosi"
            ? ["Senang", "Sedih", "Tenang"]
            : topic === "rutinitas"
              ? ["Basahi tangan", "Gunakan sabun", "Keringkan tangan"]
              : ["Kucing", "Anjing", "Burung"];

  function beginActivity() {
    if (mode === "auditori" && !prefs.sound) {
      setPrefs({ ...prefs, sound: true });
    }
    setQuestion(0);
    setAnswer(null);
    setFeedback("");
    setMood("");
    setLearning("activity");
  }

  function handleChoose(i: number) {
    if (answer === target) return;
    setAnswer(i);
    if (i === target) {
      setFeedback(`Betul, ini ${labels[i].toLowerCase()}. Kamu sudah berusaha dengan baik!`);
      if (prefs.sound) speak(`Betul, Ini ${labels[i]}.`);
    } else {
      setFeedback(`Tidak apa-apa. Ayo, cari ${labels[target].toLowerCase()} bersama.`);
    }
  }

  function handleNextQuestion() {
    if (question < 2) {
      setQuestion(question + 1);
      setAnswer(null);
      setFeedback("");
    } else {
      setSessions([...sessions, { date: getLocalDate(), topic, mode, points: 30, mood: "" }]);
      setLearning("done");
    }
  }

  function handleSaveMood(value: string) {
    setMood(value);
    setSessions((prev) => prev.map((s, i) => (i === prev.length - 1 ? { ...s, mood: value } : s)));
  }

  const appClasses = [
    "app",
    prefs.large ? "large-text" : "",
    prefs.lexend ? "lexend" : "",
    prefs.reduced ? "reduced-motion" : "",
    !prefs.calm ? "standard-mode" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={appClasses}>
      {menuOpen && <div className="sidebar-scrim" onClick={() => setMenuOpen(false)} />}

      <Sidebar
        page={page}
        menuOpen={menuOpen}
        profile={profile}
        onNavigate={go}
        onOpenBreak={() => setModal("break")}
        onOpenProfileOrLogin={() => (profile ? (setDraft(profile), go("profile")) : openLogin())}
      />

      <div className="main-shell">
        <Topbar
          page={page}
          learningStep={learning}
          topicTitle={currentTopic.title}
          prefs={prefs}
          profile={profile}
          onToggleMenu={() => setMenuOpen(!menuOpen)}
          onToggleCalm={() => setPrefs({ ...prefs, calm: !prefs.calm })}
          onToggleSound={toggleSound}
          onOpenSettings={() => setModal("settings")}
          onOpenProfileOrLogin={() => (profile ? (setDraft(profile), go("profile")) : openLogin())}
        />

        <main id="main-content">
          {notice && (
            <div className="notice" role="status">
              {notice}
              <button
                className="icon-button"
                onClick={() => setNotice("")}
                aria-label="Tutup pemberitahuan"
              >
                <Icon name="close" size={16} />
              </button>
            </div>
          )}

          {page === "home" && (
            <HomePage
              profile={profile}
              childName={childName}
              points={points}
              streak={streak}
              week={week}
              days={days}
              weekSessions={weekSessions}
              todayDate={getLocalDate()}
              onStartLearning={startLearning}
              onSelectTopicAndStart={(topicId) => {
                setTopic(topicId);
                startLearning();
              }}
              onNavigate={go}
              onEditChildProfile={() => (profile ? (setDraft(profile), go("profile")) : openLogin())}
              onOpenArticle={openArticle}
            />
          )}

          {page === "learn" && (
            <LearnPage
              profile={profile}
              childName={childName}
              prefs={prefs}
              topic={topic}
              mode={mode}
              level={level}
              learning={learning}
              question={question}
              answer={answer}
              feedback={feedback}
              mood={mood}
              onSetTopic={setTopic}
              onSetLevel={setLevel}
              onSetMode={setMode}
              onSetLearning={setLearning}
              onOpenLoginForLearn={() => openLogin(true)}
              onOpenBreak={() => setModal("break")}
              onToggleSound={toggleSound}
              onSpeak={speak}
              onBegin={beginActivity}
              onChoose={handleChoose}
              onNextQuestion={handleNextQuestion}
              onSaveMood={handleSaveMood}
              onNavigateHome={() => go("home")}
            />
          )}

          {page === "progress" && (
            <ProgressPage
              childName={childName}
              streak={streak}
              week={week}
              sessions={sessions}
              weekSessions={weekSessions}
              onStartLearning={() => startLearning()}
              onOpenArticle={openArticle}
            />
          )}

          {page === "parents" && (
            <ParentsPage
              articleFilter={articleFilter}
              search={search}
              onSetArticleFilter={setArticleFilter}
              onSetSearch={setSearch}
              onOpenArticle={openArticle}
            />
          )}

          {page === "faq" && (
            <FaqPage faqOpen={faqOpen} onSetFaqOpen={setFaqOpen} onNavigate={go} />
          )}

          {page === "contact" && (
            <ContactPage
              contactSent={contactSent}
              onSubmitContact={() => setContactSent(true)}
            />
          )}

          {page === "profile" && (
            <ProfilePage
              draft={draft}
              profileSaved={profileSaved}
              deleteConfirm={deleteConfirm}
              onUpdateDraft={(next) => {
                setDraft(next);
                setProfileSaved(false);
              }}
              onSaveProfile={() => {
                setProfile(draft);
                setProfileSaved(true);
              }}
              onSetMode={setMode}
              onRequestDelete={() => setDeleteConfirm(true)}
              onConfirmDelete={() => {
                setProfile(null);
                setSessions([]);
                setDeleteConfirm(false);
                go("home");
              }}
              onCancelDelete={() => setDeleteConfirm(false)}
            />
          )}
        </main>
      </div>

      <AppModals
        modal={modal}
        authStep={authStep}
        draft={draft}
        prefs={prefs}
        selectedArticle={selectedArticle}
        onClose={() => setModal(null)}
        onUpdateDraft={setDraft}
        onSetMode={setMode}
        onAuthSubmit={handleAuthSubmit}
        onGuestExplore={() => {
          setModal(null);
          if (pendingLearn) go("learn");
        }}
        onToggleSetting={(key) => {
          if (key === "sound") toggleSound();
          else setPrefs({ ...prefs, [key]: !prefs[key] });
        }}
      />
    </div>
  );
}