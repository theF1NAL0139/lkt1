import React from 'react';
import { motion } from 'framer-motion';
import { TEXT_CONTENT } from '../data/content';
import Navbar from '../components/layout/Navbar';
import ServiceCard from '../components/ui/ServiceCard';
import Footer from '../components/layout/Footer';
import Wireframe from '../components/ui/Wireframe';

const Services = () => {
  const { intro, list } = TEXT_CONTENT.serviceDetails;

  return (
    <div className="font-sans text-slate-800">
      <Navbar />

      {/* Hero Header */}
      <div className="relative pt-36 pb-24 bg-lkt-base text-white overflow-hidden">
         {/* ТЗ: Абстрактное индустриальное фото */}
         <div className="absolute inset-0 z-0">
            <Wireframe text="IMG: Abstract Industrial Collage (Darkened)" height="h-full" className="opacity-40" />
         </div>

        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-6 max-w-4xl relative z-10 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {intro.title}
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed">
            {intro.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Services List */}
      <section className="bg-white">
        <div className="container mx-auto px-6">
          {list.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.desc}
              icon={service.icon}
              features={service.features}
              reverse={service.reverse}
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-lkt-dark text-center relative overflow-hidden">
        {/* ТЗ: Фон Паттерн */}
        <div className="absolute inset-0 opacity-10">
             <Wireframe text="BG: Tech Pattern / Circuitry" height="h-full" className="border-0 bg-transparent" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4">
            Готовы к цифровой трансформации?
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Наши эксперты готовы детально обсудить ваш проект и предложить индивидуальное решение.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-lkt-red text-white px-10 py-4 rounded-sm font-bold shadow-lg hover:bg-red-700 transition-colors uppercase tracking-wide"
          >
            Записаться на консультацию
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;