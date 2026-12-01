import { Icon, Mascot, TopicArt } from "../components/Icons";
import { ModeCard, SectionTitle } from "../components/SharedUI";
import { modes, topics, type articles } from "../data/content";
import type { Page, Profile, Session } from "../types";

type HomePageProps = {
  profile: Profile | null;
  childName: string;
  points: number;
  streak: number;
  week: string[];
  days: string[];
  weekSessions?: Session[];
  todayDate: string;
  onStartLearning: (modeId?: string) => void;
  onSelectTopicAndStart: (topicId: string) => void;
  onNavigate: (page: Page) => void;
  onEditChildProfile: () => void;
  onOpenArticle?: (article: (typeof articles)[number]) => void;
};

export function HomePage({
  profile,
  childName,
  points,
  streak,
  week,
  days,
  todayDate,
  onStartLearning,
  onSelectTopicAndStart,
  onNavigate,
  onEditChildProfile,
}: HomePageProps) {
  const formattedDate = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">
            Halo, {profile?.parent || "orang tua hebat"}{" "}
            <span className="greeting-sun">
              <Icon name="sun" size={18} />
            </span>
          </p>
          <h1>Langkah kecil, tumbuh bersama.</h1>
        </div>
        <div className="date-label">
          <Icon name="calendar" size={18} />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <section className="hero">
            <div className="hero-copy">
              <span className="hero-badge">
                <span />
                RUANG AMAN UNTUK BERTUMBUH
              </span>
              <h2>
                Cara belajarnya berbeda.
                <br />
                <span>Kesempatannya sama.</span>
              </h2>
              <p>
                Belajar, bermain, dan merayakan setiap kemajuan.
                <br className="desktop-break" /> Tanpa terburu-buru, tanpa membandingkan.
              </p>
              <button className="primary-button" onClick={() => onStartLearning()}>
                Mulai petualangan belajar
                <Icon name="arrow" size={18} />
              </button>
              <span className="hero-footnote">
                <Icon name="heart" size={14} />
                Dirancang dengan empati, untuk setiap keunikan.
              </span>
            </div>
            <div className="hero-art">
              <span className="art-circle" />
              <Mascot />
              <span className="mascot-note">Aku Timo, teman belajarmu!</span>
            </div>
          </section>

          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-icon yellow">
                <Icon name="star" size={23} />
              </span>
              <div>
                <small>Poin kebaikan</small>
                <strong>
                  {points}
                  <span> poin</span>
                </strong>
              </div>
              <span className="stat-decoration">+30 / sesi</span>
            </div>

            <div className="stat-card">
              <span className="stat-icon peach">
                <Icon name="fire" size={23} />
              </span>
              <div>
                <small>Langkah konsisten</small>
                <strong>
                  {streak}
                  <span> hari streak</span>
                </strong>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon purple">
                <Icon name="trophy" size={23} />
              </span>
              <div>
                <small>Penjelajah kecil</small>
                <strong>Level {Math.floor(points / 100) + 1}</strong>
              </div>
              <Icon name="sprout" size={24} className="stat-sprout" />
            </div>
          </div>

          <section className="mode-section">
            <SectionTitle
              title="Setiap anak, cara belajar berbeda"
              action="Jelajahi semua"
              onClick={() => onStartLearning()}
            />
            <div className="mode-grid">
              {modes.map((m) => (
                <ModeCard key={m.id} mode={m} onClick={() => onStartLearning(m.id)} />
              ))}
            </div>
          </section>

          <section className="topic-section">
            <SectionTitle
              title="Hari ini, kita belajar apa?"
              action="Lihat semua topik"
              onClick={() => onStartLearning()}
            />
            <div className="home-topic-grid">
              {topics.slice(0, 3).map((t, i) => (
                <button
                  key={t.id}
                  className="topic-card"
                  onClick={() => onSelectTopicAndStart(t.id)}
                >
                  <div className={`topic-art topic-art-${t.color}`}>
                    <TopicArt topic={t.id} />
                    <span className="topic-tag">
                      {i === 0 ? "COCOK UNTUK MULAI" : "EKSPLORASI SERU"}
                    </span>
                  </div>
                  <div className="topic-card-body">
                    <h3>{t.title}</h3>
                    <p>{t.sub}</p>
                    <div>
                      <span>
                        <Icon name="book" size={15} />
                        {t.count} aktivitas
                      </span>
                      <span className="topic-card-arrow">
                        <Icon name="arrow" size={18} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="dashboard-aside">
          <section className="child-card">
            <div className="card-topline">
              <h2>Teman belajar hari ini</h2>
              <button
                className="icon-button"
                aria-label="Ubah profil anak"
                onClick={onEditChildProfile}
              >
                <Icon name="settings" size={18} />
              </button>
            </div>

            <div className="child-avatar">
              <Icon name="sprout" size={34} />
              <span />
            </div>

            <h3>{childName}</h3>
            <p>Penjelajah kecil, mimpi besar.</p>

            <span className="level-pill">
              <Icon name="star" size={14} />
              Level {Math.floor(points / 100) + 1} · Benih Harapan
            </span>

            <div className="xp-label">
              <span>Menuju level berikutnya</span>
              <strong>{points % 100}/100 XP</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${points % 100}%` }} />
            </div>

            <div className="child-divider" />

            <div className="weekly-title">
              <span>Langkah minggu ini</span>
              <Icon name="fire" size={17} />
            </div>

            <div className="week-days">
              {week.map((d, i) => (
                <div key={d}>
                  <span>{["S", "S", "R", "K", "J", "S", "M"][i]}</span>
                  <span
                    className={`day-circle ${days.includes(d) ? "complete" : ""} ${d === todayDate ? "today" : ""}`}
                  >
                    {days.includes(d) ? (
                      <Icon name="check" size={14} />
                    ) : (
                      new Date(d + "T12:00:00").getDate()
                    )}
                  </span>
                </div>
              ))}
            </div>

            <button className="outline-button full-width" onClick={() => onNavigate("progress")}>
              Lihat perkembangan
              <Icon name="arrow" size={16} />
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}