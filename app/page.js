"use client";

import { useEffect, useState } from "react";

const stats = [
  {
    number: "01",
    title: "Rénovation complète",
    text: "Prise en charge globale de vos projets intérieurs, du début à la livraison.",
  },
  {
    number: "02",
    title: "Aménagement sur mesure",
    text: "Solutions adaptées à vos besoins, votre espace et votre budget.",
  },
  {
    number: "03",
    title: "Paris & Île-de-France",
    text: "Entreprise locale, réactive et disponible du lundi au samedi.",
  },
];

const services = [
  {
    icon: "🏗️",
    title: "Rénovation intérieure",
    text: "Refonte de pièces, rénovation complète de logement et remise en état confort.",
  },
  {
    icon: "🎨",
    title: "Peinture et finitions",
    text: "Préparation, enduits, peinture et finitions soignées pour un rendu durable.",
  },
  {
    icon: "🪵",
    title: "Sols et revêtements",
    text: "Pose de revêtements intérieurs, habillage de murs et mise en valeur des espaces.",
  },
  {
    icon: "📐",
    title: "Aménagement",
    text: "Optimisation des volumes, réorganisation des espaces selon vos besoins.",
  },
  {
    icon: "🔧",
    title: "Travaux techniques",
    text: "Interventions de second œuvre et travaux complémentaires sur chantier.",
  },
  {
    icon: "✨",
    title: "Projet sur mesure",
    text: "Devis personnalisé et suivi du besoin jusqu'à la livraison finale.",
  },
];

const projects = [
  {
    category: "Appartement",
    title: "Rénovation complète d'un T3",
    text: "Transformation intégrale d'un appartement parisien : dépose complète, reprise des sols, murs et plafonds, peinture, parquet et aménagements sur mesure.",
    location: "Paris 10e",
    surface: "72 m²",
    duration: "6 semaines",
    image: "/images/galerie/pic1jpeg.jpeg",
    alt: "Rénovation complète d'un appartement T3 à Paris",
    gradient: "project-visual-warm",
  },
  {
    category: "Maison",
    title: "Réfection des pièces de vie",
    text: "Rénovation du séjour, de la salle à manger et du couloir. Pose de parquet chêne, enduits décoratifs et création d'un espace ouvert lumineux.",
    location: "Vincennes (94)",
    surface: "95 m²",
    duration: "8 semaines",
    image: "/images/galerie/pic2.jpeg",
    alt: "Réfection des pièces de vie d'une maison",
    gradient: "project-visual-stone",
  },
  {
    category: "Commerce",
    title: "Aménagement d'un local commercial",
    text: "Aménagement complet d'une boutique : cloisons, faux plafonds, éclairage LED encastré, peinture bicolore et pose de revêtements professionnels.",
    location: "Paris 11e",
    surface: "48 m²",
    duration: "4 semaines",
    image: "/images/galerie/pic3.jpeg",
    alt: "Aménagement et finitions d'un local commercial",
    gradient: "project-visual-dark",
  },
  {
    category: "Cuisine",
    title: "Création d'une cuisine moderne",
    text: "Rénovation totale de la cuisine : nouveau plan, plomberie, carrelage mural, plan de travail en quartz et installation de meubles sur mesure.",
    location: "Paris 15e",
    surface: "14 m²",
    duration: "3 semaines",
    image: "/images/galerie/pic4.jpeg",
    alt: "Rénovation complète d'une cuisine moderne",
    gradient: "project-visual-warm",
  },
  {
    category: "Salle de bain",
    title: "Salle de bain haut de gamme",
    text: "Création d'une salle de bain contemporaine avec douche italienne, carrelage grand format, meuble vasque suspendu et miroir LED rétroéclairé.",
    location: "Boulogne (92)",
    surface: "9 m²",
    duration: "3 semaines",
    image: "/images/galerie/pic5.jpeg",
    alt: "Rénovation d'une salle de bain haut de gamme",
    gradient: "project-visual-stone",
  },
  {
    category: "Loft",
    title: "Réhabilitation d'un loft industriel",
    text: "Transformation d'un ancien atelier en loft habitable : isolation, cloisons vitrées, sol béton ciré, mur en briques apparentes et éclairage d'ambiance.",
    location: "Montreuil (93)",
    surface: "110 m²",
    duration: "10 semaines",
    image: "/images/galerie/pic6.jpeg",
    alt: "Réhabilitation d'un loft industriel",
    gradient: "project-visual-dark",
  },
];

const steps = [
  {
    number: "1",
    title: "Écouter le besoin",
    text: "Premier échange, qualification du chantier et compréhension de vos attentes.",
  },
  {
    number: "2",
    title: "Proposer une solution",
    text: "Devis, conseils techniques et choix adaptés au contexte de votre projet.",
  },
  {
    number: "3",
    title: "Réaliser avec soin",
    text: "Exécution propre, communication fluide et livraison dans de bonnes conditions.",
  },
];

const testimonials = [
  {
    text: "Entreprise sérieuse, chantier propre et communication très fluide du début à la fin. Entièrement satisfait du résultat.",
    footer: "Marie L. — Appartement Paris 10e",
  },
  {
    text: "Très bon accompagnement sur la rénovation complète, avec un résultat conforme et même supérieur à nos attentes.",
    footer: "Thomas R. — Maison en banlieue",
  },
  {
    text: "Intervention professionnelle, délais bien tenus et finitions de grande qualité. Je recommande sans hésitation.",
    footer: "Sylvie M. — Local commercial",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = projects.length - visibleCount;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFeedback(
      "✓ Votre demande a bien été envoyée. Nous vous répondrons dans les 24h."
    );
    event.currentTarget.reset();
  }

  return (
    <div className="site-shell">
      {/* ===== HEADER ===== */}
      <header className="site-header">
        <div className="container header-row">
          <a className="brand" href="#accueil" aria-label="Retour à l'accueil">
            <span className="brand-mark brand-mark-logo">
              <img
                className="brand-logo"
                src="/images/logo.png"
                alt=""
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <span className="brand-fallback">ABL</span>
            </span>
            <span className="brand-text">
              <strong>ABL Expert Renov</strong>
              <small>Rénovation · Bâtiment · Finitions</small>
            </span>
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="sr-only">Ouvrir le menu</span>
          </button>

          <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Navigation principale">
            <a href="#services" onClick={closeMenu}>Prestations</a>
            <a href="#realisations" onClick={closeMenu}>Réalisations</a>
            <a href="#apropos" onClick={closeMenu}>Entreprise</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="button button-primary nav-cta" href="#devis" onClick={closeMenu}>
              Demander un devis
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section id="accueil" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Entreprise de rénovation à Paris</p>
              <h1>
                Rénovation intérieure <em>haut de gamme</em>, livrée avec soin.
              </h1>
              <p className="hero-text">
                ABL Expert Renov accompagne particuliers et professionnels dans
                leurs projets de rénovation complète, aménagement, second œuvre
                et finitions sur mesure — à Paris et en Île-de-France.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#devis">
                  Demander un devis gratuit
                </a>
                <a className="button button-secondary" href="#realisations">
                  Voir les réalisations
                </a>
              </div>
              <div className="hero-badges">
                <span className="hero-badge">
                  <span className="hero-badge-dot" />
                  Tous corps d'état
                </span>
                <span className="hero-badge">
                  <span className="hero-badge-dot" />
                  Paris & Île-de-France
                </span>
                <span className="hero-badge">
                  <span className="hero-badge-dot" />
                  Lun–Sam : 9h–18h
                </span>
              </div>
            </div>

            <div className="hero-panel reveal">
              <div className="hero-card-main">
                <p className="card-label">Présentation</p>
                <h2>Un artisanat fiable, dès la première visite.</h2>
                <p>
                  Spécialisée en rénovation intérieure à Paris, ABL Expert Renov
                  réalise des projets sur mesure pour particuliers et
                  professionnels avec rigueur et transparence.
                </p>
              </div>

              <div className="hero-card-grid">
                <article className="hero-card">
                  <p className="card-label">Zone</p>
                  <strong>Île-de-France</strong>
                  <span>Zone couverte</span>
                </article>
                <article className="hero-card">
                  <p className="card-label">Expertise</p>
                  <strong>Rénovation</strong>
                  <span>Second œuvre & finitions</span>
                </article>
                <article className="hero-card">
                  <p className="card-label">Contact</p>
                  <strong>06 52 24 26 86</strong>
                  <span>Disponible Lun–Sam</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="stats">
          <div className="container">
            <div className="stats-grid reveal">
              {stats.map((item) => (
                <article key={item.number}>
                  <strong>{item.number}</strong>
                  <span>{item.title}</span>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ===== SERVICES ===== */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">Prestations</p>
              <h2>Nos services de rénovation intérieure.</h2>
              <p>
                ABL Expert Renov accompagne particuliers et professionnels dans
                tous leurs projets : rénovation complète, aménagement, peinture
                et finitions sur mesure.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article key={service.title} className="service-card reveal">
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ===== GALLERY / PROJECTS ===== */}
        <section id="realisations" className="section projects-section">
          <div className="container">
            <div className="section-head reveal" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", flexWrap: "wrap" }}>
              <div>
                <p className="eyebrow">Réalisations</p>
                <h2>Des chantiers qui parlent d'eux-mêmes.</h2>
                <p>
                  Chaque projet est une preuve de notre savoir-faire. Découvrez
                  quelques réalisations représentatives.
                </p>
              </div>
              <div className="carousel-nav">
                <button
                  className="carousel-btn"
                  aria-label="Précédent"
                  disabled={carouselIndex === 0}
                  onClick={() => setCarouselIndex((i) => Math.max(0, i - 1))}
                >
                  ‹
                </button>
                <button
                  className="carousel-btn"
                  aria-label="Suivant"
                  disabled={carouselIndex >= maxIndex}
                  onClick={() => setCarouselIndex((i) => Math.min(maxIndex, i + 1))}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="carousel-viewport reveal">
              <div
                className="carousel-track"
                style={{
                  transform: `translateX(-${carouselIndex * (100 / visibleCount)}%)`,
                }}
              >
                {projects.map((project) => (
                  <article key={project.title} className="project-card carousel-slide">
                    <div className={`project-visual ${project.gradient}`}>
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                      />
                      <div className="project-visual-overlay" />
                    </div>
                    <div className="project-body">
                      <span className="project-category">{project.category}</span>
                      <h3>{project.title}</h3>
                      <p>{project.text}</p>
                      <div className="project-meta">
                        <span className="project-meta-item">📍 {project.location}</span>
                        <span className="project-meta-item">📐 {project.surface}</span>
                        <span className="project-meta-item">⏱ {project.duration}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="carousel-dots reveal">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${carouselIndex === i ? " active" : ""}`}
                  aria-label={`Page ${i + 1}`}
                  onClick={() => setCarouselIndex(i)}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ===== ABOUT ===== */}
        <section id="apropos" className="section">
          <div className="container about-grid">
            <div className="about-copy reveal">
              <p className="eyebrow">L'entreprise</p>
              <h2>Une méthode de travail claire et des engagements tenus.</h2>
              <p>
                ABL Expert Renov est une société spécialisée en rénovation
                intérieure à Paris et en Île-de-France. Nous intervenons sur des
                projets complets, du second œuvre aux finitions sur mesure.
              </p>
              <ul className="check-list">
                <li>Présence locale et réactivité sur toute l'Île-de-France</li>
                <li>Devis gratuit, détaillé et sans engagement</li>
                <li>Suivi rigoureux du chantier jusqu'à la livraison</li>
                <li>Garantie sérieux, qualité et communication transparente</li>
              </ul>
            </div>

            <div className="about-steps reveal">
              {steps.map((step) => (
                <article key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ===== TESTIMONIALS ===== */}
        <section id="avis" className="section">
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">Avis clients</p>
              <h2>Ce que disent nos clients.</h2>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((t, i) => (
                <blockquote key={i} className="testimonial reveal">
                  <div className="stars">★★★★★</div>
                  <p>{t.text}</p>
                  <footer>{t.footer}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider" />

        {/* ===== CONTACT / QUOTE ===== */}
        <section id="devis" className="section quote-section">
          <div className="container">
            <div className="quote-wrapper">
              <div className="quote-copy reveal">
                <p className="eyebrow">Demande de devis</p>
                <h2>Parlons de votre projet.</h2>
                <p>
                  Remplissez le formulaire ou contactez-nous directement. Nous
                  vous répondrons sous 24h avec un devis gratuit et personnalisé.
                </p>

                <div className="contact-points">
                  <div className="contact-point">
                    <span className="contact-icon">📞</span>
                    <div>
                      <strong>Téléphone</strong>
                      <span>06 52 24 26 86</span>
                    </div>
                  </div>
                  <div className="contact-point">
                    <span className="contact-icon">✉️</span>
                    <div>
                      <strong>E-mail</strong>
                      <span>ablexpertrenov@gmail.com</span>
                    </div>
                  </div>
                  <div className="contact-point">
                    <span className="contact-icon">📍</span>
                    <div>
                      <strong>Zone</strong>
                      <span>Paris et Île-de-France</span>
                    </div>
                  </div>
                </div>
              </div>

              <form className="quote-form reveal" onSubmit={handleSubmit}>
                <div className="field-row">
                  <label>
                    <span>Nom</span>
                    <input type="text" name="nom" placeholder="Votre nom" required />
                  </label>
                  <label>
                    <span>Téléphone</span>
                    <input type="tel" name="telephone" placeholder="06 12 34 56 78" required />
                  </label>
                </div>

                <div className="field-row">
                  <label>
                    <span>E-mail</span>
                    <input type="email" name="email" placeholder="vous@email.fr" required />
                  </label>
                  <label>
                    <span>Ville du chantier</span>
                    <input type="text" name="ville" placeholder="Paris, Vincennes…" />
                  </label>
                </div>

                <label>
                  <span>Type de prestation</span>
                  <select name="prestation">
                    <option value="">Choisir une prestation</option>
                    <option>Rénovation intérieure complète</option>
                    <option>Peinture et finitions</option>
                    <option>Sols et revêtements</option>
                    <option>Aménagement</option>
                    <option>Travaux techniques</option>
                    <option>Autre besoin</option>
                  </select>
                </label>

                <label>
                  <span>Description du projet</span>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Décrivez brièvement votre projet, la surface ou le type de travaux…"
                  />
                </label>

                <label className="checkbox">
                  <input type="checkbox" name="consentement" required />
                  <span>J'accepte que mes données soient utilisées pour être recontacté(e) par ABL Expert Renov.</span>
                </label>

                <button className="button button-primary" type="submit" style={{ width: "100%", fontSize: "1rem" }}>
                  Envoyer la demande de devis
                </button>
                <p className="form-feedback" aria-live="polite">{feedback}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <span className="footer-brand-mark">ABL</span>
                <strong>ABL Expert Renov</strong>
              </div>
              <p className="footer-desc">
                Société spécialisée en rénovation intérieure à Paris et en
                Île-de-France. Travaux tous corps d'état.
              </p>
            </div>

            <div>
              <p className="footer-col-title">Contact</p>
              <p><strong>Téléphone :</strong> 06 52 24 26 86</p>
              <p><strong>E-mail :</strong> ablexpertrenov@gmail.com</p>
              <p><strong>Adresse :</strong> 60 rue de l'Aqueduc, 75010 Paris</p>
            </div>

            <div>
              <p className="footer-col-title">Informations</p>
              <p>Horaires : Lun-Sam · 9h-18h</p>
              <p>Zone : Paris et Île-de-France</p>
              <p>Devis gratuit sans engagement</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {currentYear} ABL Expert Renov. Tous droits réservés.</p>
            <p>Mentions légales</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
