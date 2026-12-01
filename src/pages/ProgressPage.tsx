import { Icon } from "../components/Icons";
import { SectionTitle } from "../components/SharedUI";
import { articles, modes, topics } from "../data/content";
import type { Session } from "../types";

type ProgressPageProps = {
  childName: string;
  streak: number;
  week: string[];
  sessions: Session[];
  weekSessions: Session[];
  onStartLearning: () => void;
  onOpenArticle: (article: (typeof articles)[number]) => void;
};

export function ProgressPage({
  childName,
  streak,
  week,
  sessions,
  weekSessions,
  onStartLearning,
  onOpenArticle,
}: ProgressPageProps) {
  const maxDailySessions = Math.max(
    3,
    ...week.map((w) => weekSessions.filter((s) => s.date === w).length)
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">SETIAP USAHA LAYAK DIRAYAKAN</p>
          <h1>Catatan kecil, kemajuan yang berarti.</h1>
          <p>Kenali ritme belajar {childName}, bukan membandingkannya.</p>
        </div>
        <span className="filter-pill">
          <Icon name="calendar" size={16} />
          Minggu ini
        </span>
      </div>

      <div className="evaluation-stats">
        {[
          {
            icon: "book",
            color: "blue",
            label: "Sesi diselesaikan",
            value: `${weekSessions.length} sesi`,
          },
          {
            icon: "star",
            color: "yellow",
            label: "Poin minggu ini",
            value: `${weekSessions.length * 30} poin`,
          },
          {
            icon: "fire",
            color: "peach",
            label: "Kebiasaan belajar",
            value: `${streak} hari`,
          },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <span className={`stat-icon ${s.color}`}>
              <Icon name={s.icon} size={24} />
            </span>
            <div>
              <small>{s.label}</small>
              <strong>{s.value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="evaluation-grid">
        <section className="panel">
          <SectionTitle title="Ritme belajar minggu ini" />
          <p className="muted">Jumlah sesi yang selesai setiap hari</p>
          <div className="bar-chart">
            {week.map((d, i) => {
              const total = weekSessions.filter((s) => s.date === d).length;
              const heightPercent = total ? Math.max(12, (total / maxDailySessions) * 100) : 3;
              return (
                <div className="chart-column" key={d}>
                  <strong>{total}</strong>
                  <div className="chart-bar-area">
                    <span style={{ height: `${heightPercent}%` }} />
                  </div>
                  <span>{["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i]}</span>
                </div>
              );
            })}
          </div>
          {!weekSessions.length && (
            <p className="empty-chart-note">
              Perjalanan belum dimulai. Satu sesi pertama akan mengisi grafik ini.
            </p>
          )}
        </section>

        <section className="panel suggestion-panel">
          <Icon name="sprout" size={30} />
          <span className="eyebrow">CATATAN UNTUK PENDAMPING</span>
          <h2>
            {weekSessions.length
              ? "Konsistensi kecil, dampak bermakna."
              : "Mulai dari rasa nyaman."}
          </h2>
          <p>
            {weekSessions.length
              ? `${childName} telah menyelesaikan ${weekSessions.length} sesi minggu ini. Catatan ini menggambarkan aktivitas di aplikasi, bukan penilaian perkembangan klinis.`
              : "Ajak si kecil memilih satu topik yang menarik. Cobalah satu sesi bersama, dan amati apa yang membuatnya nyaman."}
          </p>
          <ul>
            <li>Berikan instruksi singkat, satu per satu.</li>
            <li>Tawarkan pilihan aktivitas dan waktu jeda.</li>
            <li>Rayakan usaha, bukan kecepatan menjawab.</li>
          </ul>
          <button className="text-button" onClick={() => onOpenArticle(articles[1])}>
            Baca panduan pendampingan
            <Icon name="arrow" size={16} />
          </button>
        </section>
      </div>

      <section className="panel session-panel">
        <SectionTitle
          title="Jejak petualangan"
          action="Mulai sesi baru"
          onClick={onStartLearning}
        />
        {sessions.length ? (
          <div className="session-list">
            {[...sessions]
              .reverse()
              .slice(0, 15)
              .map((s, i) => (
                <div className="session-row" key={i}>
                  <span className={`stat-icon ${topics.find((t) => t.id === s.topic)?.color}`}>
                    <Icon name={topics.find((t) => t.id === s.topic)?.icon || "book"} />
                  </span>
                  <div>
                    <strong>{topics.find((t) => t.id === s.topic)?.title}</strong>
                    <small>
                      {s.date} · {modes.find((m) => m.id === s.mode)?.title}
                    </small>
                  </div>
                  <span className="session-mood">{s.mood || "Perasaan belum dicatat"}</span>
                  <span className="points-label">+{s.points} XP</span>
                </div>
              ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="book" size={38} />
            <h3>Petualangan pertama menunggumu.</h3>
            <p>Sesi yang selesai akan tercatat otomatis di sini.</p>
            <button className="primary-button" onClick={onStartLearning}>
              Coba satu aktivitas
              <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </section>

      <p className="privacy-note">
        <Icon name="lock" size={15} />
        Catatan hanya tersimpan di browser ini. Bukan evaluasi medis atau diagnosis.
      </p>
    </>
  );
}
