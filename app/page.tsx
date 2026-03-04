"use client";

import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Star, ChevronDown, ChevronRight,
  ArrowRight, Menu, X, Check, Shield, Briefcase, 
  Home, Settings, Calendar, Globe, HardHat, Hammer
} from 'lucide-react';

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Scroll reveal effect and navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <div className="min-h-screen bg-brand-light text-brand-navy">
      {/* NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl shadow-glow">
              SC
            </div>
            <span className={`font-heading font-bold text-xl tracking-tight ${isScrolled ? 'text-brand-navy' : 'text-white'}`}>
              Sizwe's Construction
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={`text-sm font-medium hover:text-brand-orange transition-colors ${isScrolled ? 'text-brand-slate' : 'text-gray-200'}`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-medium transition-all shadow-lg shadow-orange-500/30 flex items-center gap-2">
              <Phone size={16} />
              <span>Get a Quote</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-brand-navy' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col items-center gap-4 border-t border-gray-100">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-slate font-medium w-full text-center py-2 hover:bg-gray-50"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-orange text-white px-8 py-3 rounded-md font-medium mt-2">
              Contact Us
            </a>
          </div>
        )}
      </nav>

      {/* 1. HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1280" 
            alt="Construction Site in Mthatha" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-brand-navy/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white mb-8 reveal">
            <MapPin size={16} className="text-brand-orange" />
            <span className="text-sm font-medium tracking-wide">Proudly Serving Mthatha & Eastern Cape</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight mb-6 reveal reveal-delay-1 max-w-4xl">
            Building Tomorrow's <br className="hidden md:block" />
            <span className="text-brand-orange relative whitespace-nowrap">
              Mthatha, Today.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-orange opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent"/>
              </svg>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light reveal reveal-delay-2">
            Premium residential, commercial, and industrial construction services. We deliver structural integrity, superior craftsmanship, and projects completed on time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 reveal reveal-delay-3">
            <a href="#contact" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all transform hover:-translate-y-1 shadow-glow flex items-center justify-center gap-2">
              Start Your Project <ArrowRight size={20} />
            </a>
            <a href="#services" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all flex items-center justify-center">
              Explore Services
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50 hidden md:block">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="reveal">
              <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-orange rounded-full"></span> About Us
              </h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6 leading-tight">
                A Legacy of Solid <br />Foundations
              </h2>
              <div className="space-y-6 text-gray-600 text-lg">
                <p>
                  Founded in the heart of Mthatha, Sizwe's Construction was built on a simple premise: to provide world-class building solutions tailored to the unique landscape and community of the Eastern Cape.
                </p>
                <p>
                  Our mission is to transform blueprints into breathtaking realities. Whether it's a modern residential complex, a robust commercial facility, or vital civic infrastructure, our team of seasoned professionals brings unmatched dedication to every site. We don't just build structures; we build the spaces where life happens.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-light flex items-center justify-center text-brand-orange shrink-0">
                    <Check size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl">Certified</h5>
                    <p className="text-sm text-gray-500">NHBRC Registered</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-light flex items-center justify-center text-brand-orange shrink-0">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl">Guaranteed</h5>
                    <p className="text-sm text-gray-500">Quality Materials</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image & Stats */}
            <div className="relative reveal reveal-delay-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[600px]">
                <img 
                  src="https://images.pexels.com/photos/392031/pexels-photo-392031.jpeg?auto=compress&cs=tinysrgb&w=1280" 
                  alt="Sizwe's Construction Team" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent"></div>
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -left-8 md:bottom-8 md:-left-12 bg-white p-6 rounded-xl shadow-soft border border-gray-100 flex items-center gap-6 z-10">
                <div className="text-brand-orange">
                  <span className="text-5xl font-heading font-black">10+</span>
                </div>
                <div>
                  <p className="font-bold text-brand-navy text-lg leading-tight">Years of<br/>Excellence</p>
                </div>
              </div>

              <div className="absolute top-8 -right-8 bg-brand-navy p-6 rounded-xl shadow-xl text-white hidden md:block z-10">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="text-brand-orange fill-brand-orange" size={20} />
                  <Star className="text-brand-orange fill-brand-orange" size={20} />
                  <Star className="text-brand-orange fill-brand-orange" size={20} />
                  <Star className="text-brand-orange fill-brand-orange" size={20} />
                  <Star className="text-brand-orange fill-brand-orange" size={20} />
                </div>
                <p className="font-medium">100% Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="py-24 bg-brand-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 justify-center flex items-center gap-2">
              <span className="w-8 h-1 bg-brand-orange rounded-full"></span> What We Do
            </h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
              Comprehensive Construction Solutions
            </h2>
            <p className="text-gray-600 text-lg">
              From initial groundwork to the final coat of paint, we offer end-to-end building services designed to meet the rigorous demands of modern architecture and engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Home size={40} strokeWidth={1.5} />,
                title: "Residential Builds",
                desc: "Custom home construction, multi-unit developments, and luxury estates built to your exact specifications."
              },
              {
                icon: <Briefcase size={40} strokeWidth={1.5} />,
                title: "Commercial Projects",
                desc: "Office buildings, retail spaces, and warehouses designed for functionality and professional appeal."
              },
              {
                icon: <Settings size={40} strokeWidth={1.5} />,
                title: "Renovations & Extensions",
                desc: "Breathe new life into existing structures with our comprehensive remodeling and expansion services."
              },
              {
                icon: <Globe size={40} strokeWidth={1.5} />,
                title: "Civil Engineering",
                desc: "Earthworks, paving, drainage systems, and foundational infrastructure for large-scale developments."
              },
              {
                icon: <Shield size={40} strokeWidth={1.5} />,
                title: "Roofing & Waterproofing",
                desc: "Durable, weather-resistant roofing solutions to protect your investment from the harsh South African climate."
              },
              {
                icon: <Calendar size={40} strokeWidth={1.5} />,
                title: "Project Management",
                desc: "Expert oversight of your entire build, ensuring timelines are met, budgets are respected, and quality is maintained."
              }
            ].map((service, idx) => (
              <div 
                key={idx} 
                className={`bg-white p-8 rounded-2xl shadow-sm hover:shadow-soft border border-gray-100 transition-all duration-300 transform hover:-translate-y-2 group reveal reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="w-16 h-16 bg-brand-light group-hover:bg-brand-orange transition-colors duration-300 rounded-xl flex items-center justify-center text-brand-navy group-hover:text-white mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4 font-heading">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-orange-700 transition-colors">
                  Learn more <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GALLERY SECTION */}
      <section id="gallery" className="py-24 bg-brand-navy text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal">
            <div className="max-w-2xl">
              <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-orange rounded-full"></span> Our Portfolio
              </h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Featured Projects
              </h2>
              <p className="text-gray-400 text-lg">
                A glimpse into our commitment to excellence. Browse through our recently completed works across Mthatha and surrounding areas.
              </p>
            </div>
            <a href="#contact" className="mt-6 md:mt-0 hidden md:inline-flex items-center gap-2 text-white border-b-2 border-brand-orange pb-1 hover:text-brand-orange transition-colors">
              View All Projects <ArrowRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.pexels.com/photos/1238864/pexels-photo-1238864.jpeg?auto=compress&cs=tinysrgb&w=1280",
              "https://images.pexels.com/photos/93400/pexels-photo-93400.jpeg?auto=compress&cs=tinysrgb&w=1280",
              "https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg?auto=compress&cs=tinysrgb&w=1280",
              "https://images.pexels.com/photos/33266/work-chinese-industrial-professional.jpg?auto=compress&cs=tinysrgb&w=1280",
              "https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&w=1280",
              "https://images.pexels.com/photos/3862371/pexels-photo-3862371.jpeg?auto=compress&cs=tinysrgb&w=1280"
            ].map((imgUrl, idx) => (
              <div key={idx} className={`relative group rounded-xl overflow-hidden aspect-[4/3] reveal reveal-delay-${(idx % 3) + 1}`}>
                <img 
                  src={imgUrl} 
                  alt={`Construction project ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-white mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Project {idx + 1}</h3>
                  <p className="text-brand-orange text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Commercial Build</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden reveal">
             <a href="#contact" className="inline-flex items-center gap-2 text-white border-b-2 border-brand-orange pb-1 hover:text-brand-orange transition-colors">
              View All Projects <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 justify-center flex items-center gap-2">
              <span className="w-8 h-1 bg-brand-orange rounded-full"></span> Client Reviews
            </h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sipho Ndlovu",
                role: "Homeowner, Mthatha Central",
                text: "Sizwe's Construction built our family home from the ground up. Their attention to detail and commitment to finishing on time was remarkable. The team was professional and respectful throughout the entire process."
              },
              {
                name: "Annelie van der Merwe",
                role: "Business Owner",
                text: "We hired them for a major office renovation. Not only did they stay within budget, but the quality of the finish exceeded our expectations. Highly recommend them for any commercial projects in the Eastern Cape."
              },
              {
                name: "Thandeka Zondi",
                role: "Property Developer",
                text: "As a developer, finding a reliable contractor is tough. Sizwe's team has been my go-to for three projects now. Their structural work is solid, and their site management is top-tier. True professionals."
              }
            ].map((testimonial, idx) => (
              <div key={idx} className={`bg-brand-light p-8 rounded-2xl relative reveal reveal-delay-${idx + 1}`}>
                <div className="absolute -top-5 right-8 text-brand-orange opacity-20 text-6xl font-serif">"</div>
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => (
                    <Star key={star} className="text-brand-orange fill-brand-orange" size={18} />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 text-lg leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">{testimonial.name}</h4>
                    <p className="text-sm text-brand-orange">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="py-24 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 justify-center flex items-center gap-2">
              <span className="w-8 h-1 bg-brand-orange rounded-full"></span> FAQ
            </h4>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4 reveal">
            {[
              {
                q: "Do you handle building permits and municipal approvals in Mthatha?",
                a: "Yes, we offer comprehensive project management which includes navigating the local municipal requirements. We assist in submitting plans and securing the necessary permits before construction begins."
              },
              {
                q: "What is your typical timeline for building a new residential home?",
                a: "Timelines vary based on the size and complexity of the design, as well as weather conditions. Typically, a standard 3-bedroom home takes between 4 to 6 months from foundation to handover."
              },
              {
                q: "Do you offer warranties or guarantees on your construction work?",
                a: "Absolutely. As an NHBRC registered builder, all our new builds come with standard structural warranties. We stand by the quality of our craftsmanship and materials."
              },
              {
                q: "Can you work with architectural plans I already have?",
                a: "Yes, we frequently collaborate with independent architects and designers. Bring us your approved plans, and we will provide a detailed, transparent quotation for the build."
              },
              {
                q: "Do you serve areas outside of Mthatha?",
                a: "While our primary focus is Mthatha, we do take on significant projects in surrounding areas within the Eastern Cape. Contact us with your location to confirm availability."
              }
            ].map((faq, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${openFaq === idx ? 'border-brand-orange shadow-md' : 'border-gray-200'}`}
              >
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-brand-navy text-lg pr-8">{faq.q}</span>
                  <ChevronDown 
                    className={`text-brand-orange transition-transform duration-300 shrink-0 ${openFaq === idx ? 'rotate-180' : ''}`} 
                    size={24} 
                  />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="reveal">
              <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-orange rounded-full"></span> Get In Touch
              </h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
                Let's Discuss Your Next Project
              </h2>
              <p className="text-gray-600 text-lg mb-10">
                Ready to start building? Contact our team today for a free consultation and estimate. We're here to answer any questions you have.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl mb-1">Call Us Directly</h5>
                    <a href="tel:+27702372081" className="text-gray-600 hover:text-brand-orange text-lg transition-colors">+27 70 237 2081</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl mb-1">Email Us</h5>
                    <a href="mailto:precious.buthelezi60@example.co.za" className="text-gray-600 hover:text-brand-orange text-lg transition-colors break-all">precious.buthelezi60@example.co.za</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl mb-1">Office Location</h5>
                    <p className="text-gray-600 text-lg">Mthatha, Eastern Cape<br/>South Africa</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-xl mb-1">Business Hours</h5>
                    <p className="text-gray-600 text-lg">Mon - Fri: 08:00 AM - 17:00 PM<br/>Sat: 08:00 AM - 13:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-brand-navy p-8 md:p-10 rounded-2xl shadow-2xl reveal reveal-delay-2">
              <h3 className="text-3xl font-heading font-bold text-white mb-8">Request a Free Quote</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-300 text-sm font-medium">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-300 text-sm font-medium">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="070 237 2081" 
                      className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm font-medium">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 text-sm font-medium">Project Type</label>
                  <select className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all appearance-none">
                    <option value="" className="text-brand-navy">Select a service...</option>
                    <option value="residential" className="text-brand-navy">Residential Build</option>
                    <option value="commercial" className="text-brand-navy">Commercial Build</option>
                    <option value="renovation" className="text-brand-navy">Renovation</option>
                    <option value="other" className="text-brand-navy">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 text-sm font-medium">Project Details</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your project requirements..." 
                    className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-md transition-all transform hover:-translate-y-1 shadow-glow"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER SECTION */}
      <footer className="bg-[#050A17] text-gray-300 pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Col */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl">
                  SC
                </div>
                <span className="font-heading font-bold text-xl tracking-tight text-white">
                  Sizwe's Construction
                </span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Premium construction and contracting services in Mthatha, Eastern Cape. Building solid foundations for a better tomorrow.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-heading">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-brand-orange transition-colors flex items-center gap-2">
                      <ChevronRight size={14} className="text-brand-orange" /> {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-heading">Our Services</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ChevronRight size={14} className="text-brand-orange" /> Residential Builds</a></li>
                <li><a href="#services" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ChevronRight size={14} className="text-brand-orange" /> Commercial Construction</a></li>
                <li><a href="#services" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ChevronRight size={14} className="text-brand-orange" /> Renovations</a></li>
                <li><a href="#services" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ChevronRight size={14} className="text-brand-orange" /> Project Management</a></li>
                <li><a href="#services" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ChevronRight size={14} className="text-brand-orange" /> Civil Engineering</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-heading">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-brand-orange shrink-0 mt-1" />
                  <span>Mthatha, Eastern Cape<br/>South Africa</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-brand-orange shrink-0" />
                  <a href="tel:+27702372081" className="hover:text-white transition-colors">+27 70 237 2081</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-brand-orange shrink-0" />
                  <a href="mailto:precious.buthelezi60@example.co.za" className="hover:text-white transition-colors break-all">precious.buthelezi60@example.co.za</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Sizwe's Construction. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
