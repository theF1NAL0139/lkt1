import React from 'react';
import { motion } from 'framer-motion';
import { TEXT_CONTENT } from '../../data/content';
import Wireframe from '../ui/Wireframe';

const Industry40 = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-24 bg-lkt-dark relative overflow-hidden">
      {/* Убрали синие пятна, теперь строгий темный фон */}
      {/* Вайрфрейм с зеленым бордером */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Wireframe text="BG: Dark Industrial Grid / Red Accents" height="h-full" className="bg-transparent border-emerald-600/30 text-emerald-500" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="lg:w-1/2">
            <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
            >
            {/* Голубой текст заменен на красный */}
            <span className="text-lkt-red font-bold uppercase tracking-widest text-sm mb-2 block">
                Industrie 4.0
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {TEXT_CONTENT.industry40.title}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {TEXT_CONTENT.industry40.description}
            </p>
            
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
                {TEXT_CONTENT.industry40.features.map((item, index) => {
                const Icon = item.icon;
                return (
                    <motion.div 
                    key={index} 
                    variants={itemVariants}
                    // Ховер теперь красный
                    className="bg-slate-800/80 backdrop-blur-sm border border-slate-600 p-4 rounded-lg flex items-start gap-4 hover:border-lkt-red transition-colors group"
                    >
                    {/* Иконка красная при наведении */}
                    <div className="text-slate-400 group-hover:text-lkt-red mt-1 transition-colors">
                        <Icon size={20} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm">{item.title}</h4>
                        <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                    </div>
                    </motion.div>
                );
                })}
            </motion.div>
            </motion.div>
        </div>

        {/* ТЗ: Графика - Дашборд, HMI */}
        <div className="lg:w-1/2 w-full">
            <Wireframe text="GRAPHIC: Digital Dashboard / HMI Interface / Network Nodes" height="h-96" className="bg-slate-900/60 border-emerald-600 rounded-xl shadow-2xl" />
        </div>

      </div>
    </section>
  );
};

export default Industry40;