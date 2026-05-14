import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ArrowRight, 
  ShoppingBag,
  Award,
  Users,
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import React, { useState, useEffect, Suspense } from "react";
import { BRANDS, PRINTED_SHIRTS } from "./constants";
import { ThreeScene } from "./components/ThreeScene";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Brands", href: "#brands" },
    { name: "Collections", href: "#collections" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-brand-cream/80 backdrop-blur-md py-4 border-b border-brand-onyx/10" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center text-brand-onyx">
        <div className="flex-1 hidden lg:flex items-center gap-8 font-sans text-[0.6rem] font-bold uppercase tracking-[3px]">
          {navLinks.slice(0, 2).map((link) => (
            <a key={link.name} href={link.href} className="hover:text-brand-gold transition-colors">{link.name}</a>
          ))}
        </div>

        <a href="#home" className="text-xl lg:text-3xl font-serif text-center font-medium tracking-[0.2em] uppercase flex flex-col items-center">
          Sri Sai <span className="text-[0.6rem] font-sans tracking-[0.4em] font-bold text-brand-gold mt-1">Textiles</span>
        </a>

        <div className="flex-1 flex justify-end items-center gap-8">
          <div className="hidden lg:flex items-center gap-8 font-sans text-[0.6rem] font-bold uppercase tracking-[3px]">
            {navLinks.slice(2).map((link) => (
              <a key={link.name} href={link.href} className="hover:text-brand-gold transition-colors">{link.name}</a>
            ))}
          </div>
          
          <button 
            className="lg:hidden text-brand-onyx"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-brand-cream border-b border-brand-onyx/10 py-12 px-6 flex flex-col items-center gap-6 font-sans uppercase tracking-[4px] text-[0.7rem] text-brand-onyx"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-brand-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotateX = useTransform(scrollY, [0, 500], [0, 15]);

  return (
    <section id="home" className="min-h-screen pt-[120px] pb-24 flex flex-col items-center justify-center relative overflow-hidden bg-brand-cream px-6 perspective-[2000px] dot-pattern">
      <div className="absolute top-0 left-0 w-px h-full bg-brand-onyx/5 lg:left-12" />
      <div className="absolute top-0 right-0 w-px h-full bg-brand-onyx/5 lg:right-12" />
      
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 -left-20 w-96 h-96 border border-brand-gold/10 rounded-full blur-2xl -z-10" 
      />

      <div className="text-center max-w-5xl z-10 transform-gpu">
        <motion.div
          style={{ rotateX }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="mb-12 relative inline-block transform-gpu"
        >
          <div className="w-56 h-80 lg:w-72 lg:h-96 mx-auto overflow-hidden oval-mask border-2 border-brand-gold/20 p-2 shadow-2xl">
            <motion.img 
              style={{ y: y2 }}
              src="/src/assets/images/regenerated_image_1778655006169.png"
              alt="Premium Textiles"
              className="w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-6 -right-6 lg:-right-12 vertical-text text-[0.6rem] font-sans font-bold uppercase tracking-[4px] text-brand-gold">
            Est. 1980 — 45 Years of Heritage
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-brand-gold font-sans uppercase tracking-[6px] text-[0.6rem] font-bold mb-6">Authentic Excellence</h2>
          <h1 className="text-brand-onyx font-serif text-6xl md:text-8xl lg:text-9xl leading-[1.05] mb-12 uppercase italic font-light tracking-tight">
            Elegance <span className="font-normal not-italic tracking-tighter">Every</span> <br />
            <span className="relative">Thread</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-12">
            <a 
              href="#collections" 
              className="font-sans text-[0.6rem] font-bold uppercase tracking-[4px] text-brand-onyx hover:text-brand-gold transition-all group flex items-center gap-4"
            >
              The Collections <div className="w-12 h-px bg-brand-gold group-hover:w-16 transition-all" />
            </a>
            <div className="hidden md:block w-px h-12 bg-brand-gold/30" />
            <a 
              href="#contact" 
              className="font-sans text-[0.6rem] font-bold uppercase tracking-[4px] text-brand-onyx hover:text-brand-gold transition-all group flex items-center gap-4"
            >
              <div className="w-12 h-px bg-brand-gold group-hover:w-16 transition-all" /> Visit Showroom
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-brand-onyx/20 text-[0.6rem] font-sans font-bold uppercase tracking-[4px]">
        Scroll to Explore
      </div>
    </section>
  );
};

const Brands = () => {
  return (
    <section id="brands" className="bg-brand-cream border-y border-brand-onyx/10 overflow-hidden relative dot-pattern">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-12 lg:p-24 md:border-r border-brand-onyx/10 lg:perspective-[2000px]">
            <span className="text-[0.6rem] font-sans uppercase tracking-[6px] text-brand-gold font-bold block mb-4">The Selection</span>
            <h2 className="text-brand-onyx font-serif text-5xl lg:text-7xl mb-12 uppercase italic font-light tracking-tighter">The Curated <span className="not-italic font-normal">Gallery</span></h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {BRANDS.map((brand, index) => (
                <motion.div 
                  key={brand.name} 
                  initial={{ opacity: 0, rotateY: 30, x: -20 }}
                  whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.8 }}
                  whileHover={{ translateZ: 50, rotateY: -10 }}
                  className="group cursor-default transform-gpu"
                >
                  <motion.div 
                    whileHover={{ 
                      scale: 1.1, 
                      rotateZ: 2,
                      boxShadow: [
                        "0px 0px 0px rgba(212, 175, 55, 0)",
                        "0px 0px 20px rgba(212, 175, 55, 0.4)",
                        "0px 0px 0px rgba(212, 175, 55, 0)"
                      ]
                    }}
                    transition={{
                      boxShadow: {
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      scale: { duration: 0.3 },
                      rotateZ: { duration: 0.3 }
                    }}
                    className="w-14 h-14 mb-4 overflow-hidden border border-brand-gold/20 shadow-sm relative transform-gpu bg-brand-cream"
                  >
                    <img 
                      src={brand.image} 
                      alt={`${brand.name} Signature`} 
                      className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 border border-brand-gold/5 group-hover:border-brand-gold/20 pointer-events-none transition-colors" />
                  </motion.div>
                  <div className="text-brand-onyx font-serif text-xl border-b border-brand-onyx/10 pb-2 mb-2 group-hover:border-brand-gold transition-colors inline-block">{brand.name}</div>
                  <div className="text-[0.65rem] font-sans text-brand-onyx/60 leading-relaxed italic group-hover:text-brand-onyx transition-colors">
                    {brand.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="p-12 lg:p-24 bg-brand-cream/30 flex flex-col justify-center relative">
            <motion.div 
              className="absolute -right-24 top-1/4 w-64 h-64 border border-brand-gold/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            <h3 className="font-serif text-2xl lg:text-4xl text-brand-onyx mb-8 leading-snug relative z-10">Managed with a commitment to quality by <span className="text-brand-gold italic">Karumuri Vijaya Venkata Narasimharao</span></h3>
            <p className="text-brand-onyx/60 font-serif text-lg leading-relaxed mb-12 relative z-10">Providing the Vastralatha market with international textile excellence since 1980.</p>
            <div className="flex items-center gap-6 relative z-10">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.8 }}
                className="w-16 h-16 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold font-serif italic text-xl shadow-lg shadow-brand-gold/5"
              >
                Sai
              </motion.div>
              <div className="text-[0.6rem] font-sans font-bold uppercase tracking-[3px] text-brand-onyx">Sri Sai Textiles <br /> <span className="text-brand-gold/60">Quality Approved</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Collections = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % PRINTED_SHIRTS.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + PRINTED_SHIRTS.length) % PRINTED_SHIRTS.length);
    }
  };

  return (
    <section id="collections" className="py-32 bg-brand-cream overflow-hidden lg:perspective-[2000px] dot-pattern relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <span className="text-brand-gold font-sans text-[0.6rem] uppercase tracking-[4px] font-bold block mb-4 italic">Seasonal Edit</span>
            <h2 className="text-brand-onyx font-serif text-6xl md:text-8xl font-light uppercase tracking-tighter italic">The <span className="not-italic font-normal">Cotton</span> Store</h2>
          </div>
          <div className="text-right max-w-xs">
            <p className="text-brand-onyx/60 font-serif text-base leading-relaxed italic mb-4">Handpicked shirting fabrics with contemporary prints.</p>
            <div className="h-px w-full bg-brand-onyx/10" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
          {PRINTED_SHIRTS.map((shirt, index) => (
            <motion.div
              key={shirt.id}
              initial={{ opacity: 0, y: 30, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: index % 2 === 0 ? 10 : -10,
                translateZ: 50
              }}
              className="group cursor-pointer transform-gpu"
              onClick={() => openLightbox(index)}
            >
              <div className="relative mb-8 overflow-hidden oval-mask aspect-[3/4] border-2 border-transparent group-hover:border-brand-gold transition-colors p-2 shadow-sm group-hover:shadow-2xl">
                <img 
                  src={shirt.image} 
                  alt={shirt.name} 
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-onyx/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                    <ShoppingBag size={20} className="text-brand-maroon" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center">
                <h3 className="font-serif text-xl text-brand-onyx mb-2 uppercase italic tracking-tight">{shirt.name}</h3>
                <div className="w-8 h-px bg-brand-gold/30 mb-2" />
                <div className="text-brand-onyx font-sans text-[0.6rem] font-bold uppercase tracking-[3px]">{shirt.price}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Carousel Feature */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-onyx/95 backdrop-blur-lg flex items-center justify-center p-4 lg:p-12"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-10 right-10 text-brand-gold hover:text-white transition-colors"
              onClick={closeLightbox}
            >
              <X size={40} strokeWidth={1} />
            </button>

            <button 
              className="absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 text-brand-gold hover:text-white transition-all transform hover:scale-110"
              onClick={prevImage}
            >
              <ChevronLeft size={60} strokeWidth={1} />
            </button>

            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -20 }}
              transition={{ duration: 0.5 }}
              className="relative max-w-4xl w-full h-full flex flex-col items-center justify-center pointer-events-none"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-[70vh] relative mb-12 flex items-center justify-center">
                <img 
                  src={PRINTED_SHIRTS[selectedImageIndex].image} 
                  alt={PRINTED_SHIRTS[selectedImageIndex].name} 
                  className="max-w-full max-h-full object-contain shadow-2xl border border-brand-gold/20 p-2 pointer-events-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="text-center pointer-events-auto">
                <span className="text-brand-gold font-sans text-[0.6rem] uppercase tracking-[6px] font-bold block mb-4 italic">Item {selectedImageIndex + 1} of {PRINTED_SHIRTS.length}</span>
                <h3 className="text-brand-cream font-serif text-4xl lg:text-5xl mb-4 italic uppercase tracking-tighter">{PRINTED_SHIRTS[selectedImageIndex].name}</h3>
                <div className="flex items-center justify-center gap-6">
                  <div className="h-px w-12 bg-brand-gold/30" />
                  <div className="text-brand-gold font-sans text-lg uppercase tracking-[4px] font-bold">{PRINTED_SHIRTS[selectedImageIndex].price}</div>
                  <div className="h-px w-12 bg-brand-gold/30" />
                </div>
              </div>
            </motion.div>

            <button 
              className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 text-brand-gold hover:text-white transition-all transform hover:scale-110"
              onClick={nextImage}
            >
              <ChevronRight size={60} strokeWidth={1} />
            </button>

            <div className="absolute bottom-10 left-10 text-brand-gold font-sans text-[0.6rem] tracking-[6px] [writing-mode:vertical-rl] uppercase font-bold opacity-30 select-none">
              Premium Textiles — Established 1980
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const AboutUs = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.6, 0.9], [0, -100]);
  const rotateY = useTransform(scrollYProgress, [0.6, 0.9], [15, 0]);

  return (
    <section id="about" className="py-24 bg-brand-cream overflow-hidden relative perspective-[2000px] dot-pattern">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 relative transform-gpu">
            <motion.div
              style={{ rotateY }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative z-10 transform-gpu"
            >
              <div className="w-full h-[500px] lg:h-[700px] overflow-hidden oval-mask border-[12px] border-brand-cream shadow-2xl relative">
                <motion.img 
                  style={{ y }}
                  src="https://images.unsplash.com/photo-1558227691-41ea78d1f631?auto=format&fit=crop&q=80&w=800" 
                  alt="Quality Fabric" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-onyx/5 group-hover:bg-transparent transition-all" />
              </div>
            </motion.div>
            
            <motion.div 
              style={{ translateZ: 100 }}
              className="absolute -bottom-12 -right-12 z-20 transform-gpu"
            >
              <div className="w-40 h-40 rounded-full bg-brand-maroon border border-brand-gold flex flex-col items-center justify-center text-center p-4 shadow-xl">
                <ShieldCheck size={32} className="text-brand-gold mb-1" />
                <div className="text-white font-serif text-lg leading-none">100%</div>
                <div className="text-brand-gold font-sans text-[0.5rem] font-bold uppercase tracking-widest mt-1">Authentic</div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 text-left">
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "10px" }}
              whileInView={{ opacity: 1, letterSpacing: "6px" }}
              className="text-brand-gold font-sans text-[0.6rem] font-bold uppercase tracking-[6px] mb-6 block"
            >
              Our Heritage
            </motion.span>
            <h2 className="text-brand-onyx font-serif text-5xl lg:text-7xl mb-8 uppercase italic font-light tracking-tighter leading-none">
              Crafting <span className="not-italic font-normal">Excellence</span>
            </h2>
            <div className="space-y-6 text-brand-onyx/70 font-serif text-lg leading-relaxed mb-12">
              <p>Founded and led by <span className="text-brand-onyx font-bold uppercase">Karumuri Vijaya Venkata Narasimharao</span>, Sri Sai Textiles has been a cornerstone of premium fashion in Vijayawada for over four decades.</p>
              <p className="italic">"We provide a 100% authenticity guarantee on every thread of fabric we sell. Our legacy is built on the trust of local families and the unmatched quality of international textile giants."</p>
            </div>

            <div className="grid grid-cols-2 gap-12 border-t border-brand-onyx/10 pt-12">
              <div>
                <div className="text-brand-onyx font-serif text-3xl font-light mb-1 italic">10K+</div>
                <div className="text-brand-gold font-sans text-[0.55rem] font-bold uppercase tracking-widest">Global Clients</div>
              </div>
              <div>
                <div className="text-brand-onyx font-serif text-3xl font-light mb-1 italic">EST.</div>
                <div className="text-brand-gold font-sans text-[0.55rem] font-bold uppercase tracking-widest">Since 1980</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setStatusMessage(data.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <footer className="bg-brand-cream pt-24 dot-pattern relative">
      <div id="contact" className="container mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="order-2 lg:order-1 sticky top-32">
            <h2 className="text-brand-onyx font-serif text-5xl lg:text-7xl mb-12 uppercase italic font-light tracking-tighter">Visit Our <span className="not-italic font-normal">Vault</span></h2>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-px h-16 bg-brand-gold group-hover:h-20 transition-all" />
                <div>
                  <span className="text-brand-gold font-sans text-[0.5rem] font-bold uppercase tracking-widest block mb-1">Phone</span>
                  <p className="text-brand-onyx font-serif text-2xl">+91 93945 74477</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-px h-16 bg-brand-gold group-hover:h-20 transition-all" />
                <div>
                  <span className="text-brand-gold font-sans text-[0.5rem] font-bold uppercase tracking-widest block mb-1">Location</span>
                  <p className="text-brand-onyx font-serif text-2xl leading-snug">
                    Shop 101, Vastralatha,<br />One Town, Vijayawada.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-8 pt-6">
                {["IG", "FB", "TW"].map(s => (
                  <a key={s} href="#" className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-onyx font-sans text-[0.6rem] font-bold hover:bg-brand-gold hover:text-white transition-all">{s}</a>
                ))}
              </div>
            </div>

            <div className="mt-16 relative h-[300px] w-full overflow-hidden oval-mask border-2 border-brand-onyx/5">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.291776510304!2d80.61219607514532!3d16.511364984232386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35efb96ee37785%3A0xb3558b85523a54b3!2sVastralatha%20Complex!5e0!3m2!1sen!2sin!4v1713690800000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="order-1 lg:order-2 bg-brand-cream/50 backdrop-blur-sm p-12 border border-brand-onyx/5 shadow-2xl relative">
            <span className="text-brand-gold font-sans text-[0.6rem] font-bold uppercase tracking-[6px] mb-8 block font-black">Inquiry</span>
            <h2 className="text-brand-onyx font-serif text-4xl mb-12 italic uppercase tracking-tighter">Direct <span className="not-italic font-normal">Contact</span></h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group relative">
                <input 
                  type="text" 
                  required
                  placeholder="Full Name"
                  className="w-full bg-transparent border-b border-brand-onyx/20 py-4 focus:border-brand-gold outline-none font-serif text-xl placeholder:text-brand-onyx/20 transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-brand-gold group-focus-within:w-full transition-all duration-500" />
              </div>
              
              <div className="group relative">
                <input 
                  type="email" 
                  required
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-brand-onyx/20 py-4 focus:border-brand-gold outline-none font-serif text-xl placeholder:text-brand-onyx/20 transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-brand-gold group-focus-within:w-full transition-all duration-500" />
              </div>

              <div className="group relative">
                <textarea 
                  required
                  rows={4}
                  placeholder="Your Message"
                  className="w-full bg-transparent border-b border-brand-onyx/20 py-4 focus:border-brand-gold outline-none font-serif text-xl placeholder:text-brand-onyx/20 transition-colors resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-brand-gold group-focus-within:w-full transition-all duration-500" />
              </div>

              <button 
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-brand-onyx text-brand-cream py-6 font-sans text-[0.7rem] font-bold uppercase tracking-[4px] hover:bg-brand-gold transition-colors flex items-center justify-center gap-4 group disabled:opacity-50"
              >
                {status === "loading" ? "Sending..." : "Send Inquiry"}
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>

              {status !== "idle" && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-center font-sans text-[0.65rem] font-bold uppercase tracking-[2px] ${status === "success" ? "text-green-600" : "text-red-600"}`}
                >
                  {statusMessage}
                </motion.p>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-onyx/10 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[0.55rem] font-sans font-bold uppercase tracking-[4px] text-brand-onyx/40">
          <div>© 2025 Sri Sai Textiles. Established 1980.</div>
          <div className="text-brand-gold font-serif italic text-lg capitalize tracking-normal">Premium textile selection</div>
          <div className="text-right">Managed by Karumuri Vijaya Venkata Narasimharao <br /> 45 Years of Excellence</div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-brand-gold selection:text-white font-serif tracking-tight bg-brand-cream dot-pattern min-h-screen relative overflow-x-hidden">
      <Suspense fallback={null}>
        <ThreeScene />
      </Suspense>
      {/* 3D Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-10"
            initial={{ 
              x: Math.random() * 100 + "vw", 
              y: Math.random() * 100 + "vh" 
            }}
            animate={{
              y: [null, Math.random() * -100 + "vh"],
              x: [null, (Math.random() - 0.5) * 20 + "vw"], // Slow horizontal drift
              rotate: [0, 360],
              opacity: [0.1, 0.4, 0.1],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Brands />
        <Collections />
        <AboutUs />
        <Contact />
      </div>
    </div>
  );
}

