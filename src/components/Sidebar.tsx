import { Brand, Icon } from "./Icons";
import { navItems } from "../data/content";
import type { Page, Profile } from "../types";

type SidebarProps = {
  page: Page;
  menuOpen: boolean;
  profile: Profile | null;
  onNavigate: (page: Page) => void;
  onOpenBreak: () => void;
  onOpenProfileOrLogin: () => void;
};

export function Sidebar({
  page,
  menuOpen,
  profile,
  onNavigate,
  onOpenBreak,
  onOpenProfileOrLogin,
}: SidebarProps) {
  return (
    <aside className={`sidebar ${menuOpen ? "is-open" : ""}`}>
      <button className="brand-button" onClick={() => onNavigate("home")} aria-label="Tumbuh beranda">
        <Brand />
      </button>
      <p className="brand-caption">Setiap langkah begitu berarti.</p>

      <div className="nav-caption">RUANG TUMBUH</div>
      <nav aria-label="Navigasi utama">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} size={21} />
            <span>{item.name}</span>
            {page === item.id && <span className="nav-active-dot" />}
          </button>
        ))}
      </nav>

      <div className="nav-caption support-caption">KAMI DI SINI UNTUK ANDA</div>
      <nav aria-label="Bantuan">
        <button
          className={`nav-item ${page === "faq" ? "active" : ""}`}
          onClick={() => onNavigate("faq")}
        >
          <Icon name="help" size={21} />
          Panduan & FAQ
        </button>
        <button
          className={`nav-item ${page === "contact" ? "active" : ""}`}
          onClick={() => onNavigate("contact")}
        >
          <Icon name="chat" size={21} />
          Hubungi Kami
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="gentle-card">
          <span className="gentle-leaf">
            <Icon name="sprout" size={28} />
          </span>
          <strong>Tidak perlu terburu-buru.</strong>
          <p>
            Tumbuh itu perjalanan,
            <br />
            bukan perlombaan.
          </p>
          <button onClick={onOpenBreak}>
            Ambil jeda sejenak
            <Icon name="arrow" size={15} />
          </button>
        </div>

        <button className="sidebar-profile" onClick={onOpenProfileOrLogin}>
          <span className="avatar parent-avatar">
            <Icon name="user" size={20} />
          </span>
          <span>
            <strong>{profile?.parent || "Ruang Orang Tua"}</strong>
            <small>{profile ? "Kelola profil keluarga" : "Masuk atau mulai demo"}</small>
          </span>
          <Icon name="chevron" size={16} />
        </button>
      </div>

      <span className="sidebar-version">Dibuat dengan hati, untuk setiap anak.</span>
    </aside>
  );
}
