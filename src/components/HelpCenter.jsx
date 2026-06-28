import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, ShieldCheck, Ticket, HelpCircle, ChevronRight, 
  ChevronDown, Sparkles, ArrowRight 
} from 'lucide-react';

export default function HelpCenter() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Topics' },
    { id: 'cashback', label: 'Cashback Status' },
    { id: 'wallet', label: 'Wallet & Payouts' },
    { id: 'coupons', label: 'Coupons' },
    { id: 'account', label: 'Account & Security' }
  ];

  const faqs = [
    {
      category: 'cashback',
      question: 'When will I receive my cashback?',
      answer: 'Most cashback transactions track within 48 to 72 hours. However, the confirmation period usually takes 60 to 90 days depending on the partner merchant\'s return and cancellation policy.'
    },
    {
      category: 'wallet',
      question: 'Can I transfer money to a bank account?',
      answer: 'Yes, once your Confirmed Balance reaches a minimum of ₹250, you can request a withdrawal directly to your bank account via UPI. Transfers are processed instantly.'
    },
    {
      category: 'cashback',
      question: 'Why was my cashback declined?',
      answer: 'Cashback can be declined if the order was returned, cancelled, or exchanged. It also happens if you apply an external coupon code not listed on Nainix, or if you didn\'t have an empty cart before clicking out.'
    },
    {
      category: 'coupons',
      question: 'How do I use a coupon code?',
      answer: 'Click "SHOW CODE" to reveal the code and copy it to your clipboard. Then shop on the store. Paste the code during checkout on the merchant site. Nainix cashback applies on top of coupon savings!'
    },
    {
      category: 'account',
      question: 'How do I enable Two-Factor Authentication (2FA)?',
      answer: 'Go to Settings inside your Dashboard, click "Security Settings," and toggle 2FA. You can configure it using standard authenticator apps like Google Authenticator.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="flex-grow pb-32 animate-fade-in transition-colors duration-300">
      
      {/* Hero Search Section */}
      <section className="px-margin-mobile pt-10 pb-8 bg-gradient-to-b from-primary-fixed to-background dark:from-primary-container/20 dark:to-background text-center space-y-4">
        <div className="max-w-2xl mx-auto space-y-2">
          <h1 className="font-display-lg text-2xl lg:text-3xl font-black text-primary">
            How can we help?
          </h1>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Search for coupon usage, cashback tracking status, or account settings.
          </p>
        </div>

        <div className="relative max-w-xl mx-auto group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Q&amp;As, e.g. 'Missing cashback'..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm text-sm"
          />
        </div>
      </section>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter mt-6 space-y-stack-lg">
        
        {/* Category Chips */}
        <section className="space-y-2">
          <h2 className="font-label-mono text-[10px] text-outline font-bold uppercase tracking-wider">Top Topics</h2>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full font-button-text text-xs transition-all cursor-pointer shadow-xs ${
                  selectedCategory === cat.id
                    ? 'bg-secondary-container text-on-secondary-container font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Troubleshooting cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
          <div 
            onClick={() => navigate('/dashboard')}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-[0.98]"
          >
            <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/30 flex items-center justify-center text-tertiary shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div className="flex-grow">
              <h3 className="text-xs font-bold text-on-surface">Cashback missing?</h3>
              <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">Submit transaction claim</p>
            </div>
            <ChevronRight className="w-4 h-4 text-outline group-hover:translate-x-1 transition-transform" />
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-[0.98]">
            <div className="w-12 h-12 rounded-xl bg-primary-fixed/30 flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex-grow">
              <h3 className="text-xs font-bold text-on-surface">Security Profile</h3>
              <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">Manage 2FA login</p>
            </div>
            <ChevronRight className="w-4 h-4 text-outline group-hover:translate-x-1 transition-transform" />
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group active:scale-[0.98]">
            <div className="w-12 h-12 rounded-xl bg-secondary-fixed/30 flex items-center justify-center text-secondary shrink-0">
              <Ticket className="w-6 h-6" />
            </div>
            <div className="flex-grow">
              <h3 className="text-xs font-bold text-on-surface">Coupons Guide</h3>
              <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">Get codes instructions</p>
            </div>
            <ChevronRight className="w-4 h-4 text-outline group-hover:translate-x-1 transition-transform" />
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="space-y-4">
          <h2 className="font-headline-md text-xl font-bold text-primary">Popular Questions</h2>
          
          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 text-center text-sm text-on-surface-variant font-medium">
                No questions found matching your search.
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => (
                <details 
                  key={idx}
                  className="group bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden shadow-xs transition-colors"
                >
                  <summary className="flex justify-between items-center p-4 cursor-pointer list-none select-none hover:bg-surface-container-low/20 transition-colors">
                    <span className="text-xs sm:text-sm font-bold text-on-surface flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-secondary shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown className="w-4 h-4 text-outline transition-transform duration-300 group-open:rotate-180 shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 text-xs sm:text-sm text-on-surface-variant border-t border-outline-variant/20 pt-4 leading-relaxed font-medium">
                    {faq.answer}
                  </div>
                </details>
              ))
            )}
          </div>
        </section>

        {/* Referral Card */}
        <section className="mt-8 bg-primary text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <div>
              <span className="bg-secondary text-on-secondary text-[9px] font-bold px-2 py-0.5 rounded tracking-widest uppercase mb-2 inline-block">
                Exclusive Reward
              </span>
              <h3 className="font-headline-md text-lg lg:text-xl font-black">
                Earn ₹500 for every friend who joins
              </h3>
              <p className="text-primary-fixed-dim text-xs mt-1 max-w-sm">
                Get instant balance transfers after their first transaction of ₹1,000.
              </p>
            </div>
            <button 
              onClick={() => navigate('/refer')}
              className="bg-white text-primary px-6 py-3 rounded-xl font-button-text hover:bg-primary-fixed font-bold text-xs shadow-sm flex items-center gap-2 cursor-pointer active:scale-95 transition-all shrink-0"
            >
              Get Invite Link
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

      </div>
    </main>
  );
}
