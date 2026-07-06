import React, { useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { CheckCircle2, Leaf, Shield, HeartPulse, Check, ChevronDown, ArrowRight } from 'lucide-react';
import Box3D from './components/Box3D';

function App() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  // Optional: Auto-play functionality for the carousel
  useEffect(() => {
    if (!emblaApi) return;
    const intervalId = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 3000);
    return () => clearInterval(intervalId);
  }, [emblaApi]);

  const features = [
    {
      icon: <Leaf size={28} />,
      title: "Natural Ingredients",
      desc: "Formulated with natural ingredients to support digestive health."
    },
    {
      icon: <Shield size={28} />,
      title: "Gentle Yet Effective",
      desc: "Provides effective relief without harsh side effects."
    },
    {
      icon: <HeartPulse size={28} />,
      title: "Promotes Regularity",
      desc: "Helps maintain regular bowel movements and digestive balance."
    },
    {
      icon: <Check size={28} />,
      title: "Daily Comfort",
      desc: "Ideal for everyday use to support overall well-being."
    }
  ];

  const composition = [
    { name: "Plantago ovata", value: "60.333 g" },
    { name: "Convolvulus scammonia", value: "0.433 g" },
    { name: "Terminalia chebula", value: "0.833 g" },
    { name: "Sodium Carbonate", value: "10.00 g" },
    { name: "Excipients", value: "q.s" }
  ];

  return (
    <>
      {/* Header */}
      <header className="container header">
        <div className="logo">
          <img src="/colixir_logo.png" alt="Colixir Logo" onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150x40?text=Colixir+Logo"; }} />
        </div>

        <button className="btn btn-primary">Buy Now</button>
      </header>

      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-content">
          <span className="pill">GENTLE RELIEF. NATURAL COMFORT.</span>
          <h1>Gentle Relief <br/><span>for Everyday Wellness</span></h1>
          <p className="hero-desc">
            Colixir is a natural and effective laxative that supports healthy digestion and relieves constipation.
          </p>
          
          <ul className="check-list">
            <li><CheckCircle2 className="check-icon" /> Relieves constipation</li>
            <li><CheckCircle2 className="check-icon" /> Supports healthy bowel movement</li>
            <li><CheckCircle2 className="check-icon" /> Improves digestive function</li>
          </ul>

          <div className="hero-actions">
            <button className="btn btn-primary">
              Buy Now <ArrowRight size={18} style={{marginLeft: '8px'}}/>
            </button>
            <button className="btn btn-outline">
              Learn More <ChevronDown size={18} style={{marginLeft: '4px'}}/>
            </button>
          </div>
        </div>
        <div className="hero-image-container">
          <img 
            src="/box_image.png" 
            alt="Colixir Box" 
            className="hero-image"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x300?text=Product+Box"; }}
          />
        </div>
      </section>

      {/* Features Carousel */}
      <section className="features-section">
        <div className="container">
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {features.map((feature, idx) => (
                <div className="embla__slide" key={idx}>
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
          </div>
        </div>
      </section>

      {/* Composition Section */}
      <section className="composition-section container">
        <div className="composition-card">
          <div className="composition-content">
            <h2>Composition</h2>
            <div className="subtitle">Each 100 g contains:</div>
            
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
            <Box3D />
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
