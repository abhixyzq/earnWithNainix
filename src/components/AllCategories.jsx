import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Laptop, Shirt, ShoppingCart, Plane, Home, HeartPulse, Gamepad2, 
  MoreHorizontal, Sparkles, Search, MessageSquarePlus, ChevronRight, X 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AllCategories() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestModalOpen, setSuggestModalOpen] = useState(false);
  const [suggestBrandName, setSuggestBrandName] = useState('');
  const [suggestBrandCategory, setSuggestBrandCategory] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const categories = [
    {
      id: "electronics",
      name: "Electronics",
      count: "450+ Stores",
      rate: "Avg. 5.2% back",
      icon: Laptop,
      color: "bg-primary-fixed text-primary",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: "HOT",
      tagColor: "bg-secondary/10 text-secondary"
    },
    {
      id: "fashion",
      name: "Fashion",
      count: "1.2k+ Stores",
      rate: "Avg. 8.4% back",
      icon: Shirt,
      color: "bg-secondary-fixed text-secondary",
      hoverColor: "group-hover:bg-secondary group-hover:text-white",
      tag: null
    },
    {
      id: "travel",
      name: "Travel",
      count: "280+ Stores",
      rate: "Avg. 4.0% back",
      icon: Plane,
      color: "bg-tertiary-fixed text-tertiary",
      hoverColor: "group-hover:bg-tertiary group-hover:text-white",
      tag: null
    },
    {
      id: "groceries",
      name: "Groceries",
      count: "95 Stores",
      rate: "Avg. 2.5% back",
      icon: ShoppingCart,
      color: "bg-surface-variant text-on-surface-variant",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: null
    },
    {
      id: "home",
      name: "Home & Decor",
      count: "310+ Stores",
      rate: "Avg. 6.1% back",
      icon: Home,
      color: "bg-surface-container text-on-surface-variant",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: null
    },
    {
      id: "health",
      name: "Health",
      count: "180+ Stores",
      rate: "Avg. 7.2% back",
      icon: HeartPulse,
      color: "bg-surface-container text-on-surface-variant",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: null
    },
    {
      id: "gaming",
      name: "Gaming",
      count: "64 Stores",
      rate: "Avg. 3.8% back",
      icon: Gamepad2,
      color: "bg-surface-container text-on-surface-variant",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: null
    },
    {
      id: "all",
      name: "View All",
      count: "45 more categories",
      rate: "Explore full list",
      icon: MoreHorizontal,
      color: "bg-surface-container text-on-surface-variant",
      hoverColor: "group-hover:bg-primary group-hover:text-white",
      tag: null
    }
  ];

  const handleSuggestSubmit = (e) => {
    e.preventDefault();
    if (!suggestBrandName.trim()) return;

    setSuccessMessage(`Thank you! "${suggestBrandName}" has been suggested. We'll credit ₹100 to your wallet when they partner with us.`);
    setSuggestBrandName('');
    setSuggestBrandCategory('');

    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setSuccessMessage('');
      setSuggestModalOpen(false);
    }, 4000);
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile py-stack-lg flex flex-col md:flex-row gap-gutter animate-fade-in transition-colors duration-300">
      
      {/* Side Filters Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col h-full w-72 shrink-0 bg-surface border border-outline-variant/30 p-stack-md rounded-2xl shadow-sm space-y-6">
        <div>
          <h3 className="font-headline-md text-lg text-primary font-bold">Category Explorer</h3>
          <p className="text-xs text-on-surface-variant font-medium mt-1">Navigate premium cashbacks</p>
        </div>
        <nav className="flex flex-col gap-1.5">
          {categories.slice(0, 7).map(cat => {
            const Icon = cat.icon;
            return (
              <button 
                key={cat.id}
                onClick={() => navigate('/store/amazon')}
                className="flex items-center gap-3 w-full p-3 text-left text-on-surface-variant hover:bg-surface-container-high/60 hover:text-primary rounded-xl transition-all cursor-pointer font-medium text-sm hover:translate-x-1"
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-outline-variant/30 space-y-4">
          <div className="bg-secondary-container/10 p-4 rounded-xl border border-secondary-container/20">
            <h4 className="font-button-text text-secondary text-xs font-bold mb-1">Refer &amp; Earn ₹500</h4>
            <p className="text-[11px] text-on-surface-variant mb-3 leading-relaxed">Invite friends to join the Nainix community.</p>
            <button 
              onClick={() => navigate('/refer')}
              className="w-full py-2 bg-secondary text-white rounded-lg font-button-text text-xs hover:shadow-md transition-all active:scale-95 cursor-pointer font-bold"
            >
              Invite Now
            </button>
          </div>
        </div>
      </aside>

      {/* Main Categories Section */}
      <section className="flex-1 space-y-stack-lg">
        
        {/* Bento Promotion Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
          {/* Fashion Week Promo Banner */}
          <div className="md:col-span-2 relative h-64 md:h-80 rounded-3xl overflow-hidden group shadow-md bg-primary">
            {/* Background image */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-105" 
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEfzuyqzXaSnLG5nGDykMZEkBuFFP43-7acRgDZcIfFeCr2Nm0xOlKkyzdDoM50NPxmZGW2x5E_Dea01uCRBivMTa7EbcE_7lYF9sHU_Rwvar0f1kzs-2OsSFoIhmkj0HmG31ZJ1G08oKl24ah2p7BFTPLyiusAKF4RIo2VQmgDDyDc1sVcnmAI3r7l2B-wxXA9z_0sblpqBabK7P3-mfTeS0SKTrZKVAEswg1Np9DtZIO8hDvRls2AAljcSoHZpPS0tjTr-ltxio')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 lg:p-8 space-y-3 text-white z-10">
              <span className="bg-secondary px-3 py-1 rounded-full text-white font-label-mono text-[9px] uppercase tracking-widest font-bold shadow-sm">
                Flash Deal
              </span>
              <h2 className="font-display-lg text-2xl lg:text-3xl font-black leading-tight">
                Fashion Week:<br/>Up to 12% Cashback
              </h2>
              <p className="text-primary-fixed-dim text-xs max-w-sm font-medium">
                Claim additional rewards on Myntra, Nykaa, and top apparel partners today.
              </p>
              <button 
                onClick={() => navigate('/store/amazon')}
                className="bg-white text-primary px-5 py-2.5 rounded-xl font-button-text hover:bg-primary-fixed transition-colors active:scale-95 text-xs font-bold cursor-pointer shadow-md"
              >
                Explore Brands
              </button>
            </div>
          </div>

          {/* Trending Electronics Card */}
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden bg-surface-container-lowest border border-outline-variant/30 p-6 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center text-on-primary-container">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline-md text-lg text-primary font-bold">Trending Tech</h3>
                <p className="text-on-surface-variant text-xs mt-1.5 leading-relaxed">
                  124 Stores offering instant tracking rewards on laptops and audio gear today.
                </p>
              </div>
            </div>
            
            {/* Avatars Stack */}
            <div className="flex -space-x-2 overflow-hidden">
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-surface object-cover" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBazLESMnapiNJeI6X27TBsyx_v4J-pwXmwwijj2qmCUh_jk_3WdrJDwz81V_sWlxG_VXUSt6tjjccj1lLg-p2QKojBQSWI-QHm1Tay85dsq99yTUZepYvzQDsVW-3VOzNUKFuRQVcoOGIkc2tl7i0tmQyTX-6_dPP7RLdnhPb23WPOt8oBDMNZMm1nfkC0Q0Tb0-XPzO6JuIC7ElkQe-Z7bulLS0RB2qk5c-TB6ziw0X3AdIO4fetZww2OkGQ7VUoTYTKXZGEMaro"/>
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-surface object-cover" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYIKqPHjU_B3jLzJghGwH05BOHyb6zus97m-5_X4hEYFiN-KPknATr4LPq2Pr6xQvA0-dRpAH1ALLYWfjSCJXjJei_tiHNl_jpsNbnJiZTZh_-8dnW3KqsfrFbLhADjMAoGbopeutEz5VzHXUob4JV0llEbkTsaalu8oMLKJ0P05IfMVdr4FYKovnXqWLN5j4AvrShn5kMsy7grihDeqq4RxCNVhcD8_Ow3YE-GWPxqz9XIbBLYLgt1yDSM1OSh4Uk1XiYuVHA3_o"/>
              <img className="inline-block h-8 w-8 rounded-full ring-2 ring-surface object-cover" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFocgnskfWuKClHqmyKR5uttlN2zJobMjjLVQf_UAdP0tPNDv45TsRE8-PQC9WQMTxjdipvPpsNl54WxGCTQa0g2LgZ8ue2rou1pDtgJ38HjKRmaMVCmOXxOJZl7IzH-wt5J4QtijD48m0iH9MpCe8P3LkgA7fuKvHkLZTCqxxBphtRLUMFNWpeuG7R60kYu1JoQHCiutsp6Wi2P0dqwAy2nl8B7xlYUjPzRNr7haNtTrFFzqn-erYWeO4OyvMSf-inb-fl5Zx9mk"/>
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-surface-container-highest ring-2 ring-surface text-[9px] font-bold text-on-surface-variant">+45</div>
            </div>
          </div>
        </div>

        {/* Categories Grid Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-md text-xl font-bold text-primary">All Categories</h2>
            
            {/* Inline search bar (mobile friendly) */}
            <div className="relative w-44 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-3.5 h-3.5" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search categories..."
                className="w-full text-xs bg-surface-container border border-outline-variant/50 rounded-full pl-9 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCategories.map(cat => {
              const Icon = cat.icon;
              return (
                <div 
                  key={cat.id}
                  onClick={() => navigate('/store/amazon')}
                  className="group bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 hover:border-primary hover:shadow-md transition-all cursor-pointer flex flex-col justify-between h-48"
                >
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${cat.color} ${cat.hoverColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {cat.tag && (
                      <span className={`font-label-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full ${cat.tagColor}`}>
                        {cat.tag}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-headline-md text-base font-bold text-on-surface mt-4">{cat.name}</h4>
                    <p className="text-on-surface-variant text-xs">{cat.count}</p>
                    
                    <div className="mt-3 pt-3 border-t border-dashed border-outline-variant flex items-center justify-between text-xs text-on-surface-variant font-medium">
                      <span>{cat.rate}</span>
                      <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Suggest Brand CTA Banner */}
        <div className="bg-primary text-white rounded-3xl p-6 lg:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-headline-md text-lg lg:text-xl font-bold flex items-center justify-center md:justify-start gap-2">
              <MessageSquarePlus className="w-5 h-5 text-secondary-fixed" />
              Can't find your favorite brand?
            </h3>
            <p className="text-primary-fixed-dim text-sm max-w-lg">
              Suggest a retail store or online store, and get a ₹100 cash reward credited to your wallet when they partner with us!
            </p>
          </div>
          
          <button 
            onClick={() => setSuggestModalOpen(true)}
            className="w-full md:w-auto bg-white text-primary px-8 py-3.5 rounded-xl font-button-text font-bold hover:bg-primary-fixed transition-all active:scale-95 cursor-pointer shadow-sm shrink-0 text-xs"
          >
            Suggest Brand
          </button>
        </div>

      </section>

      {/* Suggest Brand Dialog Modal */}
      {suggestModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-outline-variant/60 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setSuggestModalOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-surface-container-high rounded-full text-outline transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            
            <div className="space-y-4">
              <h3 className="font-headline-md text-lg text-primary font-bold border-b border-outline-variant/30 pb-3">
                Suggest a Partner Brand
              </h3>

              {successMessage ? (
                <div className="p-4 bg-emerald-100 text-emerald-800 rounded-xl border border-emerald-300 text-xs leading-relaxed font-semibold">
                  {successMessage}
                </div>
              ) : (
                <form onSubmit={handleSuggestSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                      Brand/Store Name
                    </label>
                    <input 
                      type="text" 
                      required
                      value={suggestBrandName}
                      onChange={(e) => setSuggestBrandName(e.target.value)}
                      placeholder="e.g. Zara India, Apple Store"
                      className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 bg-surface-container-low focus:bg-surface focus:outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                      Category
                    </label>
                    <select 
                      value={suggestBrandCategory}
                      onChange={(e) => setSuggestBrandCategory(e.target.value)}
                      className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 bg-surface-container-low transition-all"
                    >
                      <option value="">Choose a category...</option>
                      <option value="fashion">Fashion &amp; Apparel</option>
                      <option value="electronics">Electronics</option>
                      <option value="travel">Travel</option>
                      <option value="groceries">Groceries</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setSuggestModalOpen(false)}
                      className="flex-1 py-3 border border-outline/35 text-on-surface hover:bg-surface-container-high transition-colors font-button-text font-bold text-xs rounded-xl"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-grow py-3 bg-primary text-on-primary hover:bg-primary-container font-button-text font-bold text-xs rounded-xl shadow-sm transition-all active:scale-[0.98]"
                    >
                      Submit Suggestion
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
