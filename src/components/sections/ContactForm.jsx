import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { TEXT_CONTENT } from '../../data/content';
import Wireframe from '../ui/Wireframe';

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
  };

  return (
    <section className="py-20 bg-lkt-light" id="contact">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Visual Side */}
          <div className="md:w-2/5 bg-lkt-base text-white p-10 flex flex-col justify-between relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Свяжитесь с нами</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">Оставьте заявку, и наши инженеры помогут подобрать оптимальное решение для вашего производства.</p>
            </div>
            
            {/* ТЗ: Фото менеджера или обсуждение чертежей */}
            <div className="flex-grow my-4 relative z-10 rounded-lg overflow-hidden border border-slate-600">
                <Wireframe text="IMG: Friendly Manager / Blueprint Meeting" height="h-full" className="bg-slate-800/50 text-pink-300 border-pink-500/50" />
            </div>

            <div className="space-y-3 text-sm text-slate-300 relative z-10 mt-6">
              <p className="flex items-center gap-2">✉ info@lkt-group.de</p>
              <p className="flex items-center gap-2">📞 +49 (0) 123 456 789</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:w-3/5 p-10">
            <h2 className="text-2xl font-bold text-lkt-base mb-6">
              {TEXT_CONTENT.form.title}
            </h2>
            {/* ТЗ: Стили полей ввода */}
            <div className="mb-6 text-[10px] text-pink-500 font-bold border border-pink-500 border-dashed p-1 inline-block">
                🌸 UI: Inputs with clear Focus/Error states
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">{TEXT_CONTENT.form.fields.name}</label>
                  <input 
                    {...register("name", { required: true })} 
                    className="w-full bg-gray-50 border border-gray-300 rounded-sm p-3 focus:ring-2 focus:ring-lkt-red focus:border-transparent outline-none transition-all"
                    placeholder="Иван Иванов"
                  />
                  {errors.name && <span className="text-xs text-red-500 mt-1">Обязательное поле</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">{TEXT_CONTENT.form.fields.company}</label>
                  <input 
                    {...register("company")} 
                    className="w-full bg-gray-50 border border-gray-300 rounded-sm p-3 focus:ring-2 focus:ring-lkt-red focus:border-transparent outline-none transition-all"
                    placeholder="LKT Group"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{TEXT_CONTENT.form.fields.email}</label>
                    <input 
                    type="email"
                    {...register("email", { required: true })} 
                    className="w-full bg-gray-50 border border-gray-300 rounded-sm p-3 focus:ring-2 focus:ring-lkt-red focus:border-transparent outline-none transition-all"
                    placeholder="email@example.com"
                    />
                    {errors.email && <span className="text-xs text-red-500 mt-1">Некорректный email</span>}
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{TEXT_CONTENT.form.fields.phone}</label>
                    <input 
                    type="tel"
                    {...register("phone")} 
                    className="w-full bg-gray-50 border border-gray-300 rounded-sm p-3 focus:ring-2 focus:ring-lkt-red focus:border-transparent outline-none transition-all"
                    placeholder="+7 (999) 000-00-00"
                    />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">{TEXT_CONTENT.form.fields.topic}</label>
                <select 
                  {...register("topic", { required: true })}
                  className="w-full bg-gray-50 border border-gray-300 rounded-sm p-3 focus:ring-2 focus:ring-lkt-red focus:border-transparent outline-none"
                >
                  <option value="">Выберите тему обращения</option>
                  {TEXT_CONTENT.form.topics.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4">
                <button 
                    type="submit" 
                    className="w-full bg-lkt-red text-white font-bold py-4 rounded-sm hover:bg-red-700 transition-colors shadow-md uppercase tracking-wide"
                >
                    {TEXT_CONTENT.form.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;