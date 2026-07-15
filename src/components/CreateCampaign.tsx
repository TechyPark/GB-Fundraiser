import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Campaign } from '../types';
import { Target, AlignLeft, Calendar, Image as ImageIcon, Video, Phone, CreditCard, Save } from 'lucide-react';

interface Props {
  user: any;
  onSuccess: () => void;
}

export default function CreateCampaign({ user, onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goalAmount: '',
    deadline: '',
    imageUrl: '',
    videoUrl: '',
    contactName: '',
    contactPhone: '',
    bkash: '',
    nagad: '',
    bankAccount: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    setError('');

    try {
      const newCampaign: Omit<Campaign, 'id'> = {
        creatorId: user.uid,
        title: formData.title,
        description: formData.description,
        goalAmount: Number(formData.goalAmount),
        raisedAmount: 0,
        donorCount: 0,
        deadline: formData.deadline,
        imageUrl: formData.imageUrl,
        videoUrl: formData.videoUrl,
        contactInfo: {
          name: formData.contactName,
          phone: formData.contactPhone
        },
        paymentInfo: {
          bkash: formData.bkash,
          nagad: formData.nagad,
          bankAccount: formData.bankAccount
        },
        createdAt: new Date().toISOString(),
        status: 'active'
      };

      await addDoc(collection(db, 'campaigns'), newCampaign);
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-300">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Target className="text-emerald-500" />
        নতুন ক্যাম্পেইন তৈরি করুন
      </h2>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-700 border-b pb-2">প্রাথমিক তথ্য</h3>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ক্যাম্পেইনের নাম</label>
            <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="যেমন: বন্যা দুর্গতদের জন্য সাহায্য" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">বিস্তারিত বিবরণ</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="ক্যাম্পেইনের উদ্দেশ্য ও বিস্তারিত লিখুন..."></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">লক্ষ্যমাত্রা (৳)</label>
              <input required type="number" name="goalAmount" value={formData.goalAmount} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="500000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">শেষ সময়</label>
              <input required type="text" name="deadline" value={formData.deadline} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="যেমন: ৩০ আগস্ট, ২০২৬" />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-slate-700 border-b pb-2">মিডিয়া (ঐচ্ছিক)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ছবির লিংক (URL)</label>
              <div className="relative">
                <ImageIcon className="absolute left-3 top-3 text-slate-400" size={18} />
                <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="https://..." />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ভিডিও লিংক (URL)</label>
              <div className="relative">
                <Video className="absolute left-3 top-3 text-slate-400" size={18} />
                <input type="url" name="videoUrl" value={formData.videoUrl} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="https://youtube.com/..." />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h3 className="text-lg font-semibold text-slate-700 border-b pb-2">যোগাযোগ ও পেমেন্ট</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">যোগাযোগের নাম</label>
              <input type="text" name="contactName" value={formData.contactName} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="আপনার নাম" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ফোন নম্বর</label>
              <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="01XXX-XXXXXX" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">বিকাশ নম্বর (Personal)</label>
              <input type="text" name="bkash" value={formData.bkash} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none transition-all" placeholder="017XX-XXXXXX" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">নগদ নম্বর (Personal)</label>
              <input type="text" name="nagad" value={formData.nagad} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all" placeholder="018XX-XXXXXX" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">ব্যাংক অ্যাকাউন্ট (একাধিক হলে প্রতি লাইনে একটি করে লিখুন)</label>
              <textarea name="bankAccount" value={formData.bankAccount} onChange={handleChange} rows={3} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Bank Name, Acc Number, Branch"></textarea>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <Save size={20} /> ক্যাম্পেইন তৈরি করুন
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
