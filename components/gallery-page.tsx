"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, Mail } from "lucide-react";
import type { Artwork } from "@/lib/artworks";

const isPencilWork = (work: Artwork) => /pencil|graphite/i.test(work.category);

const collections = [
  { number: "01", title: "Portraits", note: "Faces, feeling & identity" },
  { number: "02", title: "Abstract", note: "Ideas beyond the visible" },
  { number: "03", title: "Experiments", note: "Unexpected forms & materials" }
];

export default function Home({ artworks }: { artworks: Artwork[] }) {
  const allArtworks = artworks;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<string | null>(null);
  const [showAllWorks, setShowAllWorks] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero-gallery" id="home">
        <header className="gallery-header">
          <a className="gallery-brand" href="#home" aria-label="Peterkin Art home"><span>Peterkin</span><small>ART GALLERY</small></a>
          <nav className={menuOpen ? "gallery-nav gallery-nav-open" : "gallery-nav"} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu} className="active">Home</a>
            <a href="#work" onClick={closeMenu}>Artworks</a>
            <a href="#artist" onClick={closeMenu}>About</a>
            <a href="#collections" onClick={closeMenu}>Exhibitions</a>
            <a href="#contact" onClick={closeMenu}>Commissions</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="gallery-header-cta" href="#work">Explore Gallery <ArrowUpRight size={13}/></a>
          <button className="gallery-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
        </header>
        <div className="hero-art-stage" aria-label="Selected paintings by Peterkin">
          <div className="hero-art-main">
            <img src={allArtworks.find((work) => work.id === "09")?.image} alt="African Muse, a vivid portrait painting by Peterkin" />
            <span className="hero-art-caption">01 / AFRICAN MUSE</span>
          </div>
          <div className="hero-art-side">
            <img src={allArtworks.find((work) => work.id === "01")?.image} alt="Lagos in Motion, an expressive cityscape painting by Peterkin" />
            <span className="hero-art-caption">02 / LAGOS IN MOTION</span>
          </div>
          <span className="hero-art-index">SELECTED WORKS · 2026</span>
        </div>
        <div className="hero-gallery-content">
          <p className="hero-gallery-kicker"><span></span> AN ARTIST’S PRACTICE</p>
          <h1>Feeling<br />takes <em>form.</em></h1>
          <p className="hero-gallery-tagline">A world seen through Peterkin.</p>
          <p className="hero-gallery-intro">Paintings, portraits and experiments made to make you look twice.</p>
          <div className="hero-gallery-actions">
            <a href="#work" className="hero-gallery-primary">Explore the work <ArrowUpRight size={16} /></a>
            <a href="#artist" className="hero-gallery-secondary">Meet the artist <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="hero-gallery-bottomline"><span>PAINT · INSPIRE · ILLUMINATE</span><a href="#work">SCROLL TO EXPLORE ↓</a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Follow Peterkin Art on Instagram"><Instagram size={13} aria-hidden="true" /> INSTAGRAM</a><span>LAGOS, NIGERIA</span></div>
      </section>

      <section className="intro-strip">
        <span>PAINTING / EXPRESSION / EXPERIMENT</span>
        <p>Different styles. One curious mind. <em>Endless ways to see.</em></p>
        <span>SCROLL TO DISCOVER ↓</span>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">A CLOSER LOOK · 001</p><h2>Selected <em>works.</em></h2></div>
          <a className="text-link" href="#contact">Enquire about an artwork <ArrowUpRight size={16} /></a>
        </div>
        <div className="artwork-collections">
          <section className="artwork-category" aria-labelledby="paintings-heading">
            <div className="artwork-category-heading"><div><p className="eyebrow">COLOUR · FORM · EXPRESSION</p><h3 id="paintings-heading">Paintings</h3></div><span>{allArtworks.filter((work) => !isPencilWork(work)).length.toString().padStart(2, "0")} WORKS</span></div>
            <div className="artwork-grid">
              {allArtworks.filter((work) => !isPencilWork(work)).slice(0, showAllWorks ? undefined : 4).map((work) => (
                <button className={`artwork-card artwork-${work.shape} artwork-${work.id}`} key={work.id} onClick={() => setActiveWork(activeWork === work.id ? null : work.id)} aria-expanded={activeWork === work.id}>
                  <div className="artwork-image-wrap"><img src={work.image} alt={`${work.title} — original artwork by Peterkin`} loading="lazy" /></div>
                  <div className="artwork-meta"><div><span className="work-number">{work.id} / {work.category}</span><h3>{work.title}</h3></div><div className="artwork-meta-side"><span className="work-year">{work.year}</span><span className="artwork-view-label">{activeWork === work.id ? "CLOSE −" : "VIEW +"}</span></div></div>
                  <p className="artwork-description">{work.description}</p>
                  {activeWork === work.id && <p className="artwork-detail">Original artwork by Peterkin. Contact the artist to ask about this piece.</p>}
                </button>
              ))}
            </div>
          </section>
          <section className="artwork-category" aria-labelledby="pencil-heading">
            <div className="artwork-category-heading"><div><p className="eyebrow">LINE · DETAIL · CHARACTER</p><h3 id="pencil-heading">Pencil &amp; Graphite</h3></div><span>{allArtworks.filter(isPencilWork).length.toString().padStart(2, "0")} WORKS</span></div>
            <div className="artwork-grid">
              {allArtworks.filter(isPencilWork).slice(0, showAllWorks ? undefined : 2).map((work) => (
                <button className={`artwork-card artwork-${work.shape} artwork-${work.id}`} key={work.id} onClick={() => setActiveWork(activeWork === work.id ? null : work.id)} aria-expanded={activeWork === work.id}>
                  <div className="artwork-image-wrap"><img src={work.image} alt={`${work.title} — original artwork by Peterkin`} loading="lazy" /></div>
                  <div className="artwork-meta"><div><span className="work-number">{work.id} / {work.category}</span><h3>{work.title}</h3></div><div className="artwork-meta-side"><span className="work-year">{work.year}</span><span className="artwork-view-label">{activeWork === work.id ? "CLOSE −" : "VIEW +"}</span></div></div>
                  <p className="artwork-description">{work.description}</p>
                  {activeWork === work.id && <p className="artwork-detail">Original artwork by Peterkin. Contact the artist to ask about this piece.</p>}
                </button>
              ))}
            </div>
          </section>
        </div>
        <div className="artwork-more-wrap">
          <button className="artwork-more-button" type="button" onClick={() => setShowAllWorks(!showAllWorks)} aria-expanded={showAllWorks}>
            {showAllWorks ? "Show selected works" : "View all works"} <ArrowRight size={16} />
          </button>
          <span>{showAllWorks ? "SHOWING THE COMPLETE COLLECTION" : "A SELECTION FROM THE COMPLETE COLLECTION"}</span>
        </div>
      </section>

      <section className="collections-section section-pad" id="collections">
        <div className="section-heading">
          <div><p className="eyebrow">FIND YOUR POINT OF VIEW · 002</p><h2>Explore the <em>unfamiliar.</em></h2></div>
          <p className="heading-note">Art takes many forms. Step into a collection and find the one that speaks to you.</p>
        </div>
        <div className="collection-list">
          {collections.map((item) => <a href="#work" className="collection-row" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.note}</p><ArrowUpRight className="collection-arrow" /></a>)}
        </div>
      </section>

      <section className="artist-section section-pad" id="artist">
        <div className="artist-image"><img src="https://github.com/user-attachments/assets/07f93142-7fc9-4111-80f9-390feaf390d7" alt="Portrait of the artist Peterkin" loading="lazy" /><span>THE ARTIST’S WORLD — 003</span></div>
        <div className="artist-copy"><p className="eyebrow">BEHIND THE CANVAS</p><h2>Curiosity is<br />the <em>starting point.</em></h2><p>Peterkin Art is a space for creative exploration — bringing different styles, subjects and approaches together. Every work is an invitation to pause, look closer and discover a new perspective.</p><a href="#contact" className="text-link">Get to know the artist <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <p className="eyebrow">HAVE SOMETHING IN MIND? · 004</p>
        <h2>Let’s make room<br />for <em>art.</em></h2>
        <div className="contact-bottom"><p>For artwork enquiries, commissions, collaborations or just to say hello.</p><a href="mailto:hello@peterkin.art" className="contact-button">Start a conversation <ArrowUpRight size={17} /></a></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-mark" href="#home">PETERKIN<span>®</span><small>ART</small></a>
        <p>© {new Date().getFullYear()} PETERKIN ART. MADE TO BE SEEN.</p>
        <div className="footer-links"><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href="mailto:hello@peterkin.art" aria-label="Email"><Mail size={17} /></a><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
