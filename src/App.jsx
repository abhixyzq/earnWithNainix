import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Homepage from './components/Homepage';
import StoreDetails from './components/StoreDetails';
import Dashboard from './components/Dashboard';
import AllCategories from './components/AllCategories';
import ReferAndEarn from './components/ReferAndEarn';
import HelpCenter from './components/HelpCenter';
import { INITIAL_TRANSACTIONS } from './data/mockData';
import confetti from 'canvas-confetti';


function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

export default function App() {
  // Balance states
  const [confirmedBalance, setConfirmedBalance] = useState(8450.25);
  const [pendingBalance, setPendingBalance] = useState(1240.50);
  const [lifetimeBalance, setLifetimeBalance] = useState(122890.10);

  // Transactions list
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  // Theme State
  const [theme, setTheme] = useState('light');

  // Interactive Modals/Toasts
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [couponModal, setCouponModal] = useState({ show: false, coupon: null, storeName: '' });

  // Sync theme with HTML document class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Toast Helper
  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // Callback to submit a missing cashback claim
  const submitClaim = (storeName, orderId, amount, cashbackAmount) => {
    // 1. Add transaction row
    const newTx = {
      id: `tx-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      storeName,
      logo: getStoreLogo(storeName),
      amount: parseFloat(amount),
      cashback: parseFloat(cashbackAmount),
      status: "Pending"
    };

    setTransactions(prev => [newTx, ...prev]);

    // 2. Adjust pending balance
    setPendingBalance(prev => prev + parseFloat(cashbackAmount));

    triggerToast(`Claim #${orderId} submitted! ₹${cashbackAmount} added to pending.`, 'success');
  };

  // Helper to fetch store logo mapping
  const getStoreLogo = (storeName) => {
    const logos = {
      "Amazon India": "https://lh3.googleusercontent.com/aida-public/AB6AXuA0KQ2GF0BeN6IYPSx_dlKZUyaaZubwuOtG7RMADPuer-8LrJVEIuYa7hD1Bf9nJPqP3fZa4JfCQAAZlthy6liIkK661PDrmBmsQeP_TsBJFstyXlDxmperoRqsiuHNe9HgkX3meBlXmTg0V-INd4sZEMJnEMTMeBEPHD-GXDN84VgN5gfy-2kEsyl3SShgJo6I7MurlRT78mwcq78bcvY-LKYlE4nTK76peT0rQMlEQR7uPlcEoPsEtmcBAQouNdVRmfAM8mSk41o",
      "Flipkart": "https://lh3.googleusercontent.com/aida-public/AB6AXuD38Bzlv0FvGZUONgXs7WVa-UkebOJK48ls9oaPxKvKGd1Oxf3u6ngD8Iu_fF92JfQmTFARe1Vxa-TUxnjc86BqQer3h-aRM_QC68EC5hpBCZbqMu4Bl1LziTANT5dbShiWy5JssYD5c2gEzXP-WiZs19Fd4WJz4A6mDGYaiwJnBnaQN1FiPgqSBVGfVuxgdXjMr3Zk-lkRxa4c6lEu6iW68_FI3qemVrAdfmn4OicTQGPIGLubNS9aaRbd6UBhSyCRlpn9AZFMIC0",
      "Myntra": "https://lh3.googleusercontent.com/aida-public/AB6AXuBf8ZMotinnrEHaKVFQzkTfjbQpf2pbRZrh2cRScPCO_UbvDiM3Skcgntoq8NCnEGh17YCFi9aVgJcX5UoqaPotZZKiVnbP4VwsiSbbPWdXCGG1jXexToqZU_H9rRnoYBwxS3xkmsC_MrFpFE60dmEuZretg9DWd5XQ2SmpeA9S97YKG4iAHJU7DuIgHPBtS3xyE1K7qiqpWepOpGeMpbySb_9w76L8CnnD5jZZERLw9khpTWXgaF9VAwGzTHdNDAe-pHJM7tW_Zyw",
      "Tata CLiQ": "https://lh3.googleusercontent.com/aida-public/AB6AXuDhw8NFnI6HQ3zAf4WDk-8dzbWyGLd8joIk8NUSGZF5zvMpcYLX-qhqqDf9MAwntJ1rvck4CA9onuXZHxKcdz2mYGdspTgpHSZeCn9HVjio8kxO9dBL-GncZjuvfBhPARAvRQ6zU7wko59OJ9awlFL2oHhR4OMj3zPmmsEqSgDly8MNPwuBqfXacS9CEkBNnrLaK5k6anabZnCHtFnbDNwsHiwkmwLhmoM_2WvjbrZWEW65XRYPn1xcYQIdOwfbazcSbNzRGOqv_FE",
      "BigBasket": "https://lh3.googleusercontent.com/aida-public/AB6AXuAg8DBOjefDfIlhv6Y3infG_73YBO4BCLJ5hTpNp7eQN1sOuZPgl7fZm7szlltQIxYdkKSVhcAbJsBeRoOWV_JHwtz5a2A_d6IIFH2CkiB8ydbfBVPg4zue9wfJFc1UhmtAUDrdwb26HnZQj0O7f1QbF8BDEXb3u_KozjUZEJGMbrWBFNePwbjtF0yy8YCNd8cGaeHLu-7vEsvNxZfJ1JZkww_MqMqbr7Ey3r8_TGT4WF6a5SybcBbaxPABswxz7M1W213WBSpNAU4",
      "Nykaa Luxe": "https://lh3.googleusercontent.com/aida-public/AB6AXuD4OM8JYq991EIa2WoCY_UAPPdKz0_yDZ9RGq6lzTfw3XHKYct6L1tc2ygZilstucJUg_qFlFVNLKIrfSemERqNJHktljPuXyeBNNmKpSkh-NO4SmgQxthov1SHs5X8kNh3SpkxoqkiwaxeCBgLPBEjRV9zBJfcOZ-L2j8ILLVRRu3imR4LgAb_SnoDc_etDeMbByyw9btEpzQHIwO0VWzzl8H-0mZiKLUZe855QEnVYF2zwZeNCsnShaBFbiK4WS9IigIIrNYhULc"
    };
    return logos[storeName] || "https://lh3.googleusercontent.com/aida-public/AB6AXuBXdjHSvRorDOVPj7RQczvscT558FMeZO75KBY0V19KGXE-xNcWDc7QJuSAUlYGPV_JackDqOtnFXk4ysXu4GhaGqDFwPIVtnSS_UXAngx0o-yownK2HA6iO8eDoUS_Go_M69jBGdqNNA6cgVtC9pJN8bCNKsTDr1chqfZXVnEK7ldxSr7p9tWAMWn2Z74S37V4HbCCM084ttuT9H1dIpaUDU3LJSYN7L1idduyel8gMl3M8z961Nle11BBvJ6KztnwKFLoEEs1kLI";
  };

  // Withdraw Callback
  const handleWithdrawal = (withdrawAmount) => {
    if (withdrawAmount > confirmedBalance) {
      triggerToast("Insufficient Confirmed Balance", "error");
      return false;
    }

    setConfirmedBalance(prev => prev - withdrawAmount);

    const newTx = {
      id: `tx-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      storeName: "Bank Payout Withdrawal",
      logo: null,
      amount: withdrawAmount,
      cashback: -withdrawAmount,
      status: "Confirmed"
    };
    setTransactions(prev => [newTx, ...prev]);

    // Trigger fireworks/confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    triggerToast(`Withdrawal of ₹${withdrawAmount.toLocaleString('en-IN')} initiated!`, 'success');
    return true;
  };

  const handleShowCoupon = (coupon, storeName) => {
    setCouponModal({ show: true, coupon, storeName });
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-primary-container/20 selection:text-primary transition-colors duration-300">
        
        {/* Navigation Bar */}
        <Navbar 
          theme={theme} 
          toggleTheme={toggleTheme} 
          walletBalance={confirmedBalance} 
        />

        {/* Global Toast Alert */}
        {toast.show && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-bounce">
            <div className={`px-6 py-3 rounded-full text-white text-sm font-semibold shadow-2xl flex items-center gap-2 ${toast.type === 'error' ? 'bg-error' : 'bg-secondary'}`}>
              <span className="material-symbols-outlined text-base">
                {toast.type === 'error' ? 'info' : 'check_circle'}
              </span>
              {toast.message}
            </div>
          </div>
        )}

        {/* Coupon Show Code Modal */}
        {couponModal.show && couponModal.coupon && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-outline-variant/60 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
              <button 
                onClick={() => setCouponModal({ show: false, coupon: null, storeName: '' })}
                className="absolute top-4 right-4 p-1 hover:bg-surface-container-high rounded-full text-outline transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              
              <div className="text-center space-y-4">
                <span className="font-label-mono text-label-mono text-outline uppercase tracking-wider block">
                  {couponModal.storeName}
                </span>
                
                <h3 className="font-headline-md text-xl text-primary font-bold leading-snug">
                  {couponModal.coupon.title}
                </h3>
                
                <p className="text-on-surface-variant text-sm">
                  {couponModal.coupon.description}
                </p>

                <div className="bg-surface-container p-4 rounded-xl border border-dashed border-outline-variant flex items-center justify-between gap-4 mt-6">
                  <span className="font-mono text-lg font-bold tracking-widest text-primary">
                    {couponModal.coupon.code}
                  </span>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(couponModal.coupon.code);
                      triggerToast("Coupon code copied to clipboard!", "success");
                      // trigger confetti
                      confetti({
                        particleCount: 80,
                        spread: 60,
                        origin: { y: 0.6 }
                      });
                    }}
                    className="flex items-center gap-1 bg-secondary text-on-secondary px-4 py-2 rounded-lg font-button-text hover:brightness-110 active:scale-95 transition-all shadow-sm shrink-0"
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                    Copy
                  </button>
                </div>

                <p className="text-[11px] text-outline italic pt-2">
                  Copy this code and apply it during checkout on {couponModal.storeName} to claim discount. Cashback will track automatically!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* View Routing */}
        <Routes>
          <Route 
            path="/" 
            element={<Homepage />} 
          />
          <Route 
            path="/store/:storeId" 
            element={<StoreDetails onShowCoupon={handleShowCoupon} />} 
          />
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                confirmedBalance={confirmedBalance} 
                pendingBalance={pendingBalance} 
                lifetimeBalance={lifetimeBalance} 
                transactions={transactions} 
                submitClaim={submitClaim}
                handleWithdrawal={handleWithdrawal}
              />
            } 
          />
          <Route 
            path="/categories" 
            element={<AllCategories />} 
          />
          <Route 
            path="/refer" 
            element={<ReferAndEarn />} 
          />
          <Route 
            path="/help" 
            element={<HelpCenter />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
