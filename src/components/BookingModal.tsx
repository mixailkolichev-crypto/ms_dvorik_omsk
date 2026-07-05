import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Calendar, ClipboardCheck, Phone, Heart, Coins } from 'lucide-react';
import { SERVICES } from '../data';
import { Booking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingType: 'clinic' | 'hotel';
  initialHotelDetails?: {
    petType: 'cat' | 'dog_small' | 'dog_medium';
    checkIn: string;
    checkOut: string;
    daysCount: number;
    totalCost: number;
    addons: string[];
  } | null;
  initialServices?: any[];
  onSuccess: (booking: Booking) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  bookingType,
  initialHotelDetails,
  initialServices,
  onSuccess
}: BookingModalProps) {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<'cat' | 'dog_small' | 'dog_medium' | 'other'>('cat');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00');
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [notes, setNotes] = useState('');
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);

  // Sync initial configuration
  useEffect(() => {
    if (initialHotelDetails) {
      setPetType(initialHotelDetails.petType);
      setDate(initialHotelDetails.checkIn);
    }
    if (initialServices && initialServices.length > 0) {
      setServiceId(initialServices[0].id);
      setNotes(`Выбранные в калькуляторе услуги:\n${initialServices.map(s => `• ${s.name}`).join('\n')}`);
    }
  }, [initialHotelDetails, initialServices, isOpen]);

  // Handle today's date placeholder
  useEffect(() => {
    const today = new Date();
    const format = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    setDate(format(today));
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !petName.trim()) return;

    const randomId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    
    // Calculate final cost
    let finalCost = 0;
    if (bookingType === 'hotel' && initialHotelDetails) {
      finalCost = initialHotelDetails.totalCost;
    } else {
      const matched = SERVICES.find(s => s.id === serviceId);
      finalCost = matched ? matched.numericPrice : 500;
    }

    const newBooking: Booking = {
      id: randomId,
      type: bookingType,
      clientName,
      clientPhone,
      petName,
      petType,
      date,
      timeSlot: bookingType === 'clinic' ? timeSlot : undefined,
      serviceId: bookingType === 'clinic' ? serviceId : undefined,
      hotelDays: bookingType === 'hotel' ? (initialHotelDetails?.daysCount || 1) : undefined,
      hotelCheckOut: bookingType === 'hotel' ? (initialHotelDetails?.checkOut) : undefined,
      hotelAddons: bookingType === 'hotel' ? (initialHotelDetails?.addons) : undefined,
      totalCost: finalCost,
      notes,
      createdAt: new Date().toLocaleDateString('ru-RU')
    };

    // Save to local storage
    const currentBookings = JSON.parse(localStorage.getItem('dvorik_bookings_v1') || '[]');
    localStorage.setItem('dvorik_bookings_v1', JSON.stringify([newBooking, ...currentBookings]));

    setSuccessBookingId(randomId);
    onSuccess(newBooking);
  };

  const handleModalClose = () => {
    setSuccessBookingId(null);
    setClientName('');
    setClientPhone('');
    setPetName('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={handleModalClose}
        className="fixed inset-0 bg-earth-900/60 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Modal Container */}
      <div className="relative bg-beige-50 rounded-3xl border border-earth-300/40 w-full max-w-lg shadow-2xl overflow-hidden z-10 p-6 sm:p-8 animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={handleModalClose}
          className="absolute right-4 top-4 p-2 rounded-full text-earth-600 hover:bg-beige-200/50 hover:text-earth-900 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {successBookingId ? (
          <div className="text-center space-y-5 py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-serif font-bold text-earth-950">Заявка успешно создана!</h3>
            
            <p className="text-xs text-earth-700 leading-relaxed max-w-sm mx-auto">
              Бронь зарегистрирована под кодом: <strong className="font-mono text-sm bg-beige-300/50 px-3 py-1 rounded-md text-earth-950">{successBookingId}</strong>.
              <br className="mt-1 block" />
              Администратор клиники «Мистер Дворик» свяжется с вами по номеру <strong className="text-earth-950 select-all">{clientPhone}</strong> в течение 10 минут для согласования деталей.
            </p>

            <div className="bg-beige-100/60 p-4 rounded-2xl text-left text-[11px] text-earth-700 space-y-1">
              <span className="font-bold text-earth-900 block">Информация для визита:</span>
              <p>📍 Адрес: г. Омск, ул. Герцена 61/1</p>
              <p>📅 Дата: {new Date(date).toLocaleDateString('ru-RU')} {bookingType === 'clinic' ? `в ${timeSlot}` : ''}</p>
              <p>🐾 Питомец: {petName} ({petType === 'cat' ? 'Кошка' : 'Собака'})</p>
            </div>

            <button
              onClick={handleModalClose}
              className="w-full bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3 rounded-xl text-xs transition cursor-pointer"
            >
              Отлично, жду звонка!
            </button>
          </div>
        ) : (
          <div>
            <div className="border-b border-earth-200/20 pb-4 mb-6">
              <h3 className="text-xl font-serif font-bold text-earth-950">
                {bookingType === 'hotel' ? 'Бронирование зоогостиницы' : 'Запись на ветеринарный приём'}
              </h3>
              <p className="text-xs text-earth-600 mt-1">Омск, ул. Герцена 61/1 • Честно, тепло и выгодно.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Client Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-earth-800">Ваше имя *</label>
                  <input
                    type="text"
                    required
                    placeholder="Например: Ирина"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-earth-800">Номер телефона *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (___) ___-__-__"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700"
                  />
                </div>
              </div>

              {/* Pet Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-earth-800">Кличка любимца *</label>
                  <input
                    type="text"
                    required
                    placeholder="Например: Мурка"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-earth-800">Вид животного *</label>
                  <select
                    value={petType}
                    onChange={(e) => setPetType(e.target.value as any)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                  >
                    <option value="cat">Кошка / Кот</option>
                    <option value="dog_small">Малая собака (до 10 кг)</option>
                    <option value="dog_medium">Средняя собака (свыше 10 кг)</option>
                    <option value="other">Другое животное</option>
                  </select>
                </div>
              </div>

              {/* Booking Specific Inputs */}
              {bookingType === 'clinic' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-earth-800 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-earth-500" /> Желаемая дата</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-earth-800">Удобное время</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                    >
                      <option value="09:00">09:00 - Утро</option>
                      <option value="10:00">10:00</option>
                      <option value="11:30">11:30</option>
                      <option value="13:00">13:00</option>
                      <option value="14:30">14:30 - День</option>
                      <option value="16:00">16:00</option>
                      <option value="17:30">17:30</option>
                      <option value="19:00">19:00 - Вечер</option>
                      <option value="20:00">20:00</option>
                    </select>
                  </div>
                </div>
              ) : (
                initialHotelDetails && (
                  <div className="bg-beige-200/40 p-4 rounded-2xl border border-earth-200/10 space-y-1 text-xs">
                    <span className="font-serif font-bold text-earth-950 block">Параметры заселения:</span>
                    <p>📅 Даты: с {initialHotelDetails.checkIn} по {initialHotelDetails.checkOut}</p>
                    <p>🕒 Срок размещения: {initialHotelDetails.daysCount} суток</p>
                    {initialHotelDetails.addons.length > 0 && (
                      <p>✨ Опции: {initialHotelDetails.addons.join(', ')}</p>
                    )}
                    <div className="border-t border-earth-200/10 pt-2 mt-2 flex justify-between items-baseline">
                      <span className="font-bold text-earth-900">Сумма проживания:</span>
                      <span className="text-base font-bold text-earth-950 font-mono">{initialHotelDetails.totalCost} ₽</span>
                    </div>
                  </div>
                )
              )}

              {/* Clinic Service Selector if Clinic visit & no pre-selected services */}
              {bookingType === 'clinic' && !initialServices && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-earth-800">Услуга</label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.name} — {s.price}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Special instructions / Notes */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-earth-800">Пожелания или жалобы питомца</label>
                <textarea
                  rows={2}
                  placeholder="Например: стерилизация кошки, нужен послеоперационный стационар на сутки..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-beige-100 border border-earth-200/35 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700"
                />
              </div>

              {/* Value prop message */}
              <div className="bg-beige-200/25 p-3 rounded-xl text-[10px] text-earth-600 flex gap-1.5 items-start leading-relaxed border border-earth-200/10">
                <Heart className="w-3.5 h-3.5 text-earth-700 shrink-0 mt-0.5" />
                <span>Мы не требуем предоплату на сайте. Все расчёты производятся по факту оказания ветеринарных услуг или заселения в зоогостиницу.</span>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                {bookingType === 'hotel' ? 'Подтвердить бронь отеля' : 'Подтвердить запись на приём'}
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
