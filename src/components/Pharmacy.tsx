import React, { useState } from 'react';
import { PHARMACY_ITEMS } from '../data';
import { PharmacyItem } from '../types';
import { Search, ShoppingBag, Pill, CheckCircle2, ShieldAlert, HeartHandshake } from 'lucide-react';

export default function Pharmacy() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'antibiotic' | 'post-op' | 'parasite' | 'vitamin'>('all');
  const [reserveCart, setReserveCart] = useState<{ item: PharmacyItem; qty: number }[]>([]);
  const [reservationSuccess, setReservationSuccess] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Все товары' },
    { id: 'antibiotic', name: 'Антибиотики' },
    { id: 'post-op', name: 'Послеоперационный уход' },
    { id: 'parasite', name: 'От блох и клещей' },
    { id: 'vitamin', name: 'Витамины' }
  ];

  const filteredItems = PHARMACY_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: PharmacyItem) => {
    const existing = reserveCart.find(c => c.item.id === item.id);
    if (existing) {
      setReserveCart(reserveCart.map(c => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setReserveCart([...reserveCart, { item, qty: 1 }]);
    }
  };

  const removeFromCart = (itemId: string) => {
    const existing = reserveCart.find(c => c.item.id === itemId);
    if (existing && existing.qty > 1) {
      setReserveCart(reserveCart.map(c => c.item.id === itemId ? { ...c, qty: c.qty - 1 } : c));
    } else {
      setReserveCart(reserveCart.filter(c => c.item.id !== itemId));
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = "PH-" + Math.floor(100000 + Math.random() * 900000);
    setReservationSuccess(randomId);
    setReserveCart([]);
  };

  const totalCost = reserveCart.reduce((sum, c) => sum + (c.item.price * c.qty), 0);

  return (
    <section id="pharmacy-section" className="py-16 md:py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold tracking-wider text-earth-700 uppercase font-mono">
            Аптека на Герцена 61/1
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-serif text-earth-900 font-bold leading-tight">
            Лицензированная ветеринарная аптека
          </p>
          <p className="mt-4 text-earth-700 max-w-xl mx-auto text-sm leading-relaxed">
            Приобретайте назначенные антибиотики и средства ухода за швами прямо у нас в клинике по оптовым ценам. Никаких наценок и долгих поисков в Омске!
          </p>
        </div>

        {reservationSuccess ? (
          <div className="max-w-xl mx-auto bg-beige-100/80 border border-earth-300/40 p-8 rounded-3xl shadow-sm text-center space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-earth-950">Медикаменты успешно зарезервированы!</h3>
            
            <p className="text-xs text-earth-700 leading-relaxed max-w-sm mx-auto">
              Ваш номер брони: <strong className="font-mono text-sm text-earth-950 bg-beige-300/50 px-3 py-1 rounded-md">{reservationSuccess}</strong>. 
              Препараты отложены на 72 часа. Вы можете забрать и оплатить их на стойке регистрации клиники по адресу: <strong>Омск, ул. Герцена 61/1</strong>.
            </p>

            <button
              onClick={() => setReservationSuccess(null)}
              className="px-6 py-2.5 rounded-xl bg-earth-800 text-beige-50 text-xs font-semibold hover:bg-earth-900 transition cursor-pointer"
            >
              Вернуться в аптеку
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Pharmacy Catalog (8/12) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-beige-100/50 p-4 rounded-2xl border border-earth-200/20">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Search className="w-4 h-4 text-earth-500 shrink-0" />
                  <input
                    type="text"
                    placeholder="Быстрый поиск препарата..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-0 p-1 text-xs text-earth-900 focus:outline-none w-full"
                  />
                </div>

                <div className="flex flex-wrap gap-1 w-full sm:w-auto justify-end">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-earth-800 text-beige-50'
                          : 'bg-beige-50 text-earth-800 hover:bg-beige-200/50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredItems.map(item => (
                  <div key={item.id} className="bg-beige-50 p-5 rounded-2xl border border-earth-200/10 shadow-sm flex flex-col justify-between hover:border-earth-300/30 transition">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-earth-600 bg-beige-200/50 px-2.5 py-0.5 rounded-full">
                          <Pill className="w-3 h-3 text-earth-500" /> {item.unit}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-600">В наличии</span>
                      </div>
                      
                      <h4 className="font-serif font-bold text-base text-earth-950">{item.name}</h4>
                      <p className="text-[11px] text-earth-700 leading-relaxed">{item.description}</p>
                      
                      <div className="bg-beige-100 p-2.5 rounded-lg text-[10px] text-earth-600 font-mono">
                        <strong>Дозировка:</strong> {item.dosage}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-earth-200/10 pt-4 mt-4">
                      <span className="text-base font-bold text-earth-950 font-mono">{item.price} ₽</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="bg-beige-300 hover:bg-beige-400/40 text-earth-900 font-bold px-3 py-2 rounded-xl text-[11px] transition cursor-pointer"
                      >
                        Зарезервировать
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Shopping cart sidebar (4/12) */}
            <div className="lg:col-span-4 bg-beige-100/60 p-6 rounded-3xl border border-earth-200/20 shadow-sm sticky top-24">
              <h3 className="text-lg font-serif font-bold text-earth-950 flex items-center gap-2 border-b border-earth-200/20 pb-4 mb-4">
                <ShoppingBag className="w-5 h-5 text-earth-700" /> Резерв ветаптеки
              </h3>

              {reserveCart.length > 0 ? (
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {reserveCart.map(c => (
                      <div key={c.item.id} className="flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-earth-950 block">{c.item.name}</span>
                          <span className="text-[10px] text-earth-600 font-mono">{c.item.price} ₽ × {c.qty} шт.</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => removeFromCart(c.item.id)}
                            className="w-5 h-5 rounded bg-beige-200 flex items-center justify-center hover:bg-beige-300 font-bold text-earth-800"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold font-mono text-earth-900 w-4 text-center">{c.qty}</span>
                          <button
                            type="button"
                            onClick={() => addToCart(c.item)}
                            className="w-5 h-5 rounded bg-beige-200 flex items-center justify-center hover:bg-beige-300 font-bold text-earth-800"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-earth-200/20 pt-4 space-y-2.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-bold text-earth-900 font-serif">Итого к оплате:</span>
                      <span className="text-xl font-bold font-mono text-earth-950">{totalCost} ₽</span>
                    </div>

                    <div className="text-[10px] text-earth-600 bg-beige-200/30 p-2.5 rounded-lg flex gap-1.5 items-start">
                      <HeartHandshake className="w-3.5 h-3.5 text-earth-700 shrink-0 mt-0.5" />
                      <span>Оплата производится на месте при получении. Резерв гарантирует наличие лекарств.</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3 px-4 rounded-xl text-xs transition shadow-sm cursor-pointer"
                    >
                      Подтвердить бронь препаратов
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8 text-xs text-earth-600 space-y-2">
                  <p>Корзина пуста. Добавьте выписанные ветеринаром лекарства для быстрого резервирования.</p>
                  <div className="w-12 h-12 bg-beige-200/30 rounded-full flex items-center justify-center mx-auto text-earth-400">
                    💊
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
