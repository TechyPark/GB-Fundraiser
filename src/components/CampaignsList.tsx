import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Campaign } from '../types';
import { Target, Users, Calendar, ArrowRight } from 'lucide-react';

interface Props {
  onSelectCampaign: (campaign: Campaign) => void;
}

export default function CampaignsList({ onSelectCampaign }: Props) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'campaigns'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Campaign));
      setCampaigns(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-20 text-slate-500">
        <Target size={48} className="mx-auto text-slate-300 mb-4" />
        <h3 className="text-xl font-medium text-slate-700">কোনো ক্যাম্পেইন পাওয়া যায়নি</h3>
        <p className="mt-2">নতুন ক্যাম্পেইন তৈরি করে অনুদান সংগ্রহ শুরু করুন।</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
      {campaigns.map(campaign => {
        const progress = Math.min(((campaign.raisedAmount || 0) / campaign.goalAmount) * 100, 100) || 0;
        
        return (
          <div key={campaign.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
            {campaign.imageUrl ? (
              <img src={campaign.imageUrl} alt={campaign.title} className="w-full h-48 object-cover" />
            ) : (
              <div className="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                <Target size={40} />
              </div>
            )}
            
            <div className="p-5 flex-1 flex flex-col">
              <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full w-fit mb-3 border border-emerald-100">
                {campaign.status === 'active' ? 'চলমান' : 'সম্পন্ন'}
              </span>
              
              <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">{campaign.title}</h3>
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{campaign.description}</p>
              
              <div className="mt-auto">
                <div className="flex justify-between text-sm mb-1.5 font-medium">
                  <span className="text-emerald-600">৳ {campaign.raisedAmount?.toLocaleString('en-IN') || 0}</span>
                  <span className="text-slate-500">লক্ষ্য: ৳ {campaign.goalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-slate-500 mb-5">
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{campaign.donorCount || 0} দাতা</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{campaign.deadline}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => onSelectCampaign(campaign)}
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-800 font-medium rounded-lg transition-colors border border-slate-200 flex items-center justify-center gap-2 group-hover:border-emerald-200 group-hover:text-emerald-700"
                >
                  বিস্তারিত দেখুন <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
