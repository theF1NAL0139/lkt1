import React from 'react';
import { motion } from 'framer-motion';
import { TEXT_CONTENT } from '../data/content';
import Navbar from '../components/layout/Navbar';
import ContactForm from '../components/sections/ContactForm';
import Footer from '../components/layout/Footer';
import Wireframe from '../components/ui/Wireframe';

const About = () => {
  const { hero, mission, values, structure } = TEXT_CONTENT.about;

  return (
    <div className="font-sans text-slate-800">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-lkt-base text-white py-40 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
            <Wireframe text="IMG: HQ Building Exterior / Team in Meeting Room (Darkened)" height="h-full" className="opacity-30" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto"
          >
            {hero.subtitle}
          </motion.p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-lkt-red font-bold uppercase tracking-widest text-sm mb-4 block">
              LKT Group GmbH
            </span>
            <h2 className="text-3xl font-bold text-lkt-base mb-8">{mission.title}</h2>
            <p className="text-2xl font-light italic text-slate-600 leading-relaxed border-l-4 border-lkt-red pl-6">
              "{mission.text}"
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-lkt-light">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-bold text-lkt-base">Наши ценности</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-lg shadow-sm border-t-4 border-transparent hover:border-lkt-red transition-all group"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-lkt-base group-hover:bg-lkt-red group-hover:text-white transition-colors relative">
                    <Icon size={32} />
                    {/* Зеленый бейдж */}
                    <div className="absolute -top-1 -right-1 text-[10px] text-emerald-600 bg-white border border-emerald-600 px-1 rounded-full">🌿 ICON</div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-lkt-base">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structure Section */}
      <section className="py-24 bg-lkt-dark text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
            <Wireframe text="IMG: Futuristic Smart Factory / Glowing AR Lines" height="h-full" className="bg-transparent border-emerald-600" />
         </div>

         <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16 relative z-10">
            <div className="md:w-1/2">
               <h2 className="text-3xl font-bold mb-6">{structure.title}</h2>
               <p className="text-slate-300 text-lg leading-relaxed mb-8">{structure.desc}</p>
               <ul className="space-y-3 text-slate-300">
                  {/* Точки списка теперь красные (были голубые) */}
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-lkt-red rounded-full"></span> Разработка собственных марок</li>
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-lkt-red rounded-full"></span> Официальная дистрибуция</li>
                  <li className="flex items-center gap-2"><span className="w-2 h-2 bg-lkt-red rounded-full"></span> Инжиниринг и R&D</li>
               </ul>
            </div>
            <div className="md:w-1/2 w-full">
               <Wireframe text="INFOGRAPHIC: Structure Scheme (Trade + Engineering + Production = LKT)" height="h-80" className="bg-slate-800/80 rounded-xl" />
            </div>
         </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
};

export default About;