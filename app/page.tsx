"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, Mail } from "lucide-react";

const artworks = [
  { id: "01", title: "Lagos in Motion", category: "Cityscape · Painting", year: "2026", image: "https://github.com/user-attachments/assets/c9fd4c64-4a2c-4a51-98f9-df22c9eb4480", shape: "landscape" },
  { id: "02", title: "Together", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/957d72af-4988-4b7a-a011-b6645da15371", shape: "portrait" },
  { id: "03", title: "A Wall of Stories", category: "Mixed collection · Painting", year: "2026", image: "https://github.com/user-attachments/assets/97335e1f-45b9-488a-9aa3-558991c54ffc", shape: "landscape" },
  { id: "04", title: "The Musician", category: "Figurative · Colour study", year: "2026", image: "https://github.com/user-attachments/assets/c4fbdc6f-738d-4b71-b99b-7eeee90d9b31", shape: "portrait" },
  { id: "05", title: "Quiet Intensity", category: "Pencil · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/3d84ac50-d2c8-409d-b8ac-847e01408a18", shape: "portrait" },
  { id: "06", title: "A Gentle Presence", category: "Pencil · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/1b4ac2e8-625e-4b79-8605-180dbea821db", shape: "portrait" }
];

const collections = [
  { number: "01", title: "Portraits", note: "Faces, feeling & identity" },
  { number: "02", title: "Abstract", note: "Ideas beyond the visible" },
  { number: "03", title: "Experiments", note: "Unexpected forms & materials" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<string | null>(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero-gallery" id="home">
        <header className="gallery-header">
          <a className="gallery-brand" href="#home" aria-label="Peterkin Art home">Peterkin <em>Art</em><small>Paint · Inspire · Illuminate</small></a>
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
        <div className="gallery-architecture" aria-hidden="true">
          <div className="gallery-ceiling"></div>
          <div className="gallery-back-wall"></div>
          <div className="gallery-floor"></div>
          <div className="gallery-light gallery-light-one"></div>
          <div className="gallery-light gallery-light-two"></div>
          <div className="gallery-art-frame gallery-art-left"><img src={artworks[0].image} alt="" /></div>
          <div className="gallery-art-frame gallery-art-feature"><img src={artworks[1].image} alt="" /></div>
          <div className="gallery-art-frame gallery-art-right"><img src={artworks[3].image} alt="" /></div>
          <div className="gallery-art-frame gallery-art-small"><img src={artworks[2].image} alt="" /></div>
          <div className="gallery-sculpture"><span></span></div>
          <div className="gallery-bench"></div>
        </div>
        <div className="hero-gallery-shade"></div>
        <div className="hero-gallery-content">
          <p className="hero-gallery-kicker"><span></span> WELCOME TO</p>
          <h1>Peterkin<br /><em>Art.</em></h1>
          <p className="hero-gallery-tagline">Where art speaks beyond words.</p>
          <p className="hero-gallery-intro">A celebration of creativity, emotion and the beauty of life through paint.</p>
          <div className="hero-gallery-actions">
            <a href="#work" className="hero-gallery-primary">Enter Gallery <ArrowUpRight size={16} /></a>
            <a href="#work" className="hero-gallery-secondary"><span>▶</span> Watch Vision</a>
          </div>
        </div>
        
        <div className="hero-gallery-bottomline"><span>PAINT · INSPIRE · ILLUMINATE</span><a href="#work">SCROLL TO EXPLORE ↓</a><span>LAGOS, NIGERIA</span></div>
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
        <div className="artwork-grid">
          {artworks.map((work, index) => (
            <button className={`artwork-card artwork-${work.shape}`} key={work.id} onClick={() => setActiveWork(activeWork === work.id ? null : work.id)} aria-expanded={activeWork === work.id}>
              <div className="artwork-image-wrap"><img src={work.image} alt={`${work.title} — original artwork by Peterkin`} loading="lazy" /><span className="artwork-view">{activeWork === work.id ? "CLOSE −" : "VIEW +"} </span></div>
              <div className="artwork-meta"><div><span className="work-number">{work.id} / {work.category}</span><h3>{work.title}</h3></div><span className="work-year">{work.year}</span></div>
              {activeWork === work.id && <p className="artwork-detail">Artwork details and availability can be added here. Contact the artist to enquire about this piece.</p>}
            </button>
          ))}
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
        <div className="artist-image"><img src="https://github.com/user-attachments/assets/27e38bdf-314e-4239-bf57-ea85cd1f288a" alt="Portrait of the artist Peterkin" loading="lazy" /><span>THE ARTIST’S WORLD — 003</span></div>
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