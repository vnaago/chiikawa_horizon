import { Icon } from "../components/Icons";

type ContactPageProps = {
  contactSent: boolean;
  onSubmitContact: () => void;
};

export function ContactPage({ contactSent, onSubmitContact }: ContactPageProps) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">SUARA ANDA BERARTI</p>
          <h1>Bantu kami bertumbuh lebih baik.</h1>
          <p>Bagikan ide, pengalaman, atau masukan aksesibilitas Anda.</p>
        </div>
      </div>

      <div className="contact-grid">
        <form
          className="panel contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitContact();
          }}
        >
          <h2>Mari berbagi cerita</h2>
          <p className="muted">Formulir simulasi. Pesan tidak dikirim atau disimpan di server.</p>

          <div className="form-row">
            <label>
              Nama
              <input required name="name" placeholder="Nama Anda" />
            </label>
            <label>
              Email
              <input required type="email" name="email" placeholder="nama@email.com" />
            </label>
          </div>

          <div className="form-row">
            <label>
              Peran Anda
              <select>
                <option>Orang tua / Wali</option>
                <option>Guru pendidikan khusus</option>
                <option>Terapis</option>
                <option>Pengunjung</option>
              </select>
            </label>
            <label>
              Topik
              <select>
                <option>Masukan umum</option>
                <option>Usulkan topik belajar</option>
                <option>Kendala aksesibilitas</option>
                <option>Kolaborasi</option>
              </select>
            </label>
          </div>

          <label>
            Pesan
            <textarea
              required
              rows={5}
              placeholder="Apa yang dapat kami bantu tingkatkan?"
            />
          </label>

          {contactSent && (
            <div className="success-notice" role="status">
              <Icon name="check" />
              Terima kasih. Simulasi selesai; pesan Anda tidak dikirim.
            </div>
          )}

          <button className="primary-button" type="submit">
            Coba kirim pesan
            <Icon name="arrow" size={17} />
          </button>
        </form>

        <aside className="contact-aside">
          <Icon name="sprout" size={37} />
          <h2>Teknologi yang lebih berempati.</h2>
          <p>
            Tumbuh dibuat untuk memberi ruang belajar yang lebih tenang, inklusif, dan bermakna
            bagi setiap keluarga.
          </p>
          <div className="source-note">
            <Icon name="lock" size={20} />
            <p>
              Jangan sertakan nama lengkap anak, diagnosis, atau informasi kesehatan sensitif pada
              formulir prototipe.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
