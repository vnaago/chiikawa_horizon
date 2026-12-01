import { Icon, Mascot } from "../components/Icons";
import { faqs } from "../data/content";
import type { Page } from "../types";

type FaqPageProps = {
  faqOpen: number | null;
  onSetFaqOpen: (index: number | null) => void;
  onNavigate: (page: Page) => void;
};

export function FaqPage({ faqOpen, onSetFaqOpen, onNavigate }: FaqPageProps) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="greeting">MARI KENALI TUMBUH</p>
          <h1>Pertanyaan kecil, jawaban yang membantu.</h1>
          <p>Panduan sederhana untuk memulai dengan lebih nyaman.</p>
        </div>
      </div>

      <div className="faq-layout">
        <section className="faq-list">
          {faqs.map(([q, a], i) => (
            <div className={`faq-item ${faqOpen === i ? "open" : ""}`} key={q}>
              <button
                aria-expanded={faqOpen === i}
                onClick={() => onSetFaqOpen(faqOpen === i ? null : i)}
              >
                <h2>{q}</h2>
                <Icon name={faqOpen === i ? "close" : "down"} size={19} />
              </button>
              {faqOpen === i && <p>{a}</p>}
            </div>
          ))}
        </section>

        <aside className="faq-help">
          <Mascot small />
          <h2>Masih ada yang ingin ditanyakan?</h2>
          <p>Kami ingin mendengar pengalaman Anda mendampingi si kecil.</p>
          <button className="outline-button" onClick={() => onNavigate("contact")}>
            Hubungi kami
            <Icon name="chat" size={17} />
          </button>
        </aside>
      </div>
    </>
  );
}
