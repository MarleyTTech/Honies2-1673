import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Clock, Instagram, Facebook, Star, ChevronDown, Menu, X, Sparkles, Award, Heart, Users, Leaf } from "lucide-react";

// ── Scroll Reveal Hook ──────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}

// ── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Services", "About", "Gallery", "Testimonials", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-500 ${
        scrolled ? "bg-white/90 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col leading-none">
          <span
            className="font-serif text-xl md:text-2xl tracking-wider"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: scrolled ? "#1A1A1A" : "white",
              transition: "color 0.3s ease",
            }}
          >
            Honies
          </span>
          <span
            className="text-xs tracking-[0.25em] uppercase"
            style={{
              fontFamily: "'Jost', sans-serif",
              color: scrolled ? "#D4517A" : "#F2A7BE",
              transition: "color 0.3s ease",
            }}
          >
            Essex
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-200"
              style={{
                fontFamily: "'Jost', sans-serif",
                color: scrolled ? "#1A1A1A" : "rgba(255,255,255,0.9)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4517A")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = scrolled ? "#1A1A1A" : "rgba(255,255,255,0.9)")
              }
            >
              {l}
            </a>
          ))}
          <a
            href="tel:01268583818"
            className="btn-gold text-xs"
            style={{ padding: "10px 24px" }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: scrolled ? "#1A1A1A" : "white" }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#F2D4D0] px-6 py-6">
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm tracking-[0.15em] uppercase font-medium text-[#1A1A1A] hover:text-[#D4517A] transition-colors"
                style={{ fontFamily: "'Jost', sans-serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
            <a href="tel:01268583818" className="btn-gold text-center">
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hero-woman.jpg"
          alt="Honies Essex Beauty Salon"
          className="w-full h-full object-cover object-top"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-xl">
          <p
            className="section-label text-[#F2A7BE] mb-4 animate-fade-in anim-delay-100"
          >
            ✦ Beauty · Tanning · Hair · Nails
          </p>
          <h1
            className="text-white text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 animate-fade-in-up anim-delay-200"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}
          >
            Essex's Destination for Beauty, Hair & Tanning
          </h1>
          <p
            className="text-white/80 text-base md:text-lg leading-relaxed mb-10 animate-fade-in-up anim-delay-400"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            From flawless spray tans and luxury nails to hair, beauty treatments and sunbeds,
            Honies Essex is your one-stop beauty destination.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in-up anim-delay-600">
            <a href="tel:01268583818" className="btn-gold">
              Book Your Appointment
            </a>
            <a href="tel:01268583818" className="btn-outline-white">
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown size={24} color="rgba(255,255,255,0.6)" />
      </div>

      {/* Trust badges */}
      <div className="absolute bottom-0 left-0 right-0 glass-card border-t-0 border-x-0 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-4 gap-4">
          {[
            { icon: <Award size={16} />, text: "Established Essex Salon" },
            { icon: <Sparkles size={16} />, text: "Professional Beauty Specialists" },
            { icon: <Leaf size={16} />, text: "Premium Products" },
            { icon: <Heart size={16} />, text: "Hundreds of Happy Clients" },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-3">
              <span style={{ color: "#D4517A" }}>{b.icon}</span>
              <span
                className="text-xs tracking-wide"
                style={{ fontFamily: "'Jost', sans-serif", color: "#1A1A1A" }}
              >
                {b.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Services ─────────────────────────────────────────────────────────────────
const services = [
  {
    title: "Sunbeds",
    desc: "Achieve a gorgeous, even golden tan in our state-of-the-art sunbed suites.",
    img: "/sunbed.jpg",
    tag: "Most Popular",
  },
  {
    title: "Spray Tanning",
    desc: "Flawless, streak-free spray tans applied by our expert technicians.",
    img: "/spraytan.jpg",
  },
  {
    title: "Luxury Nails",
    desc: "Gel, acrylic, manicures and pedicures — stunning nails every time.",
    img: "/nails.jpg",
  },
  {
    title: "Hair Services",
    desc: "Cuts, colours, blowouts and treatments by our talented hair team.",
    img: "/hair.jpg",
    tag: "Expert Team",
  },
  {
    title: "Facials",
    desc: "Rejuvenating facials tailored to your skin for a radiant, glowing complexion.",
    img: "/facial.jpg",
  },
  {
    title: "Brows & Lashes",
    desc: "Shape, define and enhance your brows and lashes to perfection.",
    img: "/brows.jpg",
  },
  {
    title: "Beauty Treatments",
    desc: "Waxing, threading, tinting and full beauty packages for every occasion.",
    img: "/glow.jpg",
  },
  {
    title: "Much More…",
    desc: "Explore our full menu of treatments — something for every client.",
    img: "/salon-interior.jpg",
    tag: "Book to Explore",
  },
];

function Services() {
  return (
    <section id="services" className="py-24 md:py-32" style={{ background: "var(--salon-white)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Our Treatments</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
          >
            Everything You Need,{" "}
            <em style={{ color: "#D4517A" }}>One Beautiful Space</em>
          </h2>
          <p
            className="text-[#8a7a75] max-w-xl mx-auto text-base"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            From tanning to transformations, we offer a full suite of premium beauty
            services to keep you looking and feeling your absolute best.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`service-card reveal bg-white shadow-sm`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={s.img}
                  alt={s.title}
                  className="service-img w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {s.tag && (
                  <span
                    className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-3 py-1"
                    style={{
                      background: "#D4517A",
                      color: "white",
                      fontFamily: "'Jost', sans-serif",
                    }}
                  >
                    {s.tag}
                  </span>
                )}
              </div>
              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-lg mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
                >
                  {s.title}
                </h3>
                <div
                  className="gold-divider-left mb-3"
                  style={{ margin: 0, marginBottom: "0.75rem" }}
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#8a7a75", fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                >
                  {s.desc}
                </p>
                <a
                  href="tel:01268583818"
                  className="inline-block mt-4 text-xs tracking-[0.2em] uppercase font-medium"
                  style={{ color: "#D4517A", fontFamily: "'Jost', sans-serif" }}
                >
                  Book Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 overflow-hidden"
      style={{ background: "var(--nude)" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative reveal-left">
          <div
            className="absolute -top-6 -left-6 w-full h-full border border-[#D4517A]/30"
            style={{ zIndex: 0 }}
          />
          <img
            src="/about-woman.jpg"
            alt="About Honies Essex"
            className="relative z-10 w-full h-[500px] object-cover object-top shadow-2xl"
          />
          {/* Floating glass badge */}
          <div
            className="absolute bottom-8 -right-6 glass-card px-6 py-5 shadow-xl z-20"
            style={{ minWidth: 160 }}
          >
            <p
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "#D4517A" }}
            >
              100%
            </p>
            <p
              className="text-xs tracking-[0.15em] uppercase mt-1"
              style={{ fontFamily: "'Jost', sans-serif", color: "#8a7a75" }}
            >
              Client Satisfaction
            </p>
          </div>
        </div>

        {/* Text */}
        <div className="reveal-right">
          <p className="section-label mb-5">Our Story</p>
          <div className="gold-divider-left mb-6" />
          <h2
            className="text-4xl md:text-5xl leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
          >
            Beauty Begins at{" "}
            <em style={{ color: "#D4517A" }}>Honies</em>
          </h2>
          <p
            className="text-base leading-relaxed mb-6"
            style={{ color: "#8a7a75", fontFamily: "'Jost', sans-serif", fontWeight: 300, lineHeight: 1.9 }}
          >
            Located in the heart of Essex, Honies Essex has become a go-to destination for
            clients looking for premium beauty, tanning, nail and hair services. Our
            experienced team is dedicated to helping every client look and feel their
            absolute best.
          </p>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "#8a7a75", fontFamily: "'Jost', sans-serif', fontWeight: 300", lineHeight: 1.9 }}
          >
            We believe every visit should feel like a luxury experience — from the moment
            you walk through our doors to the moment you leave glowing. That's the Honies
            promise.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[
              { num: "500+", label: "Happy Clients" },
              { num: "8+", label: "Treatments" },
              { num: "5★", label: "Rated Salon" },
            ].map((s) => (
              <div key={s.label}>
                <p
                  className="text-2xl font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#D4517A" }}
                >
                  {s.num}
                </p>
                <p
                  className="text-xs tracking-[0.1em] uppercase mt-1"
                  style={{ fontFamily: "'Jost', sans-serif", color: "#8a7a75" }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <a href="tel:01268583818" className="btn-gold">
            Book an Appointment
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Why Choose Us ─────────────────────────────────────────────────────────────
function WhyUs() {
  const reasons = [
    {
      icon: <Users size={28} />,
      title: "Friendly Expert Team",
      desc: "Our passionate specialists are trained to deliver salon-quality results every single time.",
    },
    {
      icon: <Sparkles size={28} />,
      title: "Premium Salon Experience",
      desc: "From the atmosphere to the products, we prioritise luxury at every touchpoint.",
    },
    {
      icon: <MapPin size={28} />,
      title: "Convenient Essex Location",
      desc: "Easily accessible in Pitsea, Basildon — your local luxury beauty destination.",
    },
    {
      icon: <Leaf size={28} />,
      title: "Wide Range of Treatments",
      desc: "Everything from sunbeds and spray tans to nails, hair, facials and more under one roof.",
    },
    {
      icon: <Heart size={28} />,
      title: "Exceptional Client Care",
      desc: "We go above and beyond to make sure every client leaves feeling beautiful and valued.",
    },
  ];

  return (
    <section
      className="py-24 md:py-32"
      style={{ background: "#1A1A1A" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="section-label text-[#F2A7BE] mb-4">Why Honies</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The Honies <em style={{ color: "#D4517A" }}>Difference</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="text-center reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ border: "1px solid rgba(212, 81, 122, 0.3)", color: "#D4517A" }}
              >
                {r.icon}
              </div>
              <h3
                className="text-lg text-white mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {r.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Sophie T.",
    location: "Basildon",
    text: "Absolutely love Honies Essex! The spray tan was flawless and the girls are so lovely. Will never go anywhere else.",
    service: "Spray Tan",
  },
  {
    name: "Lauren M.",
    location: "Pitsea",
    text: "Best nail salon in Essex! My gel nails lasted 4 weeks and looked stunning. The salon itself is gorgeous too.",
    service: "Luxury Nails",
  },
  {
    name: "Chloe R.",
    location: "Southend",
    text: "Had the most amazing facial — my skin hasn't looked this good in years! Highly professional and relaxing experience.",
    service: "Facial",
  },
  {
    name: "Emma W.",
    location: "Billericay",
    text: "The sunbeds here are incredible quality. Always come out with the perfect tan. Lovely staff and such a beautiful salon.",
    service: "Sunbed",
  },
  {
    name: "Jade K.",
    location: "Rayleigh",
    text: "Hair transformation is an understatement! Absolutely in love with my colour. The team really listened to what I wanted.",
    service: "Hair Colour",
  },
  {
    name: "Amy F.",
    location: "Basildon",
    text: "My brows have never looked better! The lamination is so natural and perfectly shaped. Booking again immediately!",
    service: "Brow Lamination",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-32"
      style={{ background: "var(--nude)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Client Love</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
          >
            What Our Clients <em style={{ color: "#D4517A" }}>Say</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="testimonial-card reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array(5).fill(0).map((_, j) => (
                  <Star key={j} size={14} fill="#D4517A" stroke="none" />
                ))}
              </div>
              {/* Quote */}
              <p
                className="text-sm leading-relaxed mb-6 italic"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1rem",
                  color: "#4a3a35",
                  lineHeight: 1.8,
                }}
              >
                "{t.text}"
              </p>
              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="text-sm font-medium"
                    style={{ fontFamily: "'Jost', sans-serif", color: "#1A1A1A" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "#8a7a75", fontFamily: "'Jost', sans-serif" }}
                  >
                    {t.location}
                  </p>
                </div>
                <span
                  className="text-xs tracking-[0.1em] uppercase px-3 py-1"
                  style={{
                    background: "var(--blush)",
                    color: "#D4517A",
                    fontFamily: "'Jost', sans-serif",
                  }}
                >
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const galleryImages = [
    { src: "/gallery1.jpg", label: "Spray Tan" },
    { src: "/nails.jpg", label: "Nails" },
    { src: "/gallery3.jpg", label: "Hair" },
    { src: "/gallery4.jpg", label: "Facials" },
    { src: "/gallery5.jpg", label: "Glow" },
    { src: "/gallery6.jpg", label: "Nails" },
    { src: "/salon-interior.jpg", label: "Salon" },
    { src: "/hair.jpg", label: "Hair" },
    { src: "/brows.jpg", label: "Brows" },
  ];

  return (
    <section
      id="gallery"
      className="py-24 md:py-32"
      style={{ background: "var(--salon-white)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Our Work</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
          >
            Beauty in Every <em style={{ color: "#D4517A" }}>Detail</em>
          </h2>
          <p
            className="text-[#8a7a75] mt-4 max-w-md mx-auto text-sm"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            Nails, spray tans, hair transformations, beauty treatments — and a salon
            space you'll fall in love with.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-3 gap-3 reveal">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden mb-3 group cursor-pointer"
              style={{ breakInside: "avoid" }}
            >
              <img
                src={img.src}
                alt={img.label}
                className="insta-img w-full h-auto block"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-400 flex items-end p-4">
                <span
                  className="text-white text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Instagram / Social ───────────────────────────────────────────────────────
function Instagram_() {
  const instaImages = [
    "/nails.jpg",
    "/spraytan.jpg",
    "/brows.jpg",
    "/facial.jpg",
    "/hair.jpg",
    "/glow.jpg",
  ];

  return (
    <section
      style={{ background: "#1A1A1A" }}
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <p className="section-label text-[#F2A7BE] mb-4">Follow the Journey</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Tag Us & <em style={{ color: "#D4517A" }}>Get Featured</em>
          </h2>
          <p
            className="text-white/50 text-sm"
            style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
          >
            Follow us on Instagram and Facebook for daily inspo, offers and salon updates.
          </p>
          <div className="flex items-center justify-center gap-6 mt-6">
            <a
              href="https://instagram.com/honies_essex"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:text-[#D4517A] transition-colors"
              style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Jost', sans-serif" }}
            >
              <Instagram size={18} />
              @Honies_essex
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:text-[#D4517A] transition-colors"
              style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Jost', sans-serif" }}
            >
              <Facebook size={18} />
              Honies Essex
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 reveal">
          {instaImages.map((src, i) => (
            <a
              key={i}
              href="https://instagram.com/honies_essex"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden aspect-square group"
            >
              <img
                src={src}
                alt={`Instagram post ${i + 1}`}
                className="insta-img w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#D4517A]/0 group-hover:bg-[#D4517A]/20 transition-all duration-300 flex items-center justify-center">
                <Instagram size={20} color="white" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-makeup.jpg"
          alt="Ready to Glow"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.75)" }} />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center reveal">
        <p className="section-label text-[#F2A7BE] mb-4">Ready?</p>
        <div className="gold-divider mb-6" />
        <h2
          className="text-4xl md:text-6xl text-white mb-5"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ready to <em style={{ color: "#D4517A" }}>Glow?</em>
        </h2>
        <p
          className="text-white/70 text-base md:text-lg mb-10 max-w-lg mx-auto"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >
          Book your next appointment and experience the Honies Essex difference.
        </p>
        <a href="tel:01268583818" className="btn-gold text-sm">
          Book Today
        </a>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const hours = [
    { day: "Monday", time: "9am – 9pm" },
    { day: "Tuesday", time: "Closed" },
    { day: "Wednesday", time: "9am – 7pm" },
    { day: "Thursday", time: "9am – 9pm" },
    { day: "Friday", time: "9am – 7pm" },
    { day: "Saturday", time: "9am – 5pm" },
    { day: "Sunday", time: "Closed" },
  ];

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-32"
      style={{ background: "var(--nude)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Find Us</p>
          <div className="gold-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
          >
            Get in <em style={{ color: "#D4517A" }}>Touch</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Info */}
          <div className="reveal-left space-y-10">
            {/* Address */}
            <div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ border: "1px solid var(--champagne)", color: "#D4517A" }}
                >
                  <MapPin size={16} />
                </div>
                <div>
                  <p
                    className="text-xs tracking-[0.2em] uppercase mb-2"
                    style={{ color: "#D4517A", fontFamily: "'Jost', sans-serif" }}
                  >
                    Address
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#4a3a35", fontFamily: "'Jost', sans-serif" }}
                  >
                    Ribblesdale, High Rd, Pitsea
                    <br />
                    Basildon SS13 3BB
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ border: "1px solid var(--champagne)", color: "#D4517A" }}
                >
                  <Phone size={16} />
                </div>
                <div>
                  <p
                    className="text-xs tracking-[0.2em] uppercase mb-2"
                    style={{ color: "#D4517A", fontFamily: "'Jost', sans-serif" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:01268583818"
                    className="text-sm hover:text-[#D4517A] transition-colors"
                    style={{ color: "#4a3a35", fontFamily: "'Jost', sans-serif" }}
                  >
                    01268 583818
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ border: "1px solid var(--champagne)", color: "#D4517A" }}
                >
                  <Clock size={16} />
                </div>
                <div className="flex-1">
                  <p
                    className="text-xs tracking-[0.2em] uppercase mb-3"
                    style={{ color: "#D4517A", fontFamily: "'Jost', sans-serif" }}
                  >
                    Opening Hours
                  </p>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div
                        key={h.day}
                        className={`flex justify-between text-sm py-1 border-b ${
                          h.day === today ? "font-medium" : ""
                        }`}
                        style={{
                          borderColor: "var(--blush)",
                          fontFamily: "'Jost', sans-serif",
                          color: h.day === today ? "#1A1A1A" : "#8a7a75",
                        }}
                      >
                        <span>{h.day}</span>
                        <span
                          style={{
                            color: h.time === "Closed" ? "#D4856A" : h.day === today ? "#D4517A" : "#8a7a75",
                          }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com/honies_essex"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ border: "1px solid var(--blush-deep)", color: "#D4517A" }}
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ border: "1px solid var(--blush-deep)", color: "#D4517A" }}
              >
                <Facebook size={16} />
              </a>
            </div>

            {/* Book CTA */}
            <a href="tel:01268583818" className="btn-gold inline-flex items-center gap-3">
              <Phone size={14} />
              Call to Book: 01268 583818
            </a>
          </div>

          {/* Form + Map */}
          <div className="reveal-right space-y-8">
            {/* Google Map */}
            <div className="map-container h-56">
              <iframe
                title="Honies Essex Location"
                src="https://maps.google.com/maps?q=Ribblesdale+High+Rd+Pitsea+Basildon+SS13+3BB&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(30%) contrast(1.1)" }}
                loading="lazy"
                allowFullScreen
              />
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 shadow-sm">
              <h3
                className="text-xl mb-6"
                style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}
              >
                Send a Message
              </h3>
              {sent ? (
                <div className="text-center py-10">
                  <p className="text-[#D4517A] text-2xl mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Thank you!
                  </p>
                  <p className="text-sm text-[#8a7a75]" style={{ fontFamily: "'Jost', sans-serif" }}>
                    We'll be in touch very soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input
                      className="form-input"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <input
                      className="form-input"
                      placeholder="Email Address"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <input
                      className="form-input"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <textarea
                      className="form-input resize-none"
                      placeholder="Your Message or Treatment Enquiry"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-gold w-full text-center">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#111111", color: "rgba(255,255,255,0.5)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <p
                className="text-2xl text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Honies Essex
              </p>
              <div
                className="mt-2 mb-4"
                style={{ width: 40, height: 1, background: "var(--champagne)" }}
              />
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
              >
                Your one-stop luxury beauty destination in the heart of Basildon, Essex.
              </p>
            </div>
            <div className="flex gap-3 mt-6">
              <a href="https://instagram.com/honies_essex" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-[#D4517A] hover:text-[#D4517A] transition-all">
                <Instagram size={15} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-[#D4517A] hover:text-[#D4517A] transition-all">
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase mb-5"
               style={{ fontFamily: "'Jost', sans-serif" }}>
              Services
            </p>
            {["Sunbeds", "Spray Tanning", "Luxury Nails", "Hair Services", "Facials", "Brows & Lashes", "Beauty Treatments"].map((s) => (
              <p key={s} className="text-sm mb-2 hover:text-[#D4517A] cursor-pointer transition-colors"
                 style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
                {s}
              </p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase mb-5"
               style={{ fontFamily: "'Jost', sans-serif" }}>
              Contact
            </p>
            <div className="space-y-3 text-sm" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              <p>Ribblesdale, High Rd<br />Pitsea, Basildon SS13 3BB</p>
              <a href="tel:01268583818" className="block hover:text-[#D4517A] transition-colors">
                01268 583818
              </a>
              <p className="text-xs text-white/30">@Honies_essex</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="text-white text-xs tracking-[0.2em] uppercase mb-5"
               style={{ fontFamily: "'Jost', sans-serif" }}>
              Hours
            </p>
            <div className="space-y-2 text-sm" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              {[
                ["Mon", "9am–9pm"],
                ["Tue", "Closed"],
                ["Wed", "9am–7pm"],
                ["Thu", "9am–9pm"],
                ["Fri", "9am–7pm"],
                ["Sat", "9am–5pm"],
                ["Sun", "Closed"],
              ].map(([d, t]) => (
                <div key={d} className="flex justify-between">
                  <span>{d}</span>
                  <span style={{ color: t === "Closed" ? "#D4856A" : "rgba(255,255,255,0.5)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)", fontFamily: "'Jost', sans-serif" }}
        >
          <p>© {new Date().getFullYear()} Honies Essex. All rights reserved.</p>
          <p className="text-white/20">
            Beauty Salon Essex · Spray Tanning Basildon · Nail Salon Essex · Sunbeds Basildon
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function Index() {
  useScrollReveal();

  return (
    <div style={{ fontFamily: "'Jost', sans-serif" }}>
      {/* SEO meta */}
      <title>Honies Essex | Beauty Salon, Spray Tanning, Nails & Hair in Basildon</title>

      <Nav />
      <Hero />
      <Services />
      <About />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <Instagram_ />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
}
