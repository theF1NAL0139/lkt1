import React from 'react';
import { Link } from 'react-router-dom';
import Wireframe from '../ui/Wireframe';

const Footer = () => {
  return (
    <footer className="bg-lkt-base text-white py-12 border-t border-slate-700 relative overflow-hidden">
      {/* Фон - зеленый вайрфрейм */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <Wireframe text="BG: Subtle Technical Grid Pattern" height="h-full" className="bg-transparent border-emerald-600/30" />
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 text-center md:text-left relative z-10">
        
        <div className="col-span-1 md:col-span-2">
          <div className="mb-6 flex flex-col items-center md:items-start">
             {/* Зеленый вайрфрейм лого */}
             <div className="inline-block border-2 border-emerald-600 border-dashed px-3 py-2 bg-emerald-500/10 text-emerald-400 text-sm font-bold">
                🌿 FOOTER LOGO
             </div>
             <h4 className="text-2xl font-bold mt-3 uppercase tracking-wider">LKT Group GmbH</h4>
          </div>
          <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-6 mx-auto md:mx-0">
            Ваш надежный партнер в области промышленных решений, инжиниринга и цифровой трансформации Industrie 4.0.
          </p>
          {/* Зеленые соцсети */}
          <div className="flex justify-center md:justify-start gap-4">
             {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 border border-emerald-600 border-dashed rounded-full flex items-center justify-center text-emerald-500 text-[10px] bg-emerald-500/10 hover:bg-emerald-500/30 cursor-pointer transition-colors">🌿</div>
             ))}
          </div>
        </div>

        <div>
          {/* Заголовки теперь красные, а не голубые */}
          <h5 className="font-bold mb-4 text-lkt-red uppercase text-sm tracking-widest">Меню</h5>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Главная</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Услуги</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">О нас</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Контакты</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold mb-4 text-lkt-red uppercase text-sm tracking-widest">Контакты</h5>
          <div className="text-slate-400 text-sm space-y-3">
            <p className="flex flex-col items-center md:items-start">
                <span className="font-semibold text-white">Адрес:</span>
                <span>Industriestraße 1, 12345 Berlin</span>
            </p>
            <p className="flex flex-col items-center md:items-start">
                <span className="font-semibold text-white">Email:</span>
                <a href="mailto:info@lkt-group.de" className="hover:text-white transition-colors">info@lkt-group.de</a>
            </p>
            <p className="flex flex-col items-center md:items-start">
                <span className="font-semibold text-white">Телефон:</span>
                <span>+49 (0) 123 456 789</span>
            </p>
          </div>
        </div>

      </div>
      
      <div className="text-center mt-12 pt-8 border-t border-slate-700 text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center px-6 container mx-auto">
        <span>© {new Date().getFullYear()} LKT Group GmbH. Все права защищены.</span>
        <div className="mt-2 md:mt-0 space-x-4">
            <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Impressum</span>
            <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Datenschutz</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;