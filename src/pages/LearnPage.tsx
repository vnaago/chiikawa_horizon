import { useEffect } from "react";
import { Icon, TopicArt } from "../components/Icons";
import { ModeCard, SectionTitle } from "../components/SharedUI";
import { fruitPhotos, modes, topics } from "../data/content";
import type { Preferences, Profile } from "../types";

type LearnPageProps = {
  profile: Profile | null;
  childName: string;
  prefs: Preferences;
  topic: string;
  mode: string;
  level: number;
  learning: "select" | "mode" | "activity" | "done";
  question: number;
  answer: number | null;
  feedback: string;
  mood: string;
  onSetTopic: (id: string) => void;
  onSetLevel: (lvl: number) => void;
  onSetMode: (id: string) => void;
  onSetLearning: (step: "select" | "mode" | "activity" | "done") => void;
  onOpenLoginForLearn: () => void;
  onOpenBreak: () => void;
  onToggleSound: () => void;
  onSpeak: (text: string) => void;
  onBegin: () => void;
  onChoose: (index: number) => void;
  onNextQuestion: () => void;
  onSaveMood: (value: string) => void;
  onNavigateHome: () => void;
};

export function LearnPage({
  profile,
  childName,
  prefs,
  topic,
  mode,
  level,
  learning,
  question,
  answer,
  feedback,
  mood,
  onSetTopic,
  onSetLevel,
  onSetMode,
  onSetLearning,
  onOpenLoginForLearn,
  onOpenBreak,
  onToggleSound,
  onSpeak,
  onBegin,
  onChoose,
  onNextQuestion,
  onSaveMood,
  onNavigateHome,
}: LearnPageProps) {
  const currentTopic = topics.find((t) => t.id === topic)!;
  const currentMode = modes.find((m) => m.id === mode)!;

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

  const instruction =
    mode === "reflektif"
      ? `Temukan yang berbeda dari ${labels[question]}.`
      : mode === "kinestetik"
        ? `Masukkan ${labels[target].toLowerCase()} ke keranjang.`
        : level === 3 && topic === "buah"
          ? `Pilih ${
              target === 0
                ? "buah merah untuk bekalmu"
                : target === 1
                  ? "buah kuning untuk camilanmu"
                  : "sayur hijau untuk makan siang"
            }.`
          : level === 2
            ? `Cocokkan dengan ${labels[target].toLowerCase()}.`
            : `Pilih ${labels[target].toLowerCase()}.`;

  useEffect(() => {
    if (learning === "activity" && mode === "auditori" && prefs.sound) {
      onSpeak(instruction);
    }
  }, [learning, mode, question, prefs.sound]);

  function renderChoice(i: number) {
    if (topic === "buah") return <img src={fruitPhotos[i].image} alt={labels[i]} />;

    if (topic === "rutinitas") {
      const routineImages = [
        "./images/rutinitas-basahi.png",
        "./images/rutinitas-sabun.png",
        "./images/rutinitas-keringkan.png",
      ];
      return <img src={routineImages[i]} alt={labels[i]} />;
    }

    if (topic === "hewan") {
      const animalImages = [
        "./images/hewan-kucing.png",
        "./images/hewan-anjing.png",
        "./images/hewan-burung.png",
      ];
      return <img src={animalImages[i]} alt={labels[i]} />;
    }

    if (topic === "angka") {
      return (
        <div className="count-objects">
          {Array.from({ length: i + 1 }, (_, n) => (
            <span key={n} />
          ))}
        </div>
      );
    }

    if (topic === "warna") return <div className={`learning-shape shape-${i}`} />;

    return (
      <svg className="face-art" viewBox="0 0 100 100" aria-label={labels[i]}>
        <circle cx="50" cy="50" r="42" fill={["#F0DFAD", "#CEDDEA", "#D6E5D4"][i]} />
        <circle cx="35" cy="43" r="3" fill="#596154" />
        <circle cx="65" cy="43" r="3" fill="#596154" />
        <path
          d={["M30 59q20 25 40 0", "M33 71q17-20 34 0", "M35 65q15 8 30 0"][i]}
          stroke="#596154"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">RUANG BELAJAR SI KECIL</p>
          <h1>
            {learning === "select"
              ? "Petualangan dimulai dari rasa ingin tahu."
              : learning === "mode"
                ? "Belajar dengan cara yang nyaman."
                : learning === "done"
                  ? "Satu langkah hebat hari ini!"
                  : `Ayo mengenal ${currentTopic.title.toLowerCase()}.`}
          </h1>
          <p>Tidak ada batas waktu. Kita belajar satu per satu, bersama.</p>
        </div>
        <button className="outline-button" onClick={onOpenBreak}>
          <Icon name="leaf" size={17} />
          Ambil jeda
        </button>
      </div>

      <div className="learning-steps">
        {["Pilih topik", "Pilih cara belajar", "Ayo belajar"].map((s, i) => (
          <div
            key={s}
            className={
              (learning === "select" ? 0 : learning === "mode" ? 1 : 2) >= i ? "current" : ""
            }
          >
            <span>{i + 1}</span>
            {s}
            {i < 2 && <div />}
          </div>
        ))}
      </div>

      {learning === "select" && (
        <>
          <SectionTitle title="1. Apa yang ingin kamu pelajari?" />
          <div className="all-topics">
            {topics.map((t) => (
              <button
                className={`topic-card ${topic === t.id ? "selected" : ""}`}
                key={t.id}
                onClick={() => onSetTopic(t.id)}
                aria-pressed={topic === t.id}
              >
                <div className={`topic-art topic-art-${t.color}`}>
                  <TopicArt topic={t.id} />
                  {topic === t.id && (
                    <span className="selected-check">
                      <Icon name="check" size={16} />
                    </span>
                  )}
                </div>
                <div className="topic-card-body">
                  <h3>{t.title}</h3>
                  <span className="muted">{t.count} aktivitas · 3 level</span>
                </div>
              </button>
            ))}
          </div>

          <SectionTitle title="2. Mulai dari langkah yang nyaman" />
          <div className="level-options">
            {["Kenali", "Cocokkan", "Terapkan"].map((l, i) => (
              <button
                className={`level-option ${level === i + 1 ? "selected" : ""}`}
                onClick={() => onSetLevel(i + 1)}
                key={l}
              >
                <span className="level-number">{i + 1}</span>
                <span>
                  <strong>
                    Level {i + 1}: {l}
                  </strong>
                  <small>
                    {
                      [
                        "Berkenalan dengan hal baru",
                        "Temukan hubungan dan pasangan",
                        "Coba dalam kegiatan sehari-hari",
                      ][i]
                    }
                  </small>
                </span>
                {level === i + 1 && <Icon name="check" size={18} />}
              </button>
            ))}
          </div>

          <div className="learning-bottom">
            <span>
              <Icon name="heart" size={17} />
              Semua level boleh dicoba. Tidak ada syarat kelulusan.
            </span>
            <button
              className="primary-button"
              onClick={() => {
                if (!profile) {
                  onOpenLoginForLearn();
                } else {
                  onSetLearning("mode");
                }
              }}
            >
              Pilih cara belajar
              <Icon name="arrow" size={17} />
            </button>
            {!profile && (
              <button className="text-button" onClick={() => onSetLearning("mode")}>
                Coba tanpa profil
              </button>
            )}
          </div>
        </>
      )}

      {learning === "mode" && (
        <section className="selection-panel">
          <div className="selected-topic">
            <span className={`stat-icon ${currentTopic.color}`}>
              <Icon name={currentTopic.icon} size={25} />
            </span>
            <div>
              <small>TOPIK PILIHANMU</small>
              <h2>
                {currentTopic.title} · Level {level}
              </h2>
            </div>
            <button className="text-button" onClick={() => onSetLearning("select")}>
              Ubah topik
            </button>
          </div>

          <h2>Bagaimana kamu ingin belajar?</h2>
          <p className="muted">Pilih satu. Kamu boleh mencoba cara lain kapan saja.</p>

          <div className="mode-grid mode-selection">
            {modes.map((m) => (
              <ModeCard
                key={m.id}
                mode={m}
                onClick={() => onSetMode(m.id)}
                selected={mode === m.id}
              />
            ))}
          </div>

          <div className={`mode-explanation ${currentMode.color}`}>
            <Icon name={currentMode.icon} size={26} />
            <div>
              <h3>{currentMode.title}</h3>
              <p>{currentMode.description}</p>
              {mode === "auditori" && (
                <button className="text-button" onClick={onToggleSound}>
                  {prefs.sound ? "Suara sudah aktif" : "Aktifkan suara untuk mendengarkan"}
                  <Icon name={prefs.sound ? "volume" : "mute"} size={17} />
                </button>
              )}
            </div>
          </div>

          <div className="learning-bottom">
            <span>
              <Icon name="clock" size={17} />3 aktivitas sederhana · tanpa batas waktu
            </span>
            <button className="primary-button" onClick={onBegin}>
              Aku siap belajar
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </section>
      )}

      {learning === "activity" && (
        <section className="activity-panel">
          <div className="activity-top">
            <button className="text-button" onClick={() => onSetLearning("mode")}>
              <Icon name="chevron" size={16} className="rotate-180" />
              Ganti cara belajar
            </button>
            <span>
              {currentMode.title} · Level {level}
            </span>
            <strong>{question + 1} dari 3</strong>
          </div>

          <div className="activity-progress">
            {[0, 1, 2].map((i) => (
              <span key={i} className={i <= question ? "filled" : ""} />
            ))}
          </div>

          <div className="instruction">
            <h2>{instruction}</h2>
            <button
              className="round-sound"
              onClick={() => onSpeak(instruction)}
              aria-label="Dengarkan instruksi"
            >
              <Icon name="volume" size={23} />
            </button>
          </div>

          {mode === "reflektif" && (
            <div className="reference-label">
              Contoh yang sama:{" "}
              <strong>
                {labels[question]}, {labels[question]}
              </strong>{" "}
              · Pilih satu yang berbeda.
            </div>
          )}

          {level === 2 && mode !== "reflektif" && (
            <div className="match-reference">
              {renderChoice(target)}
              <span>Temukan yang sama</span>
            </div>
          )}

          {mode === "auditori" && (
            <button className="listen-prompt" onClick={() => onSpeak(instruction)}>
              <Icon name="headphones" size={25} />
              Dengarkan sekali lagi
            </button>
          )}

          <div className="answer-options">
            {labels.map((l, i) => (
              <button
                draggable={mode === "kinestetik"}
                onDragStart={(e) => e.dataTransfer.setData("text/plain", String(i))}
                key={l}
                className={`answer-card ${answer === i ? (answer === target ? "correct-answer" : "try-answer") : ""}`}
                onClick={() => onChoose(i)}
              >
                {renderChoice(mode === "reflektif" && i !== target ? question : i)}
                <strong>{labels[mode === "reflektif" && i !== target ? question : i]}</strong>
                {answer === i && answer === target && (
                  <span className="answer-check">
                    <Icon name="check" size={20} />
                  </span>
                )}
              </button>
            ))}
          </div>

          {mode === "kinestetik" && (
            <div
              className="drop-basket"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const value = e.dataTransfer.getData("text/plain");
                if (/^[0-2]$/.test(value)) onChoose(Number(value));
              }}
            >
              <Icon name="hand" size={24} />
              <span>Geser ke sini, atau cukup sentuh gambar.</span>
            </div>
          )}

          <div
            className={`activity-feedback ${answer === target ? "positive" : ""}`}
            role="status"
          >
            {feedback || "Amati dengan tenang. Pilih saat kamu siap."}
          </div>

          <div className="learning-bottom">
            <button className="text-button" onClick={onOpenBreak}>
              <Icon name="pause" size={17} />
              Aku ingin istirahat
            </button>
            <button
              className="primary-button"
              disabled={answer !== target}
              onClick={onNextQuestion}
            >
              {question === 2 ? "Selesaikan sesi" : "Lanjutkan"}
              <Icon name="arrow" size={18} />
            </button>
          </div>

          {topic === "buah" && (
            <p className="image-credit">
              Foto objek:{" "}
              {fruitPhotos.map((p, i) => (
                <span key={p.name}>
                  <a href={p.source} target="_blank" rel="noreferrer">
                    {p.name} / Unsplash
                  </a>
                  {i < 2 ? " · " : ""}
                </span>
              ))}
            </p>
          )}
        </section>
      )}

      {learning === "done" && (
        <section className="completion-panel">
          <span className="completion-star">
            <Icon name="star" size={48} />
          </span>
          <span className="eyebrow">SELESAI DENGAN CARAMU SENDIRI</span>
          <h2>Terima kasih sudah mencoba, {childName}!</h2>
          <p>
            Setiap usaha adalah bagian dari bertumbuh.
            <br />
            Kamu sudah menyelesaikan 3 aktivitas hari ini.
          </p>
          <span className="reward-pill">
            <Icon name="star" size={20} />
            +30 poin kebaikan
          </span>

          <h3>Bagaimana perasaanmu setelah belajar?</h3>
          <div className="mood-options">
            {["Senang", "Pas untukku", "Butuh jeda"].map((m, i) => (
              <button
                className={mood === m ? "selected" : ""}
                key={m}
                onClick={() => onSaveMood(m)}
              >
                <Icon name={["smile", "heart", "cloud"][i]} size={27} />
                {m}
              </button>
            ))}
          </div>

          {mood && (
            <p role="status" className="mood-note">
              Terima kasih sudah bercerita.{" "}
              {mood === "Butuh jeda"
                ? "Tidak apa-apa beristirahat sekarang."
                : "Perasaanmu sudah dicatat."}
            </p>
          )}

          <div className="completion-actions">
            <button className="outline-button" onClick={onNavigateHome}>
              Kembali ke beranda
            </button>
            <button className="primary-button" onClick={() => onSetLearning("select")}>
              Jelajahi topik lain
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </section>
      )}
    </>
  );
}