import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Wireframe from '../ui/Wireframe';

const ServiceCard = ({ title, description, icon: Icon, features, reverse = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className={`flex flex-col md:flex-row gap-10 lg:gap-16 py-16 border-b border-slate-200 ${reverse ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Visual Block */}
      <div className={`w-full md:w-5/12 flex flex-col gap-6 ${reverse ? 'md:items-end' : ''}`}>
        
        <div className="flex items-center gap-4">
            <div className="bg-lkt-light p-3 rounded-lg text-lkt-red">
                <Icon size={40} strokeWidth={1.5} />
            </div>
            {/* ТЗ: Стиль иконки */}
            <div className="text-[10px] text-pink-500 font-bold border border-pink-500 border-dashed px-2 py-1 bg-white">
                🌸 STYLE: Line Art / Solid
            </div>
        </div>

        {/* ТЗ: Изображение услуги */}
        <Wireframe text={`IMG: ${title} (Machine/Engineers/CAD/Robot)`} height="h-64" className="rounded-lg shadow-md w-full" />
        
        <h3 className={`text-2xl font-bold text-lkt-base ${reverse ? 'text-right' : 'text-left'}`}>
          {title}
        </h3>
      </div>

      {/* Content Block */}
      <div className="w-full md:w-7/12 flex flex-col justify-center">
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          {description}
        </p>

        {features && features.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-8">
            {features.map((feature, index) => (
              <li 
                key={index} 
                className="flex items-start gap-3 text-slate-700 text-base"
              >
                <ArrowRight size={18} className="text-lkt-red flex-shrink-0 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div>
            <button className="bg-white border-2 border-lkt-red text-lkt-red px-6 py-3 rounded-sm font-semibold hover:bg-lkt-red hover:text-white transition-colors">
            Узнать больше
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;