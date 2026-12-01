import { useEffect, type ReactNode } from "react";
import { Icon } from "./Icons";
import { modes } from "../data/content";

export function Modal({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close]);

  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`modal ${wide ? "modal-wide" : ""}`}
      >
        <button className="icon-button modal-close" onClick={close} aria-label="Tutup">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({
  title,
  action,
  onClick,
  eyebrow,
}: {
  title: string;
  action?: string;
  onClick?: () => void;
  eyebrow?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {action && (
        <button className="text-button" onClick={onClick}>
          {action}
          <Icon name="arrow" size={16} />
        </button>
      )}
    </div>
  );
}

export function ModeCard({
  mode,
  onClick,
  selected = false,
}: {
  mode: (typeof modes)[number];
  onClick: () => void;
  selected?: boolean;
}) {
  return (
    <button className={`mode-card ${mode.color} ${selected ? "selected" : ""}`} onClick={onClick}>
      <span className="mode-icon">
        <Icon name={mode.icon} size={25} />
      </span>
      <strong>{mode.title}</strong>
      <span>{mode.subtitle}</span>
      <Icon name="arrow" size={17} className="mode-arrow" />
    </button>
  );
}
