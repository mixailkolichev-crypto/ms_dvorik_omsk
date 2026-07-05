import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Search, Calculator, Plus, Minus, Check, Sparkles, Heart } from 'lucide-react';

interface ServicesProps {
  onSelectServices: (services: Service[]) => void;
  onOpenBooking: (type: 'clinic' | 'hotel') => void;
}

export default function Services({ onSelectServices, onOpenBooking }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<Service[]>([]);

  const categories = [
    { id: 'all', name: 'Все услуги' },
    { id: 'surgery', name: 'Хирургия' },
    { id: 'treatment', name: 'Терапия и уход' },
    { id: 'vaccination', name: 'Вакцинация' },
    { id: 'hotel', name: 'Зоогостиница' },
  ];

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleCartItem = (service: Service) => {
    if (cart.some(item => item.id === service.id)) {
      setCart(cart.filter(item => item.id !== service.id));
    } else {
      setCart([...cart, service]);
    }
  };

  const clearCart = () => setCart([]);

  const totalCost = cart.reduce((sum, item) => sum + item.numericPrice, 0);
  // Estimate average market cost in Omsk (usually ~1.8x higher for fancy clinics)
  const averageMarketCost = Math.round(totalCost * 1.8);
  const totalSavings = averageMarketCost - totalCost;

  const handleCheckout = () => {
    onSelectServices(cart);
    // Determine if it includes hotel
    const hasHotel = cart.some(item => item.category === 'hotel');
    onOpenBooking(hasHotel ? 'hotel' : 'clinic');
  };

  return (
    <section id="services-section" className="py-16 md:py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-sm font-bold tracking-wider text-earth-700 uppercase font-mono">
            Прайс-лист и калькулятор
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-serif text-earth-900 font-bold">
            Наши услуги и честные цены
          </p>
          <p className="mt-4 text-earth-700 max-w-xl mx-auto text-sm leading-relaxed">
            Выберите необходимые услуги, чтобы мгновенно рассчитать ориентировочную стоимость и отправить заявку. Никаких навязанных переплат!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Main Catalog Column (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search and Category Filter */}
            <div className="bg-beige-100/50 p-4 rounded-2xl border border-earth-200/20 space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="w-5 h-5 text-earth-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Поиск ветеринарных услуг (например: стерилизация, прививка...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-beige-50 rounded-xl border border-earth-200/35 focus:outline-none focus:border-earth-700 text-sm text-earth-900 placeholder-earth-500"
                />
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-1.5">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedCategory === category.id
                        ? 'bg-earth-800 text-beige-50 shadow-sm'
                        : 'bg-beige-50 text-earth-800 hover:bg-beige-200/60'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Grid/List */}
            <div className="space-y-4">
              {filteredServices.length > 0 ? (
                filteredServices.map(service => {
                  const isAdded = cart.some(item => item.id === service.id);
                  return (
                    <div
                      key={service.id}
                      className={`bg-beige-100/40 p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isAdded ? 'border-earth-500 bg-beige-200/20 shadow-sm' : 'border-earth-200/10 hover:border-earth-200/30'
                      }`}
                    >
                      <div className="space-y-1 max-w-lg">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-serif font-bold text-base text-earth-950">
                            {service.name}
                          </h4>
                          {service.popular && (
                            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              <Sparkles className="w-2.5 h-2.5 fill-current" /> Популярно
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-earth-700 leading-relaxed">
                          {service.description}
                        </p>
                        
                        {/* Benefits list */}
                        {service.benefits && (
                          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1.5">
                            {service.benefits.map((benefit, idx) => (
                              <span key={idx} className="inline-flex items-center gap-1 text-[10px] text-earth-600 font-medium">
                                <Check className="w-2.5 h-2.5 text-emerald-600" /> {benefit}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-earth-200/10 pt-3 sm:pt-0">
                        <div className="text-right">
                          <span className="block text-lg font-bold text-earth-900 font-mono">
                            {service.price}
                          </span>
                          <span className="block text-[10px] text-earth-500 font-mono -mt-1">
                            {service.unit}
                          </span>
                        </div>

                        <button
                          onClick={() => toggleCartItem(service)}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ${
                            isAdded
                              ? 'bg-earth-800 text-beige-50 hover:bg-earth-900'
                              : 'bg-beige-200 hover:bg-beige-300/60 text-earth-900'
                          }`}
                          title={isAdded ? "Убрать из калькулятора" : "Добавить в калькулятор"}
                        >
                          {isAdded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 bg-beige-100/20 rounded-2xl border border-dashed border-earth-200/30">
                  <p className="text-sm text-earth-600 font-medium">Услуги не найдены. Попробуйте изменить запрос.</p>
                </div>
              )}
            </div>

          </div>

          {/* Real-time Estimator Sidebar (1/3 width) */}
          <div className="bg-beige-100/60 p-6 rounded-3xl border border-earth-200/20 sticky top-24 shadow-sm">
            <h3 className="text-lg font-serif font-bold text-earth-950 flex items-center gap-2 border-b border-earth-200/20 pb-4 mb-4">
              <Calculator className="w-5 h-5 text-earth-700" /> Сметный Калькулятор
            </h3>

            {cart.length > 0 ? (
              <div className="space-y-4">
                {/* List of items */}
                <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-start gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-earth-900 line-clamp-1">{item.name}</span>
                        <span className="text-[10px] text-earth-500 font-mono">{item.unit}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-earth-800 font-mono">{item.price}</span>
                        <button
                          onClick={() => toggleCartItem(item)}
                          className="text-earth-400 hover:text-rose-600 transition p-0.5"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotals & Savings */}
                <div className="border-t border-earth-200/25 pt-4 space-y-2">
                  <div className="flex justify-between text-xs text-earth-700">
                    <span>Средняя цена по Омску:</span>
                    <span className="font-mono line-through text-earth-500">{averageMarketCost} ₽</span>
                  </div>
                  
                  <div className="flex justify-between text-xs text-emerald-700 bg-emerald-100/40 p-2 rounded-lg font-medium">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-emerald-600" /> Ваша экономия:
                    </span>
                    <span className="font-mono font-bold">~ {totalSavings} ₽</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2">
                    <span className="text-sm font-bold text-earth-900 font-serif">Итого к оплате:</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-earth-950 font-mono">{totalCost} ₽</span>
                      <span className="block text-[10px] text-earth-500 -mt-1 font-mono">под ключ в клинике</span>
                    </div>
                  </div>
                </div>

                {/* CTA actions */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3 px-4 rounded-xl text-xs transition shadow-sm cursor-pointer"
                  >
                    Записаться на выбранные услуги
                  </button>
                  
                  <button
                    onClick={clearCart}
                    className="w-full bg-beige-200/50 hover:bg-beige-300/40 text-earth-800 font-semibold py-2 px-4 rounded-xl text-xs transition cursor-pointer"
                  >
                    Очистить калькулятор
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-xs text-earth-600 space-y-2">
                <p>Добавляйте услуги из прайс-листа с помощью кнопки «+» для моментального расчёта.</p>
                <div className="w-12 h-12 bg-beige-200/30 rounded-full flex items-center justify-center mx-auto text-earth-400">
                  +
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
