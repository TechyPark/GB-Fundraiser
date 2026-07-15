import React, { useState } from 'react';
import { Campaign } from '../types';
import { 
  Users, Calendar, Copy, CheckCircle2, 
  MapPin, Phone, CreditCard, ChevronRight,
  Facebook, Code2, Cpu, Info, Target, ArrowLeft, Video, PenSquare, Lock
} from 'lucide-react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface Props {
  campaign: Campaign;
  user: any;
  onBack: () => void;
}

export default function CampaignDetails({ campaign, user, onBack }: Props) {
  const [activeTab, setActiveTab] = useState('donate');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Edit mode states
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(campaign);
  const [saving, setSaving] = useState(false);

  const isCreator = user?.uid === campaign.creatorId;

  const progressPercentage = Math.min(((campaign.raisedAmount || 0) / campaign.goalAmount) * 100, 100) || 0;

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = (text: string) => {
    if (!text) return;
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast("কপি করা হয়েছে!");
    } catch (err) {
      showToast("কপি করা যায়নি।");
    }
    document.body.removeChild(textArea);
  };

  const handleUpdate = async () => {
    if (!campaign.id) return;
    setSaving(true);
    try {
      const docRef = doc(db, 'campaigns', campaign.id);
      await updateDoc(docRef, { ...editData });
      setIsEditing(false);
      showToast('সফলভাবে আপডেট করা হয়েছে!');
    } catch (err: any) {
      showToast('আপডেট ব্যর্থ হয়েছে: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!campaign.id) return;
    if (!window.confirm('আপনি কি নিশ্চিত যে এই ক্যাম্পেইনটি ডিলিট করতে চান?')) return;
    try {
      const docRef = doc(db, 'campaigns', campaign.id);
      await deleteDoc(docRef);
      onBack();
    } catch (err: any) {
      showToast('ডিলিট ব্যর্থ হয়েছে: ' + err.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const handleNestedChange = (field: string, key: string, value: string) => {
    setEditData(prev => ({
      ...prev,
      [field]: {
        ...(prev as any)[field],
        [key]: value
      }
    }));
  };

  return (
    <div className="animate-in fade-in duration-300">
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={20} className="text-emerald-400" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      <button onClick={onBack} className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
        <ArrowLeft size={18} /> সমস্ত ক্যাম্পেইনে ফিরে যান
      </button>

      {/* Hero Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        {campaign.imageUrl && (
          <div className="w-full h-64 md:h-96 relative">
            <img src={campaign.imageUrl} alt={campaign.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-block px-3 py-1 bg-emerald-500/80 backdrop-blur-sm text-xs font-semibold rounded-full mb-3">
                {campaign.status === 'active' ? 'চলমান' : 'সম্পন্ন'}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-md">{campaign.title}</h2>
            </div>
          </div>
        )}
        {!campaign.imageUrl && (
          <div className="p-6 md:p-8 bg-slate-900 text-white rounded-t-2xl">
            <span className="inline-block px-3 py-1 bg-emerald-500/80 text-xs font-semibold rounded-full mb-3">
              {campaign.status === 'active' ? 'চলমান' : 'সম্পন্ন'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{campaign.title}</h2>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Progress Stats Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 border border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 gap-4">
              <div>
                <p className="text-slate-500 font-medium mb-1">এ পর্যন্ত সংগ্রহ হয়েছে</p>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900">
                  ৳ {campaign.raisedAmount?.toLocaleString('en-IN') || 0}
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-slate-500 font-medium mb-1">লক্ষ্যমাত্রা</p>
                <h3 className="text-xl font-bold text-slate-700">
                  ৳ {campaign.goalAmount.toLocaleString('en-IN')}
                </h3>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-4 mb-6 overflow-hidden">
              <div 
                className="bg-emerald-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">মোট দাতা</p>
                  <p className="font-bold text-slate-800">{campaign.donorCount || 0} জন</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">শেষ সময়</p>
                  <p className="font-bold text-slate-800">{campaign.deadline}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('donate')}
              className={`flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap flex justify-center items-center gap-2 ${
                activeTab === 'donate' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard size={18} /> অনুদান মাধ্যম
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap flex justify-center items-center gap-2 ${
                activeTab === 'details' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Info size={18} /> বিস্তারিত তথ্য
            </button>
            {isCreator && (
              <button
                onClick={() => setActiveTab('edit')}
                className={`flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap flex justify-center items-center gap-2 ${
                  activeTab === 'edit' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <PenSquare size={18} /> ম্যানেজ করুন
              </button>
            )}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            
            {/* Donate Tab */}
            {activeTab === 'donate' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">অনুদান পাঠানোর মাধ্যমসমূহ</h3>
                <p className="text-slate-600 mb-8">নিচের যেকোনো মাধ্যমে আপনি আপনার অনুদান পাঠাতে পারেন।</p>
                
                <div className="space-y-4">
                  {campaign.paymentInfo?.bkash && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 border border-pink-200 bg-pink-50 rounded-xl gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-pink-600 font-bold text-xl border border-pink-100">b</div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">বিকাশ (Personal)</h4>
                          <p className="text-slate-600 text-lg font-mono">{campaign.paymentInfo.bkash}</p>
                        </div>
                      </div>
                      <button onClick={() => handleCopy(campaign.paymentInfo!.bkash!)} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-white text-pink-600 border border-pink-200 hover:bg-pink-100 rounded-lg font-medium transition-colors">
                        <Copy size={16} /> কপি করুন
                      </button>
                    </div>
                  )}

                  {campaign.paymentInfo?.nagad && (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 border border-orange-200 bg-orange-50 rounded-xl gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-orange-600 font-bold text-xl border border-orange-100">ন</div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">নগদ (Personal)</h4>
                          <p className="text-slate-600 text-lg font-mono">{campaign.paymentInfo.nagad}</p>
                        </div>
                      </div>
                      <button onClick={() => handleCopy(campaign.paymentInfo!.nagad!)} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-white text-orange-600 border border-orange-200 hover:bg-orange-100 rounded-lg font-medium transition-colors">
                        <Copy size={16} /> কপি করুন
                      </button>
                    </div>
                  )}

                  {campaign.paymentInfo?.bankAccount && (
                    <div className="p-5 border border-slate-200 bg-slate-50 rounded-xl mt-6">
                      <div className="flex items-center gap-3 mb-4">
                        <CreditCard className="text-slate-600" />
                        <h4 className="font-bold text-slate-800 text-lg">ব্যাংক অ্যাকাউন্ট</h4>
                      </div>
                      <div className="space-y-3">
                        {campaign.paymentInfo.bankAccount.split('\n').map((account, idx) => {
                          if (!account.trim()) return null;
                          return (
                            <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 last:border-0 last:pb-0 gap-3">
                              <span className="text-slate-700 font-mono text-sm break-words flex-1 whitespace-pre-wrap">{account.trim()}</span>
                              <button onClick={() => handleCopy(account.trim())} className="text-emerald-600 self-start sm:self-center px-3 py-1.5 hover:bg-emerald-100 rounded flex items-center gap-1.5 transition-colors text-sm font-medium border border-emerald-200">
                                <Copy size={14} /> কপি করুন
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {!campaign.paymentInfo?.bkash && !campaign.paymentInfo?.nagad && !campaign.paymentInfo?.bankAccount && (
                    <div className="p-6 text-center text-slate-500 border border-dashed rounded-xl border-slate-300">
                      পেমেন্ট মাধ্যম যোগ করা হয়নি।
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Details Tab */}
            {activeTab === 'details' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 prose prose-slate max-w-none text-slate-600">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">বিস্তারিত তথ্য</h3>
                <div className="whitespace-pre-wrap leading-relaxed mb-6">{campaign.description}</div>
                
                {campaign.videoUrl && (
                  <div className="mt-8">
                    <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Video size={20} /> ভিডিও বার্তা</h4>
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                      <iframe 
                        className="w-full h-full"
                        src={campaign.videoUrl.replace("watch?v=", "embed/")} 
                        title="Campaign Video"
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen>
                      </iframe>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Edit/Manage Tab */}
            {activeTab === 'edit' && isCreator && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-2">ম্যানেজ করুন</h3>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">মোট সংগ্রহ (৳)</label>
                    <input type="number" name="raisedAmount" value={editData.raisedAmount} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">মোট দাতা (জন)</label>
                    <input type="number" name="donorCount" value={editData.donorCount} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">লক্ষ্যমাত্রা (৳)</label>
                    <input type="number" name="goalAmount" value={editData.goalAmount} onChange={handleChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">স্ট্যাটাস</label>
                    <select name="status" value={editData.status} onChange={(e) => setEditData(p => ({...p, status: e.target.value as any}))} className="w-full px-4 py-2 border border-slate-300 rounded-lg">
                      <option value="active">চলমান</option>
                      <option value="completed">সম্পন্ন</option>
                      <option value="cancelled">বাতিল</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">বিস্তারিত বিবরণ</label>
                    <textarea name="description" value={editData.description} onChange={handleChange} rows={5} className="w-full px-4 py-2 border border-slate-300 rounded-lg"></textarea>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="font-semibold text-slate-700 mb-3">যোগাযোগ ও পেমেন্ট আপডেট</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">যোগাযোগের নাম</label>
                        <input type="text" value={editData.contactInfo?.name || ''} onChange={(e) => handleNestedChange('contactInfo', 'name', e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">ফোন নম্বর</label>
                        <input type="text" value={editData.contactInfo?.phone || ''} onChange={(e) => handleNestedChange('contactInfo', 'phone', e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">বিকাশ</label>
                        <input type="text" value={editData.paymentInfo?.bkash || ''} onChange={(e) => handleNestedChange('paymentInfo', 'bkash', e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">নগদ</label>
                        <input type="text" value={editData.paymentInfo?.nagad || ''} onChange={(e) => handleNestedChange('paymentInfo', 'nagad', e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg" />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">ব্যাংক অ্যাকাউন্ট (একাধিক হলে প্রতি লাইনে একটি করে লিখুন)</label>
                        <textarea value={editData.paymentInfo?.bankAccount || ''} onChange={(e) => handleNestedChange('paymentInfo', 'bankAccount', e.target.value)} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg"></textarea>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-6 mt-4 border-t border-slate-200">
                    <button 
                      onClick={handleUpdate}
                      disabled={saving}
                      className="flex-1 bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-70 flex justify-center items-center gap-2"
                    >
                      {saving ? 'সংরক্ষণ হচ্ছে...' : <><CheckCircle2 size={18} /> সংরক্ষণ করুন</>}
                    </button>
                    <button 
                      onClick={handleDelete}
                      className="px-6 bg-red-50 text-red-600 border border-red-200 py-2.5 rounded-lg font-medium hover:bg-red-100"
                    >
                      ডিলিট করুন
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="space-y-6">
          
          {/* Bank Accounts (Sidebar) */}
          {campaign.paymentInfo?.bankAccount && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                  <CreditCard size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">ব্যাংক অ্যাকাউন্ট</h3>
              </div>
              <div className="space-y-4">
                {campaign.paymentInfo.bankAccount.split('\n').map((account, idx) => {
                  if (!account.trim()) return null;
                  return (
                    <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <p className="text-slate-700 font-mono text-sm whitespace-pre-wrap mb-3">{account.trim()}</p>
                      <button 
                        onClick={() => handleCopy(account.trim())} 
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white text-emerald-600 border border-emerald-200 hover:bg-emerald-50 rounded-md transition-colors text-sm font-medium shadow-sm"
                      >
                        <Copy size={16} /> অ্যাকাউন্ট ডিটেইলস কপি করুন
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Contact Info */}
          {(campaign.contactInfo?.name || campaign.contactInfo?.phone) && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
                <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">যোগাযোগ</h3>
              </div>
              <p className="text-slate-600 mb-4 text-sm">যেকোনো প্রশ্ন বা পরামর্শের জন্য যোগাযোগ করুন:</p>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-bold text-slate-800">{campaign.contactInfo.name}</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{campaign.contactInfo.phone}</p>
                </div>
                <button onClick={() => handleCopy(campaign.contactInfo!.phone)} className="text-slate-500 hover:text-emerald-600 p-2 bg-white rounded-md shadow-sm border border-slate-200 transition-colors">
                  <Copy size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Sponsor Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                <Info size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">প্ল্যাটফর্ম সম্পর্কে</h3>
            </div>
            <div className="text-slate-700 text-sm leading-relaxed">
              এই ফান্ডরেইজিং প্ল্যাটফর্মটি গণ বিশ্ববিদ্যালয়ের যেকোনো ক্যাম্পেইনের জন্য উন্মুক্ত।
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
