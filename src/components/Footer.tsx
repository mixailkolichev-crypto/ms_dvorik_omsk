import React, { useState, useEffect } from 'react';
import { CLINIC_INFO } from '../data';
import { MapPin, Phone, MessageSquare, Clock, Heart, ArrowUp, Star } from 'lucide-react';

export default function Footer() {
  const [omskTime, setOmskTime] = useState('');
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      // Omsk is UTC+6
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const omskDate = new Date(utc + 3600000 * 6);
      
      const timeStr = omskDate.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setOmskTime(timeStr);

      const hours = omskDate.getHours();
      const isCurrentlyOpen = hours >= CLINIC_INFO.workingHoursStart && hours < CLINIC_INFO.workingHoursEnd;
      setIsOpen(isCurrentlyOpen);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-earth-900 text-beige-100 pt-16 pb-8 border-t border-earth-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-earth-800 pb-12">
          
          {/* Logo, Clock, and Omsk Time Status (5/12) */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-2xl font-serif font-bold text-beige-300 tracking-tight block">
                Мистер Дворик
              </span>
              <span className="text-xs font-mono tracking-wider text-beige-400 block -mt-1 uppercase">
                Ветеринарная клиника & Зоогостиница
              </span>
            </div>

            <p className="text-xs text-beige-200/80 leading-relaxed max-w-sm">
              Официальный сайт заботливого и честного ухода за домашними питомцами в Омске. Мы гарантируем демократичные цены без навязанных переплат и профессиональную заботу Татьяны Борисовны.
            </p>

            {/* Omsk live clock widget */}
            <div className="bg-earth-850 p-4 rounded-2xl border border-earth-800 max-w-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-beige-400 font-mono uppercase tracking-wider">
                  Время в Омске (GMT+6)
                </span>
                <Clock className="w-4 h-4 text-beige-300" />
              </div>
              
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-mono font-bold text-beige-100">{omskTime || '--:--:--'}</span>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  isOpen ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                }`}>
                  {isOpen ? 'Сейчас открыто' : 'Закрыто до завтра'}
                </span>
              </div>
              <p className="text-[10px] text-beige-300/60 leading-normal">
                Приём ветеринара ведётся ежедневно с 09:00 до 21:00 по адресу ул. Герцена 61/1.
              </p>
            </div>
          </div>

          {/* Quick links & Hours (3/12) */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-beige-400">Контакты и адрес</h4>
            
            <div className="space-y-4 text-xs">
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-beige-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-beige-100 font-serif">Адрес клиники:</strong>
                  <span className="text-beige-300/80 mt-0.5 block select-all">г. Омск, ул. Герцена, 61/1</span>
                  <span className="text-[10px] text-beige-400/65 block mt-0.5">Вход с торца здания, вывеска «Мистер Дворик»</span>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-beige-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-beige-100 font-serif">Связь по телефону:</strong>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="text-beige-300 hover:text-beige-100 mt-0.5 block select-all font-semibold font-mono underline">
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <MessageSquare className="w-4 h-4 text-beige-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-beige-100 font-serif">Мессенджеры:</strong>
                  <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 mt-0.5 block font-semibold underline">
                    Написать в WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Preview Mockup (4/12) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-beige-400">Расположение на карте</h4>
            
            {/* Elegant vector map illustration for Omsk Gertcena 61/1 */}
            <div className="relative bg-earth-850 h-36 rounded-2xl overflow-hidden border border-earth-800 p-4 flex flex-col justify-between">
              {/* Background grid representation */}
              <div className="absolute inset-0 opacity-15" style={{
                backgroundImage: 'radial-gradient(var(--color-beige-300) 1px, transparent 1px)',
                backgroundSize: '16px 16px'
              }}></div>

              {/* Mock central pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                <div className="w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center text-beige-50 animate-bounce">
                  🐾
                </div>
                <div className="w-2.5 h-1 bg-earth-900/60 rounded-full mt-0.5"></div>
              </div>

              {/* Styled labels representation */}
              <div className="relative z-10 flex justify-between items-start">
                <span className="text-[9px] bg-earth-900/80 text-beige-200 px-2 py-0.5 rounded-full font-mono font-semibold">
                  ул. Герцена
                </span>
                <span className="text-[9px] bg-earth-900/80 text-beige-200 px-2 py-0.5 rounded-full font-mono font-semibold">
                  Омск Октябрьский р-н
                </span>
              </div>

              <div className="relative z-10 text-right">
                <span className="text-[10px] font-bold text-beige-300 font-serif block">ул. Герцена 61/1</span>
                <span className="text-[8px] text-beige-400 block -mt-1 font-mono">Мистер Дворик</span>
              </div>
            </div>

            <p className="text-[10px] text-beige-400/70 leading-normal">
              Удобный подъезд и парковка прямо перед входом в ветеринарный центр. Рядом остановка общественного транспорта «Герцена».
            </p>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[10px] text-beige-400/80 space-y-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Ветеринарная клиника и зоогостиница «Мистер Дворик» (Омск).</p>
            <p>Лицензия на фармацевтическую деятельность ветеринарной аптеки № 55-20-3-000451.</p>
          </div>

          <div className="flex items-center gap-4 text-[10px]">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 bg-earth-850 hover:bg-earth-800 border border-earth-800 text-beige-300 px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              Вверх <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
