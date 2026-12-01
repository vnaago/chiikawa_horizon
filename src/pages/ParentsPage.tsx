import { Icon } from "../components/Icons";
import { articles } from "../data/content";

type ParentsPageProps = {
  articleFilter: string;
  search: string;
  onSetArticleFilter: (filter: string) => void;
  onSetSearch: (query: string) => void;
  onOpenArticle: (article: (typeof articles)[number]) => void;
};

export function ParentsPage({
  articleFilter,
  search,
  onSetArticleFilter,
  onSetSearch,
  onOpenArticle,
}: ParentsPageProps) {
  const filteredArticles = articles.filter(
    (a) =>
      (articleFilter === "Semua artikel" || a.tag === articleFilter) &&
      `${a.title} ${a.excerpt}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">ANDA TIDAK BERJALAN SENDIRIAN</p>
          <h1>Memahami, mendampingi, bertumbuh.</h1>
          <p>Ruang belajar untuk orang tua, dengan informasi yang berpijak pada bukti.</p>
        </div>
      </div>

      <section className="parent-feature">
        <img
          src="./images/parent-child.png"
          alt="Visual buatan AI: ibu dan anak bermain balok bersama di rumah"
        />
        <div>
          <span className="pill green">PILIHAN UNTUK ANDA</span>
          <h2>{articles[0].title}</h2>
          <p>{articles[0].excerpt}</p>
          <span className="article-meta">
            <Icon name="book" size={15} />5 menit baca · Referensi WHO & jurnal
          </span>
          <button className="primary-button" onClick={() => onOpenArticle(articles[0])}>
            Baca selengkapnya
            <Icon name="arrow" size={17} />
          </button>
        </div>
      </section>

      <div className="article-controls">
        <div className="filter-tabs">
          {[
            "Semua artikel",
            "Mengenal autisme",
            "Tips pendampingan",
            "Kesejahteraan orang tua",
          ].map((f) => (
            <button
              className={articleFilter === f ? "active" : ""}
              key={f}
              onClick={() => onSetArticleFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <label className="search-input">
          <Icon name="search" size={17} />
          <input
            placeholder="Cari informasi..."
            value={search}
            onChange={(e) => onSetSearch(e.target.value)}
          />
        </label>
      </div>

      <div className="article-grid">
        {filteredArticles.map((a) => (
          <button className="article-card" key={a.id} onClick={() => onOpenArticle(a)}>
            {a.image ? (
              <img src={a.image} alt="Ibu dan anak belajar bersama, visual AI" />
            ) : (
              <div className={`article-illustration ${a.color}`}>
                <Icon name={a.id === 2 ? "calendar" : "heart"} size={64} />
                <span>Ruang untuk bertumbuh</span>
              </div>
            )}
            <div className="article-card-body">
              <span className="article-category">{a.tag}</span>
              <h2>{a.title}</h2>
              <p>{a.excerpt}</p>
              <div className="article-meta">
                {a.time}
                <span className="dot" />
                Referensi tersedia
                <Icon name="arrow" size={17} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="empty-state">
          <Icon name="search" size={30} />
          <h3>Belum ada artikel yang cocok.</h3>
          <button
            className="text-button"
            onClick={() => {
              onSetSearch("");
              onSetArticleFilter("Semua artikel");
            }}
          >
            Tampilkan semua artikel
          </button>
        </div>
      )}

      <div className="source-note">
        <Icon name="book" size={23} />
        <div>
          <strong>Informasi yang dapat ditelusuri.</strong>
          <p>
            Setiap artikel menyertakan referensi. Konten bersifat edukasi umum, bukan pengganti
            konsultasi profesional. Foto keluarga merupakan visual buatan AI, bukan dokumentasi
            klinis.
          </p>
        </div>
      </div>
    </>
  );
}
