import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, Clock, CheckCircle2, AlertTriangle, ArrowUpDown, 
  Search, ShieldAlert, Gift, ArrowDownCircle, Download, FileText,
  User, CreditCard, Settings, HelpCircle, ChevronRight, X
} from 'lucide-react';

export default function Dashboard({ 
  confirmedBalance, 
  pendingBalance, 
  lifetimeBalance, 
  transactions, 
  submitClaim,
  handleWithdrawal 
}) {
  const navigate = useNavigate();
  // Sidebar active tab state
  const [activeTab, setActiveTab] = useState('overview');

  // Search and Sort states for transaction table
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [sortField, setSortField] = useState('date'); // 'date', 'store', 'amount', 'cashback'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  // Missing cashback form state
  const [claimStore, setClaimStore] = useState('');
  const [claimOrderId, setClaimOrderId] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [formErrors, setFormErrors] = useState({});

  // Withdrawal modal state
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [withdrawValue, setWithdrawValue] = useState('');
  const [withdrawError, setWithdrawError] = useState('');

  // Dropdown list of stores for claim form
  const claimStores = [
    "Amazon India", "Flipkart", "Myntra", 
    "Tata CLiQ", "BigBasket", "Nykaa Luxe"
  ];

  // Helper to calculate estimated cashback (approx 8%)
  const estimatedCashback = claimAmount ? (parseFloat(claimAmount) * 0.08).toFixed(2) : '0.00';

  // Handle Missing Cashback submission
  const handleClaimSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!claimStore) errors.store = "Please select a store";
    if (!claimOrderId.trim()) errors.orderId = "Order ID is required";
    if (!claimAmount || parseFloat(claimAmount) <= 0) errors.amount = "Enter a valid transaction amount";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    submitClaim(claimStore, claimOrderId, claimAmount, estimatedCashback);
    
    // Reset form
    setClaimStore('');
    setClaimOrderId('');
    setClaimAmount('');
  };

  // Handle Withdrawal Submit
  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(withdrawValue);
    if (!val || val <= 0) {
      setWithdrawError("Enter a valid withdrawal amount");
      return;
    }
    if (val > confirmedBalance) {
      setWithdrawError("Amount exceeds Confirmed Balance");
      return;
    }

    setWithdrawError('');
    const success = handleWithdrawal(val);
    if (success) {
      setWithdrawValue('');
      setWithdrawModalOpen(false);
    }
  };

  // Sorting logic for transactions
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Filter & Sort Transactions
  const filteredTransactions = transactions
    .filter(tx => tx.storeName.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortField === 'store') {
        comparison = a.storeName.localeCompare(b.storeName);
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      } else if (sortField === 'cashback') {
        comparison = a.cashback - b.cashback;
      }

      return sortOrder === 'desc' ? -comparison : comparison;
    });

  // Simulator for Report download
  const triggerReportDownload = () => {
    const jsonStr = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(transactions, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", "nainix_payout_report.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="flex max-w-container-max mx-auto min-h-[calc(100vh-64px)] transition-colors duration-300">
      
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col h-full w-80 sticky top-16 py-6 bg-surface dark:bg-surface-container border-r border-outline-variant/30 text-on-surface shrink-0">
        <div className="px-6 mb-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-container flex items-center justify-center text-on-primary-container border border-outline-variant/50 shadow-sm shrink-0">
            <img 
              alt="Deepak Kumar Avatar" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAALU56T26w4F4K4G9jrZNxXJPNMdrsiQXCe2nE-JP6mu_Lj-_SIYkSh12KM78Kyy54vaJzWp5R-3-5a8aAt6TLj-SMRgN8z9Ezy-2knLBwAsBxADFvQ2hozTYmEX3PR5N9R6whqnJVmsb-t3YS-tDHoaPhjLbxp87d3adTE0zxxLQRGX4phfuEc-3DKyBjUdG8XkeOt8GTMPh0pGgNFoSwGE2gqDRFqocaS4IQ_VwG4L6PfSaX964YPZVze5bX-NOefGHj5_ElSBc"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-headline-md text-base text-on-surface font-bold">Deepak Kumar</h3>
            <p className="text-xs text-on-surface-variant font-medium">Verified Member</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-4 rounded-xl mx-2 px-4 py-3 text-sm font-medium transition-all text-on-surface-variant hover:bg-surface-variant/40"
          >
            <User className="w-4 h-4" />
            <span>Overview</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('earnings')}
            className={`w-full flex items-center gap-4 rounded-xl mx-2 px-4 py-3 text-sm font-medium transition-all ${
              activeTab === 'earnings' 
                ? 'bg-primary-fixed text-on-primary-fixed shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/40'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>My Earnings</span>
          </button>

          <button 
            onClick={() => navigate('/refer')}
            className="w-full flex items-center gap-4 rounded-xl mx-2 px-4 py-3 text-sm font-medium transition-all text-on-surface-variant hover:bg-surface-variant/40"
          >
            <Gift className="w-4 h-4" />
            <span>Refer &amp; Earn</span>
          </button>

          <button 
            onClick={() => navigate('/help')}
            className="w-full flex items-center gap-4 rounded-xl mx-2 px-4 py-3 text-sm font-medium transition-all text-on-surface-variant hover:bg-surface-variant/40"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-4 rounded-xl mx-2 px-4 py-3 text-sm font-medium transition-all ${
              activeTab === 'settings' 
                ? 'bg-primary-fixed text-on-primary-fixed shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/40'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </nav>

        <div className="mt-auto px-4 py-4">
          <div className="p-4 bg-secondary-fixed text-on-secondary-fixed rounded-2xl border border-secondary-fixed-dim/40 shadow-sm">
            <p className="font-label-mono text-[9px] uppercase tracking-wider font-bold opacity-75">Total Savings</p>
            <p className="text-2xl font-black mt-1">₹{lifetimeBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 px-4 lg:px-8 py-stack-lg space-y-stack-lg bg-surface-container-low/20 overflow-hidden">
        
        {/* Header Section */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display-lg text-2xl lg:text-3xl font-black text-primary">
              Earnings Dashboard
            </h2>
            <p className="text-sm text-on-surface-variant">
              Track your cashback performance and manage missing claims.
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={triggerReportDownload}
              className="px-5 py-2.5 bg-surface text-primary border border-outline/40 hover:bg-surface-container-high/60 transition-colors rounded-full font-button-text text-xs flex items-center gap-1.5 cursor-pointer font-bold shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Download Report
            </button>
            <button 
              onClick={() => setWithdrawModalOpen(true)}
              className="px-5 py-2.5 bg-primary text-on-primary hover:bg-primary-container rounded-full font-button-text text-xs flex items-center gap-1.5 cursor-pointer font-bold shadow-md hover:shadow-lg"
            >
              <ArrowDownCircle className="w-3.5 h-3.5" />
              Withdraw Funds
            </button>
          </div>
        </section>

        {/* Metrics Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Pending Cashback */}
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant/30 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-tertiary-fixed rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-tertiary-fixed/30 flex items-center justify-center text-tertiary">
                <Clock className="w-5 h-5" />
              </div>
              <span className="font-label-mono text-[9px] font-bold text-tertiary bg-tertiary-fixed/40 px-2.5 py-0.5 rounded-full">
                +12% vs last month
              </span>
            </div>
            <p className="font-label-mono text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">Pending Cashback</p>
            <h3 className="text-3xl font-black text-tertiary mt-1">₹{pendingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-on-surface-variant mt-3 font-medium">
              Expected confirmation in <span className="font-semibold text-tertiary">14 days</span>
            </p>
          </div>

          {/* Confirmed Balance */}
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant/30 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-primary-fixed rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed/30 flex items-center justify-center text-primary">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="font-label-mono text-[9px] font-bold text-primary bg-primary-fixed/40 px-2.5 py-0.5 rounded-full">
                Available
              </span>
            </div>
            <p className="font-label-mono text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">Confirmed Balance</p>
            <h3 className="text-3xl font-black text-primary mt-1">₹{confirmedBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-on-surface-variant mt-3 font-medium">
              Last payout <span className="font-semibold text-primary">₹3,200</span> on 12th Oct
            </p>
          </div>

          {/* Lifetime Earnings */}
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant/30 shadow-xs relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-secondary-fixed rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-secondary-fixed/30 flex items-center justify-center text-secondary">
                <DollarSign className="w-5 h-5" />
              </div>
              <span className="font-label-mono text-[9px] font-bold text-secondary bg-secondary-fixed/40 px-2.5 py-0.5 rounded-full">
                All-time
              </span>
            </div>
            <p className="font-label-mono text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">Lifetime Earnings</p>
            <h3 className="text-3xl font-black text-secondary mt-1">₹{lifetimeBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h3>
            <p className="text-xs text-on-surface-variant mt-3 font-medium">
              Ranking <span className="font-semibold text-secondary">Top 5%</span> of earners
            </p>
          </div>
        </section>

        {/* Bottom Split layout */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-start">
          
          {/* History table card */}
          <div className="xl:col-span-8 bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden shadow-xs">
            <div className="px-6 py-5 border-b border-outline-variant/30 flex items-center justify-between flex-wrap gap-2">
              <h4 className="text-lg font-bold text-on-surface">Recent History</h4>
              
              <div className="flex items-center gap-2">
                {showSearchInput && (
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by store..."
                    className="border border-outline-variant/50 px-3 py-1 rounded-full text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                )}
                <button 
                  onClick={() => setShowSearchInput(prev => !prev)}
                  className="p-1.5 hover:bg-surface-container-high rounded-lg text-on-surface-variant"
                  title="Search transactions"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container font-label-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">
                  <tr>
                    <th 
                      onClick={() => handleSort('date')}
                      className="px-6 py-4 cursor-pointer hover:text-primary transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        Date <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('store')}
                      className="px-6 py-4 cursor-pointer hover:text-primary transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        Store <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('amount')}
                      className="px-6 py-4 text-right cursor-pointer hover:text-primary transition-colors select-none"
                    >
                      <div className="flex items-center justify-end gap-1">
                        Amount <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('cashback')}
                      className="px-6 py-4 text-right cursor-pointer hover:text-primary transition-colors select-none"
                    >
                      <div className="flex items-center justify-end gap-1">
                        Cashback <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-10 text-center text-on-surface-variant text-sm font-medium">
                        No transactions found matching search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map(tx => (
                      <tr key={tx.id} className="hover:bg-surface-container-low transition-colors group">
                        <td className="px-6 py-4 text-xs font-semibold text-on-surface">{tx.date}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            {tx.logo ? (
                              <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center p-1.5 border border-outline-variant/20 shadow-xs">
                                <img 
                                  alt="" 
                                  src={tx.logo}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ) : (
                              <div className="w-8 h-8 rounded-lg bg-secondary-fixed/30 flex items-center justify-center border border-outline-variant/20 shadow-xs">
                                <ArrowDownCircle className="w-4 h-4 text-secondary" />
                              </div>
                            )}
                            <span className="text-xs font-bold text-on-surface">{tx.storeName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right text-xs font-semibold text-on-surface font-mono">
                          ₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className={`px-6 py-4 text-right text-xs font-black font-mono ${tx.cashback < 0 ? 'text-error' : 'text-primary'}`}>
                          {tx.cashback < 0 ? '-' : ''}₹{Math.abs(tx.cashback).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            tx.status === 'Pending' 
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed' 
                              : tx.status === 'Cancelled' 
                              ? 'bg-error-container text-on-error-container' 
                              : 'bg-primary-fixed text-on-primary-fixed'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {filteredTransactions.length > 0 && (
              <div className="px-6 py-4 border-t border-outline-variant/30 flex justify-center">
                <button className="text-primary text-xs font-bold font-button-text hover:underline cursor-pointer">
                  View All Transactions
                </button>
              </div>
            )}
          </div>

          {/* Missing cashback form card */}
          <div className="xl:col-span-4 space-y-gutter">
            
            {/* Form */}
            <div className="bg-surface rounded-2xl border border-outline-variant/30 p-6 shadow-xs space-y-5">
              <div className="flex items-center gap-2 text-primary">
                <AlertTriangle className="w-5 h-5 text-secondary" />
                <h4 className="text-base font-bold text-on-surface">Claim Missing Cashback</h4>
              </div>
              
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Didn't see your cashback? Fill out this form and we'll track it down for you.
              </p>

              <form onSubmit={handleClaimSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    Select Store
                  </label>
                  <select 
                    value={claimStore}
                    onChange={(e) => setClaimStore(e.target.value)}
                    className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 bg-surface-container-low transition-all"
                  >
                    <option value="">Choose a store...</option>
                    {claimStores.map(store => (
                      <option key={store} value={store}>{store}</option>
                    ))}
                  </select>
                  {formErrors.store && <p className="text-[10px] text-error font-medium">{formErrors.store}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    Order ID
                  </label>
                  <input 
                    type="text" 
                    value={claimOrderId}
                    onChange={(e) => setClaimOrderId(e.target.value)}
                    placeholder="e.g. #ORD-99281"
                    className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 bg-surface-container-low transition-all focus:bg-surface focus:outline-none"
                  />
                  {formErrors.orderId && <p className="text-[10px] text-error font-medium">{formErrors.orderId}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    Transaction Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant font-mono">₹</span>
                    <input 
                      type="number"
                      value={claimAmount}
                      onChange={(e) => setClaimAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 pl-7 bg-surface-container-low transition-all focus:bg-surface focus:outline-none"
                    />
                  </div>
                  {formErrors.amount && <p className="text-[10px] text-error font-medium">{formErrors.amount}</p>}
                </div>

                {parseFloat(claimAmount) > 0 && claimStore && (
                  <div className="p-3 bg-primary/5 rounded-xl border border-primary-container/20 space-y-0.5">
                    <span className="font-label-mono text-[9px] text-outline font-bold uppercase tracking-wider block">Estimated Cashback (8%)</span>
                    <span className="text-sm font-black text-primary font-mono">₹{estimatedCashback}</span>
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-secondary text-on-secondary font-button-text font-bold text-xs py-3 rounded-xl shadow-sm hover:bg-secondary-container transition-all active:scale-[0.98] cursor-pointer"
                >
                  Submit Claim Request
                </button>
              </form>
            </div>

            {/* Refer promo link */}
            <div className="bg-primary-container text-on-primary-container p-6 rounded-2xl relative overflow-hidden group shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 -mr-10 -mt-10 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all pointer-events-none" />
              <div className="relative z-10 space-y-2">
                <h5 className="text-base font-black tracking-tight flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-secondary-fixed" />
                  Refer a Friend
                </h5>
                <p className="text-xs opacity-90 leading-relaxed">
                  Get ₹500 for every friend who joins Nainix and makes their first purchase.
                </p>
                <div className="pt-1">
                  <span className="inline-block bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold tracking-widest">
                    NAINIX500
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* Withdrawal Dialog Modal */}
      {withdrawModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-outline-variant/60 rounded-2xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => {
                setWithdrawModalOpen(false);
                setWithdrawError('');
                setWithdrawValue('');
              }}
              className="absolute top-4 right-4 p-1 hover:bg-surface-container-high rounded-full text-outline transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            
            <div className="space-y-4">
              <h3 className="font-headline-md text-lg text-primary font-bold flex items-center gap-2 border-b border-outline-variant/30 pb-3">
                <ArrowDownCircle className="w-5 h-5 text-secondary" />
                Withdraw Funds
              </h3>
              
              <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/20 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-label-mono text-outline uppercase font-bold tracking-wider block">Available Balance</span>
                  <span className="text-xl font-black text-primary font-mono">₹{confirmedBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-label-mono text-outline uppercase font-bold tracking-wider block">Method</span>
                  <span className="text-xs font-bold text-on-surface flex items-center gap-1.5 mt-0.5 justify-end">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    Direct Bank (UPI)
                  </span>
                </div>
              </div>

              <form onSubmit={handleWithdrawSubmit} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="font-label-mono text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    Withdrawal Amount (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-on-surface-variant font-mono">₹</span>
                    <input 
                      type="number" 
                      value={withdrawValue}
                      onChange={(e) => setWithdrawValue(e.target.value)}
                      placeholder="Enter amount to transfer"
                      className="w-full text-xs rounded-xl border border-outline-variant/80 focus:ring-1 focus:ring-primary focus:border-primary p-3 pl-7 bg-surface-container-low focus:bg-surface focus:outline-none transition-all"
                    />
                  </div>
                  {withdrawError && <p className="text-[10px] text-error font-semibold">{withdrawError}</p>}
                </div>

                <div className="pt-2 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => {
                      setWithdrawModalOpen(false);
                      setWithdrawError('');
                      setWithdrawValue('');
                    }}
                    className="flex-1 py-3 border border-outline/35 text-on-surface hover:bg-surface-container-high transition-colors font-button-text font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-grow py-3 bg-primary text-on-primary hover:bg-primary-container font-button-text font-bold text-xs rounded-xl shadow-sm transition-all active:scale-[0.98] cursor-pointer"
                  >
                    Initiate UPI Transfer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
