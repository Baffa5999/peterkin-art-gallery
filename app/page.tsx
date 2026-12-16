"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, Mail, MessageCircle, Phone } from "lucide-react";

const artworks = [
  { id: "01", title: "Lagos in Motion", category: "Cityscape · Painting", year: "2026", image: "https://github.com/user-attachments/assets/c9fd4c64-4a2c-4a51-98f9-df22c9eb4480", shape: "landscape", description: "A lively portrait of Lagos life, where yellow buses, busy streets and everyday encounters capture the city’s endless energy." },
  { id: "02", title: "Together", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/957d72af-4988-4b7a-a011-b6645da15371", shape: "portrait", description: "Two figures share a moment of movement and connection, surrounded by flowing colours and nature-inspired patterns." },
  { id: "03", title: "A Wall of Stories", category: "Mixed collection · Painting", year: "2026", image: "https://github.com/user-attachments/assets/97335e1f-45b9-488a-9aa3-558991c54ffc", shape: "landscape", description: "A celebration of different artistic expressions, where colours, forms and details come together to tell their own stories." },
  { id: "04", title: "The Musician", category: "Figurative · Colour study", year: "2026", image: "https://github.com/user-attachments/assets/c4fbdc6f-738d-4b71-b99b-7eeee90d9b31", shape: "portrait", description: "A tribute to the spirit of music, capturing the presence and expression of a performer through colour and form." },
  { id: "05", title: "Quiet Intensity", category: "Pencil · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/3d84ac50-d2c8-409d-b8ac-847e01408a18", shape: "portrait", description: "A thoughtful portrait where subtle shading and careful detail reveal a powerful sense of character." },
  { id: "06", title: "A Gentle Presence", category: "Pencil · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/1b4ac2e8-625e-4b79-8605-180dbea821db", shape: "portrait", description: "A delicate study of expression and personality, brought to life through soft pencil strokes." }
];

const additionalArtworks = [
  { id: "07", title: "Patterned Heritage", category: "Abstract · Geometric Painting", year: "2026", image: "https://github.com/user-attachments/assets/9a0cfbe0-4559-4e17-bc63-1ef38e016a67", shape: "landscape", description: "Inspired by bold patterns and geometric forms, this piece celebrates colour, rhythm and cultural expression." },
  { id: "08", title: "Movement in Blue", category: "Figurative · Expressive Painting", year: "2026", image: "https://github.com/user-attachments/assets/71d3348f-9185-4a4b-bb34-4ba3648a6d64", shape: "portrait", description: "An expressive study of movement, where flowing blue tones and energetic forms bring the figure to life." },
  { id: "09", title: "African Muse", category: "Contemporary · Portrait Painting", year: "2026", image: "https://github.com/user-attachments/assets/7a891a7b-2453-40b0-9595-df001c734420", shape: "landscape", description: "A colourful celebration of African beauty and identity, brought forward through expressive portraiture and rich tones." },
  { id: "10", title: "Heron by the Water", category: "Nature · Wildlife Painting", year: "2026", image: "https://github.com/user-attachments/assets/4c6549ba-6372-4bc6-89c4-9853eca89af1", shape: "portrait", description: "A quiet moment in nature, capturing the elegance of a heron against the calm beauty of its surroundings." },
  { id: "11", title: "The Elder", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/28e3d6be-fa4b-41f5-b583-7041a9bb812d", shape: "portrait", description: "A tribute to age and experience, capturing the character and quiet strength carried in a weathered face." },
  { id: "12", title: "Quiet Confidence", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/4d5dc985-ebc8-4a02-9280-2cdcf41ecccb", shape: "portrait", description: "A portrait that speaks through expression rather than words, revealing confidence through fine detail and shading." }
];

const allArtworks = [...artworks, ...additionalArtworks];
const isPencilWork = (work: typeof allArtworks[number]) => /pencil|graphite/i.test(work.category);

const collections = [
  { number: "01", title: "Portraits", note: "Faces, feeling & identity" },
  { number: "02", title: "Abstract", note: "Ideas beyond the visible" },
  { number: "03", title: "Experiments", note: "Unexpected forms & materials" }
];

export default function Home() {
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
            <img src={additionalArtworks[2].image} alt="African Muse, a vivid portrait painting by Peterkin" />
            <span className="hero-art-caption">01 / AFRICAN MUSE</span>
          </div>
          <div className="hero-art-side">
            <img src={artworks[0].image} alt="Lagos in Motion, an expressive cityscape painting by Peterkin" />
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
                  {activeWork === work.id && <div className="artwork-detail"><p>{work.description}</p><a href={`https://wa.me/2348100112879?text=${encodeURIComponent(`Hello Peterkin, I’m interested in ${work.title}. Please share its availability and details.`)}`} target="_blank" rel="noreferrer">Enquire about this artwork <ArrowUpRight size={14} /></a></div>}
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
                  {activeWork === work.id && <div className="artwork-detail"><p>{work.description}</p><a href={`https://wa.me/2348100112879?text=${encodeURIComponent(`Hello Peterkin, I’m interested in ${work.title}. Please share its availability and details.`)}`} target="_blank" rel="noreferrer">Enquire about this artwork <ArrowUpRight size={14} /></a></div>}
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
        <div className="artist-image"><img src="https://images.unsplash.com/photo-1759333213207-daabf2584348?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000" alt="Artist workshop filled with paintings, canvases, easels and creative materials" loading="lazy" /><span>THE ARTIST’S WORLD — 003</span></div>
        <div className="artist-copy"><p className="eyebrow">BEHIND THE CANVAS</p><h2>Curiosity is<br />the <em>starting point.</em></h2><p>Peterkin Art is a space for creative exploration — bringing different styles, subjects and approaches together. Every work is an invitation to pause, look closer and discover a new perspective.</p><a href="#contact" className="text-link">Get to know the artist <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <p className="eyebrow">HAVE SOMETHING IN MIND? · 004</p>
        <h2>Let’s make room<br />for <em>art.</em></h2>
        <div className="contact-bottom">
          <p>For artwork enquiries, commissions, collaborations or just to say hello.</p>
          <div className="contact-actions">
            <a href="https://wa.me/2348100112879?text=Hello%20Peterkin%2C%20I%27m%20interested%20in%20your%20artwork." className="contact-button whatsapp-contact" target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp <ArrowUpRight size={17} /></a>
            <a href="mailto:Peterkinpeter360@gmail.com" className="contact-detail"><Mail size={16} /> Peterkinpeter360@gmail.com</a>
            <a href="tel:+2348100112879" className="contact-detail"><Phone size={16} /> 0810 011 2879</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-mark" href="#home">PETERKIN<span>®</span><small>ART</small></a>
        <p>© {new Date().getFullYear()} PETERKIN ART. MADE TO BE SEEN.</p>
        <div className="footer-links"><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href="mailto:Peterkinpeter360@gmail.com" aria-label="Email Peterkin"><Mail size={17} /></a><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
