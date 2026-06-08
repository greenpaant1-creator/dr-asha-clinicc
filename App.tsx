import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  X, 
  Menu, 
  ArrowRight,
  Shield, 
  Activity, 
  Cpu, 
  Flame, 
  Heart, 
  Leaf,
  Calendar,
  Award,
  BookOpen,
  Plus
} from 'lucide-react';
import { TREATMENTS, TESTIMONIALS, CLINIC_METRICS } from './data';
import { Treatment } from './types';
import SerumBottleCanvas from './components/SerumBottleCanvas';
import TreatmentCard from './components/TreatmentCard';
import StatisticsCounters from './components/StatisticsCounters';
import ReviewCard from './components/ReviewCard';
import InteractiveBooking from './components/InteractiveBooking';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalTreatment, setActiveModalTreatment] = useState<Treatment | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Custom luxury desktop cursor tracking state
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);

  useEffect(() => {
    // End loader after brief visual initialization
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Custom cursor movement listener (only for non-touch desktops)
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.cursor-pointer')
      ) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Filtered treatment lists
  const filteredTreatments = selectedCategory === 'all'
    ? TREATMENTS
    : TREATMENTS.filter(t => t.category === selectedCategory);

  // Scroll to coordinate helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const handleBookTreatment = (title: string) => {
    setBookingPrefill(title);
    setActiveModalTreatment(null);
    scrollToSection('appointment-booking');
  };

  // Convert categories to human names
  const getCategoryLabel = (category: string) => {
    switch(category) {
      case 'clinical-dermatology': return 'Clinical Skin';
      case 'laser-therapies': return 'Laser Therapies';
      case 'aesthetic-solutions': return 'Aesthetic Solutions';
      case 'medi-facials': return 'Medi Facials';
      default: return 'All Procedures';
    }
  };

  return (
    <div className="relative min-h-screen text-gray-900 bg-[#FDF7FA] selection:bg-pink-100 selection:text-pink-600">
      
      {/* ----------------------------------------------------
          PREMIUM LOADING TRANSITION ANIMATION
          ---------------------------------------------------- */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="splash-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-100 bg-[#FDF7FA] flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mb-8 relative"
              >
                <div className="w-16 h-16 rounded-full border-t-2 border-pink-500 animate-spin absolute top-0 left-0" />
                <div className="w-16 h-16 rounded-full border-2 border-pink-100 flex items-center justify-center">
                  <span className="text-xl text-pink-500 font-serif font-bold italic">✦</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-luxury-serif text-3xl font-extrabold tracking-wide text-gray-900 text-center uppercase"
              >
                Dr. Asha's Clinic
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xs font-mono tracking-widest text-[#8B5CF6] uppercase mt-2"
              >
                Advanced Aesthetic Dermatology
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ----------------------------------------------------
          DESKTOP LUXURY PARALLAX CURSOR
          ---------------------------------------------------- */}
      <div 
        className={`hidden md:block fixed w-8 h-8 rounded-full pointer-events-none z-99 cursor-ambient-ring border border-pink-500/80 -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out`}
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          backgroundColor: cursorHovered ? 'rgba(236, 72, 153, 0.12)' : 'transparent',
          transform: `translate(-50%, -50%) scale(${cursorHovered ? 1.6 : 1})`,
          boxShadow: cursorHovered ? '0 0 20px rgba(236, 72, 153, 0.2)' : 'none'
        }}
      />


      {/* ----------------------------------------------------
          HEADER & NAVIGATION BAR
          ---------------------------------------------------- */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#FDF7FA]/75 backdrop-blur-md border-b border-white/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-pink-500 to-purple-500 text-white flex items-center justify-center font-serif text-lg font-bold tracking-tighter">
              A
            </div>
            <div>
              <h2 className="font-luxury-serif text-lg font-bold tracking-tight text-gray-900 group-hover:text-pink-600 transition-colors">
                Dr. Asha's Clinic
              </h2>
              <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-purple-600 block">
                Aesthetic & Laser Studio
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">Hero</button>
            <button onClick={() => scrollToSection('about')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">About</button>
            <button onClick={() => scrollToSection('treatments')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">Treatments</button>
            <button onClick={() => scrollToSection('why-choose-us')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">Why Us</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-xs font-mono uppercase tracking-wider font-medium text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">Location</button>
          </nav>

          {/* Direct CTA action */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={`tel:${CLINIC_METRICS.phone}`}
              className="text-xs font-mono font-semibold tracking-wider text-gray-700 hover:text-pink-600 transition-colors px-3 py-2 flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" /> {CLINIC_METRICS.phone}
            </a>
            <button 
              onClick={() => scrollToSection('appointment-booking')}
              className="relative overflow-hidden bg-gray-900 text-white hover:bg-pink-600 text-xs font-mono uppercase tracking-widest px-6 py-2.5 rounded-full font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile navigation toggle */}
          <div className="flex md:hidden items-center gap-3">
            <a 
              href={`tel:${CLINIC_METRICS.phone}`}
              className="w-9 h-9 rounded-full bg-white/60 border border-white/80 flex items-center justify-center text-pink-500"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-[#FFF1F5] flex items-center justify-center text-gray-900 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#FDF7FA] border-b border-pink-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <button onClick={() => scrollToSection('about')} className="text-sm font-mono text-left uppercase tracking-widest font-semibold text-gray-800 hover:text-pink-600">The Clinic</button>
                <button onClick={() => scrollToSection('treatments')} className="text-sm font-mono text-left uppercase tracking-widest font-semibold text-gray-800 hover:text-pink-600">Procedural Menu</button>
                <button onClick={() => scrollToSection('why-choose-us')} className="text-sm font-mono text-left uppercase tracking-widest font-semibold text-gray-800 hover:text-pink-600">Our Strengths</button>
                <button onClick={() => scrollToSection('testimonials')} className="text-sm font-mono text-left uppercase tracking-widest font-semibold text-gray-800 hover:text-pink-600">Testimonials</button>
                <button onClick={() => scrollToSection('contact')} className="text-sm font-mono text-left uppercase tracking-widest font-semibold text-gray-800 hover:text-pink-600">Contact Details</button>
                
                <div className="border-t border-pink-100 pt-6 flex flex-col gap-4">
                  <a href={`tel:${CLINIC_METRICS.phone}`} className="flex items-center gap-2.5 text-sm font-mono text-pink-500 font-semibold uppercase">
                    <Phone className="w-4.5 h-4.5" /> Call: {CLINIC_METRICS.phone}
                  </a>
                  <button 
                    onClick={() => scrollToSection('appointment-booking')}
                    className="w-full py-3.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-mono uppercase tracking-widest text-xs font-bold shadow-md"
                  >
                    Request Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>


      {/* ----------------------------------------------------
          SCENE 1: HERO
          ---------------------------------------------------- */}
      <section 
        id="hero" 
        className="relative min-h-[92vh] flex items-center pt-28 pb-12 overflow-hidden px-6 lg:px-8 mt-2"
      >
        {/* Soft Background Luxury Glow Blobs */}
        <div className="absolute -left-1/4 top-10 w-[60%] h-[70vh] rounded-full glow-blob-pink opacity-85 pointer-events-none" />
        <div className="absolute -right-1/4 bottom-0 w-[50%] h-[60vh] rounded-full glow-blob-violet opacity-65 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content Text */}
          <div className="lg:col-span-7 space-y-8 select-text">
            
            <div className="inline-flex items-center gap-2 bg-[#FFF1F5] text-pink-600 border border-pink-200/50 px-4 py-1.8 rounded-full shadow-sm">
              <span className="text-xs uppercase font-mono tracking-widest font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-pink-500" />
                Dermato-Aesthetic Excellence
              </span>
            </div>

            <h1 className="font-luxury-serif text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-gray-900">
              RADIANT SKIN <br />
              <span className="text-luxury-gradient block py-1">BEAUTIFULLY</span>
              REDEFINED
            </h1>

            <p className="text-base sm:text-lg text-gray-600 font-light leading-relaxed max-w-xl">
              Advanced skincare, high-precision laser treatments, and tailored aesthetic procedures designed lovingly by Dr. Asha to accentuate your natural profile.
            </p>

            {/* Micro rating reference */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-1 bg-white/70 backdrop-blur-md border border-white/60 px-3 py-1.5 rounded-xl shadow-sm">
                <span className="text-pink-500 font-bold font-mono">4.8</span>
                <span className="text-amber-400">★★★★★</span>
                <span className="text-xs text-gray-400 font-mono ml-2">175+ reviews</span>
              </div>
              <div className="text-[11px] font-mono tracking-wider text-purple-600 uppercase border-l border-pink-200 pl-4">
                ✦ ISO CERTIFIED FACILITY ✦
              </div>
            </div>

            {/* Interaction buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => scrollToSection('appointment-booking')}
                className="group relative overflow-hidden px-8 py-4 rounded-full bg-pink-500 text-white font-mono uppercase tracking-widest text-xs font-bold shadow-[0_15px_30px_rgba(236,72,153,0.22)] hover:bg-pink-600 hover:shadow-[0_20px_40px_rgba(236,72,153,0.35)] transition-all duration-300 text-center cursor-pointer"
              >
                Book Consultation
              </button>
              <button 
                onClick={() => scrollToSection('treatments')}
                className="px-8 py-4 rounded-full bg-white border border-pink-100 hover:border-pink-300 text-gray-800 hover:text-pink-600 font-mono uppercase tracking-widest text-xs font-bold transition-all duration-300 text-center shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                Explore Treatments 
                <ArrowRight className="w-4 h-4 text-pink-500" />
              </button>
            </div>

          </div>

          {/* Hero Right Content: Gorgeous 3D Serum Bottle Canvas */}
          <div className="lg:col-span-5 h-[420px] md:h-[500px] w-full flex items-center justify-center relative">
            {/* Interactive 3D Bottle Canvas */}
            <SerumBottleCanvas />
          </div>

        </div>

        {/* Decorative page divider line */}
        <div className="absolute bottom-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-pink-100 to-transparent" />
      </section>


      {/* ----------------------------------------------------
          SCENE 2: ABOUT DR. ASHA'S CLINIC
          ---------------------------------------------------- */}
      <section 
        id="about" 
        className="relative py-24 px-6 lg:px-8 bg-white"
      >
        {/* Decorative grid pattern */}
        <div className="absolute inset-x-0 top-0 h-40 bg-radial(at_top,rgba(255,241,245,0.45),transparent)" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Elegant Portrait Frame / Artistic Skin Graphic placeholder */}
            <div className="lg:col-span-5 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[40px] overflow-hidden aspect-[4/5] bg-pink-50 p-2 border border-pink-100 shadow-[0_20px_50px_rgba(236,72,153,0.06)]"
              >
                
                {/* Visual Representation of Luxury Skincare Line */}
                <div className="w-full h-full rounded-[32px] bg-linear-to-br from-pink-100 via-white to-purple-100 flex flex-col justify-between p-8 relative overflow-hidden group">
                  
                  {/* Luxury dynamic glass cards representing dermal sheets */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-linear-to-tr from-pink-300/30 to-purple-300/20 blur-3xl" />
                  
                  {/* Decorative glowing lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100">
                    <path d="M 0 50 Q 25 25, 50 50 T 100 50" fill="none" stroke="#F472B6" strokeWidth="0.5" />
                    <path d="M 0 30 Q 35 15, 70 45 T 100 30" fill="none" stroke="#A855F7" strokeWidth="0.3" strokeDasharray="2 2" />
                  </svg>

                  <div className="flex justify-between items-start z-10">
                    <span className="text-[10px] font-mono tracking-widest text-[#8B5CF6] uppercase block">
                      clinical precision
                    </span>
                    <span className="text-xl text-pink-500">✦</span>
                  </div>

                  <div className="relative text-center my-auto z-10 flex flex-col items-center select-none">
                    <div className="w-20 h-20 rounded-full bg-white/80 border border-white flex items-center justify-center shadow-sm mb-4 animate-float-luxury">
                      <Sparkles className="w-8 h-8 text-pink-500 animate-pulse" />
                    </div>
                    <h3 className="font-luxury-serif text-3xl font-bold tracking-tight text-gray-900 leading-tight">
                      Dr. Asha's <br />Signature care
                    </h3>
                  </div>

                  <div className="flex justify-between items-end border-t border-pink-100 pt-4 z-10">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Consultation Suite</span>
                      <p className="text-xs font-semibold text-[#1F161A]">Bhopal, MP</p>
                    </div>
                    <span className="text-[9px] font-mono bg-pink-500 text-white px-2.5 py-1 rounded-md uppercase tracking-wider">
                      Premium
                    </span>
                  </div>

                </div>

              </motion.div>

              {/* Float badge overlapping card */}
              <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-md border border-pink-100 p-5 rounded-2xl shadow-lg shadow-pink-100/40 max-w-[200px] z-20">
                <p className="text-[11px] font-mono text-pink-500 uppercase font-bold tracking-widest mb-1">
                  Established care
                </p>
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  Providing verified skin health transformations to Bhopal patients.
                </p>
              </div>

            </div>

            {/* About Right text copy */}
            <div className="lg:col-span-7 space-y-6">
              
              <span className="text-xs font-mono uppercase tracking-widest font-bold text-purple-600">
                ✦ dr. asha's clinical philosophy ✦
              </span>

              <h2 className="font-luxury-serif text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                Sculpting Radiance with Custom Precision
              </h2>

              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                At Dr. Asha's Clinic, skin is treated as a living canvas. We understand that excellent aesthetic outcomes require an exact amalgamation of scientific innovations and customized care paths.
              </p>

              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Our ultra-modern clinic, situated at Guru Arcade Madhya Pradesh, combines world-renowned, FDA-approved technologies with soothing, premium procedural suites to deliver unparalleled skin, laser hair removal, and anti-aging treatments.
              </p>

              {/* Display Attributes list query block */}
              <div className="grid grid-cols-2 gap-4 pt-4 pb-2">
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4 text-pink-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 font-mono uppercase tracking-wider mt-1">Advanced Technology</h4>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5">Gold-standard medical lasers and skin analysers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center shrink-0">
                    <Activity className="w-4 h-4 text-purple-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 font-mono uppercase tracking-wider mt-1">Personalized Treatment</h4>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5">Bespoke formulations mixed uniquely for your profile.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-pink-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 font-mono uppercase tracking-wider mt-1">Trusted Care</h4>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5">A trusted clinical environment focusing on patient safety.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center shrink-0">
                    <Flame className="w-4 h-4 text-purple-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 font-mono uppercase tracking-wider mt-1">Modern Procedures</h4>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5">State-of-the-art dermatological protocols.</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Animated Statistics Counters widget section */}
          <StatisticsCounters />

        </div>
      </section>


      {/* ----------------------------------------------------
          SCENE 3: TREATMENT MENU & SYSTEM
          ---------------------------------------------------- */}
      <section 
        id="treatments" 
        className="relative py-24 px-6 lg:px-8 bg-[#FDF7FA]"
      >
        {/* Soft floating glow backdrops */}
        <div className="absolute left-1/3 top-1/4 w-[400px] h-[400px] rounded-full glow-blob-pink opacity-50 z-0 pointer-events-none" />
        <div className="absolute right-1/4 bottom-1/4 w-[400px] h-[400px] rounded-full glow-blob-violet opacity-40 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16 select-text">
            <span className="text-xs font-mono uppercase tracking-widest font-bold text-pink-500">
              ✦ premium treatment solutions ✦
            </span>
            <h2 className="font-luxury-serif text-4xl sm:text-5xl font-bold text-gray-900 mt-4 leading-tight tracking-tight">
              Bespoke Procedural Menu
            </h2>
            <p className="text-sm text-gray-600 font-light mt-4 max-w-lg mx-auto">
              Each clinical procedure is meticulously tailored to targets, utilizing world-renowned lasers, peels, and dermal therapy devices.
            </p>
          </div>

          {/* Navigation Filter tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12" id="treatments-filter-toolbar">
            {[
              { id: 'all', label: 'All Treatments' },
              { id: 'clinical-dermatology', label: 'Clinical Skin' },
              { id: 'laser-therapies', label: 'Laser Therapies' },
              { id: 'aesthetic-solutions', label: 'Anti-Aging & Injectables' },
              { id: 'medi-facials', label: 'Medi Facials' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-pink-500 text-white shadow-sm shadow-pink-500/20'
                    : 'bg-white/75 text-gray-600 hover:text-pink-500 hover:bg-white border border-pink-100/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid Layout containing cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreatments.map((t, idx) => (
              <TreatmentCard
                key={t.id}
                treatment={t}
                index={idx}
                onSelect={(selected) => setActiveModalTreatment(selected)}
              />
            ))}
          </div>

        </div>
      </section>


      {/* ----------------------------------------------------
          TREATMENT DETAIL LUXURY OVERLAY WINDOW (MODAL ON INDEX)
          ---------------------------------------------------- */}
      <AnimatePresence>
        {activeModalTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-gray-950/45 backdrop-blur-md"
            id="treatment-detail-modal-layer"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] overflow-hidden border border-pink-100 shadow-[0_30px_80px_rgba(0,0,0,0.25)] flex flex-col max-h-[85vh]"
            >
              {/* Colored Glow accent top */}
              <div className="h-2 bg-linear-to-r from-pink-500 via-purple-600 to-pink-500" />
              
              {/* Header block details */}
              <div className="p-8 md:p-10 border-b border-pink-50/60 flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#8B5CF6] uppercase block mb-1">
                    {getCategoryLabel(activeModalTreatment.category)}
                  </span>
                  <h3 className="font-luxury-serif text-3xl font-bold text-gray-900 leading-snug">
                    {activeModalTreatment.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalTreatment(null)}
                  className="w-10 h-10 rounded-full bg-pink-50 hover:bg-pink-100 text-gray-500 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details contents */}
              <div className="p-8 md:p-10 overflow-y-auto space-y-8 flex-1">
                <div>
                  <h4 className="text-[11px] font-mono tracking-widest font-bold text-gray-400 uppercase mb-3">
                    Procedural Overview
                  </h4>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    {activeModalTreatment.description} Advanced clinical guidelines govern this methodology, which targets specific skin cells directly to yield fresh glowing tissues without excessive recovery periods.
                  </p>
                </div>

                {/* Treatment Benefits list */}
                <div>
                  <h4 className="text-[11px] font-mono tracking-widest font-bold text-gray-400 uppercase mb-4">
                    Key Outcomes & Benefits
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeModalTreatment.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-3 p-3 bg-pink-50/40 rounded-xl border border-pink-100/55">
                        <span className="w-5 h-5 rounded-full bg-pink-500 text-white flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                        <span className="text-xs text-gray-700 font-medium">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Treatment Steps */}
                <div className="border-t border-pink-50 pt-8">
                  <h4 className="text-[11px] font-mono tracking-widest font-bold text-gray-400 uppercase mb-5">
                    The Suite Experience
                  </h4>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#FFF1F5] flex items-center justify-center text-xs font-mono text-pink-500 font-bold shrink-0">1</div>
                      <div>
                        <h5 className="text-xs font-semibold uppercase tracking-wide text-gray-900 font-mono">Dermal Assessment</h5>
                        <p className="text-xs text-gray-500 font-light mt-0.5">Review skin thickness, hydration, and cellular integrity.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-xs font-mono text-purple-600 font-bold shrink-0">2</div>
                      <div>
                        <h5 className="text-xs font-semibold uppercase tracking-wide text-gray-900 font-mono">Precise Treatment Administration</h5>
                        <p className="text-xs text-gray-500 font-light mt-0.5">Deploy advanced targeted platforms inside clinical suites.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#FFF1F5] flex items-center justify-center text-xs font-mono text-pink-500 font-bold shrink-0">3</div>
                      <div>
                        <h5 className="text-xs font-semibold uppercase tracking-wide text-gray-900 font-mono">Soothe & Lock-in Glow</h5>
                        <p className="text-xs text-gray-500 font-light mt-0.5">Apply concentrated botanical sealers to nourish skin instantly.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action buttons inside modal */}
              <div className="p-8 bg-pink-50/40 border-t border-pink-100/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="text-xs font-mono text-gray-500">
                  Estimated duration: <span className="font-bold text-pink-500">{activeModalTreatment.duration}</span>
                </div>
                
                <button
                  onClick={() => handleBookTreatment(activeModalTreatment.title)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gray-900 hover:bg-pink-600 text-white font-mono uppercase tracking-widest text-xs font-bold rounded-full transition-all duration-300 shadow-sm cursor-pointer"
                >
                  Secure Direct Slot
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ----------------------------------------------------
          SCENE 4: WHY CHOOSE US (Bento Grid)
          ---------------------------------------------------- */}
      <section 
        id="why-choose-us" 
        className="relative py-24 px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 select-text">
            <span className="text-xs font-mono uppercase tracking-widest font-bold text-purple-600">
              ✦ dr. asha's elite standards ✦
            </span>
            <h2 className="font-luxury-serif text-4xl sm:text-5xl font-bold text-gray-900 mt-4 leading-tight tracking-tight">
              A Symphony of Luxury & Safety
            </h2>
            <p className="text-sm text-gray-600 font-light mt-4">
              We leverage an exceptionally curated set of practices to ensure that your visits represent absolute peace of mind.
            </p>
          </div>

          {/* Premium Feature Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 mb-6 border border-pink-100 shadow-xs">
                <Award className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Expert Care</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Led by Dr. Asha, our clinic boasts highly accredited backgrounds in advanced aesthetic dermatology, giving you unmatched clinical precision.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 mb-6 border border-pink-100 shadow-xs">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Advanced Equipment</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Utilizing exclusively FDA-approved medical lasers, fractional systems, ultra-refined chemical peel compounds, and dermal delivery keys.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 mb-6 border border-pink-100 shadow-xs">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Personalized Treatments</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                No two dermal layers are identical. We draft custom clinical protocols mapping out hydration rates, tissue thicknesses, and exact skin concerns.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-purple-600 mb-6 border border-purple-100 shadow-xs">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Comfortable Environment</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Relax within ultra-serene private consultation suites designed with minimalist soft colors, customized music channels, and sanitised comfort layers.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 mb-6 border border-pink-100 shadow-xs">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Safe Procedures</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Adhering meticulously to global sanitising standards. Double autoclaved instruments and single-use micro-needles guarantee clinical purity.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-3xl bg-[#FDF7FA] border border-pink-100/60 hover:shadow-[0_15px_30px_rgba(23EC,72,153,0.04)] transition-all duration-300 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-purple-600 mb-6 border border-purple-100 shadow-xs">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-luxury-serif text-xl font-bold text-gray-900 mb-3">Proven Results</h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Supporting hundreds of beautiful skin visual transformations across Bhopal MP, documented with strict index ratings of 4.8★.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ----------------------------------------------------
          SCENE 5: TESTIMONIALS
          ---------------------------------------------------- */}
      <section 
        id="testimonials" 
        className="relative py-24 px-6 lg:px-8 bg-[#FDF7FA]"
      >
        {/* Ambient color blobs */}
        <div className="absolute right-1/4 top-10 w-[450px] h-[450px] rounded-full glow-blob-purple opacity-40 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 select-text">
            <span className="text-xs font-mono uppercase tracking-widest font-bold text-pink-500">
              ✦ client evaluations ✦
            </span>
            <h2 className="font-luxury-serif text-4xl sm:text-5xl font-bold text-gray-900 mt-4 leading-tight tracking-tight">
              Echoes of Skin Luxury
            </h2>
            <p className="text-sm text-gray-600 font-light mt-4">
              Real testimonials from patients who experienced the radiant, advanced aesthetic treatments at Dr. Asha's Bhopal Clinic.
            </p>
          </div>

          {/* Testimonial masonry bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, idx) => (
              <ReviewCard
                key={review.id}
                review={review}
                index={idx}
              />
            ))}
          </div>

          {/* Aggregate rating visual bar */}
          <div className="mt-14 p-6 rounded-3xl bg-white/70 border border-white/60 max-w-2xl mx-auto text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold font-mono text-gray-900">4.8</span>
              <span className="text-amber-400 text-lg">★★★★★</span>
              <span className="text-xs font-mono text-gray-400">Rating based on 175+ reviews</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs text-left">
              Consistently rated as Bhopal’s top aesthetic dermatology team for hospitality, hygiene, and visible recovery results.
            </p>
            <button 
              onClick={() => scrollToSection('appointment-booking')}
              className="text-xs font-mono font-bold text-pink-500 hover:text-pink-600 uppercase flex items-center gap-1 shrink-0 px-3 py-1.5"
            >
              Add Your Review <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>


      {/* ----------------------------------------------------
          SCENE 6: APPOINTMENT BOOKING CONSOLE
          ---------------------------------------------------- */}
      <section 
        id="appointment-booking" 
        className="relative py-24 px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Booking Component with prefilled values */}
          <InteractiveBooking 
            treatments={TREATMENTS} 
            selectedTreatmentTitle={bookingPrefill} 
          />
        </div>
      </section>


      {/* ----------------------------------------------------
          SCENE 7: CONTACT & MAP LOCATOR DETAILS
          ---------------------------------------------------- */}
      <section 
        id="contact" 
        className="relative py-24 px-6 lg:px-8 bg-[#FDF7FA]"
      >
        {/* Soft floating glow background */}
        <div className="absolute left-10 bottom-10 w-[350px] h-[350px] rounded-full glow-blob-pink opacity-50 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact text columns */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 select-text">
              
              <div>
                <span className="text-xs font-mono uppercase tracking-widest font-bold text-purple-600 block mb-2">
                  ✦ location & coordinates ✦
                </span>
                <h2 className="font-luxury-serif text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                  Reach Our Aesthetic Suite
                </h2>
                <p className="text-sm text-gray-500 font-light mt-4">
                  Dr. Asha's facility is conveniently located behind Axis Bank in Zone-1, MP Nagar, Bhopal, ensuring easy luxury access from all parts of Madhya Pradesh.
                </p>
              </div>

              {/* Physical details block lists */}
              <div className="space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-pink-500 shrink-0 border border-pink-100 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B5CF6] mb-1">Clinic Address</h4>
                    <p className="text-sm text-gray-800 leading-relaxed font-light">
                      {CLINIC_METRICS.address.complex}, {CLINIC_METRICS.address.street}, <br />
                      {CLINIC_METRICS.address.area}, {CLINIC_METRICS.address.city}, {CLINIC_METRICS.address.state}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-pink-500 shrink-0 border border-pink-100 shadow-xs">
                    <Phone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B5CF6] mb-1">Direct Telephone</h4>
                    <p className="text-sm font-semibold text-gray-800">
                      <a href={`tel:${CLINIC_METRICS.phone}`} className="hover:text-pink-500 transition-colors">
                        {CLINIC_METRICS.phone}
                      </a>
                    </p>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Available for emergency triage & VIP scheduling</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-pink-500 shrink-0 border border-pink-100 shadow-xs">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#8B5CF6] mb-1">Operational Hours</h4>
                    <p className="text-sm text-gray-800 font-light">
                      Mon – Sat: <strong className="font-semibold text-gray-900">11:00 AM – 08:00 PM</strong> <br />
                      Sunday: <span className="text-pink-500 font-semibold font-mono">By Elite Booking Only</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* Action hot buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href={`tel:${CLINIC_METRICS.phone}`}
                  className="px-8 py-3.5 bg-pink-500 hover:bg-pink-600 text-white font-mono uppercase tracking-widest text-xs font-bold rounded-full transition-all duration-300 shadow-sm grow-0 shrink-0"
                >
                  Call Now
                </a>
                <a 
                  href={CLINIC_METRICS.gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-white border border-pink-100 hover:border-pink-300 text-gray-700 font-mono uppercase tracking-widest text-xs font-bold rounded-full transition-all duration-300 shadow-sm flex items-center gap-1.5"
                >
                  Get Directions ✦
                </a>
              </div>

            </div>

            {/* Simulated Interactive Map Layout Card */}
            <div className="lg:col-span-6 relative rounded-[32px] overflow-hidden border border-white p-3 bg-white/40 backdrop-blur-md shadow-[0_20px_50px_rgba(23EC,72,153,0.05)] aspect-[4/3] min-h-[350px]">
              
              <div className="w-full h-full rounded-[24px] bg-[#E5E7EB] relative overflow-hidden flex items-center justify-center select-none" id="simulated-aesthetic-map">
                {/* Clean luxury wireframe-grid background for maps */}
                <div className="absolute inset-0 bg-linear-to-tr from-pink-50 via-purple-50 to-pink-100/50" />
                <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#EC4899 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                
                {/* Major streets schematic vector representation */}
                <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 400 300">
                  <path d="M 0 100 Q 150 120, 400 80" fill="none" stroke="#F472B6" strokeWidth="6" />
                  <path d="M 120 0 C 130 150, 80 250, 100 300" fill="none" stroke="#8B5CF6" strokeWidth="4" />
                  <path d="M 0 220 C 150 200, 300 240, 400 200" fill="none" stroke="#FFFFFF" strokeWidth="3" />
                  <path d="M 280 0 L 280 300" fill="none" stroke="#1F161A" strokeWidth="0.8" strokeDasharray="4 4" />
                </svg>

                {/* Simulated GMaps overlay text floating frame */}
                <div className="absolute z-10 p-5 bg-white/85 backdrop-blur-md max-w-sm border border-white/60 rounded-2xl shadow-lg m-6 text-left top-6 left-6">
                  <span className="text-[9px] font-mono select-none uppercase tracking-widest text-pink-500 block mb-1">GURU ARCADE COMPLEX</span>
                  <h4 className="text-xs font-bold font-serif text-gray-900 leading-snug">Dr. Asha's Clinic Zone-1</h4>
                  <p className="text-[10px] text-gray-500 font-light mt-0.5 leading-relaxed">
                    Behind Axis Bank, Maharana Pratap Nagar, Bhopal, MP 462011
                  </p>
                  <div className="flex items-center justify-between mt-3.5 border-t border-pink-100/50 pt-2.5">
                    <span className="text-[9px] text-[#8B5CF6] font-mono font-bold">Open until 8:00 PM</span>
                    <a 
                      href={CLINIC_METRICS.gmapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[9px] font-mono text-pink-500 font-bold hover:underline"
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                </div>

                {/* Animated Glowing Ring Center Clinic locator */}
                <div className="absolute top-[42%] left-[32%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <span className="absolute w-12 h-12 rounded-full bg-pink-500/20 blur-sm animate-ping" />
                  <span className="absolute w-6 h-6 rounded-full bg-pink-500/45 animate-pulse" />
                  <div className="relative w-4 h-4 rounded-full bg-pink-600 border border-white flex items-center justify-center shadow-lg">
                    <span className="text-[7.5px] text-white">✦</span>
                  </div>
                </div>

                {/* Axis Bank locator block */}
                <div className="absolute top-[48%] left-[45%] bg-white/80 border border-gray-100 px-2 py-1 rounded shadow-xs text-[8px] font-mono text-gray-400">
                  Axis Bank
                </div>
                
                {/* Chetak Bridge locator direction block */}
                <div className="absolute bottom-[20%] right-[15%] bg-white/80 border border-gray-100 px-2 py-1 rounded shadow-xs text-[8px] font-mono text-gray-400 uppercase tracking-wider">
                  Zone-1 MP Nagar
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ----------------------------------------------------
          SCENE 8: HERO CLOSING Call To Action (CTA)
          ---------------------------------------------------- */}
      <section 
        id="cta" 
        className="relative py-28 px-6 lg:px-8 overflow-hidden bg-gray-950 text-white text-center"
      >
        {/* Deep starry space gradient with floating pink particles */}
        <div className="absolute inset-x-0 bottom-0 top-0 bg-linear-to-b from-[#180C14] to-[#0A0307]" />
        
        {/* Soft backdrop lighting halos */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] rounded-full glow-blob-pink opacity-35 filter blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-8 select-text">
          
          <span className="text-xs font-mono uppercase tracking-widest font-extrabold text-pink-400">
            ✦ your transformation is pre-allocated ✦
          </span>

          <h2 className="font-luxury-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight text-white mb-4">
            YOUR BEST SKIN <br />
            <span className="text-glow text-transparent bg-clip-text bg-linear-to-r from-pink-400 via-purple-300 to-pink-200">STARTS HERE</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Experience premium skincare treatments, elite laser platforms, and tailor-drafted beauty formulations designed explicitly to help you feel your exceptional best.
          </p>

          <div className="pt-6">
            <button 
              onClick={() => scrollToSection('appointment-booking')}
              className="group relative overflow-hidden px-10 py-5 rounded-full bg-linear-to-r from-pink-500 to-purple-600 text-white font-mono uppercase tracking-widest text-xs font-bold shadow-[0_15px_35px_rgba(236,72,153,0.3)] hover:shadow-[0_20px_45px_rgba(236,72,153,0.45)] transition-all duration-300 text-center cursor-pointer"
            >
              ✦ BOOK CONSULTATION NOW ✦
            </button>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-3">
              No prepayment required for initial assessment suites
            </p>
          </div>

        </div>
      </section>


      {/* ----------------------------------------------------
          LUXURIOUS DESIGN FOOTER
          ---------------------------------------------------- */}
      <footer className="bg-gray-950 text-gray-400 border-t border-white/5 py-16 px-6 lg:px-8 select-text">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="space-y-4">
            <h3 className="font-luxury-serif text-xl font-bold text-white tracking-tight">
              Dr. Asha's Clinic
            </h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Serving the highest standards of dermato-aesthetic medicine. Merging surgical precision with modern comfort.
            </p>
            <div className="flex gap-3 pt-2">
              <span className="text-xs font-mono text-pink-500">✦</span>
              <span className="text-xs font-mono text-gray-500">ISO 9001 Approved</span>
              <span className="text-xs font-mono text-pink-500">✦</span>
              <span className="text-xs font-mono text-gray-500">FDA Cleared tech</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-pink-400 mb-4 select-none">Procedural Categories</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => { setSelectedCategory('clinical-dermatology'); scrollToSection('treatments'); }} className="hover:text-pink-400 transition-colors cursor-pointer">Clinical Dermatology</button></li>
              <li><button onClick={() => { setSelectedCategory('laser-therapies'); scrollToSection('treatments'); }} className="hover:text-pink-400 transition-colors cursor-pointer">Laser Rejuvenation</button></li>
              <li><button onClick={() => { setSelectedCategory('aesthetic-solutions'); scrollToSection('treatments'); }} className="hover:text-pink-400 transition-colors cursor-pointer">Injectable Aesthetic Sculpting</button></li>
              <li><button onClick={() => { setSelectedCategory('medi-facials'); scrollToSection('treatments'); }} className="hover:text-pink-400 transition-colors cursor-pointer">Luxury Medi Facials</button></li>
              <li><button onClick={() => { setSelectedCategory('all'); scrollToSection('treatments'); }} className="hover:text-pink-400 transition-colors cursor-pointer">Complete Clinical Catalog</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-pink-400 mb-4 select-none">Quick Assistance</h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-pink-400 transition-colors cursor-pointer">The Doctor's Vision</button></li>
              <li><button onClick={() => scrollToSection('why-choose-us')} className="hover:text-pink-400 transition-colors cursor-pointer">Clinical Sanitation & Safety</button></li>
              <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-pink-400 transition-colors cursor-pointer font-semibold">175+ Patient Evaluations</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-pink-400 transition-colors cursor-pointer">Map Orientation & Contact Code</button></li>
              <li><button onClick={() => scrollToSection('appointment-booking')} className="hover:text-pink-400 transition-colors cursor-pointer font-bold text-white">Direct Consultation Queue</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-pink-400 mb-4 select-none">Contact Telemetry</h4>
            <div className="space-y-3.5 text-xs font-light">
              <p>
                <strong className="text-white block font-semibold mb-0.5">Telephone helpline:</strong>
                <a href={`tel:${CLINIC_METRICS.phone}`} className="hover:text-pink-400 font-mono transition-colors font-semibold">{CLINIC_METRICS.phone}</a>
              </p>
              <p>
                <strong className="text-white block font-semibold mb-0.5">Digital consultations:</strong>
                <span className="font-mono">{CLINIC_METRICS.email}</span>
              </p>
              <p>
                <strong className="text-white block font-semibold mb-0.5">Physical location:</strong>
                <span className="text-gray-500">M.P. Nagar Zone-1, Behind Axis Bank, Bhopal (MP)</span>
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-600">
          <p>© 2026 Dr. Asha's Clinic. All rights reserved. Managed with clinical integrity.</p>
          <div className="flex gap-6 mt-4 sm:mt-0 font-mono">
            <span className="hover:text-pink-400 transition-colors select-none cursor-pointer">Privacy Policy</span>
            <span className="hover:text-pink-400 transition-colors select-none cursor-pointer">Clinical terms of engagement</span>
            <span className="hover:text-pink-400 transition-colors select-none cursor-pointer">Sitemap</span>
          </div>
        </div>

      </footer>

    </div>
  );
}
