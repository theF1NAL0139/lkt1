import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { TEXT_CONTENT } from '../data/content';
import Navbar from '../components/layout/Navbar';
import Industry40 from '../components/sections/Industry40';
import ContactForm from '../components/sections/ContactForm';
import Footer from '../components/layout/Footer';
import Wireframe from '../components/ui/Wireframe';

const Home = () => {
  return (
    <div className="font-sans text-slate-800">
      <Navbar />
      
      {/* HERO SECTION */}
      <header className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        {/* ТЗ: Современный машинный цех / Линия с затемнением */}
        <div className="absolute inset-0 z-0">
            <Wireframe text="IMG: Modern Machine Shop / Production Line (Dark Overlay)" height="h-full" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl bg-white/95 p-8 backdrop-blur-sm rounded-sm border-l-4 border-lkt-red shadow-xl"
          >
            <div className="inline-block px-3 py-1 bg-slate-200 text-lkt-base text-xs font-bold uppercase tracking-widest mb-4 rounded-sm">
              LKT Group GmbH
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-lkt-base">
              {TEXT_CONTENT.hero.title}
            </h1>
            <p className="text-lg text-slate-600 mb-8 pl-4 border-l-2 border-gray-300">
              {TEXT_CONTENT.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-lkt-red text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors shadow-lg">
                {TEXT_CONTENT.hero.primaryBtn} <ArrowRight size={20} />
              </a>
              <a href="#services" className="bg-white border-2 border-lkt-base text-lkt-base px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-lkt-base hover:text-white transition-colors">
                {TEXT_CONTENT.hero.secondaryBtn}
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* BRANDS SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Own Brands */}
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-lkt-red block"></span>
                {TEXT_CONTENT.brands.ownTitle}
              </h3>
              <p className="text-slate-600 mb-8">{TEXT_CONTENT.brands.ownDesc}</p>
              
              {/* ТЗ: Сетка собственных марок */}
              <div className="grid grid-cols-3 gap-4">
                {[1,2,3].map(i => (
                  <Wireframe key={i} text="OWN BRAND LOGO / PRODUCT PHOTO" height="h-24" className="bg-slate-50" />
                ))}
              </div>
            </div>

            {/* Partner Brands */}
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-lkt-base block"></span>
                {TEXT_CONTENT.brands.partnerTitle}
              </h3>
              <p className="text-slate-600 mb-8">{TEXT_CONTENT.brands.partnerDesc}</p>
              
              {/* ТЗ: Сетка логотипов партнеров */}
              <div className="grid grid-cols-3 gap-4">
                {[1,2,3,4,5,6].map(i => (
                  <Wireframe key={i} text="PARTNER LOGO (BW Style)" height="h-24" className="bg-slate-50" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES / SERVICES TEASER */}
      <section className="py-20 bg-lkt-light relative" id="services">
        {/* ТЗ: Текстура фона обещания услуг */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Wireframe text="BG: Geometric Pattern / Texture" height="h-full" className="bg-transparent border-0" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-lkt-base mb-6">Отраслевая экспертиза</h2>
            
            {/* ТЗ: Иконки отраслей */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {TEXT_CONTENT.industries.list.map((ind, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
                  <span className="text-pink-500 text-[10px] font-bold border border-pink-500 border-dashed px-1">🌸 ICON</span>
                  <span className="text-sm font-medium text-slate-600">{ind}</span>
                </div>
              ))}
            </div>

            {/* ТЗ: Коллаж отраслей */}
            <Wireframe text="COLLAGE: Mills, Distillery, Chocolate Factory (Uniform Colors)" height="h-64" className="max-w-5xl mx-auto rounded-lg shadow-inner bg-white" />
          </div>

          {/* Service Cards Teaser */}
          <div className="grid md:grid-cols-3 gap-8">
            {TEXT_CONTENT.services.items.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-lkt-base group relative">
                  <div className="mb-4 text-lkt-red group-hover:scale-110 transition-transform origin-left relative z-10">
                    <Icon size={40} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-lkt-base relative z-10">{service.title}</h3>
                  <p className="text-slate-600 mb-4 relative z-10">{service.desc}</p>
                  <a href="#" className="text-lkt-red font-semibold flex items-center gap-1 text-sm hover:underline relative z-10">
                    Подробнее <ChevronRight size={16} />
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIE 4.0 HIGHLIGHT */}
      <Industry40 />

      {/* CONTACT FORM */}
      <ContactForm />

      <Footer />
    </div>
  );
};

export default Home;