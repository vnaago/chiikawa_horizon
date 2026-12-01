import { Icon } from "../components/Icons";
import { SectionTitle } from "../components/SharedUI";
import { modes } from "../data/content";
import type { Profile } from "../types";

type ProfilePageProps = {
  draft: Profile;
  profileSaved: boolean;
  deleteConfirm: boolean;
  onUpdateDraft: (next: Profile) => void;
  onSaveProfile: () => void;
  onSetMode: (modeId: string) => void;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
};

export function ProfilePage({
  draft,
  profileSaved,
  deleteConfirm,
  onUpdateDraft,
  onSaveProfile,
  onSetMode,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}: ProfilePageProps) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">RUANG KELUARGA ANDA</p>
          <h1>Kenali kebutuhan, temani pertumbuhan.</h1>
          <p>Gunakan nama panggilan. Data hanya disimpan di browser ini.</p>
        </div>
      </div>

      <form
        className="panel profile-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSaveProfile();
        }}
      >
        <SectionTitle title="Tentang pendamping" />
        <div className="form-row">
          <label>
            Nama panggilan orang tua
            <input
              required
              value={draft.parent}
              onChange={(e) => onUpdateDraft({ ...draft, parent: e.target.value })}
            />
          </label>
          <label>
            Email demo (opsional)
            <input
              type="email"
              value={draft.email}
              onChange={(e) => onUpdateDraft({ ...draft, email: e.target.value })}
            />
          </label>
        </div>

        <SectionTitle title="Tentang si kecil" />
        <div className="form-row">
          <label>
            Nama panggilan anak
            <input
              required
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
          Aktivitas yang ingin dicoba
          <select
            value={draft.preference}
            onChange={(e) => {
              onUpdateDraft({ ...draft, preference: e.target.value });
              onSetMode(e.target.value);
            }}
          >
            {modes.map((m) => (
              <option value={m.id} key={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </label>

        {profileSaved && (
          <div className="success-notice" role="status">
            <Icon name="check" />
            Profil sudah diperbarui di perangkat ini.
          </div>
        )}

        <button className="primary-button" type="submit">
          Simpan perubahan
          <Icon name="check" size={17} />
        </button>
      </form>

      <div className="panel local-data-panel">
        <div>
          <h2>Data prototipe di perangkat ini</h2>
          <p>
            Tidak ada akun atau autentikasi nyata. Menghapus data akan mengosongkan profil dan
            progres.
          </p>
        </div>
        <button
          className="outline-button"
          onClick={() => {
            if (!deleteConfirm) onRequestDelete();
            else onConfirmDelete();
          }}
        >
          {deleteConfirm ? "Ya, hapus profil & progres" : "Hapus data lokal"}
        </button>
        {deleteConfirm && (
          <button className="text-button" onClick={onCancelDelete}>
            Batal
          </button>
        )}
      </div>
    </>
  );
}
