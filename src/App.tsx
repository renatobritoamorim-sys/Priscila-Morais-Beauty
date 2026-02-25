import React, { useState } from 'react';
import { Language, translations } from './translations';
import { AccordionItem } from './components/AccordionItem';
import { ServiceAccordionItem } from './components/ServiceAccordionItem';
import { 
  MapPin, MessageCircle, Phone, Instagram, Star, Navigation, Globe,
  Eye, Sparkles, Palette, Wind, Smile, Footprints, Hand, Flower2, MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

function App() {
  const [lang, setLang] = useState<Language>('BR');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [openServiceIndex, setOpenServiceIndex] = useState<number | null>(null);

  const t = translations[lang];

  const handleFaqClick = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleServiceClick = (index: number) => {
    setOpenServiceIndex(openServiceIndex === index ? null : index);
  };

  const whatsappNumber = "18609305046";
  const smsNumber = "8609305046";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappMessage)}`;
  const smsLink = `sms:${smsNumber}`;
  const googleMapsLink = "https://www.google.com/maps/dir/?api=1&destination=1840+Park+St,+Hartford,+CT+06106,+United+States";
  const instagramLink = "https://www.instagram.com/priscilamoraisbeauty?igsh=enZqZGFiZDBlbmg1";

  // Using a placeholder for Google Reviews since the user didn't provide one
  const googleReviewLink = "#"; 

  const serviceIcons = [
    Eye,        // Extensão de Cílios
    Sparkles,   // Design de sobrancelhas
    Palette,    // Design com coloração
    Wind,       // Brow Lamination
    Smile,      // Hidratação labial
    Footprints, // Plastica dos pes (Added back)
    Footprints, // Spa dos Pes
    Hand,       // Spa das mãos
    Flower2     // Vajacial
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      
      {/* Language Switcher */}
      <div className="fixed top-4 right-4 z-50 flex items-center bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm border border-gray-100">
        {(['US', 'BR', 'ES'] as Language[]).map((l, index, array) => (
          <React.Fragment key={l}>
            <button
              onClick={() => setLang(l)}
              className={`w-5 h-3.5 flex items-center justify-center transition-all duration-300 ${
                lang === l ? 'opacity-100 grayscale-0 scale-110' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'
              }`}
              title={l === 'BR' ? 'Português' : l === 'US' ? 'English' : 'Español'}
            >
              <img 
                src={`https://flagcdn.com/${l === 'US' ? 'us' : l === 'BR' ? 'br' : 'es'}.svg`}
                alt={l}
                className="w-full h-full object-cover rounded-[1px]"
              />
            </button>
            {index < array.length - 1 && (
              <div className="w-px h-2.5 bg-gray-300 mx-1.5"></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce-subtle"
        aria-label="WhatsApp"
      >
        <MessageCircle size={32} fill="currentColor" className="text-white" />
      </a>

      {/* Section 1: Hero */}
      <header className="relative h-[85vh] w-full overflow-hidden rounded-b-[3rem] shadow-xl z-0">
        <div className="absolute inset-0">
          <img 
            src="https://linkbioinsta.com/wp-content/uploads/2026/02/Priscila-Moraes-Beauty_Hartford-CT.jpeg" 
            alt="Priscila Morais Beauty" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
        <div className="absolute bottom-16 left-0 w-full text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl mb-2 drop-shadow-md"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light tracking-widest uppercase mb-2 text-[#D4AF37] drop-shadow-sm"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm opacity-90 flex items-center justify-center gap-2"
          >
            <MapPin size={14} className="text-[#D4AF37]" />
            {t.hero.location}
          </motion.p>
        </div>
      </header>

      {/* Section 2: CTA Buttons */}
      <section className="px-6 flex flex-col gap-4 max-w-md mx-auto relative z-10 -mt-8 mb-12">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#AF9356] to-[#8C7335] text-white py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 font-medium text-lg border border-[#C5A665]/30"
        >
          <MessageCircle size={22} />
          {t.cta.whatsapp}
        </a>
        <a 
          href={smsLink}
          className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 font-medium text-lg border border-gray-100"
        >
          <MessageSquare size={22} />
          {t.cta.sms}
        </a>
      </section>

      {/* Logo */}
      <div className="flex justify-center py-6">
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/02/Logo-Priscila-Morais.png" 
          alt="Logo Priscila Morais" 
          className="h-32 w-auto object-contain"
        />
      </div>

      {/* Section 3: About Me */}
      <section className="py-12 px-6 max-w-2xl mx-auto text-center">
        <h2 className="font-serif text-3xl mb-6">{t.about.title}</h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          {t.about.text}
        </p>
      </section>

      {/* Section 4: Services */}
      <section className="py-20 px-4 relative">
        {/* Decorative background blobs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-[#FBEEE6] rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"
        />

        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-12 text-center"
          >
            <span className="relative inline-block">
              {t.services.title}
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-black/10"></span>
            </span>
          </motion.h2>
          
          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            {t.services.items.map((item, index) => {
              const Icon = serviceIcons[index] || Sparkles;
              return (
                <ServiceAccordionItem
                  key={index}
                  title={item.title}
                  description={item.description}
                  isOpen={openServiceIndex === index}
                  onClick={() => handleServiceClick(index)}
                  icon={Icon}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Portfolio */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.portfolio.title}</h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
              <img 
                src={`https://linkbioinsta.com/wp-content/uploads/2026/02/Priscila-Moraes-Beauty_${num}.jpeg`}
                alt={`Portfolio ${num}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <a 
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl shadow-sm hover:opacity-90 transition-opacity font-medium"
          >
            <Instagram size={20} />
            {t.portfolio.instagramBtn}
          </a>
          <a 
            href={googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white text-gray-800 border border-gray-200 py-3 px-6 rounded-xl shadow-sm hover:bg-gray-50 transition-colors font-medium"
          >
            <Star size={20} className="text-yellow-400 fill-yellow-400" />
            {t.portfolio.googleBtn}
          </a>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-12 px-6 max-w-2xl mx-auto">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.faq.title}</h2>
        <div className="bg-gray-50 rounded-2xl shadow-sm p-6 border border-gray-100">
          {t.faq.items.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.q}
              answer={item.a}
              isOpen={openFaqIndex === index}
              onClick={() => handleFaqClick(index)}
            />
          ))}
        </div>
      </section>

      {/* Section 7: Hours */}
      <section className="py-12 px-6 text-center bg-gray-50 border-y border-gray-100">
        <h2 className="font-serif text-3xl mb-4">{t.hours.title}</h2>
        <p className="text-xl text-gray-700">{t.hours.text}</p>
      </section>

      {/* Section 8: Location */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.location.title}</h2>
        <div className="bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="relative w-full h-64 bg-gray-200 rounded-xl overflow-hidden mb-6 group">
            <iframe 
              src="https://maps.google.com/maps?q=1840+Park+St,+Hartford,+CT+06106&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
              className="absolute inset-0"
            ></iframe>
            <a 
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center"
              aria-label={t.location.button}
            >
              <span className="sr-only">{t.location.button}</span>
            </a>
          </div>
          
          <div className="text-center">
            <p className="text-gray-600 mb-4">{t.location.address}</p>
            <a 
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4285F4] text-white py-3 px-8 rounded-xl shadow-sm hover:bg-[#3367D6] transition-colors font-medium"
            >
              <Navigation size={20} />
              {t.location.button}
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Footer */}
      <footer className="bg-gradient-to-r from-[#AF9356] to-[#8C7335] pt-12 pb-8 px-6 text-center text-white">
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/02/Logo-Priscila-Morais.png" 
          alt="Priscila Morais Beauty Logo" 
          className="h-24 w-24 mx-auto mb-6 object-cover rounded-full drop-shadow-sm"
        />
        <h3 className="font-serif text-2xl mb-4 drop-shadow-sm">Priscila Morais Beauty</h3>
        <p className="text-white/90 mb-2">1840 Park St, Hartford, CT 06106</p>
        <p className="text-white/90 mb-6">{t.footer.contact}: (860) 930-5046</p>
        
        <div className="flex flex-col gap-2 text-sm text-white/80">
          <p>{t.footer.payment}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
