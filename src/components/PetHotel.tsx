import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Heart, Shield, Image, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface PetHotelProps {
  onOpenBooking: (type: 'clinic' | 'hotel', hotelDetails?: any) => void;
}

export default function PetHotel({ onOpenBooking }: PetHotelProps) {
  const [petType, setPetType] = useState<'cat' | 'dog_small' | 'dog_medium'>('cat');
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [daysCount, setDaysCount] = useState<number>(1);
  const [includeRehab, setIncludeRehab] = useState(false);
  const [includeReports, setIncludeReports] = useState(true);
  const [premiumFood, setPremiumFood] = useState(false);

  // Set default dates (today and tomorrow)
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 3);

    const formatDate = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    setCheckIn(formatDate(today));
    setCheckOut(formatDate(tomorrow));
  }, []);

  // Recalculate days count whenever checkIn or checkOut changes
  useEffect(() => {
    if (!checkIn || !checkOut) return;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    setDaysCount(diffDays);
  }, [checkIn, checkOut]);

  // Pricing rates
  const baseRates = {
    cat: 350,
    dog_small: 500,
    dog_medium: 700
  };

  const calculateTotal = () => {
    let dailyRate = baseRates[petType];
    if (includeRehab) dailyRate += 250; // Medical care
    if (includeReports) dailyRate += 100; // Daily media logs
    if (premiumFood) dailyRate += 150; // Premium clinical food

    return dailyRate * daysCount;
  };

  const handleBookHotel = () => {
    const total = calculateTotal();
    const addons = [];
    if (includeRehab) addons.push("Послеоперационный уход и реабилитация");
    if (includeReports) addons.push("Ежедневный фото/видеоотчёт");
    if (premiumFood) addons.push("Питание премиум кормом клиники");

    onOpenBooking('hotel', {
      petType,
      checkIn,
      checkOut,
      daysCount,
      totalCost: total,
      addons
    });
  };

  return (
    <section id="hotel-section" className="py-16 md:py-24 bg-beige-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold tracking-wider text-earth-700 uppercase font-mono">
            Зоогостиница «Мистер Дворик»
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-serif text-earth-900 font-bold leading-tight">
            Пятизвёздочный уют и врачебный присмотр за вашим любимцем
          </p>
          <div className="w-16 h-1 bg-beige-300 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Visuals & Copy column (5/12) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-earth-950">
                Безопасное и ласковое пребывание во время вашего отсутствия
              </h3>
              
              <p className="text-earth-700 leading-relaxed text-sm">
                Мы создали в Омске гостиницу, в которой животные не испытывают стресса одиночества. Наши стеклянные боксы абсолютно гигиеничны, вентилируются и обеспечивают широкий обзор, благодаря чему кошки чувствуют себя просторно и спокойно.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-beige-300 text-earth-900 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-earth-900 font-serif">Круглосуточный присмотр ветеринаров</h4>
                    <p className="text-[11px] text-earth-600 mt-0.5 leading-normal">
                      В отличие от домашних передержек, в нашей зоогостинице дежурные врачи регулярно осматривают постояльцев и готовы оказать медицинскую помощь в любую секунду.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-beige-300 text-earth-900 flex items-center justify-center shrink-0">
                    <Image className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-earth-900 font-serif">Фото- и видеоотчеты в мессенджеры</h4>
                    <p className="text-[11px] text-earth-600 mt-0.5 leading-normal">
                      Каждое утро и вечер мы отправляем вам видеоприветы в WhatsApp или Telegram, показывая, как питомец покушал, погулял и сладко потягивается.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-lg bg-beige-300 text-earth-900 flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-earth-900 font-serif">Постоперационная реабилитация (Стационар)</h4>
                    <p className="text-[11px] text-earth-600 mt-0.5 leading-normal">
                      Идеальные условия для ухода за питомцем после кастрации или стерилизации. Вовремя дадим лекарства, обработаем швы, проконтролируем заживление.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro Rating */}
            <div className="bg-beige-50 p-4 rounded-2xl border border-earth-200/20 text-xs text-earth-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-earth-900">Выгул собак мелких пород</span>
                <p className="text-[11px] text-earth-500 mt-0.5 leading-normal">На закрытой травяной площадке 3 раза в день.</p>
              </div>
              <span className="text-earth-500 font-mono font-bold shrink-0">от 500 ₽/сут</span>
            </div>
          </div>

          {/* Interactive Calculator column (7/12) */}
          <div className="lg:col-span-7 bg-beige-50 p-6 sm:p-8 rounded-3xl border border-earth-200/30 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-earth-200/20 pb-4">
                <h4 className="font-serif font-bold text-lg text-earth-950 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-earth-700" /> Конфигуратор размещения
                </h4>
                <span className="text-xs font-mono text-earth-500 font-semibold bg-beige-200/50 px-2.5 py-1 rounded-full">
                  Расчёт за пару кликов
                </span>
              </div>

              {/* Step 1: Pet Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-earth-800 uppercase tracking-wider block">
                  1. Тип и размер животного
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <button
                    onClick={() => setPetType('cat')}
                    className={`py-3 px-2 text-center rounded-xl border font-semibold text-xs transition cursor-pointer ${
                      petType === 'cat'
                        ? 'bg-earth-800 text-beige-50 border-earth-800'
                        : 'bg-beige-100 text-earth-800 border-earth-200/30 hover:bg-beige-200/60'
                    }`}
                  >
                    <span className="block text-sm sm:text-base">🐈</span>
                    <span className="block mt-1">Кошка</span>
                    <span className="block text-[10px] opacity-75 font-mono mt-0.5">350 ₽/сут</span>
                  </button>

                  <button
                    onClick={() => setPetType('dog_small')}
                    className={`py-3 px-2 text-center rounded-xl border font-semibold text-xs transition cursor-pointer ${
                      petType === 'dog_small'
                        ? 'bg-earth-800 text-beige-50 border-earth-800'
                        : 'bg-beige-100 text-earth-800 border-earth-200/30 hover:bg-beige-200/60'
                    }`}
                  >
                    <span className="block text-sm sm:text-base">🐕</span>
                    <span className="block mt-1">Малая Собака</span>
                    <span className="block text-[10px] opacity-75 font-mono mt-0.5">500 ₽/сут</span>
                  </button>

                  <button
                    onClick={() => setPetType('dog_medium')}
                    className={`py-3 px-2 text-center rounded-xl border font-semibold text-xs transition cursor-pointer ${
                      petType === 'dog_medium'
                        ? 'bg-earth-800 text-beige-50 border-earth-800'
                        : 'bg-beige-100 text-earth-800 border-earth-200/30 hover:bg-beige-200/60'
                    }`}
                  >
                    <span className="block text-sm sm:text-base">🦮</span>
                    <span className="block mt-1">Средняя Собака</span>
                    <span className="block text-[10px] opacity-75 font-mono mt-0.5">700 ₽/сут</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Dates Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-earth-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-earth-500" /> Заезд (Check-in)
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 font-semibold focus:outline-none focus:border-earth-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-earth-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-earth-500" /> Выезд (Check-out)
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 font-semibold focus:outline-none focus:border-earth-800"
                  />
                </div>
              </div>

              {/* Step 3: Add-on packages */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-earth-800 uppercase tracking-wider block">
                  2. Дополнительные опции
                </label>

                <div className="space-y-2">
                  {/* Photo logs toggle */}
                  <label className="flex items-start gap-3 p-3 rounded-xl bg-beige-100 border border-earth-200/10 cursor-pointer hover:bg-beige-200/30 transition">
                    <input
                      type="checkbox"
                      checked={includeReports}
                      onChange={(e) => setIncludeReports(e.target.checked)}
                      className="mt-0.5 text-earth-800 focus:ring-earth-800 rounded border-earth-300"
                    />
                    <div className="text-xs">
                      <div className="flex justify-between items-baseline font-semibold text-earth-900">
                        <span>Медиаотчеты в WhatsApp/Telegram</span>
                        <span className="font-mono text-earth-700 ml-2 shrink-0">+100 ₽/сут</span>
                      </div>
                      <p className="text-[10px] text-earth-600 mt-0.5">Ежедневный фото- и видеоотчет дважды в день (утром и вечером).</p>
                    </div>
                  </label>

                  {/* Medical rehab toggle */}
                  <label className="flex items-start gap-3 p-3 rounded-xl bg-beige-100 border border-earth-200/10 cursor-pointer hover:bg-beige-200/30 transition">
                    <input
                      type="checkbox"
                      checked={includeRehab}
                      onChange={(e) => setIncludeRehab(e.target.checked)}
                      className="mt-0.5 text-earth-800 focus:ring-earth-800 rounded border-earth-300"
                    />
                    <div className="text-xs">
                      <div className="flex justify-between items-baseline font-semibold text-earth-900">
                        <span>Послеоперационный медицинский контроль</span>
                        <span className="font-mono text-earth-700 ml-2 shrink-0">+250 ₽/сут</span>
                      </div>
                      <p className="text-[10px] text-earth-600 mt-0.5">Обработка швов, термометрия, регулярная дача антибиотиков и лекарств.</p>
                    </div>
                  </label>

                  {/* Premium food toggle */}
                  <label className="flex items-start gap-3 p-3 rounded-xl bg-beige-100 border border-earth-200/10 cursor-pointer hover:bg-beige-200/30 transition">
                    <input
                      type="checkbox"
                      checked={premiumFood}
                      onChange={(e) => setPremiumFood(e.target.checked)}
                      className="mt-0.5 text-earth-800 focus:ring-earth-800 rounded border-earth-300"
                    />
                    <div className="text-xs">
                      <div className="flex justify-between items-baseline font-semibold text-earth-900">
                        <span>Питание премиум кормами клиники</span>
                        <span className="font-mono text-earth-700 ml-2 shrink-0">+150 ₽/сут</span>
                      </div>
                      <p className="text-[10px] text-earth-600 mt-0.5">Полнорационный сбалансированный корм премиум/супер-премиум класса.</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Calculations and submit */}
            <div className="border-t border-earth-200/20 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-beige-100/35 p-4 rounded-2xl">
              <div>
                <span className="text-xs text-earth-700 font-mono font-semibold">
                  Срок пребывания: <strong className="text-earth-950">{daysCount} дней</strong>
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-[11px] text-earth-500 font-serif">Итого к оплате:</span>
                  <span className="text-3xl font-bold font-mono text-earth-950">{calculateTotal()} ₽</span>
                </div>
              </div>

              <button
                id="hotel-book-submit"
                onClick={handleBookHotel}
                className="w-full sm:w-auto bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                Забронировать вольер <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
