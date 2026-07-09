import React, { useEffect, useState, useCallback, useRef } from 'react';
import { CheckCircle2, Leaf, Shield, HeartPulse, Check, ChevronDown, ArrowRight, Droplets, Activity, Sparkles, ChevronLeft, ChevronRight, AlertCircle, Frown, Flame, Wind, ZapOff, Package, Coffee, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Box3D from './components/Box3D';
const t = {
  en: {
    heroPill: "GENTLE RELIEF. NATURAL COMFORT.",
    heroTitle: <>Gentle Relief <br/><span>for Everyday Wellness</span></>,
    heroDesc: "Colixir is a natural and effective laxative that supports healthy digestion and relieves constipation.",
    check1: "Relieves constipation",
    check2: "Supports healthy bowel movement",
    check3: "Improves digestive function",
    buyBtn: "Buy Now",
    learnBtn: "Learn More",
    whenNeed1: "When do you need",
    whenNeed2: "Colixir?",
    whyColixir: <> <span className="text-green">Why</span> <span className="text-blue">Colixir?</span> </>,
    compTitle: "Composition",
    compSub: "Each 100 g contains:",
    symptoms: [
      { title: "Occasional Constipation", desc: "Struggling with infrequent, strained, or difficult bowel movements." },
      { title: "Bloating & Heaviness", desc: "Feeling uncomfortably full, bloated, and lethargic due to slow digestion." },
      { title: "Irregular Bowel Habits", desc: "Disruptions in your natural routine caused by travel, stress, or diet changes." },
      { title: "Hard, Dry Stools", desc: "Experiencing painful elimination that requires gentle softening." },
      { title: "Abdominal Discomfort", desc: "Mild cramping or uncomfortable fullness associated with poor gut motility." }
    ],
    features: [
      { title: "Natural Fibers", desc: "Formulated with premium plant-based ingredients like Plantago ovata to gently support healthy digestive function. These natural fibers add bulk to soften stool, ensuring smooth and comfortable elimination without strain." },
      { title: "Gentle Yet Effective", desc: "Provides predictable relief from occasional constipation without causing harsh cramping or discomfort. It works in harmony with your body's natural rhythm, easing your system back to normal safely." },
      { title: "Promotes Regularity", desc: "Helps maintain regular bowel movements and restores natural digestive balance with daily use. You can trust this formulation to keep your digestion on track and prevent frustrating disruptions." },
      { title: "Daily Comfort", desc: "A non-habit forming solution ideal for everyday use to support overall gut health and well-being. Feel lighter, less bloated, and energized as your digestive tract functions at its absolute best." },
      { title: "Hydration Support", desc: "Helps gently draw water into the digestive tract, naturally softening stools for smoother elimination. Proper hydration in the colon is key to preventing dryness and promoting effortless bowel movements." },
      { title: "Predictable Relief", desc: "Works harmoniously with your body's natural rhythms, typically providing effective relief within 12 to 72 hours. No sudden urges or surprises, just dependable results when you need them most." },
      { title: "Clean Formulation", desc: "Carefully crafted without harsh chemical stimulants, artificial colors, or unnecessary synthetic additives. We prioritize purity and quality so you can confidently nourish your body every single day." },
      { title: "Gut Motility", desc: "Specialized botanicals work synergistically to naturally stimulate healthy intestinal contractions and improve transit time. This gentle encouragement prevents sluggish digestion and gets things moving naturally." },
      { title: "Antioxidant Rich", desc: "Revered Ayurvedic herbs deliver powerful antioxidant properties, supporting cellular health in the digestive tract. By neutralizing free radicals, it protects your gut lining from oxidative stress and inflammation." },
      { title: "Digestive Balance", desc: "A gentle antacid buffer helps neutralize excess stomach acidity, maintaining an optimal pH for smooth digestion. This ensures comfortable breakdown of food and reduces the likelihood of acid-related discomfort." }
    ],
    composition: [
      { name: "Plantago ovata", value: "60.333 g" },
      { name: "Convolvulus scammonia", value: "0.433 g" },
      { name: "Terminalia chebula", value: "0.833 g" },
      { name: "Sodium Carbonate", value: "10.00 g" },
      { name: "Excipients", value: "q.s" }
    ],
    punchlineTitle: <>Ready to feel <span className="text-green">lighter?</span></>,
    punchlineDesc: "Take the first step towards better digestive health today.",
    backToTop: "Back to Top",
    mechTitle: <><span className="text-green">How</span> <span className="text-blue">Colixir</span> <span className="text-green">Works</span></>,
    mechSteps: [
      { id: 1, title: "1. Gentle Neutralization", desc: "Sajjikshar enhances the alkalinity in the digestive tract, helping increase the pH, which promotes smoother bowel movements and reduces constipation symptoms." },
      { id: 2, title: "2. Natural Hydration", desc: "Isapgol provides fiber, which absorbs water and adds bulk to the stool, softening it for easier passage." },
      { id: 3, title: "3. Motility Activation", desc: "Scammony and Haritaki act as natural purgatives, stimulating bowel movements and enhancing peristalsis." },
      { id: 4, title: "4. Smooth Elimination", desc: "Together, these ingredients combine bulk-forming, purgative, and stimulant actions to relieve constipation by improving stool consistency." }
    ],
    ingredientSlides: [
      {
        name: "Isapgol Powder (95%) (Plantago ovata)",
        image: "/plantago_ovata.webp",
        description: "Isapgol Powder contains high fiber content, which absorbs water and forms a gel-like substance, softening stools and easing their passage. It acts as a bulk-forming laxative, promoting regular bowel movements and alleviating constipation. Additionally, it improves gut health by enhancing peristalsis and increasing stool volume."
      },
      {
        name: "Scammony extract (Convolvulus scammonia)",
        image: "/convolvulus_scammonia.webp",
        description: "Scammony extract have strong purgative properties. It stimulates bowel movements by irritating the intestinal mucosa, thereby promoting peristalsis. Scammony also helps in relieving chronic constipation by accelerating stool transit through the intestines."
      },
      {
        name: "Haritaki extract (Terminalia chebula)",
        image: "/terminalia_chebula.avif",
        description: "Haritaki extract have mild laxative and digestive-stimulant properties. It promotes regular bowel movements by enhancing peristalsis and softening stools. Additionally, Haritaki helps detoxify the digestive system, improve gut health, and alleviate constipation, while also supporting overall gastrointestinal function."
      },
      {
        name: "Sajjikshar (Sodium Carbonate)",
        image: "/Sodium_Carbonate.jpg",
        description: "Sajjikshar have alkalizing and digestive-stimulant properties. It helps by neutralizing excess stomach acid, improving the pH balance in the intestines, and promoting smoother bowel movements. Additionally, it aids in relieving constipation by softening stools and enhancing the effectiveness of other laxative ingredients."
      }
    ],
    usageTitle: <><span className="text-green">Usage of</span> <span className="text-blue">Colixir</span></>,
    usageTabs: ["Indications", "Dosage & Administration", "Safety & Precautions"],
    usageData: {
      indications: {
        title: "Indications for use",
        points: [
          { title: "Chronic Constipation", desc: "For the symptomatic treatment of prolonged or recurring difficulty in bowel movements." },
          { title: "Irregular Bowel Habits", desc: "Indicated for patients experiencing infrequent or unpredictable bowel movements to restore natural rhythm." },
          { title: "Stool Hardness", desc: "For the softening of dry, hard stools to facilitate easier and less painful passing." },
          { title: "Digestive Discomfort", desc: "For the relief of abdominal bloating, heaviness, and discomfort associated with constipation." }
        ]
      },
      dosage: {
        title: "Dosage (Posology) and method of administration",
        dosageText: "1 sachet twice a day preferably before meals.",
        methodTitle: "Method of Administration",
        methodSteps: [
          "Empty 1 sachet into a glass of warm or cold water.",
          "Stir thoroughly until the contents are completely dissolved.",
          "Drink immediately, preferably before meals, for optimal relief."
        ]
      },
      safety: {
        contraindications: {
          title: "Contraindications",
          content: "Although this herbal formula is well tolerated and COLIXIR is fairly safe, allergic reactions are possible in case of overdose. Do not take COLIXIR if you are allergic to any of its components."
        },
        precautions: {
          title: "Precautions",
          content: "The drug should be kept out of the reach of children and should not be used after the expiration date. Consult a healthcare provider if you are pregnant, nursing, or have pre-existing conditions before using this product."
        },
        overdose: {
          title: "Overdose",
          content: "Overdose of COLIXIR can lead to diarrhea, abdominal cramps, electrolyte imbalance, and dehydration. Treatment involves discontinuing use, rehydration, and, if necessary, electrolyte replacement. In severe cases, medical attention may be required to manage symptoms and prevent complications."
        }
      }
    }
  },
  ru: {
    heroPill: "МЯГКОЕ ОБЛЕГЧЕНИЕ. ЕСТЕСТВЕННЫЙ КОМФОРТ.",
    heroTitle: <>Мягкое Облегчение <br/><span>для Ежедневного Здоровья</span></>,
    heroDesc: "Коликсир — это натуральное и эффективное слабительное средство, которое поддерживает здоровое пищеварение и избавляет от запоров.",
    check1: "Избавляет от запоров",
    check2: "Поддерживает регулярное опорожнение",
    check3: "Улучшает функцию пищеварения",
    buyBtn: "Купить",
    learnBtn: "Подробнее",
    whenNeed1: "Когда вам нужен",
    whenNeed2: "Коликсир?",
    whyColixir: <> <span className="text-green">Почему</span> <span className="text-blue">Коликсир?</span> </>,
    compTitle: "Состав",
    compSub: "Каждые 100 г содержат:",
    symptoms: [
      { title: "Периодические Запоры", desc: "Борьба с нерегулярным, затрудненным или болезненным опорожнением кишечника." },
      { title: "Вздутие и Тяжесть", desc: "Чувство дискомфортного переполнения, вздутия и вялости из-за медленного пищеварения." },
      { title: "Нерегулярный Стул", desc: "Сбои в вашем естественном ритме, вызванные путешествиями, стрессом или изменением диеты." },
      { title: "Твердый, Сухой Стул", desc: "Болезненное опорожнение, требующее мягкого размягчения." },
      { title: "Дискомфорт в Животе", desc: "Легкие спазмы или неприятное чувство переполнения, связанное с плохой моторикой." }
    ],
    features: [
      { title: "Натуральные Волокна", desc: "Создан на основе высококачественных растительных ингредиентов, таких как Plantago ovata, для мягкой поддержки здорового пищеварения. Эти натуральные волокна размягчают стул, обеспечивая комфортное опорожнение." },
      { title: "Мягкое Действие", desc: "Обеспечивает предсказуемое облегчение при периодических запорах, не вызывая резких спазмов или дискомфорта. Работает в гармонии с естественным ритмом вашего тела." },
      { title: "Регулярность", desc: "Помогает поддерживать регулярное опорожнение кишечника и восстанавливает естественный пищеварительный баланс при ежедневном использовании." },
      { title: "Ежедневный Комфорт", desc: "Безопасное решение, не вызывающее привыкания, идеально подходящее для ежедневного использования. Почувствуйте легкость, меньшее вздутие и энергию." },
      { title: "Поддержка Гидратации", desc: "Помогает мягко притягивать воду в пищеварительный тракт, естественно размягчая стул для более плавного выведения. Правильная гидратация является ключом к комфорту." },
      { title: "Предсказуемый Эффект", desc: "Гармонично работает с естественными ритмами вашего тела, обычно обеспечивая эффективное облегчение в течение 12–72 часов. Никаких внезапных позывов." },
      { title: "Чистая Формула", desc: "Тщательно разработано без жестких химических стимуляторов, искусственных красителей или ненужных синтетических добавок. Мы отдаем приоритет чистоте." },
      { title: "Моторика Кишечника", desc: "Специализированные растительные компоненты работают синергетически, чтобы естественно стимулировать здоровые кишечные сокращения и улучшать время транзита." },
      { title: "Богат Антиоксидантами", desc: "Почитаемые аюрведические травы обеспечивают мощные антиоксидантные свойства, поддерживая здоровье клеток в пищеварительном тракте." },
      { title: "Пищеварительный Баланс", desc: "Мягкий антацидный буфер помогает нейтрализовать излишнюю кислотность желудка, поддерживая оптимальный pH для плавного пищеварения." }
    ],
    composition: [
      { name: "Plantago ovata (Подорожник)", value: "60.333 г" },
      { name: "Convolvulus scammonia (Скаммоний)", value: "0.433 г" },
      { name: "Terminalia chebula (Харитаки)", value: "0.833 г" },
      { name: "Carbonate Sodium (Карбонат натрия)", value: "10.00 г" },
      { name: "Excipients (Вспомогательные вещества)", value: "q.s" }
    ],
    punchlineTitle: <>Готовы почувствовать <span className="text-green">легкость?</span></>,
    punchlineDesc: "Сделайте первый шаг к здоровому пищеварению уже сегодня.",
    backToTop: "Наверх",
    mechTitle: <><span className="text-green">Как работает</span> <span className="text-blue">Коликсир</span></>,
    mechSteps: [
      { id: 1, title: "1. Мягкая Нейтрализация", desc: "Саджикшар (Sajjikshar) повышает щелочность и уровень pH в пищеварительном тракте, способствуя более легкому опорожнению кишечника и уменьшая симптомы запора." },
      { id: 2, title: "2. Естественное Увлажнение", desc: "Исабгол (Isapgol) является источником клетчатки, которая впитывает воду и увеличивает объем стула, размягчая его для более легкого прохождения." },
      { id: 3, title: "3. Активация Моторики", desc: "Скаммоний и Харитаки действуют как натуральные слабительные средства, стимулируя работу кишечника и усиливая перистальтику." },
      { id: 4, title: "4. Комфортное Опорожнение", desc: "Вместе эти ингредиенты сочетают в себе увеличивающее объем, слабительное и стимулирующее действие для облегчения запоров и улучшения консистенции стула." }
    ],
    ingredientSlides: [
      {
        name: "Исабгол (95%) (Plantago ovata)",
        image: "/plantago_ovata.webp",
        description: "Исабгол содержит большое количество клетчатки, которая впитывает воду и образует гелеобразное вещество, размягчая стул и облегчая его прохождение. Он действует как увеличивающее объем слабительное, способствуя регулярному опорожнению кишечника и облегчая запоры. Кроме того, он улучшает здоровье кишечника за счет усиления перистальтики и увеличения объема стула."
      },
      {
        name: "Экстракт скаммония (Convolvulus scammonia)",
        image: "/convolvulus_scammonia.webp",
        description: "Экстракт скаммония обладает сильным слабительным действием. Он стимулирует опорожнение кишечника, раздражая слизистую оболочку, тем самым способствуя перистальтике. Скаммоний также помогает при хронических запорах, ускоряя прохождение стула по кишечнику."
      },
      {
        name: "Экстракт харитаки (Terminalia chebula)",
        image: "/terminalia_chebula.avif",
        description: "Экстракт харитаки обладает мягким слабительным и стимулирующим пищеварение действием. Он способствует регулярному опорожнению кишечника, усиливая перистальтику и размягчая стул. Кроме того, харитаки помогает детоксикации пищеварительной системы, улучшает здоровье кишечника и облегчает запоры."
      },
      {
        name: "Саджикшар (Карбонат натрия)",
        image: "/Sodium_Carbonate.jpg",
        description: "Саджикшар обладает подщелачивающими и стимулирующими пищеварение свойствами. Он помогает нейтрализовать избыток желудочной кислоты, улучшая кислотно-щелочной баланс в кишечнике и способствуя более легкому опорожнению. Кроме того, он помогает избавиться от запоров, размягчая стул и повышая эффективность других слабительных ингредиентов."
      }
    ],
    usageTitle: <><span className="text-green">Применение</span> <span className="text-blue">Коликсира</span></>,
    usageTabs: ["Показания", "Дозировка и прием", "Меры предосторожности"],
    usageData: {
      indications: {
        title: "Показания к применению",
        points: [
          { title: "Хронический запор", desc: "Для симптоматического лечения длительных или повторяющихся трудностей с опорожнением кишечника." },
          { title: "Нерегулярный стул", desc: "Показан пациентам с редким или непредсказуемым стулом для восстановления естественного ритма." },
          { title: "Твердость стула", desc: "Для размягчения сухого, твердого стула с целью облегчения и уменьшения болезненности дефекации." },
          { title: "Дискомфорт пищеварения", desc: "Для облегчения вздутия живота, тяжести и дискомфорта, связанных с запорами." }
        ]
      },
      dosage: {
        title: "Дозировка и способ применения",
        dosageText: "По 1 саше два раза в день, желательно перед едой.",
        methodTitle: "Способ применения",
        methodSteps: [
          "Высыпьте 1 саше в стакан теплой или холодной воды.",
          "Тщательно перемешайте до полного растворения содержимого.",
          "Выпейте немедленно, желательно перед едой, для оптимального облегчения."
        ]
      },
      safety: {
        contraindications: {
          title: "Противопоказания",
          content: "Хотя эта травяная формула хорошо переносится и Коликсир достаточно безопасен, в случае передозировки возможны аллергические реакции. Не принимайте Коликсир, если у вас аллергия на любой из его компонентов."
        },
        precautions: {
          title: "Меры предосторожности",
          content: "Хранить в недоступном для детей месте. Не использовать после истечения срока годности. Проконсультируйтесь с врачом, если вы беременны, кормите грудью или имеете сопутствующие заболевания перед использованием этого продукта."
        },
        overdose: {
          title: "Передозировка",
          content: "Передозировка Коликсира может привести к диарее, спазмам в животе, дисбалансу электролитов и обезвоживанию. Лечение включает прекращение приема, регидратацию и, при необходимости, восполнение электролитов. В тяжелых случаях может потребоваться медицинская помощь."
        }
      }
    }
  }
};

function App() {
  const [lang, setLang] = useState('en');
  const [carouselRotation, setCarouselRotation] = useState(0);
  const handleNextFeature = () => setCarouselRotation(prev => prev - 36);
  const handlePrevFeature = () => setCarouselRotation(prev => prev + 36);

  const [currentSection, setCurrentSection] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeIngredient, setActiveIngredient] = useState(0);
  const [activeUsageTab, setActiveUsageTab] = useState(0);
  const [productImageIndex, setProductImageIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [is3DExpanded, setIs3DExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const isScrolling = useRef(false);
  const touchStartY = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleScroll = useCallback((direction) => {
    if (isScrolling.current) return;

    if (direction === 'down' && currentSection < 7) {
      isScrolling.current = true;
      setCurrentSection(prev => prev + 1);
    } else if (direction === 'up' && currentSection > 0) {
      isScrolling.current = true;
      setCurrentSection(prev => prev - 1);
    }

    if (isScrolling.current) {
      setTimeout(() => {
        isScrolling.current = false;
      }, 1000);
    }
  }, [currentSection]);

  useEffect(() => {
    if (isMobile) return;

    const handleWheel = (e) => {
      if (is3DExpanded) return;
      e.preventDefault();
      const direction = e.deltaY > 0 ? 'down' : 'up';
      handleScroll(direction);
    };

    const handleTouchStart = (e) => {
      if (is3DExpanded) return;
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
      if (is3DExpanded || !touchStartY.current || !touchStartX.current) return;

      const touchEndY = e.touches[0].clientY;
      const touchEndX = e.touches[0].clientX;
      const diffY = touchStartY.current - touchEndY;
      const diffX = touchStartX.current - touchEndX;

      if (Math.abs(diffX) > Math.abs(diffY)) {
        return;
      }

      e.preventDefault();

      if (Math.abs(diffY) > 50) {
        const direction = diffY > 0 ? 'down' : 'up';
        handleScroll(direction);
        touchStartY.current = null;
        touchStartX.current = null;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [handleScroll, is3DExpanded, isMobile]);



  const symptomsData = t[lang].symptoms;
  const featuresData = t[lang].features;

  const symptoms = [
    { icon: <Frown size={24} />, ...symptomsData[0] },
    { icon: <Wind size={24} />, ...symptomsData[1] },
    { icon: <AlertCircle size={24} />, ...symptomsData[2] },
    { icon: <Flame size={24} />, ...symptomsData[3] },
    { icon: <ZapOff size={24} />, ...symptomsData[4] }
  ];

  const features = [
    { icon: <Leaf size={34} />, ...featuresData[0] },
    { icon: <Shield size={34} />, ...featuresData[1] },
    { icon: <HeartPulse size={34} />, ...featuresData[2] },
    { icon: <Check size={34} />, ...featuresData[3] },
    { icon: <Droplets size={34} />, ...featuresData[4] },
    { icon: <Activity size={34} />, ...featuresData[5] },
    { icon: <Sparkles size={34} />, ...featuresData[6] },
    { icon: <Activity size={34} />, ...featuresData[7] },
    { icon: <Shield size={34} />, ...featuresData[8] },
    { icon: <Droplets size={34} />, ...featuresData[9] }
  ];

  const composition = t[lang].composition;

  return (
    <>
      <AnimatePresence>
        {zoomedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.85)', zIndex: 99999, display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'zoom-out' }}
          >
            <img src={zoomedImage} alt="Zoomed" style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`app-wrapper lang-${lang}`}>
      <header className="header-fixed">
        <div className="container header-content">
          <div className="logo">
            <img src="/colixir_logo.png" alt="Colixir Logo" onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150x40?text=Colixir+Logo"; }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button 
              className="btn btn-outline" 
              style={{ padding: '8px 16px', fontWeight: 'bold', border: '2px solid var(--primary-blue)' }}
              onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
            >
              {lang === 'en' ? 'RU' : 'EN'}
            </button>
            <button className="btn btn-primary">{t[lang].buyBtn}</button>
          </div>
        </div>
      </header>

      <main 
        className="sections-container"
        style={{ transform: isMobile ? 'none' : `translateY(-${currentSection * 100}vh)` }}
      >
        <section className="snap-section hero-wrap" style={{ paddingTop: '80px' }}>
          {/* Hero Section */}
          <section className="hero container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
          >
            <span className="pill">{t[lang].heroPill}</span>
            <h1>{t[lang].heroTitle}</h1>
            <p className="hero-desc">
              {t[lang].heroDesc}
            </p>

            <ul className="check-list">
              <li><CheckCircle2 className="check-icon" /> {t[lang].check1}</li>
              <li><CheckCircle2 className="check-icon" /> {t[lang].check2}</li>
              <li><CheckCircle2 className="check-icon" /> {t[lang].check3}</li>
            </ul>

            <div className="hero-actions">
              <button 
                className="btn btn-outline"
                onClick={() => setCurrentSection(1)}
              >
                {t[lang].learnBtn} <ChevronDown size={18} style={{ marginLeft: '4px' }} />
              </button>
            </div>
          </motion.div>
          <motion.div
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ amount: 0.3 }}
          >
            <img
              src="/box_image.png"
              alt="Colixir Box"
              className="hero-image"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x300?text=Product+Box"; }}
            />
          </motion.div>
        </section>
      </section>

      {/* When to use Section */}
      <section className="snap-section when-to-use-section">
        <div className="container when-to-use-layout">
          <motion.div
            className="when-to-use-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
          >
            <h2 className="section-title left-aligned">
              <span className="text-green">{t[lang].whenNeed1}</span> <br/><span className="text-blue">{t[lang].whenNeed2}</span>
            </h2>
          </motion.div>
          <div className="when-to-use-right">
            <ul className="symptoms-list">
              {symptoms.map((symptom, idx) => (
                <motion.li
                  className="symptom-item"
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1, ease: "easeOut" }}
                  viewport={{ amount: 0.3 }}
                >
                  <div className="symptom-icon">{symptom.icon}</div>
                  <div className="symptom-text">
                    <h4>{symptom.title}</h4>
                    <p>{symptom.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features Carousel */}
      <section className="snap-section features-section">
        <div className="container features-layout-3d">
          <motion.div
            className="features-sidebar-top"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
          >
            <h2 className="section-title">
              {t[lang].whyColixir}
            </h2>
          </motion.div>

          <motion.div
            className="carousel-scene"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ amount: 0.3 }}
          >
            <div
              className="carousel-spinner"
              style={{ transform: `translateZ(-680px) rotateY(${carouselRotation}deg)` }}
            >
              {features.map((feature, idx) => (
                <div
                  className="carousel-card"
                  key={idx}
                  style={{ '--rotY': `${idx * 36}deg` }}
                >
                  <div className="feature-card">
                    <div className="icon-wrapper">
                      {feature.icon}
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-controls-3d">
              <button className="carousel-btn" onClick={handlePrevFeature}>
                <ChevronLeft size={24} />
              </button>
              <button className="carousel-btn" onClick={handleNextFeature}>
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mechanism Section */}
      <section className="snap-section mechanism-section">
        <div className="container mechanism-layout">
          <motion.div
            className="mechanism-text-area"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
          >
            <h2 className="section-title left-aligned">
              {t[lang].mechTitle}
            </h2>
            <div className="mechanism-active-card">
              <h3 className="mech-card-title">{t[lang].mechSteps[activeStep].title}</h3>
              <p className="mech-card-desc">{t[lang].mechSteps[activeStep].desc}</p>
            </div>
          </motion.div>

          <motion.div
            className="mechanism-diagram-area"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ amount: 0.3 }}
          >
            <div className="interactive-map">
              <svg className="stylish-map-line" viewBox="0 0 100 400" preserveAspectRatio="none">
                <line x1="25" y1="20" x2="25" y2="380" stroke="#d1e5dd" strokeWidth="4" strokeDasharray="6 6" />
                <line 
                  x1="25" y1="20" x2="25" y2="380" 
                  stroke="var(--primary-blue)" 
                  strokeWidth="6" 
                  className="progress-path"
                  style={{
                    strokeDasharray: 360,
                    strokeDashoffset: [360, 240, 120, 0][activeStep],
                    transition: 'stroke-dashoffset 0.8s ease-in-out'
                  }}
                />
              </svg>
              {t[lang].mechSteps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div 
                    className={`map-node ${activeStep === index ? 'active' : ''} ${activeStep > index ? 'completed' : ''}`}
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                  >
                    <div className="node-marker">
                      <div className="node-dot"></div>
                    </div>
                    <div className="node-content">
                      <h4>{step.title}</h4>
                    </div>
                  </div>
                  {index < 3 && (
                    <div className={`map-arrow ${activeStep > index ? 'completed' : ''}`}>
                      <ChevronDown size={24} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Composition Section */}
      <section className="snap-section composition-wrap">
        <motion.div
          className="composition-section container"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
        >
          <div className="composition-card">
            <div className="composition-content">
              <h2>{t[lang].compTitle}</h2>
              <div className="subtitle">{t[lang].compSub}</div>

              <div className="composition-list">
                {composition.map((item, idx) => (
                  <div className="composition-item" key={idx}>
                    <span className="composition-name">{item.name}</span>
                    <div className="dots"></div>
                    <span className="composition-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="composition-slideshow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIngredient}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="ingredient-slide"
                >
                  <img src={t[lang].ingredientSlides[activeIngredient].image} alt={t[lang].ingredientSlides[activeIngredient].name} className="ingredient-img" />
                  <h4>{t[lang].ingredientSlides[activeIngredient].name}</h4>
                  <p>{t[lang].ingredientSlides[activeIngredient].description}</p>
                </motion.div>
              </AnimatePresence>
              <div className="slideshow-controls">
                <button onClick={() => setActiveIngredient(prev => (prev === 0 ? t[lang].ingredientSlides.length - 1 : prev - 1))} className="slide-btn">
                  <ChevronLeft size={20} />
                </button>
                <div className="slide-dots">
                  {t[lang].ingredientSlides.map((_, i) => (
                    <div key={i} className={`slide-dot ${i === activeIngredient ? 'active' : ''}`} onClick={() => setActiveIngredient(i)} />
                  ))}
                </div>
                <button onClick={() => setActiveIngredient(prev => (prev === t[lang].ingredientSlides.length - 1 ? 0 : prev + 1))} className="slide-btn">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Usage Section */}
      <section className="snap-section usage-wrap">
        <motion.div
          className="container usage-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
        >
          <h2 className="section-title text-center" style={{ marginBottom: '30px' }}>
             {t[lang].usageTitle}
          </h2>
          <div className="usage-tabs">
            {t[lang].usageTabs.map((tab, idx) => (
              <button 
                key={idx} 
                className={`usage-tab-btn ${activeUsageTab === idx ? 'active' : ''}`}
                onClick={() => setActiveUsageTab(idx)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="usage-tab-content">
            <AnimatePresence mode="wait">
              {activeUsageTab === 0 && (
                <motion.div
                  key="indications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="usage-card aesthetic-card"
                >
                  <div className="indications-grid">
                    {t[lang].usageData.indications.points.map((point, idx) => {
                      const icons = [<CheckCircle2 size={24}/>, <Activity size={24}/>, <Leaf size={24}/>, <Shield size={24}/>];
                      return (
                        <div className="indication-item" key={idx}>
                          <div className="indication-icon text-green">{icons[idx]}</div>
                          <div>
                            <h4>{point.title}</h4>
                            <p>{point.desc}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
              {activeUsageTab === 1 && (
                <motion.div
                  key="dosage"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="usage-card aesthetic-card"
                >
                  <div className="dosage-section" style={{marginBottom: '35px'}}>
                    <h3 className="subcard-title small-title">Dosage</h3>
                    <div className="dosage-highlight-box compact" style={{marginBottom: 0}}>
                      <CheckCircle2 size={20} className="text-green" />
                      <p className="dosage-highlight">{t[lang].usageData.dosage.dosageText}</p>
                    </div>
                  </div>
                  <div className="method-section">
                    <h3 className="subcard-title small-title">{t[lang].usageData.dosage.methodTitle}</h3>
                    <div className="method-steps-grid">
                      {t[lang].usageData.dosage.methodSteps.map((step, idx) => {
                        return (
                          <div className="method-step-card" key={idx}>
                            <div className="step-number-circle">{idx + 1}</div>
                            <p>{step}</p>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
              {activeUsageTab === 2 && (
                <motion.div
                  key="safety"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="usage-card aesthetic-card safety-card-wide"
                >
                  <div className="safety-section">
                    <h3 className="subcard-title small-title" style={{marginBottom: '8px'}}>
                      {t[lang].usageData.safety.contraindications.title}
                    </h3>
                    <p className="aesthetic-card-text" style={{marginBottom: '15px', color: '#1e293b'}}>
                      {t[lang].usageData.safety.contraindications.content}
                    </p>
                  </div>
                  
                  <div className="safety-section">
                    <h3 className="subcard-title small-title" style={{marginBottom: '8px'}}>
                      {t[lang].usageData.safety.precautions.title}
                    </h3>
                    <p className="aesthetic-card-text" style={{marginBottom: '15px', backgroundColor: '#fefce8', padding: '10px 15px', borderRadius: '8px', borderLeft: '4px solid #facc15', color: '#1e293b'}}>
                      {t[lang].usageData.safety.precautions.content}
                    </p>
                  </div>

                  <div className="safety-section">
                    <h3 className="subcard-title small-title" style={{marginBottom: '8px'}}>
                      {t[lang].usageData.safety.overdose.title}
                    </h3>
                    <p className="aesthetic-card-text" style={{marginBottom: 0, backgroundColor: '#fef2f2', padding: '10px 15px', borderRadius: '8px', borderLeft: '4px solid #ef4444', color: '#1e293b'}}>
                      {t[lang].usageData.safety.overdose.content}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* Images Section */}
      <section className="snap-section images-wrap">
        <motion.div
          className="container images-content"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
        >
          <h2 className="section-title text-center" style={{ marginBottom: '20px' }}>
             <span className="text-green">{lang === 'en' ? 'Images of' : 'Изображения'}</span> <span className="text-blue">{lang === 'en' ? 'Colixir' : 'Коликсира'}</span>
          </h2>
          <div className="product-carousel-container" style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button 
              className="carousel-control-btn left"
              onClick={() => setProductImageIndex(prev => (prev === 0 ? 2 : prev - 1))}
              style={{ position: 'absolute', left: '-50px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
            >
              <ChevronLeft size={24} className="text-blue" />
            </button>

            <div className="carousel-slide" style={{ width: '100%', height: '50vh', minHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <AnimatePresence mode="wait">
                {productImageIndex === 0 && (
                  <motion.div key="3d-box" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }} style={{ width: '100%', height: '100%' }}>
                    <div className="images-3d-container" style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <Box3D onExpand={(expanded) => setIs3DExpanded(expanded)} />
                    </div>
                  </motion.div>
                )}
                {productImageIndex === 1 && (
                  <motion.div key="open-box" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }} style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/open_box.png" alt="Open Box" onClick={() => setZoomedImage('/open_box.png')} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))', cursor: 'zoom-in' }} />
                  </motion.div>
                )}
                {productImageIndex === 2 && (
                  <motion.div key="sachet" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }} style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/sachet_image.png" alt="Sachet" onClick={() => setZoomedImage('/sachet_image.png')} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))', cursor: 'zoom-in' }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              className="carousel-control-btn right"
              onClick={() => setProductImageIndex(prev => (prev === 2 ? 0 : prev + 1))}
              style={{ position: 'absolute', right: '-50px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
            >
              <ChevronRight size={24} className="text-blue" />
            </button>
            
            <div className="carousel-indicators" style={{ position: 'absolute', bottom: '-40px', display: 'flex', gap: '8px' }}>
              {[0, 1, 2].map((idx) => (
                <button 
                  key={idx} 
                  onClick={() => setProductImageIndex(idx)}
                  style={{ width: idx === productImageIndex ? '24px' : '8px', height: '8px', borderRadius: '4px', background: idx === productImageIndex ? 'var(--primary-blue)' : '#cbd5e1', transition: 'all 0.3s', border: 'none', cursor: 'pointer' }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Punchline Section */}
      <section className="snap-section punchline-section" style={{ position: 'relative', justifyContent: 'flex-end', overflow: 'hidden' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
            className="container punchline-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
          >
            <h2 className="section-title" style={{ fontSize: '48px', marginBottom: '15px' }}>
              {t[lang].punchlineTitle}
            </h2>
            <p className="punchline-desc" style={{ fontSize: '20px', color: '#666', maxWidth: '600px', margin: '0 auto 25px' }}>
              {t[lang].punchlineDesc}
            </p>
            
            <div className="punchline-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <button className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '18px' }}>
                {t[lang].buyBtn} <ArrowRight size={20} style={{ marginLeft: '10px' }} />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="main-footer" style={{ width: '100%', background: 'linear-gradient(135deg, #0b3d91 0%, #0a2e6e 60%, #0b3d91 100%)', padding: '22px 30px', marginBottom: '70px', color: 'rgba(255,255,255,0.9)', display: 'flex', justifyContent: 'center', flexShrink: 0, borderTop: '3px solid var(--primary-green)', boxShadow: '0 -4px 20px rgba(46, 139, 87, 0.15)' }}>
          <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            
            <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap', flex: 1 }}>
              <div style={{ minWidth: '220px' }}>
                <strong style={{ color: 'var(--primary-green)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary-green)', display: 'inline-block' }}></span>
                  Manufactured By:
                </strong>
                <span style={{ lineHeight: '1.5', fontSize: '12.5px', opacity: 0.85 }}>
                  Surya Herbal Limited<br/>
                  C-33, Noida Rd, D Block, Sector 59,<br/>
                  Noida, Uttar Pradesh 201301
                </span>
              </div>
              <div style={{ minWidth: '220px' }}>
                <strong style={{ color: 'var(--primary-green)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary-green)', display: 'inline-block' }}></span>
                  Marketed By:
                </strong>
                <span style={{ lineHeight: '1.5', fontSize: '12.5px', opacity: 0.85 }}>
                  Isshaan Healthcare Pvt Ltd<br/>
                  510, 5th Floor, S G Shopping Mall, DC Chowk,<br/>
                  Sector-9, Rohini, Delhi, India.
                </span>
              </div>
            </div>

            <div style={{ flexShrink: 0 }}>
              <button 
                onClick={() => setCurrentSection(0)}
                style={{ backgroundColor: 'var(--primary-green)', color: 'white', border: '1px solid var(--primary-green)', padding: '10px 20px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.3s', fontWeight: 600, fontSize: '13px', boxShadow: '0 4px 12px rgba(46,139,87,0.3)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1fa855'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(46,139,87,0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-green)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(46,139,87,0.3)'; }}
              >
                <ArrowRight size={16} style={{ transform: 'rotate(-90deg)' }} />
                {t[lang].backToTop}
              </button>
            </div>

          </div>
        </div>
      </section>
    </main>
      </div>
    </>
  );
}

export default App;
