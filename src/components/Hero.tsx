import React from 'react';
import { CLINIC_INFO } from '../data';
import { CalendarRange, Shield, Heart, Medal, Star, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (type: 'clinic' | 'hotel') => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 sm:py-24">
      {/* 1. Ultra-realistic, seamless looping video background of a cat walking naturally */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none filter brightness-[0.98]"
        poster="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1600"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-cat-walking-in-a-living-room-44445-large.mp4" type="video/mp4" />
        {/* Secondary fallback video */}
        <source src="https://assets.mixkit.co/videos/preview/mixkit-beautiful-cat-walking-on-a-wooden-floor-44446-large.mp4" type="video/mp4" />
      </video>

      {/* 2. Soft beige translucent overlay to ensure premium readability and contrast */}
      <div className="absolute inset-0 video-overlay-light z-10 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-beige-100 via-transparent to-transparent z-10"></div>

      {/* 3. Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Trust badge */}
        <div className="inline-flex items-center gap-2 bg-beige-300/40 border border-earth-200/20 px-4 py-1.5 rounded-full mb-6 animate-fade-in shadow-sm">
          <Heart className="w-4 h-4 text-earth-800 fill-current" />
          <span className="text-xs font-semibold text-earth-900 tracking-wide uppercase">
            Омская ветеринария с открытой душой
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-earth-900 font-extrabold tracking-tight leading-none max-w-4xl mx-auto">
          Тёплая забота о питомцах <br className="hidden sm:inline" />
          <span className="text-earth-700 font-serif italic font-normal">без переплат и лишнего стресса</span>
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-earth-800 max-w-2xl mx-auto font-medium leading-relaxed">
          Профессиональная ветклиника и уютная зоогостиница «Мистер Дворик» в Омске. Стерилизация с саморассасывающимся швом и бережный послеоперационный стационар.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            id="hero-book-clinic"
            onClick={() => onOpenBooking('clinic')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-earth-800 text-beige-50 font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg hover:bg-earth-900 cursor-pointer"
          >
            Записаться на приём
          </button>
          
          <button
            id="hero-book-hotel"
            onClick={() => onOpenBooking('hotel')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-beige-300 text-earth-900 border border-earth-400/35 font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md hover:bg-beige-400/30 cursor-pointer"
          >
            Забронировать отель
          </button>
        </div>

        {/* Real-time rating highlight */}
        <div className="mt-8 flex justify-center items-center gap-3 text-xs font-medium text-earth-700">
          <div className="flex items-center gap-1.5 bg-beige-200/55 px-3 py-1.5 rounded-lg border border-earth-200/25">
            <span className="font-bold text-earth-900">4.8 ★</span>
            <span>86 оценок в Омске</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-earth-400"></span>
          <span>Без очередей</span>
          <span className="w-1.5 h-1.5 rounded-full bg-earth-400"></span>
          <span>Честные цены</span>
        </div>

        {/* Value Cards Grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          
          <div className="bg-beige-50/80 backdrop-blur-md p-5 rounded-2xl border border-earth-200/15 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-beige-300/40 text-earth-800 flex items-center justify-center font-bold mb-3">
              1.5x
            </div>
            <h3 className="text-sm font-bold text-earth-950 font-serif">Демократичные цены</h3>
            <p className="text-[11px] text-earth-700 mt-1 leading-normal">
              Цены существенно дешевле средних по городу благодаря оптимизации потока.
            </p>
          </div>

          <div className="bg-beige-50/80 backdrop-blur-md p-5 rounded-2xl border border-earth-200/15 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-beige-300/40 text-earth-800 flex items-center justify-center font-bold mb-3">
              ★
            </div>
            <h3 className="text-sm font-bold text-earth-950 font-serif">Татьяна Борисовна</h3>
            <p className="text-[11px] text-earth-700 mt-1 leading-normal">
              Любимый омичами хирург с бережным отношением к хвостикам.
            </p>
          </div>

          <div className="bg-beige-50/80 backdrop-blur-md p-5 rounded-2xl border border-earth-200/15 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-beige-300/40 text-earth-800 flex items-center justify-center font-bold mb-3">
              0%
            </div>
            <h3 className="text-sm font-bold text-earth-950 font-serif">Честный подход</h3>
            <p className="text-[11px] text-earth-700 mt-1 leading-normal">
              Никаких forced-услуг, скрытых анализов или выдуманных наценок.
            </p>
          </div>

          <div className="bg-beige-50/80 backdrop-blur-md p-5 rounded-2xl border border-earth-200/15 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-beige-300/40 text-earth-800 flex items-center justify-center font-bold mb-3">
              ❤
            </div>
            <h3 className="text-sm font-bold text-earth-950 font-serif">Помощь бездомышам</h3>
            <p className="text-[11px] text-earth-700 mt-1 leading-normal">
              Сотрудничаем с фондом Елены Олюниной, лечим льготно уличных зверей.
            </p>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="mt-12 hidden sm:flex flex-col items-center justify-center text-earth-600 gap-1 text-[11px] font-mono tracking-wider uppercase animate-bounce">
          <span>Листайте дальше</span>
          <ChevronDown className="w-4 h-4" />
        </div>

      </div>
    </div>
  );
}
