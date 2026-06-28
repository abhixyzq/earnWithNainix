import { Link } from 'react-router-dom';
import { Globe, Mail, Share2 } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30 py-stack-lg mt-stack-lg transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start px-margin-mobile max-w-container-max mx-auto gap-stack-lg">
        
        {/* Brand Summary */}
        <div className="max-w-xs space-y-4">
          <Link to="/" className="font-headline-md text-headline-md font-black text-primary tracking-tight flex items-center gap-2.5">
            <img src={logo} alt="Nainix Logo" className="w-8 h-8 rounded-lg object-contain" />
            <span>Nainix</span>
          </Link>
          <p className="text-on-surface-variant font-body-sm text-sm leading-relaxed">
            India's leading premium rewards platform. We bridge the gap between your favorite brands and real cash savings, processed securely and delivered instantly.
          </p>
          <div className="flex gap-4">
            <a 
              href="#" 
              className="w-8 h-8 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center text-primary hover:scale-110 transition-all shadow-sm"
              aria-label="Website"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="w-8 h-8 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center text-primary hover:scale-110 transition-all shadow-sm"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="w-8 h-8 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center text-primary hover:scale-110 transition-all shadow-sm"
              aria-label="Share"
            >
              <Share2 className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Link Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-stack-lg flex-1 md:ml-12 w-full md:w-auto">
          <div>
            <h4 className="font-label-mono text-xs font-bold text-outline uppercase mb-stack-md tracking-wider">
              Shopping
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <li><Link to="/store/amazon" className="hover:text-primary transition-colors">Featured Stores</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Coupons &amp; Codes</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Daily Deals</Link></li>
              <li><Link to="/store/amazon" className="hover:text-primary transition-colors">Top Categories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-mono text-xs font-bold text-outline uppercase mb-stack-md tracking-wider">
              Support
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">My Dashboard</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Merchant Login</a></li>
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-label-mono text-xs font-bold text-outline uppercase mb-stack-md tracking-wider">
              Legal
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">MSME Compliance</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trademark and Secure Seals */}
      <div className="max-w-container-max mx-auto px-margin-mobile mt-stack-lg pt-stack-md border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-outline">
          &copy; {new Date().getFullYear()} Nainix Cashback. All Rights Reserved.
        </p>
        <div className="flex items-center gap-stack-lg">
          {/* Payment gateway icons row */}
          <img 
            alt="Secure payment gateway logos (Visa, Mastercard, UPI)" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqRuIHagImZOEjdXwSBuO2ubGdbbQ332PpS8hMu5SQLRlju7mkhWuuuE9NwwayeRWRnov3W4IKjr_NurxyXbtR89lFssDquzAZpxsp7LXEhW-v0ao3Q9u3Ouk2BRlcdChf2IBWuys7-irVxSpEeTQmOktbRMWZWaSsf5cA_ytZAmIjYxwMRGN7qm4M3riZhb0LZ1rHw_nXDTWR2aIX7FKdCHdDlQ-MuGaXuG99NOF-492MGWFfpfN0hshCo_Y5VAobCg3Uk8MW_bE"
            className="h-6 grayscale opacity-60 dark:invert transition-all"
          />
        </div>
      </div>
    </footer>
  );
}
