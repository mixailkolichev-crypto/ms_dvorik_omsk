import React, { useState, useEffect } from 'react';
import { INITIAL_REVIEWS, CLINIC_INFO } from '../data';
import { Review } from '../types';
import { Star, MessageSquare, Check, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'positive' | 'constructive'>('all');
  
  // Review form states
  const [author, setAuthor] = useState('');
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  const [selectedTag, setSelectedTag] = useState('Обычный приём');
  const [formSuccess, setFormSuccess] = useState(false);

  // Initialize reviews from localStorage or initial dataset
  useEffect(() => {
    const stored = localStorage.getItem('dvorik_reviews_v1');
    if (stored) {
      try {
        setReviews(JSON.parse(stored));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleLeaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newReview: Review = {
      id: "user-" + Date.now(),
      author,
      stars,
      date: "Сегодня",
      text,
      tags: [selectedTag],
      type: stars >= 4 ? 'positive' : 'constructive'
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('dvorik_reviews_v1', JSON.stringify(updated));

    // Clear form
    setAuthor('');
    setText('');
    setStars(5);
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 5000);
  };

  const filteredReviews = reviews.filter(rev => {
    if (filterType === 'all') return true;
    return rev.type === filterType;
  });

  return (
    <section id="reviews-section" className="py-16 md:py-24 bg-beige-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold tracking-wider text-earth-700 uppercase font-mono">
            Отзывы о «Мистер Дворик»
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-serif text-earth-900 font-bold leading-tight">
            Истории выздоровления и честные оценки от хозяев
          </p>
          <div className="w-16 h-1 bg-beige-300 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Rating Overview Dashboard */}
        <div className="bg-beige-50 p-6 md:p-8 rounded-3xl border border-earth-200/20 shadow-sm max-w-4xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-center md:border-r border-earth-200/20 py-2">
            <span className="block text-5xl font-extrabold text-earth-950 font-mono">4.8</span>
            <div className="flex justify-center text-amber-500 my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-xs text-earth-600 font-medium">86 оценок и 44 отзыва в Омске</span>
          </div>

          <div className="space-y-2 py-2 md:px-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-earth-800">
              <span className="w-10">5 ★</span>
              <div className="flex-1 h-2 bg-beige-200 rounded-full overflow-hidden">
                <div className="h-full bg-earth-700 rounded-full" style={{ width: '88%' }}></div>
              </div>
              <span className="w-8 text-right">88%</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-earth-800">
              <span className="w-10">4 ★</span>
              <div className="flex-1 h-2 bg-beige-200 rounded-full overflow-hidden">
                <div className="h-full bg-earth-700 rounded-full" style={{ width: '8%' }}></div>
              </div>
              <span className="w-8 text-right">8%</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-earth-800">
              <span className="w-10">3 ★</span>
              <div className="flex-1 h-2 bg-beige-200 rounded-full overflow-hidden">
                <div className="h-full bg-earth-700 rounded-full" style={{ width: '4%' }}></div>
              </div>
              <span className="w-8 text-right">4%</span>
            </div>
          </div>

          <div className="text-xs text-earth-700 leading-relaxed md:pl-6 space-y-2.5">
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Реальные отзывы жителей Омска. Мы не удаляем конструктивную критику.</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-earth-500 shrink-0 mt-0.5" />
              <span>Открыто отвечаем на сложные клинические случаи и честно говорим о рисках лечения.</span>
            </div>
          </div>
        </div>

        {/* Reviews layout: Left is reviews feed, right is leaving form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Reviews List Column (7/12) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Tab Filters */}
            <div className="flex items-center gap-1.5 border-b border-earth-200/20 pb-4">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  filterType === 'all' ? 'bg-earth-800 text-beige-50' : 'bg-beige-50 text-earth-800 hover:bg-beige-200/50'
                }`}
              >
                Все отзывы ({reviews.length})
              </button>
              
              <button
                onClick={() => setFilterType('positive')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  filterType === 'positive' ? 'bg-earth-800 text-beige-50' : 'bg-beige-50 text-earth-800 hover:bg-beige-200/50'
                }`}
              >
                Положительные
              </button>

              <button
                onClick={() => setFilterType('constructive')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  filterType === 'constructive' ? 'bg-earth-800 text-beige-50' : 'bg-beige-50 text-earth-800 hover:bg-beige-200/50'
                }`}
              >
                Конструктивные
              </button>
            </div>

            {/* Render loop */}
            <div className="space-y-5 max-h-[750px] overflow-y-auto pr-2">
              {filteredReviews.map(rev => (
                <div key={rev.id} className="bg-beige-50 p-6 rounded-2xl border border-earth-200/15 shadow-sm space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="font-serif font-bold text-earth-950 block">{rev.author}</span>
                      <span className="text-[10px] text-earth-500 block font-mono mt-0.5">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < rev.stars ? 'text-amber-500 fill-current' : 'text-beige-200'}`} />
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  {rev.tags && (
                    <div className="flex flex-wrap gap-1">
                      {rev.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-bold bg-beige-200/60 text-earth-800 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-earth-800 leading-relaxed font-sans">
                    {rev.text}
                  </p>

                  {/* Clinic response (if any) */}
                  {rev.reply && (
                    <div className="bg-beige-100/60 p-4 rounded-xl border-l-2 border-earth-400 text-xs space-y-1 mt-2.5">
                      <div className="flex justify-between items-baseline">
                        <span className="font-serif font-bold text-earth-900">{rev.reply.author}</span>
                        <span className="text-[9px] text-earth-500 font-mono">{rev.reply.date}</span>
                      </div>
                      <p className="text-earth-700 leading-relaxed italic">{rev.reply.text}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Column (5/12) */}
          <div className="lg:col-span-5 bg-beige-50 p-6 sm:p-8 rounded-3xl border border-earth-200/20 shadow-sm">
            <h3 className="text-xl font-serif font-bold text-earth-950 flex items-center gap-2 mb-2">
              <MessageSquare className="w-5 h-5 text-earth-700" /> Написать отзыв
            </h3>
            <p className="text-xs text-earth-700 mb-6 leading-relaxed">
              Поделитесь своим честным опытом посещения «Мистер Дворик». Ваша обратная связь помогает нам совершенствоваться каждый день!
            </p>

            {formSuccess ? (
              <div className="bg-emerald-100/50 border border-emerald-300/40 p-4 rounded-2xl text-center text-xs text-emerald-800 font-semibold space-y-1 animate-fade-in">
                <Check className="w-6 h-6 text-emerald-700 mx-auto" />
                <p>Спасибо за отзыв!</p>
                <p className="text-[10px] text-emerald-700 font-normal">Он успешно сохранен и опубликован в ленту выше.</p>
              </div>
            ) : (
              <form onSubmit={handleLeaveReview} className="space-y-4">
                {/* Author */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-earth-800">Имя или Псевдоним *</label>
                  <input
                    type="text"
                    required
                    placeholder="Например: Мария К."
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/30 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                  />
                </div>

                {/* Stars select */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-earth-800 block">Оценка клинике *</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setStars(num)}
                        className="p-1 cursor-pointer transition transform hover:scale-110"
                      >
                        <Star className={`w-6 h-6 ${num <= stars ? 'text-amber-500 fill-current' : 'text-beige-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tag option */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-earth-800 block">Основная услуга</label>
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/30 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                  >
                    <option value="Стерилизация кошки">Стерилизация кошки</option>
                    <option value="Кастрация кота">Кастрация кота</option>
                    <option value="Вакцинация питомца">Вакцинация питомца</option>
                    <option value="Зоогостиница">Зоогостиница «Мистер Дворик»</option>
                    <option value="Лечение в стационаре">Послеоперационный стационар</option>
                    <option value="Обычный приём">Осмотр и консультация врача</option>
                  </select>
                </div>

                {/* Review Text */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-earth-800">Текст вашего отзыва *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Опишите, как прошло лечение, общение с врачом или пребывание животного в гостинице..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-beige-100 border border-earth-200/30 p-3 rounded-xl text-xs text-earth-900 focus:outline-none focus:border-earth-700 font-medium"
                  />
                </div>

                {/* Form submit */}
                <button
                  type="submit"
                  className="w-full bg-earth-800 hover:bg-earth-900 text-beige-50 font-bold py-3 px-4 rounded-xl text-xs transition cursor-pointer"
                >
                  Опубликовать отзыв
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
