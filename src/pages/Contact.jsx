import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import ContactForm from '../components/sections/ContactForm';
import Footer from '../components/layout/Footer';
import Wireframe from '../components/ui/Wireframe';

const Contact = () => {
  return (
    <div className="font-sans text-slate-800">
      <Navbar />

      {/* Header Section */}
      <div className="bg-lkt-base text-white pt-40 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Контакты</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Мы всегда доступны для вопросов, предложений и запросов по проектам.
          </p>
        </div>
      </div>

      {/* Info & Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            
            {/* Contact Info Text */}
            <div>
              <h2 className="text-3xl font-bold text-lkt-base mb-8">Наш офис</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-lkt-light p-3 rounded-full text-lkt-red">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Адрес</h4>
                    <p className="text-slate-600">Industriestraße 1<br/>12345 Berlin, Germany</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-lkt-light p-3 rounded-full text-lkt-red">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Телефон</h4>
                    <p className="text-slate-600">+49 (0) 123 456 789</p>
                    <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                        <Clock size={14} />
                        <span>Пн-Пт: 9:00 - 18:00</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-lkt-light p-3 rounded-full text-lkt-red">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">E-Mail</h4>
                    <a href="mailto:info@lkt-group.de" className="text-lkt-red hover:underline">info@lkt-group.de</a>
                  </div>
                </div>
              </div>

              {/* ТЗ: Фото здания компании */}
              <div className="mt-10 h-64 rounded-lg overflow-hidden relative shadow-md">
                 <Wireframe text="IMG: Company Building Exterior (Photo/Render)" height="h-full" />
              </div>
            </div>

            {/* Map */}
            <div className="h-full min-h-[450px] rounded-lg overflow-hidden shadow-lg border border-slate-200 relative">
               {/* ТЗ: Карта */}
               <Wireframe text="GOOGLE MAP (Custom Style: Grey/Blue Theme)" height="h-full" className="bg-slate-100 text-slate-400" />
               
               {/* Имитация пина на карте */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-8 h-8 bg-lkt-red rounded-full border-4 border-white shadow-xl animate-bounce"></div>
                  <div className="bg-white px-3 py-1 rounded text-xs font-bold shadow-md mt-2 text-slate-700">LKT HQ</div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Reuse Contact Form Component */}
      <div className="bg-lkt-light border-t border-slate-200">
        <ContactForm />
      </div>

      <Footer />
    </div>
  );
};

export default Contact;