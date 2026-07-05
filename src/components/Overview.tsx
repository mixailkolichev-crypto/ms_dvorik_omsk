import React from 'react';
import { CLINIC_INFO } from '../data';
import { Heart, Coins, ShieldCheck, Sparkles, Smile, Users } from 'lucide-react';

export default function Overview() {
  return (
    <section id="overview-section" className="py-16 md:py-24 bg-beige-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold tracking-wider text-earth-700 uppercase font-mono">
            Обзор клиники и философия ухода
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-serif text-earth-900 font-bold leading-tight">
            Почему омичи доверяют нам самое дорогое — здоровье своих хвостиков
          </p>
          <div className="w-16 h-1 bg-beige-300 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* 2x2 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Affordable Pricing */}
          <div className="bg-beige-50 p-8 rounded-3xl border border-earth-200/20 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-earth-300/40">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6">
                <Coins className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-earth-950">
                Цены в разы дешевле без потери качества
              </h3>
              <p className="mt-4 text-earth-700 leading-relaxed text-sm">
                Мы твердо убеждены: ветеринарные услуги не должны быть роскошью. В «Мистер Дворик» цены удерживаются на минимально возможном демократичном уровне. Мы не навязываем бесполезные анализы, лишние витаминные капельницы или платные приёмы ради галочки. Стерилизация, вакцинация и терапия стоят в 1.5–2 раза дешевле средних клиник Омска.
              </p>
            </div>
            
            <div className="mt-6 border-t border-earth-200/15 pt-4 flex items-center justify-between text-xs text-earth-600 font-mono">
              <span>Стерилизация кошки: от 1600 ₽</span>
              <span>Кастрация кота: 1000 ₽</span>
            </div>
          </div>

          {/* Card 2: Volunteer & Stray Support */}
          <div className="bg-beige-50 p-8 rounded-3xl border border-earth-200/20 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-earth-300/40">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-earth-950">
                Борьба за жизнь бездомных хвостиков
              </h3>
              <p className="mt-4 text-earth-700 leading-relaxed text-sm">
                Наша клиника — надежный тыл для омских волонтеров. Мы гордимся многолетним сотрудничеством с <strong>Благотворительным фондом Елены Олюниной</strong> и другими зоозащитными организациями Омска. К нам часто привозят покалеченных уличных животных, которым другие отказывали в лечении. Мы стерилизуем, лечим по льготному прайсу и выхаживаем каждого!
              </p>
            </div>
            
            <div className="mt-6 border-t border-earth-200/15 pt-4 flex items-center gap-2 text-xs text-earth-600 font-medium">
              <Users className="w-4 h-4 text-earth-500 shrink-0" />
              <span>Особое отношение к волонтерам и кураторам бездомышей</span>
            </div>
          </div>

          {/* Card 3: Post-op & Specialized Hotel */}
          <div className="bg-beige-50 p-8 rounded-3xl border border-earth-200/20 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-earth-300/40">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-800 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-earth-950">
                Зоогостиница и послеоперационный стационар
              </h3>
              <p className="mt-4 text-earth-700 leading-relaxed text-sm">
                Уезжаете в отпуск или вашему питомцу требуется покой после сложной операции? Наша оборудованная зоогостиница предлагает чистые, изолированные, стеклянные боксы, где кошки не пересекаются с собаками. После тяжелых хирургических вмешательств питомцы остаются в комфортном теплом стационаре под постоянным контролем ветеринара до полной стабилизации.
              </p>
            </div>
            
            <div className="mt-6 border-t border-earth-200/15 pt-4 flex items-center justify-between text-xs text-earth-600 font-mono">
              <span>Гостиница: от 350 ₽/сут</span>
              <span>Стационар: 600 ₽/сут</span>
            </div>
          </div>

          {/* Card 4: Surgeon Tatyana Borisovna */}
          <div className="bg-beige-50 p-8 rounded-3xl border border-earth-200/20 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-earth-300/40">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-earth-950">
                Мастерство хирурга Татьяны Борисовны
              </h3>
              <p className="mt-4 text-earth-700 leading-relaxed text-sm">
                Хирург с «золотыми руками» <strong>Татьяна Борисовна</strong> — легенда среди омских владельцев животных. Её уникальная методика стерилизации с микронадрезом и наложением внутрикожного саморассасывающегося шва позволяет питомцам переносить операцию без стресса. Питомцу не нужно надевать тугую попону, воротник или повторно ехать снимать нитки.
              </p>
            </div>
            
            <div className="mt-6 border-t border-earth-200/15 pt-4 flex items-center gap-1 text-xs text-earth-600 font-medium">
              <Smile className="w-4 h-4 text-earth-500 shrink-0" />
              <span>Шов рассасывается сам, не нужно снимать нитки!</span>
            </div>
          </div>

        </div>

        {/* Dynamic quote overlay style */}
        <div className="mt-16 bg-beige-200/40 border border-earth-200/20 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 shrink-0 rounded-full bg-beige-300/60 text-earth-900 flex items-center justify-center font-serif text-3xl font-bold">
            “
          </div>
          <div>
            <p className="text-earth-900 italic text-sm leading-relaxed">
              «В других клиниках нам насчитали стерилизацию кошки с обследованиями на 6 тысяч рублей. В „Мистер Дворик“ Татьяна Борисовна сделала всё за 1600 рублей под ключ. Кошечка проснулась в боксе уже через час, шовчик крошечный. Низкий вам поклон за честность!»
            </p>
            <span className="block mt-2 text-xs font-bold text-earth-800">— Ирина С., жительница Омска</span>
          </div>
        </div>

      </div>
    </section>
  );
}
