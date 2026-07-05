import React, { useState, useEffect } from 'react';
import { CLINIC_INFO } from '../data';
import { Star, ShieldAlert, Phone, Menu, X, BookOpen, Clock } from 'lucide-react';

interface HeaderProps {
  showTechGuide: boolean;
  setShowTechGuide: (val: boolean) => void;
  onOpenBooking: (type: 'clinic' | 'hotel') => void;
}

export default function Header({ showTechGuide, setShowTechGuide, onOpenBooking }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOmskOpen, setIsOmskOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate if the clinic is currently open based on Omsk Local Time (GMT+6)
  useEffect(() => {
    const updateStatus = () => {
      // Omsk is UTC+6
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const omskTime = new Date(utc + 3600000 * 6);
      const hours = omskTime.getHours();
      
      const isOpenNow = hours >= CLINIC_INFO.workingHoursStart && hours < CLINIC_INFO.workingHoursEnd;
      setIsOmskOpen(isOpenNow);
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: 'overview', name: 'Обзор', href: '#overview-section' },
    { id: 'services', name: 'Товары и услуги', href: '#services-section' },
    { id: 'hotel', name: 'Зоогостиница', href: '#hotel-section' },
    { id: 'pharmacy', name: 'Аптека', href: '#pharmacy-section' },
    { id: 'reviews', name: 'Отзывы', href: '#reviews-section' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-beige-50/90 backdrop-blur-md border-b border-earth-200/20 shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-11 h-11 rounded-full bg-beige-300 text-earth-900 flex items-center justify-center font-serif font-bold text-xl shadow-inner transition-transform group-hover:rotate-12">
                МД
              </div>
              <div>
                <span className="text-xl font-bold font-serif text-earth-900 tracking-tight block">
                  Мистер Дворик
                </span>
                <span className="text-[10px] font-mono tracking-wider text-earth-700 uppercase block -mt-1">
                  Клиника & Гостиница • Омск
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="px-3 py-2 rounded-full text-sm font-medium text-earth-800 hover:bg-beige-200/50 hover:text-earth-900 transition"
              >
                {item.name}
              </a>
            ))}
            
            {/* Interactive Tech Specs Selector */}
            <button
              id="header-tech-spec-button"
              onClick={() => {
                setShowTechGuide(!showTechGuide);
                if (!showTechGuide) {
                  setTimeout(() => {
                    document.getElementById('tech-guide-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                showTechGuide 
                  ? 'bg-earth-800 text-beige-50 border-earth-800 shadow-sm' 
                  : 'bg-beige-100 text-earth-800 border-earth-200/40 hover:bg-beige-200/65'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              {showTechGuide ? 'Скрыть ТЗ' : 'Спецификация ТЗ'}
            </button>
          </nav>

          {/* Ratings badge and Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Ratings stars */}
            <div className="flex items-center gap-2 bg-beige-200/40 border border-earth-200/20 px-3 py-1.5 rounded-full">
              <div className="flex text-amber-500">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-bold text-earth-900">{CLINIC_INFO.rating} ★</span>
              <span className="text-[10px] text-earth-600 font-medium">({CLINIC_INFO.reviewCount} оценок)</span>
            </div>

            {/* Operating status banner */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${isOmskOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-400'}`}></span>
              <span className="font-semibold text-earth-900">
                {isOmskOpen ? 'Открыто' : 'Закрыто до завтра'}
              </span>
            </div>

            <button
              id="header-call-button"
              onClick={() => onOpenBooking('clinic')}
              className="bg-earth-800 hover:bg-earth-900 text-beige-50 text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-200 hover:shadow-md cursor-pointer"
            >
              Записаться
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Simple Rating Badge for mobile */}
            <div className="flex items-center gap-1 bg-beige-200/40 px-2.5 py-1 rounded-full text-xs font-bold text-earth-900 border border-earth-200/20">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
              {CLINIC_INFO.rating}
            </div>

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-earth-800 hover:bg-beige-200 transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-beige-50/98 backdrop-blur-lg border-b border-earth-200/30 px-4 pt-2 pb-6 space-y-3 absolute top-full left-0 w-full shadow-lg">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-earth-800 hover:bg-beige-200 transition"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="border-t border-earth-200/20 pt-4 space-y-3">
            <div className="flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-current" />
                <span className="text-sm font-bold text-earth-900">{CLINIC_INFO.rating} ★ ({CLINIC_INFO.reviewCount} оценок)</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium">
                <span className={`w-2 h-2 rounded-full ${isOmskOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-400'}`}></span>
                <span className="text-earth-800">{isOmskOpen ? 'Открыто' : 'Закрыто до завтра'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 px-2">
              <button
                id="mobile-tech-toggle"
                onClick={() => {
                  setShowTechGuide(!showTechGuide);
                  setIsMobileMenuOpen(false);
                  if (!showTechGuide) {
                    setTimeout(() => {
                      document.getElementById('tech-guide-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className={`flex items-center justify-center gap-1 py-2.5 rounded-xl text-xs font-bold border transition ${
                  showTechGuide 
                    ? 'bg-earth-800 text-beige-50 border-earth-800' 
                    : 'bg-beige-200/50 text-earth-800 border-earth-200/30'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                {showTechGuide ? 'Скрыть ТЗ' : 'Спецификация'}
              </button>

              <button
                id="mobile-book-button"
                onClick={() => {
                  onOpenBooking('clinic');
                  setIsMobileMenuOpen(false);
                }}
                className="bg-earth-800 text-beige-50 font-bold py-2.5 rounded-xl text-xs text-center hover:bg-earth-900 transition"
              >
                Записаться
              </button>
            </div>

            <div className="text-center text-xs text-earth-600 font-medium">
              Омск, Герцена 61/1 • <span className="underline select-all">{CLINIC_INFO.phone}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
