import React, { useEffect, useState, useCallback, useRef } from 'react';
import { CheckCircle2, Leaf, Shield, HeartPulse, Check, ChevronDown, ArrowRight, Droplets, Activity, Sparkles, ChevronLeft, ChevronRight, AlertCircle, Frown, Flame, Wind, ZapOff } from 'lucide-react';
import { motion } from 'framer-motion';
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
      { id: 1, title: "1. Gentle Neutralization", desc: "Upon ingestion, the mild antacid buffer neutralizes excess stomach acid, creating an optimal environment for digestion and preventing irritation." },
      { id: 2, title: "2. Natural Hydration", desc: "As it reaches the intestines, premium plant-based fibers absorb water to form a soothing, gel-like mucilage that softens the stool." },
      { id: 3, title: "3. Motility Activation", desc: "Specialized Ayurvedic botanicals gently stimulate the intestinal walls, encouraging natural contractions without harsh cramping." },
      { id: 4, title: "4. Smooth Elimination", desc: "The softened, bulky stool moves predictably through the colon, resulting in comfortable, effortless, and regular bowel movements." }
    ]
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
      { id: 1, title: "1. Мягкая Нейтрализация", desc: "После приема мягкий антацидный буфер нейтрализует избыточную кислотность желудка, создавая оптимальную среду для пищеварения." },
      { id: 2, title: "2. Естественное Увлажнение", desc: "Попадая в кишечник, растительные волокна впитывают воду, образуя успокаивающий гель, который размягчает стул." },
      { id: 3, title: "3. Активация Моторики", desc: "Специальные аюрведические травы мягко стимулируют стенки кишечника, способствуя естественным сокращениям без спазмов." },
      { id: 4, title: "4. Комфортное Опорожнение", desc: "Размягченный и объемный стул предсказуемо продвигается по толстой кишке, обеспечивая комфортное и регулярное опорожнение." }
    ]
  }
};

function App() {
  const [lang, setLang] = useState('en');
  const [carouselRotation, setCarouselRotation] = useState(0);
  const handleNextFeature = () => setCarouselRotation(prev => prev - 36);
  const handlePrevFeature = () => setCarouselRotation(prev => prev + 36);

  const [currentSection, setCurrentSection] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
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

    if (direction === 'down' && currentSection < 5) {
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
            <div className="composition-3d">
              <Box3D onExpand={(expanded) => setIs3DExpanded(expanded)} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Punchline Section */}
      <section className="snap-section punchline-section">
        <motion.div
          className="container punchline-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
        >
          <h2 className="section-title" style={{ fontSize: '48px', marginBottom: '20px' }}>
            {t[lang].punchlineTitle}
          </h2>
          <p className="punchline-desc" style={{ fontSize: '20px', color: '#666', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
            {t[lang].punchlineDesc}
          </p>
          
          <div className="punchline-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <button className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '18px' }}>
              {t[lang].buyBtn} <ArrowRight size={20} style={{ marginLeft: '10px' }} />
            </button>
            <button 
              className="btn-back-to-top"
              onClick={() => setCurrentSection(0)}
            >
              <ArrowRight size={20} style={{ transform: 'rotate(-90deg)', marginRight: '8px' }} />
              {t[lang].backToTop}
            </button>
          </div>
        </motion.div>
      </section>
    </main>
    </div>
  );
}

export default App;
