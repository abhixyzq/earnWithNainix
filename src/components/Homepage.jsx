import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, ArrowRight, Clipboard, Check, Bolt, Smartphone, Headphones, Shirt } from 'lucide-react';
import { STORES, HOT_DEALS } from '../data/mockData';

export default function Homepage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedReferral, setCopiedReferral] = useState(false);
  const [countdown, setCountdown] = useState({ hours: 4, minutes: 22, seconds: 15 });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Carousel auto-slide
  useEffect(() => {
    const carouselTimer = setInterval(() => {
      setCurrentSlide(prev => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(carouselTimer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText("NAINIX-DEEPAK-2024");
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 2000);
  };

  const storeKeys = Object.keys(STORES);

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile pb-stack-lg animate-fade-in transition-colors duration-300">
      
      {/* Hero Section / Slider */}
      <section className="mt-stack-md relative overflow-hidden rounded-2xl h-[480px] shadow-lg group bg-primary">
        
        {/* Slide 1 - Mega Savings */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary-container/30 flex items-center px-6 lg:px-24 transition-opacity duration-700 ${
            currentSlide === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="max-w-2xl text-white space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-secondary text-on-secondary font-label-mono text-[10px] shadow-md uppercase tracking-widest font-semibold">
              Mega Savings Week
            </div>
            <h1 className="font-display-lg text-4xl lg:text-5xl font-black mb-stack-sm leading-tight">
              Up to 15% Extra <br/>
              <span className="text-secondary-fixed text-transparent bg-clip-text bg-gradient-to-r from-secondary-fixed to-on-secondary-container">Real Cash</span> Rewards
            </h1>
            <p className="font-body-base text-base lg:text-lg text-primary-fixed-dim max-w-lg">
              Shop your favorite electronics and fashion brands today. Transfer earnings directly to your bank account with zero fees.
            </p>
            <div className="flex gap-4 pt-2">
              <button 
                onClick={() => navigate('/store/amazon')}
                className="px-8 py-4 bg-secondary-container text-on-secondary-container rounded-xl font-button-text font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 cursor-pointer shadow-md"
              >
                Explore Mega Deals
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl font-button-text hover:bg-white/20 transition-all cursor-pointer"
              >
                How it Works
              </button>
            </div>
          </div>

          {/* Floating Store Preview Image (Desktop) */}
          <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block w-96 h-[380px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-3 transition-transform group-hover:rotate-0 duration-700">
            <img 
              alt="High-end consumer electronics layout" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1TRHCFn9FQGAkwKMxkiUtq4CmQpEwOuvByeL9LIZQ6PPkUjk-25FRBSnDsb5TGDXr8dLp_QIWFU2EoLVQhojlsNwSOkLE-tkDKc6NKKiBe6Ly94jdo9CCxiMQgm6u2Ed4t1R4_Q6HqQFrPoz8bqK7ouQrftWiEyGJddKuST5pX9eaGyNq02bxU3d1MAX5G6tQNyK7A8VqANfBREnAuurlaljOlTSeo0UREHxlXqJu5K2UtP-bR39zM4VAJtcuGwsc-dN7mEDdqKM"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Slide 2 - Refer & Earn */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-primary-container/95 via-primary-container/80 to-secondary-container/40 flex items-center px-6 lg:px-24 transition-opacity duration-700 ${
            currentSlide === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="max-w-2xl text-white space-y-4">
            <div className="inline-block px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-mono text-[10px] shadow-md uppercase tracking-widest font-semibold">
              Invite &amp; Earn
            </div>
            <h2 className="font-display-lg text-4xl lg:text-5xl font-black mb-stack-sm leading-tight">
              Get ₹500 For <br/>Every Referral
            </h2>
            <p className="font-body-base text-base lg:text-lg text-primary-fixed-dim max-w-lg">
              Earn an instant bonus when your friend makes their first transaction, plus receive 10% of their cashback commission for life.
            </p>
            <div className="flex gap-4 pt-2">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 bg-secondary text-on-secondary rounded-xl font-button-text font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 cursor-pointer shadow-md"
              >
                Get Referral Link
              </button>
            </div>
          </div>

          {/* Icon Showcase Overlay (Desktop) */}
          <div className="absolute right-24 top-1/2 -translate-y-1/2 hidden xl:flex items-center justify-center w-80 h-80 rounded-full bg-white/5 border border-white/10 backdrop-blur-md relative">
            <Shirt className="absolute top-10 left-10 w-12 h-12 text-secondary-fixed animate-bounce" />
            <Headphones className="w-24 h-24 text-on-primary-container animate-pulse" />
            <Smartphone className="absolute bottom-10 right-10 w-12 h-12 text-tertiary-fixed" />
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          <button 
            onClick={() => setCurrentSlide(0)}
            className={`w-3 h-3 rounded-full transition-all ${currentSlide === 0 ? 'bg-white w-8' : 'bg-white/40'}`} 
            aria-label="Slide 1"
          />
          <button 
            onClick={() => setCurrentSlide(1)}
            className={`w-3 h-3 rounded-full transition-all ${currentSlide === 1 ? 'bg-white w-8' : 'bg-white/40'}`}
            aria-label="Slide 2"
          />
        </div>
      </section>

      {/* Top Cashback Stores */}
      <section className="mt-stack-lg">
        <div className="flex justify-between items-end mb-stack-md">
          <div>
            <h2 className="font-headline-md text-2xl font-bold text-primary">Top Cashback Stores</h2>
            <p className="text-on-surface-variant text-sm">Shop via Nainix to activate these exclusive rates</p>
          </div>
          <button 
            onClick={() => navigate('/store/amazon')}
            className="text-secondary hover:text-secondary-container font-button-text font-semibold flex items-center gap-1 hover:underline cursor-pointer"
          >
            View All Stores 
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-gutter">
          {storeKeys.map(key => {
            const store = STORES[key];
            return (
              <div 
                key={store.id}
                onClick={() => navigate(`/store/${store.id}`)}
                className="flex flex-col items-center group cursor-pointer bg-surface-container-low border border-outline-variant/30 rounded-2xl p-4 transition-all duration-300 hover:shadow-md hover:border-primary hover:-translate-y-1"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-outline-variant/50 flex items-center justify-center p-3 mb-stack-sm transition-all group-hover:scale-105">
                  <img 
                    alt={`${store.name} Logo`} 
                    src={store.logo}
                    className="w-full h-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <span className="font-label-mono text-[10px] text-outline font-bold text-center tracking-wider uppercase">
                  {store.cashbackRate.includes("Back") ? "FLAT" : "UP TO"}
                </span>
                <span className="font-headline-md text-sm text-tertiary-container font-black text-center tracking-tight leading-none mt-1 group-hover:text-primary transition-colors">
                  {store.cashbackRate.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hot Deals of the Day (Bento Grid) */}
      <section className="mt-stack-lg">
        <div className="flex items-center gap-2 mb-stack-md">
          <Flame className="w-6 h-6 text-secondary fill-secondary animate-pulse" />
          <h2 className="font-headline-md text-2xl font-bold text-primary">Hot Deals of the Day</h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          
          {/* Large Featured Deal (Logitech Headset) - spans 6 cols desktop */}
          {HOT_DEALS.slice(0, 1).map(deal => (
            <div 
              key={deal.id}
              className="lg:col-span-6 xl:col-span-6 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md flex flex-col border border-outline-variant/40 group hover:shadow-lg transition-all"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden shrink-0">
                <img 
                  alt={deal.title}
                  src={deal.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Brand Identifier */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 dark:bg-surface/95 backdrop-blur-xs rounded-lg shadow-sm flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full overflow-hidden bg-white border border-outline-variant/30 flex items-center justify-center p-0.5">
                    <img 
                      alt={deal.storeName}
                      src={deal.storeLogo}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xs font-bold text-on-surface">{deal.storeName}</span>
                </div>

                {/* Tag and Timer overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-tertiary-container text-on-tertiary-container text-[9px] font-bold px-2 py-0.5 rounded tracking-widest uppercase">
                      {deal.tag}
                    </span>
                    <span className="font-mono text-xs opacity-90 flex items-center gap-1 font-semibold">
                      Ends in: {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-lg lg:text-xl font-bold leading-snug line-clamp-1">
                    {deal.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-black">₹{deal.price.toLocaleString('en-IN')}</span>
                    <span className="text-sm line-through opacity-65">₹{deal.originalPrice.toLocaleString('en-IN')}</span>
                    <span className="text-secondary-fixed text-xs font-bold bg-secondary-container/40 px-1.5 py-0.5 rounded">
                      {deal.discount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Perforated Coupon reward divider */}
              <div className="p-6 flex flex-col sm:flex-row justify-between items-center bg-primary text-white relative gap-4 rounded-b-2xl">
                {/* Simulated Coupon perforated dots */}
                <div className="hidden sm:block absolute left-0 right-0 top-0 h-1 border-t-2 border-dashed border-white/20" />
                
                <div className="text-center sm:text-left space-y-0.5">
                  <span className="font-label-mono text-[9px] text-primary-fixed-dim uppercase tracking-wider block font-bold">
                    Exclusive Reward
                  </span>
                  <div className="text-xl font-black text-secondary-fixed tracking-tight">
                    {deal.cashbackAmount}
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate(`/store/${deal.storeId}`)}
                  className="w-full sm:w-auto py-3 px-6 bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90 transition-all rounded-xl font-button-text font-bold shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer shrink-0"
                >
                  <Bolt className="w-4 h-4 fill-on-secondary-container" />
                  Earn Cashback Now
                </button>
              </div>
            </div>
          ))}

          {/* Secondary Grid deals - 2 rows of 3 cols each */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter">
            {HOT_DEALS.slice(1).map(deal => (
              <div 
                key={deal.id}
                className="bg-surface-container-lowest border border-outline-variant/40 rounded-2xl overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-all hover:border-outline-variant"
              >
                <div className="relative h-44 overflow-hidden shrink-0">
                  <img 
                    alt={deal.title}
                    src={deal.image}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {deal.tag && (
                    <div className="absolute top-3 right-3 bg-error text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
                      {deal.tag}
                    </div>
                  )}
                  {/* Retailer overlay watermark */}
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1.5">
                    <img 
                      alt="" 
                      src={deal.storeLogo} 
                      className="w-3.5 h-3.5 object-contain bg-white rounded-full p-0.5"
                    />
                    <span className="uppercase font-bold tracking-wider">{deal.storeName}</span>
                  </div>
                </div>

                <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h4 className="font-body-base text-sm font-bold text-on-surface line-clamp-1">
                      {deal.title}
                    </h4>
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-primary">₹{deal.price.toLocaleString('en-IN')}</span>
                      <span className="text-xs line-through text-outline">₹{deal.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Cashback Reward Tag */}
                  <div className="p-2 bg-tertiary-fixed rounded-xl flex items-center justify-between">
                    <span className="font-label-mono text-[9px] font-bold text-tertiary uppercase">Reward</span>
                    <span className="text-xs font-black text-tertiary">{deal.cashbackAmount}</span>
                  </div>
                </div>

                <button 
                  onClick={() => navigate(`/store/${deal.storeId}`)}
                  className="w-full py-2.5 bg-surface-container-high text-primary font-button-text font-bold hover:bg-primary hover:text-white transition-all cursor-pointer border-t border-outline-variant/30 text-xs"
                >
                  Get Offer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refer & Earn Banner */}
      <section className="mt-stack-lg bg-surface-container-highest border border-outline-variant/30 rounded-3xl p-6 lg:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center gap-gutter transition-colors duration-300">
        
        {/* Glow Effects */}
        <div className="absolute -left-12 -top-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />

        <div className="z-10 flex-1 space-y-4 text-center lg:text-left">
          <h2 className="font-display-lg text-3xl lg:text-4xl text-primary font-black leading-tight">
            Invite friends, earn for life.
          </h2>
          <p className="text-on-surface-variant text-base max-w-xl leading-relaxed">
            Get <span className="font-bold text-primary">₹500 instantly</span> when your friend joins + <span className="font-bold text-primary">10% of their cashback</span> commission earnings forever. There's no limit to how much you can earn!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-2 max-w-lg mx-auto lg:mx-0">
            <div className="bg-white dark:bg-surface border border-outline-variant/80 px-4 py-3 rounded-xl flex items-center gap-3 flex-grow shadow-sm">
              <span className="font-label-mono text-outline uppercase text-[9px] font-bold">Your Code</span>
              <span className="font-headline-md text-sm font-bold tracking-widest text-primary font-mono select-all">
                NAINIX-DEEPAK-2024
              </span>
              <button 
                onClick={handleCopyCode}
                className="ml-auto p-1.5 hover:bg-surface-container rounded-lg text-primary transition-colors cursor-pointer"
                title="Copy Code"
              >
                {copiedReferral ? <Check className="w-4 h-4 text-secondary" /> : <Clipboard className="w-4 h-4" />}
              </button>
            </div>
            <a 
              href="https://api.whatsapp.com/send?text=Hey! Join Nainix and earn real cashback on Amazon, Flipkart and more! Use my code NAINIX-DEEPAK-2024"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-secondary text-on-secondary rounded-xl font-button-text font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-center flex items-center justify-center cursor-pointer"
            >
              Invite Friends
            </a>
          </div>
        </div>

        {/* Decorative Right Illustration (Desktop) */}
        <div className="z-10 relative hidden lg:block pr-6 shrink-0">
          <div className="w-56 h-56 bg-secondary-container/90 rounded-full flex items-center justify-center relative shadow-inner">
            <span className="material-symbols-outlined text-[100px] text-white opacity-90 select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
              groups
            </span>
            <div className="absolute -top-4 -right-4 bg-white dark:bg-surface p-3 px-4 rounded-2xl shadow-xl border border-outline-variant/60 animate-bounce">
              <span className="text-xl font-black text-tertiary">₹5,400</span>
              <p className="text-[9px] text-outline text-center uppercase font-bold tracking-wider leading-none mt-0.5">Earned Today</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
