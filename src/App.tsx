import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Services from './components/Services';
import PetHotel from './components/PetHotel';
import Pharmacy from './components/Pharmacy';
import Reviews from './components/Reviews';
import TechGuide from './components/TechGuide';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import { Booking, Service } from './types';
import { CLINIC_INFO } from './data';
import { CalendarRange, ClipboardList, Trash2, Heart, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  const [showTechGuide, setShowTechGuide] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<'clinic' | 'hotel'>('clinic');
  
  // States for sharing info from estimators to booking forms
  const [preSelectedServices, setPreSelectedServices] = useState<Service[] | null>(null);
  const [preSelectedHotel, setPreSelectedHotel] = useState<{
    petType: 'cat' | 'dog_small' | 'dog_medium';
    checkIn: string;
    checkOut: string;
    daysCount: number;
    totalCost: number;
    addons: string[];
  } | null>(null);

  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);

  // Load existing bookings
  useEffect(() => {
    const loadBookings = () => {
      const stored = localStorage.getItem('dvorik_bookings_v1');
      if (stored) {
        try {
          setActiveBookings(JSON.parse(stored));
        } catch (e) {
          setActiveBookings([]);
        }
      }
    };
    loadBookings();
  }, []);

  const handleOpenBooking = (type: 'clinic' | 'hotel', hotelDetails?: any) => {
    setBookingType(type);
    if (type === 'hotel' && hotelDetails) {
      setPreSelectedHotel(hotelDetails);
    } else {
      setPreSelectedHotel(null);
    }
    setIsBookingOpen(true);
  };

  const handleSelectServices = (services: Service[]) => {
    setPreSelectedServices(services);
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    const updated = [newBooking, ...activeBookings];
    setActiveBookings(updated);
  };

  const handleCancelBooking = (id: string) => {
    const updated = activeBookings.filter(b => b.id !== id);
    setActiveBookings(updated);
    localStorage.setItem('dvorik_bookings_v1', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-beige-50 flex flex-col justify-between selection:bg-beige-300 selection:text-earth-950">
      
      {/* Navigation Header */}
      <Header 
        showTechGuide={showTechGuide} 
        setShowTechGuide={setShowTechGuide} 
        onOpenBooking={(type) => handleOpenBooking(type)}
      />

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* Hero Banner with video loop background */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Floating Active Bookings Drawer (My Reservations) */}
        {activeBookings.length > 0 && (
          <div className="max-w-5xl mx-auto px-4 mt-8 animate-fade-in">
            <div className="bg-beige-100/80 border border-earth-300/40 p-5 rounded-3xl shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-earth-200/20 pb-3">
                <div className="flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-earth-800" />
                  <span className="font-serif font-bold text-base text-earth-950">Мои активные записи ({activeBookings.length})</span>
                </div>
                <span className="text-[10px] font-mono bg-earth-800 text-beige-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Подтверждено клиникой
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeBookings.map((bk) => (
                  <div key={bk.id} className="bg-beige-50 p-4 rounded-2xl border border-earth-200/15 flex justify-between items-start gap-3">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-earth-950 bg-beige-200 px-2 py-0.5 rounded">
                          {bk.id}
                        </span>
                        <span className="font-bold text-earth-900">
                          {bk.type === 'hotel' ? '🏨 Зоогостиница' : '🏥 Ветприём'}
                        </span>
                      </div>
                      
                      <p className="text-earth-700">
                        🐾 Питомец: <strong>{bk.petName}</strong> • Дата: <strong>{new Date(bk.date).toLocaleDateString('ru-RU')}</strong> {bk.timeSlot ? `в ${bk.timeSlot}` : ''}
                      </p>

                      <p className="text-earth-600">
                        Клиент: {bk.clientName} ({bk.clientPhone})
                      </p>

                      <div className="flex justify-between items-baseline pt-1">
                        <span className="font-bold text-earth-950 font-mono">Сумма: {bk.totalCost} ₽</span>
                        <span className="text-[10px] text-emerald-600 font-semibold">● Оплата на месте</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCancelBooking(bk.id)}
                      className="text-earth-400 hover:text-rose-600 transition p-1.5 hover:bg-beige-200 rounded-lg shrink-0"
                      title="Отменить запись"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 items-start bg-beige-200/35 p-3 rounded-xl text-[10px] text-earth-700">
                <AlertCircle className="w-4 h-4 text-earth-600 shrink-0 mt-0.5" />
                <span>Записи сохранены в браузере. Вы можете изменить или отменить их по телефону {CLINIC_INFO.phone}. Будем рады видеть вас!</span>
              </div>
            </div>
          </div>
        )}

        {/* Overview & Values */}
        <Overview />

        {/* Service Directory & Cost Calculator */}
        <Services 
          onSelectServices={handleSelectServices} 
          onOpenBooking={(type) => handleOpenBooking(type)}
        />

        {/* Pet Hotel Accommodation & Day Boarding Configurator */}
        <PetHotel onOpenBooking={handleOpenBooking} />

        {/* Pet Pharmacy search & ordering */}
        <Pharmacy />

        {/* Reviews Section & dynamic comment feed */}
        <Reviews />

        {/* Technical Layout Guide & Specifications (visible either via toggle or direct tab) */}
        {showTechGuide && (
          <div className="px-4 py-6 border-t border-earth-200/20 bg-beige-100/40">
            <TechGuide />
          </div>
        )}

      </main>

      {/* Styled Informative Footer */}
      <Footer />

      {/* Booking Overlays */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        bookingType={bookingType}
        initialHotelDetails={preSelectedHotel}
        initialServices={preSelectedServices || undefined}
        onSuccess={handleBookingSuccess}
      />

    </div>
  );
}
