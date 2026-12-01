import type { FormEvent } from "react";
import { Brand, Icon } from "./Icons";
import { Modal } from "./SharedUI";
import { articles, modes } from "../data/content";
import type { Preferences, Profile } from "../types";

type AppModalsProps = {
  modal: "login" | "settings" | "break" | "article" | null;
  authStep: number;
  draft: Profile;
  prefs: Preferences;
  selectedArticle: (typeof articles)[number];
  onClose: () => void;
  onUpdateDraft: (next: Profile) => void;
  onSetMode: (modeId: string) => void;
  onAuthSubmit: (e: FormEvent) => void;
  onGuestExplore: () => void;
  onToggleSetting: (key: keyof Preferences) => void;
};

export function AppModals({
  modal,
  authStep,
  draft,
  prefs,
  selectedArticle,
  onClose,
  onUpdateDraft,
  onSetMode,
  onAuthSubmit,
  onGuestExplore,
  onToggleSetting,
}: AppModalsProps) {
  if (!modal) return null;

  if (modal === "login") {
    return (
      <Modal title="Selamat datang di Tumbuh" close={onClose}>
        <div className="auth-modal">
          <Brand />
          <span className="auth-step">LANGKAH {authStep + 1} DARI 2</span>
          <h2>
            {authStep === 0
              ? "Perjalanan indah dimulai bersama."
              : "Mari berkenalan dengan si kecil."}
          </h2>
          <p>
            {authStep === 0
              ? "Selamat datang di ruang yang menghargai setiap keunikan. Kenalkan diri Anda untuk mencoba pengalaman personal."
              : "Sedikit cerita membantu kami menyapa dengan lebih hangat. Tidak perlu informasi kesehatan anak."}
          </p>
          <div className="demo-notice">
            <Icon name="lock" size={16} />
            Mode prototipe · tanpa akun nyata atau password.
            <br />
            Gunakan data contoh, bukan informasi sensitif.
          </div>

          <form onSubmit={onAuthSubmit}>
            {authStep === 0 ? (
              <>
                <label>
                  Nama panggilan Anda
                  <input
                    autoComplete="off"
                    required
                    maxLength={30}
                    placeholder="Contoh: Bunda Rani"
                    value={draft.parent}
                    onChange={(e) => onUpdateDraft({ ...draft, parent: e.target.value })}
                  />
                </label>
                <label>
                  Email demo (opsional)
                  <input
                    type="email"
                    placeholder="contoh@email.com"
                    value={draft.email}
                    onChange={(e) => onUpdateDraft({ ...draft, email: e.target.value })}
                  />
                </label>
              </>
            ) : (
              <>
                <div className="form-row">
                  <label>
                    Nama panggilan anak
                    <input
                      required
                      maxLength={24}
                      placeholder="Contoh: Nara"
                      value={draft.child}
                      onChange={(e) => onUpdateDraft({ ...draft, child: e.target.value })}
                    />
                  </label>
                  <label>
                    Usia
                    <select
                      value={draft.age}
                      onChange={(e) => onUpdateDraft({ ...draft, age: e.target.value })}
                    >
                      {Array.from({ length: 13 }, (_, i) => (
                        <option key={i} value={String(i + 2)}>
                          {i + 2} tahun
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Ingin mencoba cara belajar apa?
                  <select
                    value={draft.preference}
                    onChange={(e) => {
                      onUpdateDraft({ ...draft, preference: e.target.value });
                      onSetMode(e.target.value);
                    }}
                  >
                    {modes.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title} — {m.subtitle}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}

            <button className="primary-button full-width" type="submit">
              {authStep === 0 ? "Lanjut berkenalan" : "Mulai perjalanan kami"}
              <Icon name="arrow" size={17} />
            </button>
          </form>

          <button className="text-button guest-button" onClick={onGuestExplore}>
            Jelajahi dulu tanpa profil
            <Icon name="arrow" size={15} />
          </button>
        </div>
      </Modal>
    );
  }

  if (modal === "settings") {
    const settingItems = [
      {
        key: "calm" as const,
        title: "Mode tenang",
        desc: "Warna lembut dan suasana yang lebih teduh.",
        icon: "leaf",
      },
      {
        key: "sound" as const,
        title: "Suara pembelajaran",
        desc: "Suara hanya diputar saat tombol ditekan.",
        icon: "volume",
      },
      {
        key: "reduced" as const,
        title: "Kurangi gerakan",
        desc: "Hentikan animasi lingkaran pernapasan.",
        icon: "pause",
      },
      {
        key: "lexend" as const,
        title: "Font Lexend",
        desc: "Pilihan huruf yang jelas dan mudah dibaca.",
        icon: "book",
      },
      {
        key: "large" as const,
        title: "Teks lebih besar",
        desc: "Perbesar teks untuk kenyamanan membaca.",
        icon: "eye",
      },
    ];

    return (
      <Modal title="Pengaturan kenyamanan" close={onClose}>
        <div className="settings-modal">
          <span className="large-modal-icon green">
            <Icon name="settings" size={29} />
          </span>
          <h2>Nyaman dengan caramu.</h2>
          <p>Sesuaikan ruang ini dengan kebutuhan si kecil.</p>

          {settingItems.map((s) => (
            <button
              className="setting-row"
              key={s.key}
              aria-pressed={prefs[s.key]}
              onClick={() => onToggleSetting(s.key)}
            >
              <Icon name={s.icon} size={22} />
              <span>
                <strong>{s.title}</strong>
                <small>{s.desc}</small>
              </span>
              <span className={`toggle-track ${prefs[s.key] ? "enabled" : ""}`}>
                <span />
              </span>
            </button>
          ))}

          <button className="primary-button full-width" onClick={onClose}>
            Selesai, sudah nyaman
            <Icon name="check" size={18} />
          </button>
        </div>
      </Modal>
    );
  }

  if (modal === "break") {
    return (
      <Modal title="Ambil jeda tenang" close={onClose}>
        <div className="break-modal">
          <span className="eyebrow">TIDAK ADA YANG PERLU DIKEJAR</span>
          <h2>Kita istirahat sebentar, ya.</h2>
          <p>
            Tarik dan hembuskan napas dengan ritme yang nyaman.
            <br />
            Tidak perlu mengikuti hitungan apa pun.
          </p>
          <div className={`breathing-circle ${prefs.reduced ? "" : "breathing"}`}>
            <Icon name="leaf" size={45} />
            <span>
              Aku di sini.
              <br />
              Aku boleh beristirahat.
            </span>
          </div>
          <p>Tidak ingin latihan napas? Duduk tenang atau minum air juga boleh.</p>
          <button className="primary-button" onClick={onClose}>
            Aku siap kembali
            <Icon name="arrow" size={17} />
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={selectedArticle.title} close={onClose} wide>
      <article className="article-detail">
        <span className="pill green">{selectedArticle.tag}</span>
        <h2>{selectedArticle.title}</h2>
        <p className="article-meta">{selectedArticle.time} · Materi edukasi untuk pendamping</p>
        {selectedArticle.image && (
          <figure>
            <img src={selectedArticle.image} alt="Visual AI ibu dan anak bermain bersama" />
            <figcaption>
              Visual ilustratif dibuat dengan AI untuk Tumbuh, bukan foto dokumentasi.
            </figcaption>
          </figure>
        )}
        <p className="article-intro">{selectedArticle.excerpt}</p>
        {selectedArticle.sections.map(([h, p]) => (
          <section key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </section>
        ))}
        <section className="references">
          <h3>
            <Icon name="book" size={20} />
            Sumber & bacaan lanjutan
          </h3>
          {selectedArticle.sources.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
              {s.title}
              <Icon name="external" size={15} />
            </a>
          ))}
          <p>
            Informasi bukan diagnosis atau saran medis individual. Diskusikan kebutuhan anak dengan
            tenaga profesional yang kompeten.
          </p>
        </section>
      </article>
    </Modal>
  );
}
