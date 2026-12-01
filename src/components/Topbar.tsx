import { Icon } from "./Icons";
import { navItems } from "../data/content";
import type { Page, Preferences, Profile } from "../types";

type TopbarProps = {
  page: Page;
  learningStep: "select" | "mode" | "activity" | "done";
  topicTitle: string;
  prefs: Preferences;
  profile: Profile | null;
  onToggleMenu: () => void;
  onToggleCalm: () => void;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  onOpenProfileOrLogin: () => void;
};

export function Topbar({
  page,
  learningStep,
  topicTitle,
  prefs,
  profile,
  onToggleMenu,
  onToggleCalm,
  onToggleSound,
  onOpenSettings,
  onOpenProfileOrLogin,
}: TopbarProps) {
  const allPages = [
    ...navItems,
    { id: "faq", name: "Panduan & FAQ" },
    { id: "contact", name: "Hubungi Kami" },
    { id: "profile", name: "Profil keluarga" },
  ];
  const pageName = allPages.find((n) => n.id === page)?.name;

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <button
          className="icon-button mobile-menu"
          onClick={onToggleMenu}
          aria-label="Buka navigasi"
        >
          <Icon name="menu" />
        </button>
        <Icon name="home" size={16} />
        <span className="breadcrumb-slash">/</span>
        <span>{pageName}</span>
        {page === "learn" && learningStep !== "select" && (
          <>
            <Icon name="chevron" size={13} />
            <span>{topicTitle}</span>
          </>
        )}
      </div>

      <div className="topbar-actions">
        <button
          className={`calm-toggle ${prefs.calm ? "on" : ""}`}
          onClick={onToggleCalm}
          aria-pressed={prefs.calm}
        >
          <Icon name="leaf" size={15} />
          <span>Mode tenang</span>
          <span className="toggle-track">
            <span />
          </span>
        </button>

        <span className="topbar-separator" />

        <button
          className="icon-button"
          aria-label={prefs.sound ? "Nonaktifkan suara" : "Aktifkan suara"}
          title={prefs.sound ? "Suara aktif" : "Suara nonaktif"}
          onClick={onToggleSound}
        >
          <Icon name={prefs.sound ? "volume" : "mute"} size={20} />
        </button>

        <button
          className="icon-button"
          aria-label="Pengaturan aksesibilitas"
          title="Pengaturan aksesibilitas"
          onClick={onOpenSettings}
        >
          <Icon name="settings" size={20} />
        </button>

        <button
          className="top-avatar"
          aria-label={profile ? "Buka profil" : "Masuk ke akun demo"}
          onClick={onOpenProfileOrLogin}
        >
          {profile ? profile.parent[0].toUpperCase() : <Icon name="user" size={18} />}
        </button>
      </div>
    </header>
  );
}
