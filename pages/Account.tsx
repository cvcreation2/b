
import React from 'react';
import { User } from '../types';
import { BadgeCheck, CreditCard, PieChart, ShieldCheck } from 'lucide-react';

interface AccountProps {
    user: User;
}

const Account: React.FC<AccountProps> = ({ user }) => {
  return (
    <div className="max-w-5xl mx-auto py-8 px-6 animate-fade-in">
        
        {/* Profile Header Card */}
        <div className="bg-binance-card border border-binance-line rounded-lg p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
                 <div className="w-20 h-20 bg-binance-primary rounded-full flex items-center justify-center text-3xl font-bold text-black">
                     {user.username.charAt(0)}
                 </div>
                 <div>
                     <h1 className="text-2xl font-bold text-white mb-2">{user.username}</h1>
                     <div className="flex items-center gap-3">
                         <span className="text-binance-textSub text-sm">User ID: 956263808</span>
                         <span className="bg-binance-line/50 text-white text-xs px-2 py-0.5 rounded border border-binance-line">Regular User</span>
                         <span className="text-binance-green text-xs flex items-center gap-1"><BadgeCheck size={14}/> Verified</span>
                     </div>
                 </div>
            </div>
            <div className="flex gap-4">
                 <div className="text-center px-6 border-r border-binance-line last:border-0">
                     <div className="text-2xl font-bold text-white">VIP 0</div>
                     <div className="text-xs text-binance-textSub">Current Level</div>
                 </div>
                 <div className="text-center px-6">
                     <div className="text-2xl font-bold text-white">0.0750%</div>
                     <div className="text-xs text-binance-textSub">Maker/Taker Fee</div>
                 </div>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
             {/* Verification Status */}
             <div className="bg-binance-card border border-binance-line rounded-lg p-6">
                 <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                         <div className="p-2 bg-binance-green/10 rounded"><ShieldCheck size={24} className="text-binance-green"/></div>
                         <h3 className="text-lg font-bold text-white">Identity Verification</h3>
                     </div>
                     <span className="text-binance-green text-sm font-medium">Verified</span>
                 </div>
                 <p className="text-binance-textSub text-sm mb-6">
                     You have completed Intermediate verification. You can enjoy higher limits and more features.
                 </p>
                 <div className="space-y-3">
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">Fiat Deposit & Withdrawal</span>
                         <span className="text-white">$50K / Daily</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">P2P Transaction</span>
                         <span className="text-white">Unlimited</span>
                     </div>
                     <div className="flex justify-between text-sm">
                         <span className="text-binance-textSub">Crypto Withdrawal</span>
                         <span className="text-white">8M BUSD / Daily</span>
                     </div>
                 </div>
             </div>

             {/* Payment Methods */}
             <div className="bg-binance-card border border-binance-line rounded-lg p-6">
                 <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                         <div className="p-2 bg-binance-primary/10 rounded"><CreditCard size={24} className="text-binance-primary"/></div>
                         <h3 className="text-lg font-bold text-white">Payment Methods</h3>
                     </div>
                     <button className="text-binance-primary text-sm font-medium hover:underline">Manage</button>
                 </div>
                 <p className="text-binance-textSub text-sm mb-6">
                     Manage your payment methods for P2P trading and buying crypto.
                 </p>
                 <div className="space-y-4">
                     <div className="flex items-center justify-between p-3 bg-binance-bg rounded border border-binance-line">
                         <div className="flex items-center gap-3">
                             <div className="font-bold text-white">P2P</div>
                             <span className="text-xs text-binance-textSub">Added 2 methods</span>
                         </div>
                         <span className="text-binance-textSub text-xs">Bank Transfer, Revolut</span>
                     </div>
                     <button className="w-full py-2 bg-binance-line text-white text-sm rounded hover:bg-binance-line/80 transition-colors">
                         + Add Payment Method
                     </button>
                 </div>
             </div>
        </div>
    </div>
  );
};

export default Account;
