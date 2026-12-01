import type { CSSProperties } from "react";

export function Icon({
  name,
  size = 20,
  ...props
}: {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const paths: Record<string, React.ReactNode> = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />,
    book: (
      <>
        <path d="M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1Z" />
        <path d="M12 5v15M6 8h3m-3 4h3m6-4h3m-3 4h3" />
      </>
    ),
    chart: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M7 16v-4m5 4V7m5 9v-6" />
      </>
    ),
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.9 2c-1 .6-1.4 1-1.4 2M12 16h.01" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l1.8-4A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8 10h8m-8 4h5" />
      </>
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    down: <path d="m6 9 6 6 6-6" />,
    leaf: (
      <>
        <path d="M20 3C8 1 1 10 7 17s16 0 13-14Z" />
        <path d="M4 21 16 8M9 15v-5m0 5h5" />
      </>
    ),
    sprout: (
      <>
        <path d="M12 21v-9C4 14 2 8 3 4c6-1 10 2 9 8 0-7 4-10 10-9 1 6-3 10-10 9" />
        <path d="m6 7 6 5 6-5" />
      </>
    ),
    volume: (
      <>
        <path d="M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
      </>
    ),
    mute: <path d="M11 4 5 9H2v6h3l6 5Zm5 5 6 6m0-6-6 6" />,
    eye: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    headphones: (
      <>
        <path d="M3 14v-2a9 9 0 0 1 18 0v2" />
        <rect x="3" y="12" width="4" height="8" rx="2" />
        <rect x="17" y="12" width="4" height="8" rx="2" />
      </>
    ),
    hand: <path d="M8 13V5a2 2 0 0 1 4 0v7-9a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v9c0 4-3 7-7 7-3 0-4-1-6-3l-4-5c-2-3 0-5 2-3l3 3" />,
    cloud: <path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 12 2 4 4 0 1 1-1 8Z" />,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />,
    fire: <path d="M12 2c1 6-5 6-3 11 2 0 4-2 4-5 5 4 7 7 5 11-2 4-9 4-12 0C2 13 8 8 12 2Z" />,
    trophy: <path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 2v5m-5 2h10" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    settings: (
      <>
        <path d="M4 7h16M4 17h16" />
        <circle cx="9" cy="7" r="3" fill="currentColor" />
        <circle cx="15" cy="17" r="3" fill="currentColor" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
      </>
    ),
    logout: <path d="M9 4H4v16h5m5-13 5 5-5 5m-6-5h13" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2" />
      </>
    ),
    search: (
      <>
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </>
    ),
    apple: <path d="M12 7c-9-7-14 9-6 14 2 1 4-1 6-1s4 2 6 1c8-5 3-21-6-14ZM12 7c0-4 3-5 5-5" />,
    shapes: (
      <>
        <circle cx="7" cy="7" r="4" />
        <path d="m17 3 5 8H12Z" />
        <rect x="3" y="14" width="8" height="8" rx="2" />
        <path d="m18 14 4 4-4 4-4-4Z" />
      </>
    ),
    smile: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 9h.01M16 9h.01M7 14s2 4 5 4 5-4 5-4" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="3" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2" />
      </>
    ),
    external: <path d="M14 3h7v7m0-7L10 14m0-11H4v17h17v-6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    pause: <path d="M8 5v14M16 5v14" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.book}
    </svg>
  );
}

export function Mascot({ small = false }: { small?: boolean }) {
  return (
    <img
      src="./images/mascot.png"
      alt=""
      aria-hidden="true"
      className={small ? "mascot small" : "mascot"}
      width={380}
      height={320}
      style={{ height: "auto" }}
    />
  );
}

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Icon name="sprout" size={26} />
      </span>
      tumbuh<span className="brand-dot">.</span>
    </span>
  );
}

export function TopicArt({ topic }: { topic: string }) {
  const topicImages: Record<string, string> = {
    buah: "./images/topic-buah.png",
    angka: "./images/topic-angka.png",
    warna: "./images/topic-warna.png",
  };

  if (topicImages[topic]) {
    return (
      <img
        src={topicImages[topic]}
        alt=""
        aria-hidden="true"
        width={180}
        height={100}
        style={{ width: "100%", height: "auto", maxHeight: "100px", objectFit: "contain", display: "block" }}
      />
    );
  }

  const colorMap: Record<string, string> = {
    emosi: "yellow",
    rutinitas: "green",
    hewan: "blue",
  };
  const iconMap: Record<string, string> = {
    emosi: "smile",
    rutinitas: "sun",
    hewan: "leaf",
  };

  return (
    <div className={`topic-symbol ${colorMap[topic] || "blue"}`}>
      <Icon name={iconMap[topic] || "book"} size={58} />
    </div>
  );
}