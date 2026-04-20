import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  MessageCircle, 
  Glasses, 
  Eye, 
  Menu,
  X,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

const BRANDS = [
  'Ray-Ban', 'Vogue', 'Gucci', 'Prada', 'Oakley', 
  'Versace', 'Burberry', 'Tom Ford', 'Carrera', 'Armani Exchange'
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-gold-500/30 selection:text-brand-900">
      
      {/* Navigation */}
      <header 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <a href="#" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-brand-900 transition-colors">
              <Glasses size={24} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-semibold tracking-wide text-xl leading-none ${isScrolled ? 'text-brand-900' : 'text-white'}`}>
                Surjit Opticians
              </span>
              <span className={`text-[10px] tracking-widest uppercase mt-1 ${isScrolled ? 'text-brand-500' : 'text-white/80'}`}>
                Est. 1952
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'Brands', 'Our Legacy', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-gold-500 ${
                  isScrolled ? 'text-brand-700' : 'text-white/90'
                }`}
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-gold-500 text-brand-900 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:bg-gold-600 transition-colors shadow-sm"
            >
              Visit Store
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden p-2 -mr-2 ${isScrolled ? 'text-brand-900' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 border-t border-stone-100">
            {['Services', 'Brands', 'Our Legacy', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-brand-800 text-lg font-medium py-2 border-b border-stone-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Eyeglasses Store" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-6 block">
              Jalandhar's Premier Eyewear Destination
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight max-w-5xl mx-auto">
              Vision with <span className="italic text-gold-500">Elegance</span>
            </h1>
            <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Curating the world's finest eyewear and providing exceptional eye care services since 1952. Experience the perfect blend of luxury and precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#services"
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-900 rounded-full font-semibold tracking-wide hover:bg-stone-100 transition-colors flex items-center justify-center gap-2"
              >
                Explore Services <ChevronRight size={18} />
              </a>
              <a 
                href="https://wa.me/910000000000" // Replace with actual WhatsApp number
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-semibold tracking-wide hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} /> Contact on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-900 mb-4">Exceptional Eye Care</h2>
            <p className="text-stone-500 text-lg">Comprehensive optical services tailored to your unique visual needs and lifestyle.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Eye size={32} />,
                title: "Comprehensive Eye Testing",
                description: "State-of-the-art diagnostic equipment to evaluate your vision and eye health with precision.",
                img: "https://images.unsplash.com/photo-1579208575657-c595d050dceb?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: <Glasses size={32} />,
                title: "Prescription Glasses",
                description: "Customized lenses and a curated selection of frames to perfectly match your visual profile.",
                img: "https://images.unsplash.com/photo-1509114674983-dbb2149e917d?auto=format&fit=crop&q=80&w=800"
              },
              {
                icon: <ShieldCheck size={32} />,
                title: "Premium Sunglasses",
                description: "Designer collections offering ultimate UV protection without compromising on renowned style.",
                img: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800"
              }
            ].map((service, index) => (
              <motion.div key={index} variants={fadeIn} className="group cursor-pointer">
                <div className="relative h-64 mb-6 overflow-hidden rounded-2xl">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm shadow-sm rounded-full flex items-center justify-center text-brand-900">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-serif font-semibold text-brand-900 mb-3">{service.title}</h3>
                <p className="text-stone-500 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Legacy Section */}
      <section id="our-legacy" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
                Since 1952
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-900 mb-6 drop-shadow-sm">
                A Legacy of Vision in Jalandhar
              </h2>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Founded by visionary <strong className="text-brand-900 font-semibold">Surjit Singh</strong> over seven decades ago, Surjit Opticians has remained a cornerstone of eye care and premium eyewear in Jalandhar.
                </p>
                <p>
                  What started as a singular commitment to providing the community with accurate vision correction has blossomed into an authorized destination for the world's most prestigious luxury optical brands. 
                </p>
                <p>
                  Our enduring success is built entirely on trust, personalized care, and an uncompromising standard of optical precision that spans generations of families.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1589642380614-4a8c2047b483?auto=format&fit=crop&q=80&w=1000" 
                  alt="Vintage Glasses Craftsmanship" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -inset-4 border border-gold-500/30 rounded-[2rem] z-0 hidden md:block"></div>
              <div className="absolute -bottom-8 -left-8 bg-brand-900 text-gold-500 p-8 rounded-2xl shadow-xl z-20">
                <div className="text-5xl font-serif mb-2">70+</div>
                <div className="text-sm tracking-wider uppercase">Years of Trust</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section id="brands" className="py-24 bg-brand-900 text-white overflow-hidden">
        <div className="text-center max-w-3xl mx-auto mb-16 px-6">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Authorized Retailer
          </span>
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Curated Luxury Brands</h2>
          <p className="text-stone-400">Discover exclusive collections from the world's most renowned fashion houses and eyewear designers.</p>
        </div>

        <div className="relative flex overflow-hidden py-10 opacity-80 shrink-0 border-y border-white/10">
          <div className="animate-marquee flex whitespace-nowrap items-center shrink-0 w-max">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <div key={i} className="flex items-center px-8 md:px-16 shrink-0">
                <span className="text-3xl md:text-5xl font-serif font-light tracking-wide text-white/90 hover:text-white transition-colors cursor-default">
                  {brand}
                </span>
                <span className="text-gold-500 mx-8 md:mx-16 opacity-50">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-brand-900 mb-8">Visit Us</h2>
              <p className="text-stone-500 text-lg mb-12">
                Come in for an expert eye test or to explore our latest collections. We are here to help you find your perfect frame.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0 text-brand-900">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-brand-900 mb-2">Location</h4>
                    <p className="text-stone-600 leading-relaxed mb-4 max-w-sm">
                      Jalandhar, Punjab, India.<br/>
                      <span className="text-sm text-stone-500">Find our exact location using the map.</span>
                    </p>
                    <a 
                      href="https://share.google/Q2elGi0H2cbFollik" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-gold-600 font-medium hover:text-gold-700 transition-colors"
                    >
                      Get Directions <ChevronRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0 text-brand-900">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-brand-900 mb-2">Store Hours</h4>
                    <ul className="text-stone-600 space-y-1">
                      <li className="flex justify-between w-48"><span>Mon - Sat:</span> <span>9:30 AM - 7:30 PM</span></li>
                      <li className="flex justify-between w-48 text-stone-400"><span>Sunday:</span> <span>Closed</span></li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0 text-brand-900">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-brand-900 mb-2">Contact</h4>
                    <p className="text-stone-600 mb-4">Have a question? Reach out to us directly.</p>
                    <div className="flex flex-wrap gap-4">
                      <a 
                        href="tel:+910000000000" // Placeholder
                        className="px-6 py-2 bg-stone-100 text-brand-900 rounded-full font-medium hover:bg-stone-200 transition-colors flex items-center gap-2"
                      >
                        Call Now
                      </a>
                      <a 
                        href="https://wa.me/910000000000" // Placeholder
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-2 bg-[#25D366]/10 text-[#128C7E] rounded-full font-medium hover:bg-[#25D366]/20 transition-colors flex items-center gap-2"
                      >
                        <MessageCircle size={18} /> WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Embedded Google Map */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-full min-h-[400px] bg-stone-100 rounded-3xl overflow-hidden relative shadow-lg"
            >
              <iframe 
                src="https://maps.google.com/maps?q=Surjit%20Opticians,%20Jalandhar&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location for Surjit Opticians"
              ></iframe>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-100 py-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Glasses size={24} className="text-brand-900" />
            <span className="font-serif font-semibold text-lg text-brand-900">Surjit Opticians</span>
          </div>
          <div className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} Surjit Opticians, Jalandhar. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
