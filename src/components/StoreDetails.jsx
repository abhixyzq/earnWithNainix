import { useParams, useNavigate, Link } from 'react-router-dom';
import { Info, CheckCircle2, ChevronRight, Share, Check, Calendar, TrendingUp, ShieldAlert, ShoppingBag, ExternalLink } from 'lucide-react';
import { STORES } from '../data/mockData';

export default function StoreDetails({ onShowCoupon }) {
  const { storeId } = useParams();
  const navigate = useNavigate();

  // Fallback to Amazon if store ID doesn't exist
  const store = STORES[storeId] || STORES.amazon;

  const handleShopNow = () => {
    // Open external link in a new tab
    const url = storeId === 'flipkart' ? 'https://www.flipkart.com' : 'https://www.amazon.in';
    window.open(url, '_blank');
  };

  // Get related stores (excluding the current one)
  const relatedStores = Object.values(STORES)
    .filter(s => s.id !== store.id)
    .slice(0, 3);

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile py-stack-lg space-y-stack-lg animate-fade-in transition-colors duration-300">
      
      {/* Store Hero Banner */}
      <section className="relative bg-surface-container-lowest dark:bg-surface-container rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden p-6 lg:p-10">
        
        {/* Decorative background gradient */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-fixed/15 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-10 relative z-10">
          {/* Logo container */}
          <div className="w-28 h-28 md:w-44 md:h-44 rounded-2xl border border-outline-variant/60 bg-white flex items-center justify-center p-4 shrink-0 shadow-sm transition-transform hover:scale-[1.02]">
            <img 
              alt={`${store.name} Logo`} 
              src={store.logo}
              className="w-full object-contain"
            />
          </div>

          {/* Core Info */}
          <div className="flex-grow text-center md:text-left space-y-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h1 className="font-headline-md text-2xl lg:text-3xl font-black text-on-surface">
                {store.name}
              </h1>
              {store.verified && (
                <span className="flex items-center gap-1 bg-primary-container/20 text-primary dark:text-primary-fixed px-3 py-1 rounded-full font-label-mono text-[10px] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 fill-primary dark:fill-primary-fixed text-surface" />
                  Verified Store
                </span>
              )}
            </div>
            
            <p className="text-on-surface-variant text-sm lg:text-base max-w-2xl leading-relaxed">
              {store.description}
            </p>

            {/* Tracking Times */}
            <div className="flex flex-wrap justify-center md:justify-start gap-stack-md pt-2">
              <div className="flex flex-col">
                <span className="font-label-mono text-[9px] text-outline font-bold uppercase tracking-wider">Avg. Tracking Time</span>
                <span className="font-body-base text-sm font-bold text-on-surface">{store.avgTracking}</span>
              </div>
              <div className="w-px h-8 bg-outline-variant self-center hidden sm:block"></div>
              <div className="flex flex-col">
                <span className="font-label-mono text-[9px] text-outline font-bold uppercase tracking-wider">Confirmation Time</span>
                <span className="font-body-base text-sm font-bold text-on-surface">{store.avgConfirmation}</span>
              </div>
            </div>
          </div>

          {/* Shop Call-to-Action */}
          <div className="shrink-0 w-full md:w-auto text-center">
            <button 
              onClick={handleShopNow}
              className="w-full md:w-auto bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95 duration-150 py-4 px-8 rounded-xl font-button-text font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              Shop Now &amp; Earn Cashback
              <ExternalLink className="w-4 h-4" />
            </button>
            <p className="mt-2 font-label-mono text-[9px] text-on-surface-variant font-medium">
              Clicking opens {store.name} in a new tab.
            </p>
          </div>
        </div>
      </section>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        
        {/* Left Column: Rates & Coupons */}
        <div className="lg:col-span-8 space-y-stack-lg">
          
          {/* Cashback Rates */}
          <section className="space-y-stack-md">
            <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-primary">
              <ShoppingBag className="w-5 h-5 text-secondary" />
              Cashback Rates
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-stack-sm">
              {store.rates.map((rateObj, idx) => (
                <div 
                  key={idx}
                  className="bg-surface-container-low border border-outline-variant/30 p-stack-md rounded-2xl hover:border-primary transition-all group cursor-default"
                >
                  <p className="font-label-mono text-[10px] font-bold text-on-surface-variant mb-1">
                    {rateObj.category}
                  </p>
                  <p className="font-headline-md text-lg lg:text-xl font-black text-primary transition-transform group-hover:translate-x-0.5">
                    {rateObj.rate}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Exclusive Coupons */}
          <section className="space-y-stack-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-primary">
                <Calendar className="w-5 h-5 text-secondary" />
                Exclusive Coupons
              </h2>
              <span className="font-label-mono text-xs font-semibold text-on-surface-variant">
                {store.coupons.length} Offers Available
              </span>
            </div>

            {/* Coupons List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-md">
              {store.coupons.map(coupon => (
                <div 
                  key={coupon.id}
                  className="group relative bg-surface-container-lowest border border-outline-variant/40 rounded-2xl flex shadow-sm hover:shadow-md hover:border-outline-variant transition-all overflow-hidden"
                >
                  {/* Left coupon body */}
                  <div className="p-stack-md flex flex-col justify-between border-r border-dashed border-outline-variant/40 w-2/3 space-y-3">
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 rounded font-label-mono text-[9px] font-bold uppercase mb-2 ${coupon.tagColor}`}>
                        {coupon.tag}
                      </span>
                      <h3 className="font-body-base text-sm lg:text-base font-bold text-on-surface leading-snug line-clamp-2">
                        {coupon.title}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1 leading-normal font-medium">
                        {coupon.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-primary text-xs font-semibold font-mono">
                      {coupon.type === 'code' ? (
                        <TrendingUp className="w-3.5 h-3.5 text-secondary" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary" />
                      )}
                      <span>{coupon.expiryText}</span>
                    </div>
                  </div>

                  {/* Right Action perforated box */}
                  <div className="p-stack-md w-1/3 flex flex-col items-center justify-center bg-surface-container-low dark:bg-surface-container-high rounded-r-2xl shrink-0">
                    <button 
                      onClick={() => onShowCoupon(coupon, store.name)}
                      className="bg-secondary text-on-secondary font-bold text-xs py-2.5 px-3 rounded-xl font-button-text w-full text-center hover:bg-secondary-container transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                      {coupon.type === 'code' ? 'SHOW CODE' : 'GET DEAL'}
                    </button>
                    <p className="text-[9px] font-label-mono text-outline font-bold mt-2 text-center uppercase tracking-widest leading-none">
                      +Cashback
                    </p>
                  </div>

                  {/* Perforation design effects */}
                  <div className="absolute top-1/2 -translate-y-1/2 right-[33%] -mr-[6px] flex flex-col gap-1 z-10">
                    <div className="w-3 h-3 bg-background rounded-full border border-outline-variant/40 -mt-6" />
                    <div className="w-3 h-3 bg-background rounded-full border border-outline-variant/40 -mb-6" />
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right Column: Sidebar */}
        <aside className="lg:col-span-4 space-y-stack-lg">
          
          {/* Important Terms */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-body-base font-bold text-on-surface flex items-center gap-2 text-primary">
              <Info className="w-5 h-5 text-primary" />
              Important Terms
            </h3>
            <ul className="space-y-3">
              {store.terms.map((term, index) => (
                <li key={index} className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {term}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Stores */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-body-base font-bold text-on-surface text-primary">
              Related Stores
            </h3>
            <div className="space-y-stack-md">
              {relatedStores.map(related => (
                <Link 
                  key={related.id}
                  to={`/store/${related.id}`}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-all border border-transparent hover:border-outline-variant/40"
                >
                  <div className="w-12 h-12 rounded-lg border border-outline-variant/40 p-1.5 bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <img 
                      alt="" 
                      src={related.logo}
                      className="w-full object-contain"
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs font-bold text-on-surface">{related.name}</p>
                    <p className="text-[11px] font-semibold text-secondary">{related.cashbackRate}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-outline" />
                </Link>
              ))}
            </div>
          </div>

          {/* Mini Referral Widget */}
          <div className="relative overflow-hidden bg-primary-container text-on-primary-container p-6 rounded-2xl shadow-md group">
            <div className="absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all pointer-events-none" />
            <div className="relative z-10 space-y-3">
              <p className="text-lg font-black leading-tight">
                Refer &amp; Earn<br/>
                <span className="text-secondary-fixed">₹500 Reward</span>
              </p>
              <p className="text-xs opacity-90 leading-relaxed">
                Invite your friends to Nainix and get ₹500 when they make their first purchase.
              </p>
              <Link 
                to="/dashboard"
                className="block text-center bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim/95 font-button-text font-bold px-4 py-2.5 rounded-xl text-xs active:scale-95 transition-all shadow-sm"
              >
                Refer Now
              </Link>
            </div>
            <Share className="absolute -bottom-6 -right-6 w-24 h-24 text-white/5 opacity-10 group-hover:scale-110 transition-transform duration-500" />
          </div>

        </aside>

      </div>
    </main>
  );
}
