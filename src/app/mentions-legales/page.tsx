import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description: "Mentions légales de MangaStore — Arcane Concept Dev, Suisse.",
  robots: { index: false },
};

const SECTIONS = [
  {
    title: "ÉDITEUR DU SITE",
    lines: [
      "Arcane Concept Dev",
      "Entreprise individuelle — Suisse",
      "Responsable de la publication : Alain Danten",
      "Email : contact@arcane-concept-dev.ch",
      "Site : arcane-concept-dev.ch",
    ],
  },
  {
    title: "HÉBERGEMENT",
    lines: [
      "Vercel Inc.",
      "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
      "vercel.com",
      "Les données sont traitées dans des datacenters conformes aux clauses contractuelles types (CCT) approuvées par la Commission européenne.",
    ],
  },
  {
    title: "PROPRIÉTÉ INTELLECTUELLE",
    lines: [
      "L'ensemble du contenu de ce site (textes, graphismes, logos, icônes) est la propriété d'Arcane Concept Dev ou de ses partenaires et est protégé par le droit suisse et international de la propriété intellectuelle (LDA — Loi fédérale sur le droit d'auteur).",
      "Les couvertures de mangas sont la propriété de leurs éditeurs et auteurs respectifs. Elles sont reproduites à titre informatif dans le cadre de la vente.",
    ],
  },
  {
    title: "PROTECTION DES DONNÉES",
    lines: [
      "Le traitement des données personnelles est régi par la Loi fédérale suisse sur la protection des données (nLPD, en vigueur depuis le 1er septembre 2023) et, pour les utilisateurs de l'UE, par le RGPD.",
      "Autorité de surveillance : Préposé fédéral à la protection des données et à la transparence (PFPDT) — www.edoeb.admin.ch",
      "Contact DPO : contact@arcane-concept-dev.ch",
    ],
  },
  {
    title: "COOKIES",
    lines: [
      "Ce site utilise des cookies nécessaires à son fonctionnement et des cookies analytiques anonymisés (avec votre consentement). Pour gérer vos préférences, consultez notre page Cookies.",
    ],
  },
  {
    title: "RESPONSABILITÉ",
    lines: [
      "Arcane Concept Dev s'efforce d'assurer l'exactitude et la mise à jour des informations publiées sur ce site. Toutefois, elle décline toute responsabilité pour les erreurs éventuelles et les interruptions de service indépendantes de sa volonté.",
    ],
  },
  {
    title: "DROIT APPLICABLE ET FOR JUDICIAIRE",
    lines: [
      "Le présent site est soumis au droit suisse.",
      "En cas de litige, les tribunaux suisses compétents selon le domicile du défendeur sont seuls compétents, sous réserve des dispositions impératives du droit de la consommation applicables.",
    ],
  },
  {
    title: "MÉDIATION",
    lines: [
      "En cas de litige de consommation non résolu à l'amiable, vous pouvez recourir à un organe de médiation reconnu :",
      "Centre suisse de médiation de la consommation — www.konsum.ch",
      "Pour les clients de l'UE : plateforme de règlement en ligne des litiges (RLL) — ec.europa.eu/consumers/odr",
    ],
  },
];

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: "#0A0A0A", minHeight: "100vh" }}>
        <section style={{ borderBottom: "3px solid #F5F0E8", padding: "4rem 2rem 3rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.75rem", color: "#888880", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              LÉGAL
            </p>
            <h1 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 6rem)", color: "#F5F0E8", lineHeight: 0.9, margin: 0 }}>
              MENTIONS<br />
              <span style={{ color: "#FF2D2D" }}>LÉGALES</span>
            </h1>
            <p style={{ marginTop: "1.5rem", fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.85rem", color: "#888880" }}>
              Droit applicable : droit suisse · Mise à jour : 26 avril 2026
            </p>
          </div>
        </section>

        <section style={{ padding: "3rem 2rem 5rem" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {SECTIONS.map(({ title, lines }) => (
              <div key={title} style={{ borderLeft: "3px solid #2A2A2A", paddingLeft: "1.5rem" }}>
                <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "1.3rem", color: "#FFE500", letterSpacing: "0.05em", marginBottom: "1rem" }}>
                  {title}
                </h2>
                {lines.map((line, i) => (
                  <p key={i} style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.875rem", color: "#888880", margin: "0 0 0.35rem", lineHeight: 1.7 }}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
