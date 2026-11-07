const GENRES = [
  "SHONEN", "SEINEN", "SHOJO", "ISEKAI", "MECHA", "FANTASY", "HORREUR",
  "ROMANCE", "ACTION", "SPORT", "COMÉDIE", "THRILLER", "SF", "HISTORIQUE",
  "SHONEN", "SEINEN", "SHOJO", "ISEKAI", "MECHA", "FANTASY", "HORREUR",
  "ROMANCE", "ACTION", "SPORT", "COMÉDIE", "THRILLER", "SF", "HISTORIQUE",
];

export default function MarqueeStrip() {
  return (
    <div className="marquee-wrap" style={{ padding: "0.6rem 0" }}>
      <div className="marquee-track">
        {GENRES.map((genre, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "1.1rem",
              letterSpacing: "0.1em",
              color: "#F5F0E8",
              padding: "0 1.5rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "1.5rem",
              whiteSpace: "nowrap",
            }}
          >
            {genre}
            <span
              style={{
                display: "inline-block",
                width: "6px",
                height: "6px",
                backgroundColor: "#FFE500",
                transform: "rotate(45deg)",
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
