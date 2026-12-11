import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Milk,
  Phone,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { shopDetails } from "./siteConfig";

const image = (id, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

// Product names, descriptions and image IDs can be edited here.
const products = [
  {
    name: "Fresh Milk",
    category: "A daily essential",
    description:
      "A familiar favourite for morning cups, wholesome breakfasts and everyday family moments.",
    image: "photo-1563636619-e9143da7973b",
    position: "center",
  },
  {
    name: "Desi Ghee",
    category: "Golden goodness",
    description:
      "Rich, aromatic ghee that brings a touch of warmth to home cooking and traditional recipes.",
    image: "photo-1589985270826-4b7bb135bc9d",
    position: "center",
  },
  {
    name: "Fresh Paneer",
    category: "Made for sharing",
    description:
      "Soft, versatile paneer ready for family curries, snacks and all your favourite dishes.",
    image: "photo-1631452180519-c014fe946bc7",
    position: "center",
  },
  {
    name: "Curd / Dahi",
    category: "Cool & creamy",
    description:
      "A comforting classic for the table, whether served on its own or alongside a meal.",
    image: "photo-1563636619-e9143da7973b",
    position: "center",
  },
  {
    name: "Butter",
    category: "A little indulgence",
    description:
      "Smooth, creamy butter for warm toast, home baking and a little everyday joy.",
    image: "photo-1589985270826-4b7bb135bc9d",
    position: "center",
  },
  {
    name: "Lassi",
    category: "A refreshing sip",
    description:
      "A classic chilled favourite: creamy, cooling and lovely alongside a sunny afternoon.",
    image: "photo-1550583724-b2692b85b150",
    position: "center",
  },
  {
    name: "Cheese",
    category: "Made for moments",
    description:
      "A versatile dairy favourite for sandwiches, snacks and sharing around the table.",
    image: "photo-1486297678162-eb2a19b0a32d",
    position: "center",
  },
  {
    name: "More to discover",
    category: "Our dairy collection",
    description:
      "Explore the shop for more dairy favourites and find something delicious for your day.",
    image: "photo-1550583724-b2692b85b150",
    position: "center",
  },
];

// Replace these gallery photo IDs with real PARI DAIRY FARM imagery when available.
const gallery = [
  { title: "A fresh start", tag: "Everyday moments", image: "photo-1550583724-b2692b85b150", size: "large" },
  { title: "Made for the table", tag: "Dairy favourites", image: "photo-1631452180519-c014fe946bc7" },
  { title: "Golden & good", tag: "From our collection", image: "photo-1589985270826-4b7bb135bc9d" },
  { title: "Slow mornings", tag: "Little rituals", image: "photo-1563636619-e9143da7973b" },
  {
    title: "A moment to savour",
    tag: "Fresh inspiration",
    image: "photo-1589985270826-4b7bb135bc9d",
    videoSrc: "https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4",
  },
  {
    title: "Cheese, made for sharing",
    tag: "Cheese favourites",
    poster: "https://images.pexels.com/videos/14015349/pexels-photo-14015349.jpeg?auto=compress&cs=tinysrgb&w=1100",
    videoSrc: "https://videos.pexels.com/video-files/14015349/14015349-uhd_2560_1440_30fps.mp4",
  },
  {
    title: "Butter, simply",
    tag: "Everyday moments",
    poster: "https://images.pexels.com/videos/9020659/pexels-photo-9020659.jpeg?auto=compress&cs=tinysrgb&w=1100",
    videoSrc: "https://videos.pexels.com/video-files/9020659/9020659-uhd_2560_1440_25fps.mp4",
  },
];

const features = [
  { icon: Milk, title: "Fresh dairy products", text: "A thoughtful collection of everyday dairy favourites, ready to discover in store." },
  { icon: Sparkles, title: "Quality-focused service", text: "We care about the products we share and the experience you have with us." },
  { icon: Leaf, title: "A wide selection", text: "From milk and paneer to ghee, curd and more, find something for your table." },
  { icon: Check, title: "Friendly service", text: "Drop by, explore the shelves and let our team help you find what you need." },
];

const navItems = [
  ["Our story", "#about"],
  ["Our products", "#products"],
  ["Our gallery", "#gallery"],
  ["Visit us", "#visit"],
];

function Logo({ light = false }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#home" aria-label="PARI DAIRY FARM home">
      <span className="brand-mark" aria-hidden="true">
        <img src="/images/pari-holstein-logo.png" alt="" />
      </span>
      <span className="brand-type"><strong>PARI</strong><small>DAIRY FARM</small></span>
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? "heading-light" : ""}`}>
      {eyebrow && <span className="eyebrow"><span />{eyebrow}</span>}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ShopAction({ type, children, className = "" }) {
  if (type === "directions") {
    const url = shopDetails.mapUrl || (shopDetails.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopDetails.address)}`
      : "");
    return url ? (
      <a className={className} href={url} target="_blank" rel="noreferrer">{children}</a>
    ) : (
      <a className={className} href="#visit" title="Add the shop address in src/siteConfig.js to enable directions">{children}</a>
    );
  }

  if (type === "call") {
    return shopDetails.phone ? (
      <a className={className} href={`tel:${shopDetails.phone}`}>{children}</a>
    ) : (
      <a className={className} href="#visit" title="Add the shop phone number in src/siteConfig.js to enable calling">{children}</a>
    );
  }

  if (type === "whatsapp") {
    const number = shopDetails.whatsapp || shopDetails.phone;
    return number ? (
      <a className={className} href={`https://wa.me/${number.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{children}</a>
    ) : (
      <a className={className} href="#visit" title="Add a WhatsApp number in src/siteConfig.js to enable WhatsApp">{children}</a>
    );
  }
}

function App() {
  const heroSection = useRef(null);
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    if (!heroSection.current || reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        { yPercent: 110, opacity: 0, rotateX: -22 },
        { yPercent: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.12, delay: 0.28, ease: "power4.out" },
      );
      gsap.fromTo(
        ".hero-intro",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.75, ease: "power2.out" },
      );
    }, heroSection);
    return () => ctx.revert();
  }, [reduceMotion]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
        setLightbox(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    if (!shopDetails.contactFormEndpoint) {
      setFormStatus("Our contact form is not set up yet. Please call or WhatsApp us once our shop details are added.");
      return;
    }

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(shopDetails.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Contact form request failed (${response.status}).`);
      form.reset();
      setFormStatus("Thanks for getting in touch. Your message has been sent.");
    } catch (error) {
      console.error("Unable to submit contact form:", error);
      setFormStatus("We couldn't send your message. Please try calling or WhatsApp us instead.");
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Logo light />
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-visit" href="#visit" onClick={() => setMenuOpen(false)}>Visit the shop <ArrowUpRight size={14} /></a>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home" ref={heroSection}>
          <div className="hero-media" aria-hidden="true">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={image("photo-1500595046743-cd271d694d30", 1800)}
              className="hero-video"
            >
              <source src="/videos/pari-dairy-home.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="hero-kicker hero-intro"><span /> GOODNESS, GROWN CLOSER</span>
            <h1>
              <span className="hero-line"><span className="hero-word">PURE</span> <span className="hero-word">GOODNESS.</span></span>
              <span className="hero-line hero-line-italic"><span className="hero-word">FRESHNESS</span> <span className="hero-word">EVERY</span> <span className="hero-word">DAY.</span></span>
            </h1>
            <p className="hero-copy hero-intro">Discover the goodness of fresh dairy products at PARI DAIRY FARM. Quality and freshness for every family.</p>
            <div className="hero-actions hero-intro">
              <a className="button button-gold" href="#products">Explore our products <ArrowRight size={17} /></a>
              <a className="button button-outline-light" href="#visit"><MapPin size={16} /> Visit our shop</a>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO DISCOVER</span><ArrowDown size={16} /></a>
          <div className="hero-side-note">LOCAL DAIRY · EVERYDAY GOODNESS</div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <Reveal className="intro-image-wrap">
            <div className="intro-image image-clip">
              <img src={image("photo-1500595046743-cd271d694d30", 1200)} alt="A green farm landscape in warm morning light" loading="lazy" />
            </div>
            <div className="intro-stamp"><span>GOODNESS</span><Leaf size={19} /><span>GROWN CLOSER</span></div>
            <span className="image-caption">A little closer to the things that matter.</span>
          </Reveal>
          <Reveal className="intro-copy" delay={0.12}>
            <span className="eyebrow"><span /> A LITTLE ABOUT US</span>
            <h2>Bringing freshness<br />closer to <em>your family.</em></h2>
            <p>At PARI DAIRY FARM, we’re a local dairy shop bringing together the products families reach for every day. From fresh milk to much-loved dairy favourites, we make it easy to stop by and find something for your table.</p>
            <p className="quiet-copy">Good food has a way of bringing everyone together. We’re here to make the everyday moments a little more special.</p>
            <a className="text-link" href="#visit">Discover more about us <ArrowRight size={16} /></a>
          </Reveal>
        </section>

        <section className="products-section section-wrap" id="products">
          <Reveal><SectionHeading eyebrow="FROM OUR COUNTER TO YOUR TABLE" title={<>A little something<br /><em>for every day.</em></>} copy="Explore the dairy favourites waiting to be discovered at our shop." /></Reveal>
          <div className="product-grid">
            {products.map((product, index) => (
              <Reveal key={product.name} className="product-reveal" delay={(index % 4) * 0.06}>
                <article className="product-card">
                  <button className="product-image" onClick={() => setSelectedProduct(product)} aria-label={`Explore ${product.name}`}>
                    <img src={image(product.image, 850)} alt={product.name} loading="lazy" style={{ objectPosition: product.position }} />
                    <span className="product-number">0{index + 1}</span>
                    <span className="product-open"><ArrowUpRight size={19} /></span>
                  </button>
                  <div className="product-details">
                    <span className="product-category">{product.category}</span>
                    <div className="product-title-row"><h3>{product.name}</h3><button onClick={() => setSelectedProduct(product)} aria-label={`Explore ${product.name}`}><ArrowUpRight size={18} /></button></div>
                    <p>{product.description}</p>
                    <button className="product-link" onClick={() => setSelectedProduct(product)}>Explore product <ArrowRight size={14} /></button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="promise-section">
          <div className="promise-inner section-wrap">
            <Reveal className="promise-heading">
              <span className="eyebrow eyebrow-light"><span /> THE PARI DIFFERENCE</span>
              <h2>Goodness in<br />the <em>little things.</em></h2>
              <p>A neighbourhood dairy shop with a collection for everyday life and a warm welcome whenever you stop by.</p>
              <a className="button button-outline-light" href="#visit">Come say hello <ArrowRight size={16} /></a>
            </Reveal>
            <div className="promise-grid">
              {features.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} className="promise-card" delay={index * 0.08}>
                  <span className="promise-icon"><Icon size={20} strokeWidth={1.6} /></span>
                  <span className="promise-index">0{index + 1}</span>
                  <h3>{title}</h3><p>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="organic-shape shape-one" /><div className="organic-shape shape-two" />
        </section>

        <section className="collection-section">
          <div className="collection-copy">
            <Reveal>
              <span className="eyebrow"><span /> SOMETHING GOOD FOR THE TABLE</span>
              <h2>Our dairy<br /><em>collection.</em></h2>
              <p>Everyday favourites, familiar flavours and new things to love. Take a closer look at what’s on the shelf.</p>
              <a className="text-link" href="#products">Explore the collection <ArrowRight size={16} /></a>
            </Reveal>
            <div className="collection-small-image image-clip"><img src={image("photo-1486297678162-eb2a19b0a32d", 800)} alt="A selection of cheeses" loading="lazy" /></div>
          </div>
          <Reveal className="collection-main-image image-clip">
            <img src={image("photo-1550583724-b2692b85b150", 1400)} alt="Milk and dairy produce arranged for a fresh breakfast" loading="lazy" />
            <span className="collection-image-note">THE LITTLE THINGS THAT MAKE A DAY</span>
          </Reveal>
          <span className="collection-vertical">FRESHNESS, EVERY DAY</span>
        </section>

        <section className="gallery-section section-wrap" id="gallery">
          <Reveal><SectionHeading eyebrow="A CLOSER LOOK" title={<>Good things look<br /><em>even better up close.</em></>} copy="A little inspiration from our world of dairy. Tap any image to take a closer look." /></Reveal>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <Reveal key={item.title} className={`gallery-item ${item.size === "large" ? "gallery-large" : ""}`} delay={index * 0.05}>
                <button onClick={() => setLightbox(item)} aria-label={`${item.videoSrc ? "Play video" : "View image"}: ${item.title}`}>
                  <img src={item.poster || image(item.image, 1100)} alt={item.title} loading="lazy" />
                  <span className="gallery-overlay"><span><small>{item.tag}</small><strong>{item.title}</strong></span><span className="gallery-zoom">{item.videoSrc ? <Play size={16} fill="currentColor" /> : <ArrowUpRight size={18} />}</span></span>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="gallery-note">Imagery shown for inspiration. We look forward to sharing real moments from the shop.</p>
        </section>

        <section className="visit-section" id="visit">
          <div className="visit-backdrop" />
          <div className="visit-content section-wrap">
            <Reveal className="visit-copy">
              <span className="eyebrow eyebrow-light"><span /> YOUR NEIGHBOURHOOD DAIRY SHOP</span>
              <h2>Visit PARI<br /><em>DAIRY FARM.</em></h2>
              <p>Come visit our shop and explore our range of dairy products.</p>
              <div className="visit-details">
                <div><MapPin size={18} /><span><strong>Find us</strong>{shopDetails.address || "Shop address to be added"}</span></div>
                <div><Clock3 size={18} /><span><strong>Opening hours</strong>{shopDetails.openingHours || "Opening hours to be added"}</span></div>
                <div><Phone size={18} /><span><strong>Give us a call</strong>{shopDetails.phone || "Contact number to be added"}</span></div>
                {shopDetails.email && <div><Mail size={18} /><span><strong>Email us</strong><a href={`mailto:${shopDetails.email}`}>{shopDetails.email}</a></span></div>}
              </div>
              <div className="visit-actions">
                <ShopAction type="directions" className="button button-gold">Get directions <ArrowUpRight size={16} /></ShopAction>
                <ShopAction type="call" className="button button-outline-light">Call our shop <Phone size={15} /></ShopAction>
                <ShopAction type="whatsapp" className="button button-outline-light">WhatsApp us <ArrowUpRight size={16} /></ShopAction>
              </div>
            </Reveal>
            <Reveal className="map-card" delay={0.15}>
              <div className="map-art" aria-hidden="true">
                <div className="map-gridlines" />
                <span className="map-location-badge">PARI DAIRY FARM</span>
                <span className="map-road road-one" /><span className="map-road road-two" /><span className="map-road road-three" />
                <span className="map-park park-one" /><span className="map-park park-two" />
                <span className="map-pin"><MapPin size={22} fill="currentColor" /></span>
                <div className="map-label"><span className="map-label-mark"><Milk size={15} /></span><span><strong>PARI DAIRY FARM</strong><small>{shopDetails.address || "Your local dairy shop"}</small></span></div>
              </div>
              <p><MapPin size={15} />{shopDetails.address || "Shop location details coming soon"}</p>
              <ShopAction type="directions" className="map-link">Open in Google Maps <ArrowUpRight size={15} /></ShopAction>
            </Reveal>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal className="contact-intro">
            <span className="eyebrow"><span /> WE’RE HERE TO HELP</span>
            <h2>Let’s talk<br /><em>dairy.</em></h2>
            <p>Have a question? Leave us a message or get in touch with the shop directly.</p>
            <div className="contact-quick-links">
              <ShopAction type="call" className="contact-quick"><Phone size={17} /> Call now <ArrowUpRight size={14} /></ShopAction>
              <ShopAction type="whatsapp" className="contact-quick"><span className="whatsapp-glyph">w</span> WhatsApp us <ArrowUpRight size={14} /></ShopAction>
              {shopDetails.email && <a className="contact-quick" href={`mailto:${shopDetails.email}`}><Mail size={17} /> Email us <ArrowUpRight size={14} /></a>}
              <ShopAction type="directions" className="contact-quick"><MapPin size={17} /> Get directions <ArrowUpRight size={14} /></ShopAction>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>Your name<input name="name" type="text" autoComplete="name" placeholder="How should we address you?" required /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" required /></label>
              <label>Your message<textarea name="message" rows="3" placeholder="What would you like to ask us?" required /></label>
              <button className="button button-dark" type="submit">Send us a message <ArrowRight size={16} /></button>
              <p className="form-status" role="status">{formStatus || (shopDetails.contactFormEndpoint ? "We’ll get back to you as soon as we can." : "Contact form integration can be configured in src/siteConfig.js.")}</p>
            </form>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand-block">
            <Logo light />
            <p>Everyday dairy favourites, a friendly welcome and a little goodness for your table.</p>
            <div className="footer-socials">
              {shopDetails.instagram && <a href={shopDetails.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><ArrowUpRight size={16} /></a>}
              {shopDetails.facebook && <a href={shopDetails.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><ArrowUpRight size={16} /></a>}
              {!shopDetails.instagram && !shopDetails.facebook && <span className="social-placeholder">Social links coming soon</span>}
            </div>
          </div>
          <div className="footer-links"><h3>Explore</h3><a href="#about">Our story</a><a href="#products">Our products</a><a href="#gallery">Gallery</a></div>
          <div className="footer-links"><h3>Visit & connect</h3><a href="#visit">Visit our shop</a><a href="#contact">Contact us</a><a href="#visit">Shop details</a></div>
          <div className="footer-visit"><span className="eyebrow eyebrow-light"><span /> COME ON IN</span><p>{shopDetails.address || "We can’t wait to welcome you."}</p><a className="footer-directions" href="#visit">Find your way to us <ArrowUpRight size={15} /></a></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} PARI DAIRY FARM</span><span>Made for everyday goodness.</span><a href="#home">Back to top <ChevronDown size={14} /></a></div>
      </footer>

      <a className="mobile-visit-bar" href="#visit"><MapPin size={16} /> Visit our shop <ArrowUpRight size={15} /></a>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setSelectedProduct(null)}>
            <motion.div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.24 }}>
              <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X size={20} /></button>
              <img src={image(selectedProduct.image, 1100)} alt={selectedProduct.name} />
              <div className="modal-copy"><span className="eyebrow"><span /> {selectedProduct.category}</span><h2 id="product-modal-title">{selectedProduct.name}</h2><p>{selectedProduct.description}</p><p className="modal-note">Drop by PARI DAIRY FARM to explore this and more in person.</p><a href="#visit" className="button button-dark" onClick={() => setSelectedProduct(null)}>Visit our shop <ArrowRight size={16} /></a></div>
            </motion.div>
          </motion.div>
        )}
        {lightbox && (
          <motion.div className="lightbox-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><X size={23} /></button>
            <motion.figure initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
              {lightbox.videoSrc ? (
                <video src={lightbox.videoSrc} controls autoPlay playsInline preload="none" poster={lightbox.poster || image(lightbox.image, 1200)} aria-label={lightbox.title} />
              ) : (
                <img src={image(lightbox.image, 1800)} alt={lightbox.title} />
              )}
              <figcaption><span>{lightbox.tag}</span><strong>{lightbox.title}</strong></figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
