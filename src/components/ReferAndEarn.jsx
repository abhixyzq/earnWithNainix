import { useState } from 'react';
import { 
  Gift, Share2, Mail, MessageSquare, Award, ArrowRight, 
  Send, Users, CheckCircle, Clock, Clipboard, Check 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ReferAndEarn() {
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState('');

  const referralData = [
    {
      id: "ref-1",
      initials: "RJ",
      name: "Rahul Jain",
      email: "rahul***@gmail.com",
      joinedDate: "12 Oct, 2024",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
      reward: "₹500.00"
    },
    {
      id: "ref-2",
      initials: "SK",
      name: "Sanya Kapoor",
      email: "sanya***@outlook.com",
      joinedDate: "15 Oct, 2024",
      status: "Pending Shop",
      statusColor: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
      reward: "—"
    },
    {
      id: "ref-3",
      initials: "AS",
      name: "Amit Singh",
      email: "amit***@gmail.com",
      joinedDate: "28 Sep, 2024",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
      reward: "₹500.00"
    }
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText("NAINIX500X");
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 40,
      origin: { y: 0.6 }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    setEmailStatus("Invited!");
    setInviteEmail('');
    
    // Confetti burst
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { y: 0.6 }
    });

    setTimeout(() => setEmailStatus(''), 3000);
  };

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter pb-stack-lg animate-fade-in transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="mt-stack-md rounded-2xl overflow-hidden relative min-h-[400px] flex items-center bg-primary-container text-on-primary-container p-6 lg:p-12 shadow-lg">
        
        {/* Glow vector overlay */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/20 to-transparent pointer-events-none" />

        <div className="relative z-10 grid md:grid-cols-2 gap-stack-lg items-center w-full">
          <div className="space-y-6 text-white">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-button-text text-xs uppercase tracking-wider font-bold">
              Limited Offer
            </span>
            
            <h1 className="font-display-lg text-3xl lg:text-4xl font-black leading-tight">
              Share the wealth,<br />earn <span className="text-secondary-fixed">₹500</span> per friend.
            </h1>
            
            <p className="text-primary-fixed-dim text-sm lg:text-base max-w-md leading-relaxed">
              Invite your friends to Nainix. When they sign up and complete their first purchase of ₹1,000 or more, you both get ₹500 credited to your wallets instantly.
            </p>

            {/* Referral Code Card */}
            <div className="bg-surface dark:bg-surface-container-high p-5 rounded-2xl shadow-xl border border-outline-variant/30 max-w-sm text-on-surface">
              <p className="font-label-mono text-[10px] text-outline font-bold mb-2 uppercase tracking-wider">Your Unique Code</p>
              
              <div className="flex items-center justify-between bg-surface-container rounded-xl p-3.5 border border-outline-variant/40">
                <span className="font-mono text-lg lg:text-xl font-bold text-primary tracking-widest uppercase">
                  NAINIX500X
                </span>
                
                <button 
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors font-button-text font-bold text-xs cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-600">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-4 h-4" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Floating graphic (Desktop) */}
          <div className="hidden md:flex justify-center items-center relative">
            <div className="relative w-64 h-64 bg-gradient-to-tr from-secondary to-primary-container rounded-full flex items-center justify-center shadow-lg animate-pulse duration-4000">
              <Award className="w-28 h-28 text-white" />
            </div>
            
            <div className="absolute -top-4 -right-4 bg-white dark:bg-surface-container-high p-4 rounded-xl shadow-xl border border-outline-variant/30 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">Total Earned</p>
                <p className="font-bold text-primary dark:text-primary-fixed text-lg">₹2,500.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Sharing bar */}
      <section className="mt-stack-lg grid grid-cols-2 md:grid-cols-4 gap-4">
        <a 
          href="https://api.whatsapp.com/send?text=Hey! Join Nainix using my code NAINIX500X and get ₹500 cashback on your first purchase!" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 p-4 bg-surface border border-outline-variant/40 rounded-2xl hover:bg-surface-container-low transition-all hover:scale-[1.01] active:scale-95 group shadow-xs cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 text-emerald-600" />
          <span className="font-button-text font-bold text-xs text-on-surface-variant group-hover:text-primary">WhatsApp</span>
        </a>
        <a 
          href="mailto:?subject=Earn cashback with Nainix&body=Hey! Sign up for Nainix using code NAINIX500X to earn cashback rewards on your online shopping." 
          className="flex items-center justify-center gap-3 p-4 bg-surface border border-outline-variant/40 rounded-2xl hover:bg-surface-container-low transition-all hover:scale-[1.01] active:scale-95 group shadow-xs cursor-pointer"
        >
          <Mail className="w-5 h-5 text-blue-500" />
          <span className="font-button-text font-bold text-xs text-on-surface-variant group-hover:text-primary">Email Invite</span>
        </a>
        <a 
          href="https://twitter.com/intent/tweet?text=Start earning real cashback on Amazon and fashion stores via Nainix! Use my code NAINIX500X to get ₹500 on signup."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 p-4 bg-surface border border-outline-variant/40 rounded-2xl hover:bg-surface-container-low transition-all hover:scale-[1.01] active:scale-95 group shadow-xs cursor-pointer"
        >
          <Share2 className="w-5 h-5 text-sky-400" />
          <span className="font-button-text font-bold text-xs text-on-surface-variant group-hover:text-primary">Share on X</span>
        </a>
        <a 
          href="https://threads.net" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 p-4 bg-surface border border-outline-variant/40 rounded-2xl hover:bg-surface-container-low transition-all hover:scale-[1.01] active:scale-95 group shadow-xs cursor-pointer"
        >
          <Send className="w-5 h-5 text-indigo-700" />
          <span className="font-button-text font-bold text-xs text-on-surface-variant group-hover:text-primary">Threads</span>
        </a>
      </section>

      {/* How it Works Step Bento Grid */}
      <section className="mt-stack-lg space-y-stack-md">
        <h2 className="font-headline-md text-2xl font-bold text-primary text-center">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="p-6 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl flex flex-col items-center text-center shadow-xs">
            <div className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-6 shadow-sm">
              <Share2 className="w-6 h-6" />
            </div>
            <h3 className="font-headline-md text-base font-bold text-on-surface mb-2">1. Invite Friends</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs font-medium">
              Share your referral link or code with your network via any social platform.
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl flex flex-col items-center text-center shadow-xs">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary mb-6 shadow-sm">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="font-headline-md text-base font-bold text-on-surface mb-2">2. They Shop</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs font-medium">
              Your friend signs up and completes their first transaction of over ₹1,000.
            </p>
          </div>

          <div className="p-6 bg-surface-container-lowest border border-outline-variant/40 rounded-2xl flex flex-col items-center text-center shadow-xs">
            <div className="w-14 h-14 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary mb-6 shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-headline-md text-base font-bold text-on-surface mb-2">3. Get Rewarded</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs font-medium">
              ₹500 is credited to your wallet instantly after their successful purchase.
            </p>
          </div>
        </div>
      </section>

      {/* Referrals list */}
      <section className="mt-stack-lg bg-surface border border-outline-variant/40 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-outline-variant/40 bg-surface-container flex justify-between items-center">
          <h2 className="font-headline-md text-lg text-primary font-bold">Your Referrals</h2>
          <button className="text-secondary hover:text-secondary-container font-button-text font-bold text-xs flex items-center gap-1 hover:underline cursor-pointer">
            View All 
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low font-label-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-bold border-b border-outline-variant/30">
              <tr>
                <th className="px-6 py-4">Friend</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Reward</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {referralData.map(ref => (
                <tr key={ref.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-variant/80 border border-outline-variant/30 flex items-center justify-center font-bold text-xs text-primary">
                        {ref.initials}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface">{ref.name}</p>
                        <p className="text-[10px] text-on-surface-variant">{ref.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant">{ref.joinedDate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${ref.statusColor}`}>
                      {ref.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-xs font-bold text-primary font-mono">{ref.reward}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Direct Email Invite Card */}
      <section className="mt-stack-lg bg-surface-container-lowest border border-outline-variant/40 rounded-2xl p-6 shadow-sm max-w-lg mx-auto">
        <h3 className="text-sm font-bold text-primary flex items-center gap-2 mb-2">
          <Send className="w-4 h-4 text-secondary" />
          Send a Direct Email Invitation
        </h3>
        
        {emailStatus ? (
          <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold text-center">
            {emailStatus} Invitation sent successfully!
          </div>
        ) : (
          <form onSubmit={handleSendEmail} className="flex gap-2">
            <input 
              type="email"
              required
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="friend@email.com"
              className="flex-grow text-xs rounded-xl border border-outline-variant/80 p-2.5 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-surface bg-surface-container-low"
            />
            <button 
              type="submit"
              className="bg-primary text-on-primary font-bold text-xs py-2 px-5 rounded-xl cursor-pointer hover:bg-primary-container active:scale-95 shadow-sm transition-all"
            >
              Send Invite
            </button>
          </form>
        )}
      </section>

    </main>
  );
}
