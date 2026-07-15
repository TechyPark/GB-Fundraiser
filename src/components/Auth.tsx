import React, { useState } from 'react';
import { Lock, Fingerprint } from 'lucide-react';

interface Props {
  onSuccess: (user: any) => void;
}

export default function Auth({ onSuccess }: Props) {
  const [mosiurId, setMosiurId] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (mosiurId.endsWith('@mosiur.com') || pin === '466226') {
      onSuccess({ uid: 'admin_user', email: mosiurId || 'admin@mosiur.com' });
    } else {
      setError('ভুল Mosiur ID অথবা পিন!');
    }
  };

  const handleBiometric = () => {
    if (mosiurId.endsWith('@mosiur.com') || pin === '466226') {
      onSuccess({ uid: 'admin_user', email: mosiurId || 'admin@mosiur.com' });
    } else {
      setError('লগইন তথ্য দিন!');
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 mt-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="text-center mb-8">
        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600 shadow-inner">
          <Lock size={28} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">মডারেটর প্যানেল</h3>
        <p className="text-slate-500 mt-2 text-sm">Mosiur ID অথবা পাসকোড দিয়ে প্রবেশ করুন</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
        
        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200 text-center font-medium animate-in fade-in slide-in-from-top-1">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Mosiur ID (ঐচ্ছিক)</label>
          <input 
            type="email" 
            placeholder="yourname@mosiur.com" 
            value={mosiurId}
            onChange={(e) => setMosiurId(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">পাসকোড</label>
          <input 
            type="password" 
            placeholder="••••••" 
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-center tracking-[0.5em] font-mono text-lg"
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm mt-2"
        >
          <Lock size={18} /> লগইন করুন
        </button>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink-0 mx-4 text-slate-400 text-sm font-medium">অথবা</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <button 
          type="button"
          onClick={handleBiometric}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <Fingerprint size={18} /> বায়োমেট্রিক (Biometric) লগইন
        </button>
      </form>
    </div>
  );
}
