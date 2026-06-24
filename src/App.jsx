import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Globe, CheckCircle2, Users, 
  Award, Briefcase, GraduationCap, ChevronRight, ArrowRight,
  ShieldCheck, HeartPulse, Stethoscope, ClipboardList, MessageCircle, Send, Camera, Share2,  Headset, Truck, KanbanSquare, Boxes
} from 'lucide-react';
import { cn } from './utils/cn';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-lg py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
            <Globe className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight transition-colors duration-300",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            BLUESTAR <span className="text-blue-500">ALLIANCE</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all hover:text-blue-500 relative group",
                isScrolled ? "text-slate-600" : "text-white/90"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-0.5"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-slate-900" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-slate-900" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-white z-40 transition-transform duration-500 md:hidden",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col h-full pt-24 px-8 gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-semibold text-slate-800"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-blue-600 text-white text-center py-4 rounded-xl font-bold mt-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://plus.unsplash.com/premium_photo-1661932816149-291a447e3022?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Healthcare background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-blue-400 text-sm font-medium tracking-wide uppercase">Leading Recruitment Agency</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1]">
            Global Talents, <br />
            <span className="text-blue-500">Unmatched Care.</span>
          </h1>
          
          <p className="text-slate-300 text-lg md:text-xl max-w-lg leading-relaxed">
            Bluestar Alliance connects the world's most dedicated workers with prestigious  institutions across the globe.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2 group">
              Explore Opportunities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition-all">
              Our Services
            </button>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-white">
                  {i === 4 ? "+5k" : <Users className="w-5 h-5" />}
                </div>
              ))}
            </div>
            <div className="text-slate-400 text-sm">
              <span className="text-white font-bold block">1000+ Placements</span>
              Globally recognized recruitment.
            </div>
          </div>
        </div>

        {/* Floating Card UI for 2026 feel */}
        <div className="hidden md:block relative">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl animate-float">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
                <ShieldCheck className="text-white w-7 h-7" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Verified Excellence</h3>
                <p className="text-slate-400 text-sm">100% Ethical Recruitment</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Visa Success Rate', val: '99%' },
                { label: 'Global Network', val: '24+ Countries' },
                { label: 'Clinical Compliance', val: '100%' },
              ].map((stat) => (
                <div key={stat.label} className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-slate-300 text-sm">{stat.label}</span>
                  <span className="text-white font-bold">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Years Experience', value: '6+', icon: Award },
    { label: 'Global Placements', value: '1000+', icon: Users },
    { label: 'Partner Companies', value: '50+', icon: Briefcase },
    { label: 'Client Satisfaction', value: '98%', icon: HeartPulse },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors group-hover:bg-blue-600">
                <stat.icon className="w-8 h-8 text-blue-600 transition-colors group-hover:text-white" />
              </div>
              <h4 className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</h4>
              <p className="text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Virtual Assistant",
      desc: "Specialized placements for Registered Virtual Assistant in various specialties across USA, UK, and UAE.",
      icon: Headset,
      color: "bg-blue-500"
    },
    {
      title: "Forklift Driver",
      desc: "Empowering Forklift Driver with international opportunities in leading companies.",
      icon: Truck,
      color: "bg-purple-500"
    },
    {
      title: "Product Management",
      desc: "Decides what features a product should have in multi-national firms across the globe.",
      icon: KanbanSquare,
      color: "bg-emerald-500"
    },
    {
      title: "Warehouse Associate",
      desc: "Full time warehouse associate with professional registration, background checks, and visas.",
      icon: Boxes,
      color: "bg-amber-500"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Comprehensive Recruitment Solutions</h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            We bridge the gap between diligent workers and global demand with tailored recruitment pathways.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", service.color)}>
                <service.icon className="text-white w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed mb-6">
                {service.desc}
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Consultation", desc: "Understanding your career goals and professional background." },
    { title: "Screening", desc: "Thorough verification of credentials and competence." },
    { title: "Placement", desc: "Matching you with the ideal employer based on your skills." },
    { title: "Deployment", desc: "Complete support with visa, travel, and local integration." }
  ];

  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">The Journey</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">How We Work</h3>
            <div className="space-y-10">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600 border-2 border-blue-200">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-slate-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
             <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
               <img 
                 src="https://i.pinimg.com/1200x/08/aa/83/08aa8332c543af45cdcd72d4d9e5cd27.jpg" 
                 alt="Process"
                 className="w-full h-full object-cover"
               />
             </div>
             {/* Decorative Elements */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://i.pinimg.com/736x/34/6a/cb/346acbae6ea6046e42097c4a9192735a.jpg" className="rounded-2xl mt-8" alt="About 1" />
              <img src="https://images.unsplash.com/photo-1589793463357-5fb813435467?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="rounded-2xl" alt="About 2" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 p-8 rounded-2xl shadow-xl text-center">
              <span className="text-4xl font-bold block">6+</span>
              <span className="text-sm uppercase font-semibold">Years of Trust</span>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-blue-500 font-bold uppercase tracking-wider text-sm">About Bluestar Alliance</h2>
            <h3 className="text-4xl md:text-5xl font-bold leading-tight">Empowering Workers <br />Beyond Borders</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Bluestar Alliance Company is a premier international recruitment agency. We specialize in sourcing, screening, and deploying top-tier talent to institutions that demand excellence.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Ethical Recruitment Practices",
                "Personalized Candidate Care",
                "Global Compliance Expertise",
                "24/7 Deployment Support"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-bold hover:bg-blue-500 hover:text-white transition-all">
              Discover Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      text: "Bluestar Alliance made my dream of working in the US a reality. Their support throughout the visa process was exceptional.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Folk Lifter",
      text: "The team is professional, transparent, and truly cares about your career progression. Highly recommended!",
      rating: 5
    },
    {
      name: "Emma Williams",
      role: "HR Manager",
      text: "From screening to deployment, the process was seamless. I felt supported every step of the way.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">Testimonials</h2>
        <h3 className="text-4xl font-bold text-slate-900">What Our Candidates Say</h3>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">★</span>
              ))}
            </div>
            <p className="text-slate-600 italic mb-6">"{review.text}"</p>
            <div>
              <p className="font-bold text-slate-900">{review.name}</p>
              <p className="text-blue-600 text-sm font-medium">{review.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-blue-600 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
          {/* Decorative Pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to take the <br />next step?</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Our Headquarters</p>
                    <p className="text-blue-100">150, West Jefferson Avenue, Detroit, <br />Michigan, United States</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Email Us</p>
                    <p className="text-blue-100">bluestaralliancecompanyltd@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl">
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white">
                    <option>Tech Career</option>
                    <option>Engineering Career</option>
                    <option>Virtual Assistant</option>
                    <option>Partnership Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Globe className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                BLUESTAR <span className="text-blue-500">ALLIANCE</span>
              </span>
            </div>
            <p className="leading-relaxed">
              Global leaders in recruitment, connecting professional excellence with world-class  institutions.
            </p>
<div className="flex gap-4">
  <a 
    href="https://www.facebook.com/share/1H4b18diUW/" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all"
  >
    {/* Safe SVG fallback so it never crashes even if the import fails */}
    <svg 
      className="w-5 h-5 fill-current" 
      viewBox="0 0 24 24" 
      aria-hidden="true"
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  </a>
</div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Latest Jobs', 'Services', 'Our Process', 'Contact Us'].map((link) => (
                <li key={link}><a href="#" className="hover:text-blue-500 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['Virtual Assistant', 'Tech Careers', 'Customer Service Representative', 'Global Compliance', 'Visa Assistance'].map((link) => (
                <li key={link}><a href="#" className="hover:text-blue-500 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="mb-4">Get the latest job updates.</p>
            <div className="relative">
              <input type="email" className="w-full bg-slate-800 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-blue-500" placeholder="Your email" />
              <button className="absolute right-2 top-2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-all">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-10 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Bluestar Alliance Company Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
