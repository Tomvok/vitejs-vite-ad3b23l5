import React, { useState, useEffect } from 'react';
import { Globe, MapPin, Phone, Mail, Check, Star, ArrowRight, Menu, X, Video, Users, Megaphone, PenTool, Layers, Instagram, Smartphone, Camera } from 'lucide-react';

const GastroAtelier = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth Scroll Funktion für interne Links
  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsMenuOpen(false); // Menü schließen nach Klick (mobil)
        }
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => link.addEventListener('click', handleScroll));

    return () => {
      links.forEach(link => link.removeEventListener('click', handleScroll));
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="font-sans antialiased text-slate-800 bg-white selection:bg-amber-100 selection:text-amber-900">
      {/* Styles für Fonts & Animationen */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');
          
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Inter', sans-serif; }
          
          html { scroll-behavior: smooth; }
          
          .animate-blob {
            animation: blob 7s infinite;
          }
          
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
        `}
      </style>

      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#" className="flex items-center group">
              <span className="font-serif text-2xl font-bold tracking-tight text-slate-900 group-hover:text-amber-700 transition-colors">
                GASTRO<span className="text-amber-700 italic">ATELIER</span>
              </span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#philosophie" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-amber-700 after:left-0 after:-bottom-1 after:transition-all hover:after:w-full">Philosophie</a>
              <a href="#leistungen" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-amber-700 after:left-0 after:-bottom-1 after:transition-all hover:after:w-full">Leistungen</a>
              <a href="#preise" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-amber-700 after:left-0 after:-bottom-1 after:transition-all hover:after:w-full">Preise</a>
              <a href="#kontakt" className="px-6 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition shadow-lg transform hover:-translate-y-0.5">
                Termin vereinbaren
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-900 focus:outline-none p-2 hover:bg-slate-100 rounded-sm">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-xl">
            <div className="px-4 pt-4 pb-6 space-y-4">
              <a href="#philosophie" className="block text-base font-medium text-slate-700 hover:text-amber-700 py-2 border-b border-stone-50">Philosophie</a>
              <a href="#leistungen" className="block text-base font-medium text-slate-700 hover:text-amber-700 py-2 border-b border-stone-50">Leistungen</a>
              <a href="#preise" className="block text-base font-medium text-slate-700 hover:text-amber-700 py-2 border-b border-stone-50">Preise</a>
              <a href="#kontakt" className="block w-full text-center px-6 py-3 bg-slate-900 text-white font-medium rounded-sm mt-4 active:bg-slate-800" onClick={() => setIsMenuOpen(false)}>
                Termin vereinbaren
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-l from-amber-900 to-transparent"></div>
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Edles Restaurant Ambiente" 
            className="w-full h-full object-cover grayscale mix-blend-overlay"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-amber-900/30 border border-amber-700/50 text-amber-500 text-xs font-semibold tracking-wider uppercase mb-6 animate-pulse">
            Für gehobene Ansprüche
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 leading-tight">
            Ihr Restaurant. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600 italic">
              Meisterhaft inszeniert.
            </span>
          </h1>
          
          {/* HERO TEXT */}
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-slate-300 font-light leading-relaxed">
            <strong className="text-white font-medium">Keine Experimente. Kein 08/15.</strong><br className="hidden md:block" />
            Wir bieten Ihnen die Ruhe, die Sie im Tagesgeschäft brauchen. Während Sie kochen, sorgen wir im Hintergrund für einen makellosen digitalen Auftritt. <br className="hidden md:block" />
            Keine komplizierte Technik, keine ständigen Rückfragen.
            <span className="block mt-6 text-amber-500 font-serif text-2xl md:text-3xl italic">einfach Perfektion, die für Sie arbeitet.</span>
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="#preise" className="px-8 py-4 bg-amber-700 text-white font-medium rounded-sm hover:bg-amber-600 transition shadow-xl shadow-amber-900/20 flex items-center justify-center gap-2 transform hover:-translate-y-1">
              Angebot ansehen <ArrowRight size={18} />
            </a>
            <a href="#philosophie" className="px-8 py-4 bg-transparent border border-slate-600 text-slate-300 font-medium rounded-sm hover:bg-white/5 transition flex items-center justify-center hover:text-white hover:border-slate-400">
              Unsere Philosophie
            </a>
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE SECTION */}
      <section id="philosophie" className="py-20 bg-stone-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">
                Sie kümmern sich um die Küche.<br/>
                Wir kümmern uns um den Rest.
              </h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Ein hervorragendes Menü nützt nichts, wenn niemand davon weiß. Doch zwischen Einkauf, Personalplanung und Küche bleibt oft keine Zeit für Website-Pflege, Google-Bewertungen oder Speisekarten-Design.
                </p>
                <p>
                  <strong>Hier kommt das Gastro Atelier ins Spiel.</strong>
                </p>
                <p>
                  Wir verstehen uns als Handwerker für Ihren digitalen Auftritt. Mit Handschlag-Qualität und modernster Technik sorgen wir dafür, dass Ihr Online-Auftritt dem Niveau Ihrer Küche entspricht.
                </p>
                
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-full text-amber-700"><Check size={20} /></div>
                    <span className="font-medium text-slate-900">Ein Ansprechpartner</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-full text-amber-700"><Check size={20} /></div>
                    <span className="font-medium text-slate-900">Festpreis-Garantie</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-full text-amber-700"><Check size={20} /></div>
                    <span className="font-medium text-slate-900">Änderungen in 24h</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-full text-amber-700"><Check size={20} /></div>
                    <span className="font-medium text-slate-900">Druck & Digital</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
                alt="Chef working on details" 
                className="relative rounded-sm shadow-2xl grayscale transition hover:grayscale-0 duration-700"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-xl border border-stone-100 max-w-xs z-10">
                <p className="font-serif italic text-lg text-slate-800">"Endlich sieht unser Restaurant im Netz so gut aus, wie es schmeckt."</p>
                <p className="text-sm text-amber-700 mt-2 font-bold uppercase tracking-wider">- Giovanni R., Inhaber</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section id="leistungen" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2">Unser Handwerk</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Alles aus einer Manufaktur</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group p-8 border border-stone-100 hover:border-amber-200 bg-white hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="w-14 h-14 bg-slate-50 text-slate-900 group-hover:bg-amber-700 group-hover:text-white flex items-center justify-center rounded-sm transition-colors duration-300 mb-6">
                <Globe size={28} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Webseite & Technik</h4>
              <p className="text-slate-600 leading-relaxed mb-4">
                Keine Baukasten-Optik. Wir erstellen eine maßgeschneiderte, mobil-optimierte Webseite, die Ihre Gäste sofort zur Reservierung führt. Inklusive Hosting, Domain und Sicherheit.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 border-t border-stone-100 pt-4">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Perfekt auf allen Geräten (Handy, Tablet, PC)</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Google Optimierung (SEO)</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="group p-8 border border-stone-100 hover:border-amber-200 bg-white hover:shadow-xl transition-all duration-300 rounded-sm relative">
               <div className="absolute top-0 right-0 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 uppercase tracking-wide">Im Paket Inklusive</div>
              <div className="w-14 h-14 bg-slate-50 text-slate-900 group-hover:bg-amber-700 group-hover:text-white flex items-center justify-center rounded-sm transition-colors duration-300 mb-6">
                <Camera size={28} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Fotografie & Design</h4>
              <p className="text-slate-600 leading-relaxed mb-4">
                Wir essen mit den Augen. Wir kommen persönlich vorbei und setzen Ihre Gerichte und Räumlichkeiten professionell in Szene. Dazu gestalten wir Ihre Speisekarte neu.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 border-t border-stone-100 pt-4">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Profi-Shooting vor Ort</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Hochwertiges Kartendesign</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="group p-8 border border-stone-100 hover:border-amber-200 bg-white hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="w-14 h-14 bg-slate-50 text-slate-900 group-hover:bg-amber-700 group-hover:text-white flex items-center justify-center rounded-sm transition-colors duration-300 mb-6">
                <MapPin size={28} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Sichtbarkeit & Druck</h4>
              <p className="text-slate-600 leading-relaxed mb-4">
                Wir sorgen dafür, dass Sie bei Google gefunden werden. Zusätzlich kümmern wir uns um den Druck Ihrer Karten und liefern diese direkt in Ihr Restaurant.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 border-t border-stone-100 pt-4">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Google Maps Pflege</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Jährlicher Kartennachdruck</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION - 3 MODELS FINAL */}
      <section id="preise" className="py-24 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              Investitionen, <br/>
              <span className="text-amber-500">die sich auszahlen.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Vom schnellen Start bis zur totalen Markt-Dominanz. Wählen Sie, wie schnell Sie wachsen wollen.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* PAKET 1: START (Digital) */}
            <div className="bg-slate-800/50 rounded-sm p-8 border border-slate-700 hover:border-slate-600 transition duration-300 flex flex-col h-full opacity-90 hover:opacity-100">
              <div className="border-b border-slate-700 pb-6 mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Gastro Start</h3>
                <p className="text-slate-400 text-sm h-14">Die digitale Visitenkarte. Für Imbisse und Lieferdienste, die schnell auffindbar sein müssen.</p>
                <div className="mt-6">
                  <span className="text-3xl font-serif font-bold text-white">690€</span> <span className="text-slate-500 text-sm">Setup</span>
                  <div className="text-amber-500 font-medium text-sm mt-1">+ 89€ / Monat</div>
                </div>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300 flex-grow">
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Onepager Webseite (1 Seite)</span></li>
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Digitale Speisekarte (PDF & QR)</span></li>
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Google Maps Basis-Eintrag</span></li>
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Domain & Hosting inkl.</span></li>
                <li className="flex items-start gap-3 text-slate-600"><X size={16} className="shrink-0 mt-0.5" /> <span>Kein Fotoshooting</span></li>
                <li className="flex items-start gap-3 text-slate-600"><X size={16} className="shrink-0 mt-0.5" /> <span>Kein Druckservice</span></li>
              </ul>
              <a href="#kontakt" className="block w-full py-3 border border-slate-600 text-white font-medium rounded-sm hover:bg-slate-700 text-center transition mt-auto" onClick={() => setIsMenuOpen(false)}>
                Start wählen
              </a>
            </div>

            {/* PAKET 2: PRO (Bestseller) */}
            <div className="relative bg-white text-slate-900 rounded-sm p-8 lg:p-10 shadow-2xl transform lg:-translate-y-4 border-2 border-amber-600 z-10 flex flex-col h-full">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-600 text-white px-6 py-1 rounded-sm text-sm font-bold uppercase tracking-wider shadow-lg">
                Bestseller
              </div>
              
              <div className="border-b border-stone-200 pb-6 mb-6 text-center">
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Gastro Pro</h3>
                <p className="text-slate-500 text-sm h-14 flex items-center justify-center">Das Rundum-Sorglos Paket. Wir ersetzen Ihre komplette Marketing-Abteilung.</p>
                <div className="mt-6">
                  <span className="text-4xl font-serif font-bold text-slate-900">1.249€</span> <span className="text-slate-500 text-sm">Setup</span>
                  <div className="text-amber-700 font-bold bg-amber-50 inline-block px-3 py-1 rounded-sm text-sm mt-2">
                    + 199€ / Monat
                  </div>
                </div>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-700 font-medium flex-grow">
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span><strong>Profi-Fotoshooting</strong> vor Ort</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span>Premium Webseite (Mehrseitig)</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span><strong>Digitale Karte & QR-Updates</strong></span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span><strong>30x Speisekarten</strong> (Design & Druck)</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span><strong>Start-Paket: 500 Flyer</strong> (Einmalig)</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Smartphone size={14} className="text-amber-700 shrink-0" /></div> <span><strong>Social Media Start-Hilfe</strong> (Setup)</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span>20x QR-Tisch-Sticker</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span>Google Maps Management</span></li>
                <li className="flex items-start gap-3"><div className="bg-amber-100 p-0.5 rounded-full"><Check size={14} className="text-amber-700 shrink-0" /></div> <span>Jahres-Flat: <strong>30 neue Karten</strong> inkl.</span></li>
              </ul>
              <a href="#kontakt" className="block w-full py-4 bg-slate-900 text-white font-bold rounded-sm hover:bg-slate-800 shadow-lg text-center transition flex justify-center items-center gap-2 mt-auto" onClick={() => setIsMenuOpen(false)}>
                Pro wählen <ArrowRight size={18} />
              </a>
            </div>

            {/* PAKET 3: ELITE (Marktführer) */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-sm p-8 border border-amber-900/30 hover:border-amber-700/50 transition duration-300 flex flex-col h-full shadow-xl">
              <div className="border-b border-slate-700 pb-6 mb-6">
                <h3 className="text-xl font-bold text-amber-500 mb-2 flex items-center gap-2">Gastro Elite <Star size={16} fill="currentColor" /></h3>
                <p className="text-slate-400 text-sm h-14">Die komplette Transformation. Image-Film, Mitarbeiter-Gewinnung & Marken-Aufbau.</p>
                <div className="mt-6">
                  <span className="text-3xl font-serif font-bold text-white">2.449€</span> <span className="text-slate-500 text-sm">Setup</span>
                  <div className="text-amber-500 font-medium text-sm mt-1">+ 349€ / Monat</div>
                </div>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300 flex-grow">
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Alles aus Gastro Pro</span></li>
                {/* HIGH VALUE ITEMS */}
                <li className="flex items-start gap-3"><Video size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span className="text-white font-medium">4K Image-Film (Web & Social)</span></li>
                <li className="flex items-start gap-3"><Users size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span className="text-white font-medium">Mitarbeiter-Recruiting Seite</span></li>
                <li className="flex items-start gap-3"><PenTool size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Logo & Branding Refresh</span></li>
                <li className="flex items-start gap-3"><Megaphone size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Monatlicher Event-Post (Design & Text)</span></li>
                <li className="flex items-start gap-3"><Layers size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>4x Jahr Flyer-Service</strong> (Design & Druck)</span></li>
                <li className="flex items-start gap-3"><Star size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>Bewertungs-Boost System</span></li>
                <li className="flex items-start gap-3"><Check size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>VIP Chef-Support (Priorisiert)</span></li>
              </ul>
              <a href="#kontakt" className="block w-full py-3 border border-amber-900/50 text-amber-500 font-medium rounded-sm hover:bg-amber-900/20 text-center transition mt-auto" onClick={() => setIsMenuOpen(false)}>
                Elite anfragen
              </a>
            </div>

          </div>
          
          <p className="text-center text-slate-500 text-sm mt-12">
            Alle Preise zzgl. gesetzlicher MwSt. Mindestlaufzeit 24 Monate für Setup-Rabatt.
          </p>
        </div>
      </section>

      {/* SHOWCASE / FAKE PORTFOLIO */}
      <section className="py-20 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slate-900">Einblicke in unsere Arbeit</h2>
            <p className="text-slate-600 mt-4">Ästhetik, die Gäste überzeugt.</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
             {/* Mockup 1: Phone */}
             <div className="relative group">
                <div className="absolute inset-0 bg-black/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center z-10">
                    <span className="text-white font-serif italic text-xl">Modernes Webdesign</span>
                </div>
                <img src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Mobile Webdesign" className="w-64 rounded-3xl shadow-xl border-8 border-slate-800 relative z-0" />
             </div>
             
             {/* Mockup 2: Menu */}
             <div className="relative group mt-8 md:mt-0">
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center z-10">
                     <span className="text-white font-serif italic text-xl">Print Design</span>
                </div>
                <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Speisekarte Design" className="w-80 shadow-2xl rotate-2 hover:rotate-0 transition duration-500 border border-stone-200 bg-white p-2 relative z-0" />
             </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section className="py-20 bg-white border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Gastro Atelier</h2>
          <p className="text-lg text-slate-600 leading-relaxed italic">
            "Ich habe das Gastro Atelier gegründet, weil ich gesehen habe, wie viele exzellente Restaurants unter einem schlechten digitalen Auftritt leiden. Mein Anspruch ist es, Ihr Restaurant so hochwertig im Netz zu präsentieren, wie Sie es jeden Tag auf dem Teller tun. Mit Zuverlässigkeit und Leidenschaft."
          </p>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="kontakt" className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <span className="font-serif text-2xl font-bold text-white block mb-6">
                GASTRO<span className="text-amber-600 italic">ATELIER</span>
              </span>
              <p className="mb-6 leading-relaxed">
                Lassen Sie uns unverbindlich über Ihr Restaurant sprechen. 
                Wir finden heraus, wie wir Ihre Tische füllen können.
              </p>
              <div className="space-y-4">
                <a href="tel:+491792317029" className="flex items-center gap-3 text-white hover:text-amber-500 transition group">
                  <div className="p-2 bg-slate-800 rounded-full group-hover:bg-amber-900/50 transition"><Phone size={18} /></div> +49 (0) 179 231 7029
                </a>
                <a href="mailto:info@gastro-atelier.de" className="flex items-center gap-3 text-white hover:text-amber-500 transition group">
                   <div className="p-2 bg-slate-800 rounded-full group-hover:bg-amber-900/50 transition"><Mail size={18} /></div> info@gastro-atelier.de
                </a>
              </div>
            </div>
            
            <div>
               <h4 className="text-white font-bold mb-6 flex items-center gap-2"><div className="w-1 h-6 bg-amber-600"></div> Schnellkontakt</h4>
               <form 
                 action="https://formsubmit.co/info@gastro-atelier.de" 
                 method="POST" 
                 className="space-y-4"
               >
                 <input type="hidden" name="_next" value={typeof window !== 'undefined' ? window.location.href : ''} />
                 <input type="hidden" name="_subject" value="Neue Anfrage via Gastro Atelier" />
                 <input type="text" name="_honey" style={{display: 'none'}} />

                 <input 
                   type="text" 
                   name="restaurant" 
                   placeholder="Name des Restaurants" 
                   required
                   className="w-full bg-slate-800 border border-slate-700 rounded-sm px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-600 transition focus:bg-slate-800/80" 
                 />
                 <input 
                   type="text" 
                   name="telefon" 
                   placeholder="Ihre Telefonnummer" 
                   required
                   className="w-full bg-slate-800 border border-slate-700 rounded-sm px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-600 transition focus:bg-slate-800/80" 
                 />
                 <button className="w-full bg-amber-700 text-white font-bold py-3 rounded-sm hover:bg-amber-600 transition shadow-lg hover:shadow-amber-900/20">Rückruf anfordern</button>
               </form>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between text-sm">
            <p>&copy; {new Date().getFullYear()} Gastro Atelier. Alle Rechte vorbehalten.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Impressum</a>
              <a href="#" className="hover:text-white transition">Datenschutz</a>
              <a href="#" className="hover:text-white transition">AGB</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GastroAtelier;