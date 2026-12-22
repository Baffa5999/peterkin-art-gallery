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


const issueEightArtworks = [
  { id: "13", title: "Mother and Child", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/c21b9496-0b73-44ae-b2ba-9e825a0108e7", shape: "portrait", description: "A tender embrace rendered in flowing forms and warm, contrasting colour, celebrating the bond between mother and child." },
  { id: "14", title: "Quiet Reflection", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/4e37686f-2c3f-4348-84f8-211bece9dbc4", shape: "portrait", description: "A carefully observed portrait where soft graphite shading brings depth, warmth and character to the sitter." },
  { id: "15", title: "A Moment of Joy", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/3c7525df-d65c-4015-a782-997ca9220aa8", shape: "portrait", description: "A smiling portrait captured through delicate tonal transitions and expressive pencil detail." },
  { id: "16", title: "Distinguished", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/cd3c0379-8dbc-4648-bbd4-644df7d809e6", shape: "portrait", description: "A formal portrait study that balances crisp detail with gentle shading to convey poise and confidence." },
  { id: "17", title: "Poised", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/af4916a8-a4d4-4020-aed9-246f63335781", shape: "portrait", description: "A composed portrait defined by thoughtful expression, fine tonal work and carefully rendered detail." },
  { id: "18", title: "Golden Horizon", category: "Abstract · Painting", year: "2026", image: "https://github.com/user-attachments/assets/579b0c4b-7520-44f7-b2fa-8f5a2b0106cc", shape: "landscape", description: "A luminous landscape of layered gold, earth and light, suggesting the shifting colours of a distant horizon." },
  { id: "19", title: "Dance of Flame", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/c4284957-a6c5-4232-a4ff-7107896780e2", shape: "portrait", description: "A dancer turns through a sweep of fiery red fabric, with bold movement and dramatic contrast giving the figure life." },
  { id: "20", title: "The Young Scholar", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/84bff685-7b4b-4a63-883b-b49d1276090d", shape: "portrait", description: "A framed graphite portrait whose precise linework and subtle shadows honour the sitter's quiet presence." },
  { id: "21", title: "The Lion's Gaze", category: "Wildlife · Painting", year: "2026", image: "https://github.com/user-attachments/assets/0721ac69-f328-4a2e-8075-83ff544a77d0", shape: "landscape", description: "A commanding lion emerges from a vivid field of colour, its steady gaze anchoring this expressive multi-panel composition." },
  { id: "22", title: "Dance of Flame — Study", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/edbcdf6c-b1b4-4859-a7ea-c53b58a7b691", shape: "portrait", description: "A closer view of the dancer in motion, where flowing red fabric and warm light create a sense of rhythm." },
  { id: "23", title: "Inside the Studio", category: "Studio · Exhibition View", year: "2026", image: "https://github.com/user-attachments/assets/cdd8c9bb-ceff-4443-b9d3-2af6f145614b", shape: "portrait", description: "A glimpse into the artist's studio, where finished works, colour studies and canvases share the same creative space." },
  { id: "24", title: "Motion in Blue", category: "Abstract · Painting", year: "2026", image: "https://github.com/user-attachments/assets/9ba20b27-1eb7-46c3-a16f-693534ad7424", shape: "portrait", description: "Sweeping blue and white strokes trace a figure in motion, capturing energy through a fluid, expressive composition." }
];


const issueTenArtworks = [
  { id: "25", title: "Colour in Motion", category: "Abstract · Painting", year: "2026", image: "https://github.com/user-attachments/assets/3307527c-0c07-4ce8-aab1-4ed09553e733", shape: "portrait", description: "An expressive abstract composition built from flowing shapes and vivid colour." },
  { id: "26", title: "Faces in Colour", category: "Figurative · Painting", year: "2026", image: "https://github.com/user-attachments/assets/34225ffc-e86d-47bb-9132-d4ed192aeb3b", shape: "landscape", description: "Two expressive portraits explore identity through bold colour and contrast." },
  { id: "27", title: "The Portrait Study", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/1453a6b4-3bc2-45a6-939b-0df28e73da1c", shape: "portrait", description: "A framed portrait study rendered with careful tonal shading." },
  { id: "28", title: "Quiet Dignity", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/2b67ed24-e015-4cd1-852a-4264c287aabf", shape: "portrait", description: "A detailed graphite portrait that captures a calm, thoughtful expression." },
  { id: "29", title: "Childhood", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/32e2d36d-732d-458c-b2f3-e83c64f19d2b", shape: "portrait", description: "A tender child portrait, carefully developed through fine pencil detail." },
  { id: "30", title: "The Gentleman", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/58260817-5e31-47d3-afbd-9716bcfd9fa9", shape: "portrait", description: "A formal portrait study with balanced shading and crisp detail." },
  { id: "31", title: "The Framed Study", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/5a7df480-3974-4815-a589-70c318778bc2", shape: "portrait", description: "A monochrome portrait presented as a finished framed study." },
  { id: "32", title: "A Thoughtful Look", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/65c4b2a4-c945-4aa9-b926-6d250803624c", shape: "portrait", description: "A close portrait study focused on expression, light and shadow." },
  { id: "33", title: "Geometric Stories", category: "Abstract · Painting", year: "2026", image: "https://github.com/user-attachments/assets/6c0778de-9418-47a0-9f93-6a8df5e1c1b5", shape: "portrait", description: "A colourful geometric composition arranged in interlocking forms." },
  { id: "34", title: "The Colourful Collection", category: "Mixed collection · Painting", year: "2026", image: "https://github.com/user-attachments/assets/7413f0cb-382a-4c0e-8f8f-2c425b32acf0", shape: "landscape", description: "A richly detailed collection of colour, pattern and figurative imagery." },
  { id: "35", title: "The Young Man", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/7a490ee4-c79a-48b4-8107-a150042460bc", shape: "portrait", description: "A carefully observed portrait with attention to clothing, expression and tonal depth." },
  { id: "36", title: "Giraffe at Dusk", category: "Wildlife · Painting", year: "2026", image: "https://github.com/user-attachments/assets/8a37e007-16e9-4c6e-9c24-705e96ae0748", shape: "portrait", description: "A giraffe stands against a dramatic, fiery landscape of vivid colour." },
  { id: "37", title: "The Smiling Portrait", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/8f630d27-c85e-4197-b3b0-df4911b8000b", shape: "portrait", description: "A warm portrait study defined by delicate shading and an open expression." },
  { id: "38", title: "The Watchful Companion", category: "Pencil & Graphite · Animal Study", year: "2026", image: "https://github.com/user-attachments/assets/91dcc0d5-6330-4a79-965e-e1fee80f0d62", shape: "portrait", description: "A detailed graphite study capturing the character and gentle expression of a dog." },
  { id: "39", title: "In the Making", category: "Studio · Artwork Study", year: "2026", image: "https://github.com/user-attachments/assets/093f0e06-52bd-445c-bb47-6fc48625af93", shape: "landscape", description: "A studio view of several portrait studies arranged together during the creative process." },
  { id: "40", title: "The Artist's Sketch", category: "Pencil & Graphite · Study", year: "2026", image: "https://github.com/user-attachments/assets/a13d8ad8-33a9-48aa-a700-f389d54221c9", shape: "portrait", description: "An unfinished graphite study showing the construction and detail behind a portrait." },
  { id: "41", title: "Harbour Colours", category: "Landscape · Painting", year: "2026", image: "https://github.com/user-attachments/assets/a8170f28-f760-445c-bb47-6fc48625af93", shape: "portrait", description: "A colourful harbour scene with boats, water and architectural detail." },
  { id: "42", title: "A Confident Smile", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/a92e2740-a880-4950-bd12-c2c27ae4bf8b", shape: "portrait", description: "A smiling portrait rendered with smooth tonal transitions and fine detail." },
  { id: "43", title: "Graceful Expression", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/b2741fdf-3424-4059-bfac-77e331a80044", shape: "portrait", description: "A framed graphite portrait focused on expression and delicate tonal work." },
  { id: "44", title: "A Moment of Reflection", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/baf2f363-eb4f-40e9-85f1-349a3c67e840", shape: "portrait", description: "A close-up portrait study photographed during the presentation of the finished drawing." },
  { id: "45", title: "The Distinguished Gentleman", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/bb4ce85f-4235-4be1-9b4e-66b2e877e1e2", shape: "portrait", description: "A formal graphite portrait with strong contrast and refined detail." },
  { id: "46", title: "The Cap", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/d319f184-df65-439b-8255-37d2a42ae06f", shape: "portrait", description: "A close portrait study emphasizing facial structure, glasses and fabric texture." },
  { id: "47", title: "The Elder Statesman", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/e602623f-9b94-4123-9dcb-8028fbcab535", shape: "portrait", description: "A seated portrait study with careful attention to expression and traditional attire." },
  { id: "48", title: "The Quiet Observer", category: "Pencil & Graphite · Portrait", year: "2026", image: "https://github.com/user-attachments/assets/f88222db-5887-47d1-a7bc-d03b0ab5742c", shape: "portrait", description: "A framed graphite portrait capturing a quiet, contemplative presence." },
  { id: "49", title: "The Singer Sewing Machine", category: "Still Life · Painting", year: "2026", image: "https://github.com/user-attachments/assets/3bd70eba-9be8-441c-a96e-079c6f4eeafa", shape: "portrait", description: "A colourful still-life study of a classic sewing machine, surrounded by the tools and textures of a working space." },
];

const allArtworks = [...artworks, ...additionalArtworks, ...issueEightArtworks, ...issueTenArtworks];
const isPencilWork = (work: typeof allArtworks[number]) => /pencil|graphite/i.test(work.category);
const paintingDisplayOrder = ["04", "03", "07", "08", "09", "10", "18", "19", "21", "22", "24", "13", "01", "02", "25", "26", "33", "34", "36", "39", "41", "49"];
const orderedPaintings = allArtworks
  .filter((work) => !isPencilWork(work))
  .sort((a, b) => paintingDisplayOrder.indexOf(a.id) - paintingDisplayOrder.indexOf(b.id));

const collections = [
  { number: "01", title: "Portraits", note: "Faces, feeling & identity" },
  { number: "02", title: "Abstract", note: "Ideas beyond the visible" },
  { number: "03", title: "Experiments", note: "Unexpected forms & materials" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<string | null>(null);
  const [showAllPaintings, setShowAllPaintings] = useState(false);
  const [showAllPencilWorks, setShowAllPencilWorks] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <section className="hero-gallery" id="home">
        <header className="gallery-header">
          <a className="gallery-brand" href="#home" aria-label="Peterkin Art home"><span className="brand-script">Peterkin <em>Art</em></span><small>Paint • Inspire • Illuminate</small></a>
          <nav className={menuOpen ? "gallery-nav gallery-nav-open" : "gallery-nav"} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu} className="active">Home</a>
            <a href="#work" onClick={closeMenu}>Artworks</a>
            <a href="#artist" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Commissions</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="gallery-header-cta" href="#work">Explore Gallery <ArrowUpRight size={13}/></a>
          <button className="gallery-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
        </header>
        <div className="hero-room" aria-hidden="true">
          <div className="hero-room-ceiling"></div>
          <div className="hero-room-window"><span></span><span></span><span></span></div>
          <div className="hero-room-wall"></div>
          <div className="hero-room-floor"></div>
          <div className="hero-room-light"></div>
          <div className="hero-room-art hero-room-art-left"><img src={artworks[3].image} alt="" /></div>
          <div className="hero-room-art hero-room-art-feature"><img src={artworks[2].image} alt="" /></div>
          <div className="hero-room-art hero-room-art-right"><img src={issueEightArtworks[0].image} alt="" /></div>
          <div className="hero-room-sculpture"></div>
          <div className="hero-room-plinth"></div>
          <div className="hero-room-bench"></div>
        </div>
        <div className="hero-gallery-shade"></div>
        <div className="hero-gallery-content">
          <p className="hero-gallery-kicker">WELCOME TO</p>
          <h1>Peterkin<br /><em>Art</em><span className="hero-brush-stroke" aria-hidden="true"></span></h1>
          <p className="hero-gallery-tagline">Where Art Speaks Beyond Words</p>
          <p className="hero-gallery-intro">A celebration of creativity, emotion and the beauty of life through paint.</p>
          <div className="hero-gallery-actions">
            <a href="#work" className="hero-gallery-primary">Enter Gallery <ArrowUpRight size={16} /></a>
            <a href="#artist" className="hero-gallery-secondary"><span><ArrowRight size={13}/></span> Watch Vision</a>
          </div>
        </div>
        <div className="hero-mobile-artworks" aria-label="Featured original artworks"><div className="mobile-art-frame mobile-art-left"><img src={artworks[3].image} alt="The Musician, original artwork by Peterkin" /></div><div className="mobile-art-frame mobile-art-centre"><img src={artworks[2].image} alt="A Wall of Stories, original artwork by Peterkin" /></div><div className="mobile-art-frame mobile-art-right"><img src={issueEightArtworks[0].image} alt="Mother and Child, original artwork by Peterkin" /></div></div>
        <div className="hero-gallery-bottomline"><span>PAINT · INSPIRE · ILLUMINATE</span><a href="#work">SCROLL TO EXPLORE ↓</a><a className="hero-contact-icon" href="mailto:Peterkinpeter360@gmail.com" aria-label="Email Peterkin"><Mail size={15} aria-hidden="true" /></a><span>LAGOS, NIGERIA</span></div>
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
              {orderedPaintings.slice(0, showAllPaintings ? undefined : 4).map((work) => (
                <button className={`artwork-card artwork-${work.shape} artwork-${work.id}`} key={work.id} onClick={() => setActiveWork(activeWork === work.id ? null : work.id)} aria-expanded={activeWork === work.id}>
                  <div className="artwork-image-wrap"><img className="artwork-photo" src={work.image} alt={`${work.title} — original artwork by Peterkin`} loading="lazy" /><img className="artwork-watermark" src="https://github.com/user-attachments/assets/dd1fb0a0-e84b-42a8-8979-6f59b3147f86" alt="" aria-hidden="true" /></div>
                  <div className="artwork-meta"><div><span className="work-number">{work.id} / {work.category}</span><h3>{work.title}</h3></div><div className="artwork-meta-side"><span className="work-year">{work.year}</span><span className="artwork-view-label">{activeWork === work.id ? "CLOSE −" : "VIEW +"}</span></div></div>
                  {activeWork === work.id && <div className="artwork-detail"><p>{work.description}</p><a href={`https://wa.me/2348100112879?text=${encodeURIComponent(`Hello Peterkin, I’m interested in ${work.title}. Please share its availability and details.`)}`} target="_blank" rel="noreferrer">Enquire about this artwork <ArrowUpRight size={14} /></a></div>}
                </button>
              ))}
            </div>
            {orderedPaintings.length > 4 && (
              <div className="artwork-more-wrap">
                <button className="artwork-more-button" type="button" onClick={() => setShowAllPaintings(!showAllPaintings)} aria-expanded={showAllPaintings}>
                  {showAllPaintings ? "Show fewer paintings" : "View more paintings"} <ArrowRight size={16} />
                </button>
                <span>{showAllPaintings ? "SHOWING ALL PAINTINGS" : `SHOWING 4 OF ${orderedPaintings.length} PAINTINGS`}</span>
              </div>
            )}
          </section>
          <section className="artwork-category" aria-labelledby="pencil-heading">
            <div className="artwork-category-heading"><div><p className="eyebrow">LINE · DETAIL · CHARACTER</p><h3 id="pencil-heading">Pencil &amp; Graphite</h3></div><span>{allArtworks.filter(isPencilWork).length.toString().padStart(2, "0")} WORKS</span></div>
            <div className="artwork-grid">
              {allArtworks.filter(isPencilWork).slice(0, showAllPencilWorks ? undefined : 2).map((work) => (
                <button className={`artwork-card artwork-${work.shape} artwork-${work.id}`} key={work.id} onClick={() => setActiveWork(activeWork === work.id ? null : work.id)} aria-expanded={activeWork === work.id}>
                  <div className="artwork-image-wrap"><img className="artwork-photo" src={work.image} alt={`${work.title} — original artwork by Peterkin`} loading="lazy" /><img className="artwork-watermark" src="https://github.com/user-attachments/assets/dd1fb0a0-e84b-42a8-8979-6f59b3147f86" alt="" aria-hidden="true" /></div>
                  <div className="artwork-meta"><div><span className="work-number">{work.id} / {work.category}</span><h3>{work.title}</h3></div><div className="artwork-meta-side"><span className="work-year">{work.year}</span><span className="artwork-view-label">{activeWork === work.id ? "CLOSE −" : "VIEW +"}</span></div></div>
                  {activeWork === work.id && <div className="artwork-detail"><p>{work.description}</p><a href={`https://wa.me/2348100112879?text=${encodeURIComponent(`Hello Peterkin, I’m interested in ${work.title}. Please share its availability and details.`)}`} target="_blank" rel="noreferrer">Enquire about this artwork <ArrowUpRight size={14} /></a></div>}
                </button>
              ))}
            </div>
            {allArtworks.filter(isPencilWork).length > 2 && (
              <div className="artwork-more-wrap">
                <button className="artwork-more-button" type="button" onClick={() => setShowAllPencilWorks(!showAllPencilWorks)} aria-expanded={showAllPencilWorks}>
                  {showAllPencilWorks ? "Show fewer pencil works" : "View more pencil works"} <ArrowRight size={16} />
                </button>
                <span>{showAllPencilWorks ? "SHOWING ALL PENCIL & GRAPHITE WORKS" : `SHOWING 2 OF ${allArtworks.filter(isPencilWork).length} PENCIL & GRAPHITE WORKS`}</span>
              </div>
            )}
          </section>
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
