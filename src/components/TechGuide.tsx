import React, { useState } from 'react';
import { Copy, Check, Palette, Video, Type, FileText, Code } from 'lucide-react';

export default function TechGuide() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const colors = [
    { name: "Основной Бежевый (Beige 100)", hex: "#F9F7F0", desc: "Фон карточек и секций, создающий тёплый, кремовый оттенок уюта." },
    { name: "Акцентный Солнечный (Beige 300)", hex: "#EEDC82", desc: "Главный акцентный цвет для кнопок, оценок, рейтингов и подсветки." },
    { name: "Тёплый Темный (Beige 900)", hex: "#3B3011", desc: "Основной контрастный цвет для удобочитаемого текста и заголовков." },
    { name: "Природный Коричневый (Earth 700)", hex: "#7A5F47", desc: "Второстепенный акцент для рамок, иконок и глубоких древесных тонов." },
    { name: "Мягкий Светлый (Beige 50)", hex: "#FCFBF9", desc: "Цвет чистых полей ввода и внутренних подложек." }
  ];

  const htmlCode = `<div class="relative min-h-screen w-full overflow-hidden">
  <!-- 1. Фоновое бесшовное зацикленное видео -->
  <video 
    autoplay 
    loop 
    muted 
    playsinline 
    class="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover z-0"
    poster="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200"
  >
    <source src="https://assets.mixkit.co/videos/preview/mixkit-cat-walking-in-a-living-room-44445-large.mp4" type="video/mp4" />
    Ваш браузер не поддерживает видео.
  </video>

  <!-- 2. Мягкий бежевый полупрозрачный оверлей для обеспечения контраста -->
  <div class="absolute inset-0 bg-gradient-to-br from-[#fdfdf9]/94 to-[#f9f7f0]/88 z-10"></div>

  <!-- 3. Основной контент страницы -->
  <div class="relative z-20 container mx-auto px-4 py-8">
    <!-- Элементы UI -->
  </div>
</div>`;

  const cssStyles = `/* Оптимизация видео и сглаживание текста против мерцания */
video {
  filter: saturate(0.95) contrast(1.02);
  will-change: transform;
}

/* Эффект матового стекла на карточках (Glassmorphism) */
.glass-card {
  background: rgba(253, 253, 249, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(122, 95, 71, 0.15);
  box-shadow: 0 8px 32px 0 rgba(92, 67, 46, 0.05);
}`;

  return (
    <div id="tech-guide-section" className="bg-beige-50 border border-earth-200/50 rounded-3xl p-6 md:p-10 shadow-sm max-w-6xl mx-auto my-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-earth-200/30 pb-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 bg-beige-300/30 text-beige-900 px-3 py-1 rounded-full text-xs font-medium mb-2">
            <Code className="w-3.5 h-3.5" /> Спецификация разработчика
          </div>
          <h2 className="text-3xl font-serif text-earth-900 font-bold">HTML & CSS Руководство по Разметке</h2>
          <p className="text-earth-700 mt-1">Официальные технические параметры, цветовые палитры и готовые копирайты для «Мистер Дворик».</p>
        </div>
        
        <div className="text-xs text-earth-500 font-mono bg-beige-100 p-2.5 rounded-lg border border-earth-200/20">
          Локация: Омск, ул. Герцена 61/1
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Color specs & Fonts */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-beige-100/60 p-5 rounded-2xl border border-earth-200/10">
            <h3 className="text-lg font-serif font-bold text-earth-900 flex items-center gap-2 mb-4">
              <Palette className="w-5 h-5 text-earth-700" /> 1. Цветовая палитра
            </h3>
            <div className="space-y-4">
              {colors.map((color, i) => (
                <div key={i} className="flex items-start gap-3">
                  <button 
                    onClick={() => copyToClipboard(color.hex, `col-${i}`)}
                    className="w-10 h-10 rounded-xl border border-earth-200/30 shadow-sm cursor-pointer shrink-0 transition-transform hover:scale-105"
                    style={{ backgroundColor: color.hex }}
                    title="Скопировать HEX"
                  />
                  <div className="text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-earth-900">{color.name}</span>
                      <span className="text-earth-500 font-mono select-all">{color.hex}</span>
                      <button 
                        onClick={() => copyToClipboard(color.hex, `col-${i}`)}
                        className="text-earth-400 hover:text-earth-700 transition"
                      >
                        {copiedText === `col-${i}` ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-earth-700 mt-0.5 leading-relaxed">{color.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-beige-100/60 p-5 rounded-2xl border border-earth-200/10">
            <h3 className="text-lg font-serif font-bold text-earth-900 flex items-center gap-2 mb-3">
              <Type className="w-5 h-5 text-earth-700" /> 2. Типографика & Шрифты
            </h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <span className="font-semibold text-earth-900 block font-serif text-sm">Playfair Display (Serif)</span>
                <span className="text-earth-700">Используется для крупных премиальных заголовков, цитат и отзывов. Придаёт тексту теплоту и классическое ветеринарное благородство.</span>
              </div>
              <div className="border-t border-earth-200/20 pt-2.5">
                <span className="font-semibold text-earth-900 block font-sans text-sm">Inter (Sans-serif)</span>
                <span className="text-earth-700">Основной шрифт интерфейса, карточек, кнопок и ценников. Гарантирует превосходную считываемость на экранах любой плотности.</span>
              </div>
              <div className="border-t border-earth-200/20 pt-2.5">
                <span className="font-semibold text-earth-900 block font-mono text-xs">JetBrains Mono (Monospace)</span>
                <span className="text-earth-700">Используется для второстепенных параметров, времени, дат и технических статусов.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: HTML & CSS implementations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-beige-100/60 p-5 rounded-2xl border border-earth-200/10">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-serif font-bold text-earth-900 flex items-center gap-2">
                <Video className="w-5 h-5 text-earth-700" /> 3. Зацикленное видео-фоны
              </h3>
              <button 
                onClick={() => copyToClipboard(htmlCode, "html-code")}
                className="text-xs font-mono flex items-center gap-1 bg-beige-200 hover:bg-beige-300/50 text-earth-800 px-2.5 py-1 rounded-md transition"
              >
                {copiedText === "html-code" ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === "html-code" ? "Скопировано" : "Код разметки"}
              </button>
            </div>
            
            <p className="text-xs text-earth-700 mb-3 leading-relaxed">
              Для достижения зацикленного видео с мягкой походкой кота в интерьере, используйте HTML5 тег с атрибутами <code className="bg-beige-200 px-1 py-0.5 rounded text-earth-900 font-mono font-semibold">autoplay loop muted playsinline</code>. Наложение светлого градиента обеспечивает 100% контрастность черного и темно-коричневого текста.
            </p>

            <pre className="bg-earth-900 text-beige-100 text-[11px] font-mono p-4 rounded-xl overflow-x-auto border border-earth-800 leading-normal">
              <code>{htmlCode}</code>
            </pre>
          </div>

          <div className="bg-beige-100/60 p-5 rounded-2xl border border-earth-200/10">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-serif font-bold text-earth-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-earth-700" /> 4. CSS Оптимизации и Стили
              </h3>
              <button 
                onClick={() => copyToClipboard(cssStyles, "css-code")}
                className="text-xs font-mono flex items-center gap-1 bg-beige-200 hover:bg-beige-300/50 text-earth-800 px-2.5 py-1 rounded-md transition"
              >
                {copiedText === "css-code" ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText === "css-code" ? "Скопировано" : "Код CSS"}
              </button>
            </div>
            
            <pre className="bg-earth-900 text-beige-100 text-[11px] font-mono p-4 rounded-xl overflow-x-auto border border-earth-800 leading-normal">
              <code>{cssStyles}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-earth-200/20 pt-6">
        <h3 className="text-xl font-serif text-earth-900 font-bold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-earth-700" /> 5. Готовые тексты для разделов сайта (Russian Copywriting)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
          <div className="bg-beige-50 p-4 rounded-xl border border-earth-200/30">
            <span className="font-serif font-bold text-sm text-earth-900 block mb-1">Слоган и Лид-текст (Hero Section)</span>
            <p className="text-earth-700 font-serif italic mb-2">«Мистер Дворик» — уютная ветеринарная клиника и бережная зоогостиница в Омске.</p>
            <p className="text-earth-600">Мы лечим профессионально, заботимся ласково и никогда не навязываем лишних услуг. Качественная ветеринария по честным демократичным ценам.</p>
          </div>

          <div className="bg-beige-50 p-4 rounded-xl border border-earth-200/30">
            <span className="font-serif font-bold text-sm text-earth-900 block mb-1">Ценности и Работа с фондами (About Section)</span>
            <p className="text-earth-700 font-medium mb-1">«Цены в разы дешевле без потери качества»</p>
            <p className="text-earth-600">Мы гордимся сотрудничеством с приютами и Благотворительным фондом Елены Олюниной, проводя льготные стерилизации и кастрации. Каждый бездомный хвостик заслуживает теплого ухода в нашем послеоперационном стационаре под наблюдением Татьяны Борисовны.</p>
          </div>

          <div className="bg-beige-50 p-4 rounded-xl border border-earth-200/30">
            <span className="font-serif font-bold text-sm text-earth-900 block mb-1">Описание Хирургии (Surgery Section)</span>
            <p className="text-earth-700 font-medium mb-1">«Современные саморассасывающиеся швы»</p>
            <p className="text-earth-600">Наш ведущий хирург Татьяна Борисовна применяет внутрикожную методику зашивания. Тончайшая биоразлагаемая нить не мешает питомцу, не требует ношения защитной попоны, обработки антисептиками и повторного визита в клинику.</p>
          </div>

          <div className="bg-beige-50 p-4 rounded-xl border border-earth-200/30">
            <span className="font-serif font-bold text-sm text-earth-900 block mb-1">Философия Честности (Constructive Cases Policy)</span>
            <p className="text-earth-700 font-medium mb-1">«Прозрачность и реальная помощь на потоке»</p>
            <p className="text-earth-600">Мы честны с хозяевами в тяжелых случаях: открыто говорим о рисках анестезии и вирусов, не завышая надежд ради прибыли. Работа в режиме высокого потока учит нас быстродействию, собранности и сохранению максимальной доступности лечения.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
