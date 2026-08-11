import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft, ArrowRight, BedDouble, Building2, CalendarDays,
  Check, ChevronDown, Compass, Expand, Heart, Home, MapPin,
  MessageCircle, Phone, Ruler, Share2, Sparkles, X
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "./styles.css";

const properties = [
  {
    id: 1,
    code: "AC-01",
    title: "The Meridian Residence",
    location: "Sector 150, Noida",
    price: "₹3.85 Cr",
    size: "3,240 sq.ft.",
    type: "Luxury Villa",
    beds: "4 BHK",
    possession: "Ready to move",
    description: "A quiet architectural residence with double-height living spaces, landscaped greens and private outdoor entertaining zones.",
    accent: "Private Collection",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=88",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=86"
    ],
    tags: ["Private garden", "Smart home", "2-car garage"]
  },
  {
    id: 2,
    code: "AC-02",
    title: "Aurelia Sky Residence",
    location: "Golf Course Road, Gurugram",
    price: "₹5.20 Cr",
    size: "2,850 sq.ft.",
    type: "Sky Apartment",
    beds: "3 BHK",
    possession: "Dec 2026",
    description: "Panoramic city views, hotel-grade amenities and a refined material palette designed for effortless metropolitan living.",
    accent: "Editor's Choice",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=88",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=86"
    ],
    tags: ["Golf view", "Club access", "Concierge"]
  },
  {
    id: 3,
    code: "AC-03",
    title: "Olive Courtyard",
    location: "Kaveri Marg, Jaipur",
    price: "₹2.45 Cr",
    size: "4,100 sq.ft.",
    type: "Courtyard Villa",
    beds: "4 BHK",
    possession: "Ready to move",
    description: "A warm contemporary villa organized around a private courtyard, blending natural stone, sunlight and generous family spaces.",
    accent: "Signature Home",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=88",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=86"
    ],
    tags: ["Courtyard", "Stone finish", "Staff room"]
  },
  {
    id: 4,
    code: "AC-04",
    title: "The Palm House",
    location: "DLF Phase V, Gurugram",
    price: "₹7.90 Cr",
    size: "5,600 sq.ft.",
    type: "Designer Villa",
    beds: "5 BHK",
    possession: "Ready to move",
    description: "A statement villa with resort-like outdoor spaces, expansive glazing and a dramatic entertaining floor.",
    accent: "Limited Release",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=88",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=86",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=86"
    ],
    tags: ["Pool", "Home theatre", "Lawn"]
  }
];

const dealer = {
  name: "ASHIANA PROPERTIES",
  tagline: "Curating exceptional addresses.",
  phone: "+91 7895758011",
  email: "navchetnatechnologies@gmail.com",
  city: "Delhi NCR • Wave City",
};

function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: .7 }}
        >
          <div className="loader-mark">A</div>
          <div className="loader-name">ARCADIA</div>
          <div className="loader-line"><motion.span initial={{width:0}} animate={{width:"100%"}} transition={{duration:1.1}} /></div>
          <div className="loader-caption">PRIVATE PROPERTY COLLECTION · 2026</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Cover({ onOpen }) {
  return (
    <motion.div
      className="cover"
      initial={{ rotateY: 0 }}
      animate={{ rotateY: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: .5 }}
    >
      <div className="cover-glow" />
      <div className="cover-top">
        <span>EST. 2012</span>
        <span>PROPERTY CATALOGUE · 2026</span>
      </div>

      <div className="cover-center">
        <div className="crest">A</div>
        <div className="cover-brand">{dealer.name}</div>
        <div className="cover-tagline">{dealer.tagline}</div>
        <div className="cover-rule" />
        <div className="cover-title">THE<br/><i>PRIVATE</i><br/>COLLECTION</div>
        <p>Handpicked residences for considered living.</p>
      </div>

      <div className="cover-bottom">
        <div>{dealer.city}</div>
        <button className="open-btn" onClick={onOpen}>
          <span>Open Catalogue</span><ArrowRight size={16}/>
        </button>
      </div>
    </motion.div>
  );
}

function PropertyPage({ property, index, onView }) {
  return (
    <div className="property-page">
      <div className="page-number">{String(index + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}</div>
      <div className="property-hero">
        <img src={property.images[0]} alt={property.title} />
        <div className="hero-overlay" />
        <div className="hero-label">{property.accent}</div>
        <div className="hero-copy">
          <div className="eyebrow">{property.code} · {property.type}</div>
          <h2>{property.title}</h2>
          <div className="location"><MapPin size={14}/>{property.location}</div>
        </div>
      </div>

      <div className="property-info">
        <div className="property-description">{property.description}</div>
        <div className="facts">
          <div><Ruler size={15}/><span>{property.size}</span><small>BUILT-UP</small></div>
          <div><BedDouble size={15}/><span>{property.beds}</span><small>CONFIGURATION</small></div>
          <div><Home size={15}/><span>{property.possession}</span><small>STATUS</small></div>
          <div><Sparkles size={15}/><span>{property.price}</span><small>ASKING PRICE</small></div>
        </div>
      </div>

      <div className="thumb-row">
        {property.images.slice(1).map((src, i) => (
          <motion.img whileHover={{ scale: 1.04 }} key={src} src={src} alt="" />
        ))}
        <button className="view-btn" onClick={() => onView(property)}>
          View residence <Expand size={14}/>
        </button>
      </div>
    </div>
  );
}

function DetailModal({ property, close }) {
  const [liked, setLiked] = useState(false);
  return (
    <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
      <motion.div
        className="detail-modal"
        initial={{opacity:0, y:35, scale:.97}}
        animate={{opacity:1, y:0, scale:1}}
        exit={{opacity:0, y:25, scale:.98}}
        transition={{type:"spring", stiffness:260, damping:24}}
        onClick={e => e.stopPropagation()}
      >
        <button className="close-modal" onClick={close}><X size={20}/></button>
        <div className="modal-image"><img src={property.images[0]} alt={property.title}/><div className="modal-price">{property.price}</div></div>
        <div className="modal-body">
          <div className="eyebrow">{property.code} · {property.type}</div>
          <h2>{property.title}</h2>
          <div className="location"><MapPin size={14}/>{property.location}</div>
          <p>{property.description}</p>
          <div className="tag-list">{property.tags.map(t => <span key={t}><Check size={13}/>{t}</span>)}</div>
          <div className="modal-actions">
            <a href={`https://wa.me/${dealer.phone.replace(/\\D/g,"")}?text=${encodeURIComponent(`Hi, I am interested in ${property.title} (${property.code}).`)}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>
            <a href={`tel:${dealer.phone.replace(/\\D/g,"")}`}><Phone size={17}/> Call advisor</a>
            <button onClick={() => setLiked(!liked)} className={liked ? "liked" : ""}><Heart size={17} fill={liked ? "currentColor" : "none"}/> {liked ? "Saved" : "Save"}</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [modal, setModal] = useState(null);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1350);
    return () => clearTimeout(t);
  }, []);

  const next = () => {
    setDirection(1);
    setPage(p => Math.min(properties.length - 1, p + 1));
  };
  const prev = () => {
    setDirection(-1);
    setPage(p => Math.max(0, p - 1));
  };

  return (
    <>
      <Loader done={loaded}/>
      <main className="app-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="topbar">
          <div className="mini-brand"><span>A</span> {dealer.name}</div>
          <div className="top-actions">
            <a href={`tel:${dealer.phone.replace(/\\D/g,"")}`}><Phone size={15}/> <span>Contact</span></a>
            <button onClick={() => navigator.share?.({title:"Arcadia Property Collection", text:"Private property collection"})}><Share2 size={15}/><span>Share</span></button>
          </div>
        </header>

        <section className={`catalog-stage ${opened ? "is-open" : ""}`}>
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div key="cover" className="cover-wrap" initial={{rotateY:-8, opacity:0}} animate={{rotateY:0, opacity:1}} exit={{rotateY:-88, opacity:0}} transition={{duration:.8}}>
                <Cover onOpen={() => setOpened(true)} />
              </motion.div>
            ) : (
              <motion.div key="pages" className="book-wrap" initial={{rotateY:-86, opacity:0, scale:.96}} animate={{rotateY:0, opacity:1, scale:1}} transition={{duration:1, ease:[.16,.75,.25,1]}}>
                <div className="book-shadow" />
                <div className="book-spine" />
                <div className="paper page-left">
                  <div className="inside-note">
                    <div className="crest small">A</div>
                    <div className="eyebrow">CURATED BY ARCADIA</div>
                    <h3>Addresses<br/><i>worth arriving at.</i></h3>
                    <p>We select residences where architecture, location and everyday living meet with intention.</p>
                    <div className="signature">PRIVATE COLLECTION<br/><span>DELHI NCR · 2026</span></div>
                  </div>
                </div>

                <motion.div
                  className="paper page-right"
                  key={properties[page].id}
                  drag="x"
                  dragConstraints={{left:0,right:0}}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) next();
                    if (info.offset.x > 70) prev();
                  }}
                  initial={{rotateY: direction === 1 ? 8 : -8, opacity:.25, x: direction*12}}
                  animate={{rotateY:0, opacity:1, x:0}}
                  transition={{duration:.45}}
                >
                  <PropertyPage property={properties[page]} index={page} onView={setModal}/>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {opened && (
          <motion.div className="controls" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.45}}>
            <button onClick={prev} disabled={page === 0}><ArrowLeft size={17}/><span>Previous</span></button>
            <div className="dots">
              {properties.map((p,i) => <button aria-label={`Go to property ${i+1}`} key={p.id} className={i===page ? "active" : ""} onClick={() => {setDirection(i>page?1:-1);setPage(i)}} />)}
            </div>
            <button onClick={next} disabled={page === properties.length-1}><span>Next</span><ArrowRight size={17}/></button>
            <button className="close-book" onClick={() => setOpened(false)}>Close catalogue <X size={15}/></button>
          </motion.div>
        )}

        <footer className="footer">
          <span>© 2026 {dealer.name}</span>
          <span>PRIVATE PROPERTY ADVISORY</span>
          <span>{dealer.email}</span>
        </footer>
      </main>

      <AnimatePresence>
        {modal && <DetailModal property={modal} close={() => setModal(null)}/>}
      </AnimatePresence>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
