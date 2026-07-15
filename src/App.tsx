import React, { useState, useEffect } from 'react';
import { Heart, Target, LogOut, Code2, Cpu, MapPin, ChevronRight, Phone, Star, Lock } from 'lucide-react';
import CampaignsList from './components/CampaignsList';
import CreateCampaign from './components/CreateCampaign';
import CampaignDetails from './components/CampaignDetails';
import Auth from './components/Auth';
import { Campaign } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'create' | 'auth'>('home');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [user, setUser] = useState<any | null>(null);

  const handleSignOut = async () => {
    setUser(null);
    if (activeTab === 'create') setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-emerald-200 selection:text-emerald-900 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => { setActiveTab('home'); setSelectedCampaign(null); }}
          >
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Heart className="text-white" size={24} fill="white" />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-tight text-slate-900">GUCSU</h1>
              <p className="text-xs text-slate-500 font-medium">ত্রাণ ও সহায়তা তহবিল</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button 
              onClick={() => { setActiveTab('home'); setSelectedCampaign(null); }}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'home' && !selectedCampaign ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ক্যাম্পেইন সমূহ
            </button>
            <button 
              onClick={() => {
                setSelectedCampaign(null);
                setActiveTab(user ? 'create' : 'auth');
              }}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'create' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
              }`}
            >
              <Target size={16} /> নতুন ক্যাম্পেইন
            </button>
            
            {user ? (
              <button 
                onClick={handleSignOut}
                className="px-4 py-2 rounded-full font-medium text-sm transition-colors bg-red-50 text-red-600 hover:bg-red-100 whitespace-nowrap flex items-center gap-2"
              >
                <LogOut size={16} /> লগআউট
              </button>
            ) : (
              <button 
                onClick={() => setActiveTab('auth')}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'auth' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Lock size={16} className="sm:hidden" /> <span className="hidden sm:inline">লগইন</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="w-full flex-1">
        {selectedCampaign ? (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <CampaignDetails 
              campaign={selectedCampaign} 
              user={user} 
              onBack={() => setSelectedCampaign(null)} 
            />
          </div>
        ) : activeTab === 'home' ? (
          <>
            {/* Hero Section */}
            <header 
              className="text-white relative overflow-hidden bg-slate-900 mb-8"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-emerald-950/70 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent opacity-20"></div>

              <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 relative z-10">
                <div className="max-w-3xl">
                  <span className="inline-block py-1 px-3 rounded-full bg-emerald-800/80 backdrop-blur-sm text-emerald-100 text-sm font-semibold mb-4 border border-emerald-500/30">
                    জরুরি মানবিক সহায়তা
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight drop-shadow-lg">
                    বন্যা ও দুর্যোগ মোকাবিলায় মানবতার হাত বাড়িয়ে দিন
                  </h2>
                  <p className="text-lg sm:text-xl text-emerald-50 mb-8 max-w-2xl leading-relaxed drop-shadow-md">
                    বৈরী আবহাওয়া ও আকস্মিক বন্যায় বিপর্যস্ত অসংখ্য পরিবার। আসুন, গণ বিশ্ববিদ্যালয় কেন্দ্রীয় ছাত্র সংসদ (GUCSU)-এর এই তহবিলে আপনার সাধ্যমতো অনুদান দিয়ে অসহায় মানুষের পাশে দাঁড়াই।
                  </p>
                </div>
              </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column (Main Content) */}
                <div className="lg:col-span-2">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-1">চলমান ক্যাম্পেইন সমূহ</h2>
                      <p className="text-slate-500">আপনার পছন্দের ক্যাম্পেইনে অনুদান দিয়ে সহায়তা করুন।</p>
                    </div>
                  </div>
                  <CampaignsList onSelectCampaign={setSelectedCampaign} />
                </div>

                {/* Right Column (Sidebar) */}
                <div className="space-y-6">
                  
                  {/* Direct Collection Booth */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <MapPin size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">সরাসরি সংগ্রহ বুথ</h3>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm">ক্যাম্পাসে উপস্থিত থেকে সরাসরি অনুদান বা ত্রাণসামগ্রী জমা দিতে পারেন আমাদের নির্ধারিত বুথে।</p>
                    
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <ChevronRight size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">স্থান: বাদামতলা, গণ বিশ্ববিদ্যালয় ক্যাম্পাস</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">সময়: সকাল ১০:০০ টা - বিকাল ৪:০০ টা</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-sm">গ্রহণযোগ্য সামগ্রী: নগদ অর্থ, শুকনো খাবার, বিশুদ্ধ পানি, স্যালাইন ও ওষুধ।</span>
                      </li>
                    </ul>
                  </div>

                  {/* Sponsor Info */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-4">
                      <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                        <Star size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">পৃষ্ঠপোষকতায়</h3>
                    </div>
                    <div className="text-slate-700 text-sm leading-relaxed">
                      এই প্লাটফর্মের স্পনসর, অর্থায়নে এবং পরিকল্পনায় ইঞ্জিনিয়ারিং (Engineering) করেছেন:
                      <div className="mt-3 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 shadow-sm">
                        <span className="font-bold text-indigo-900 block text-lg mb-1">জনাব মোঃ রাজিব হাসান</span>
                        <span className="text-xs text-indigo-700 font-medium bg-indigo-100 px-2 py-1 rounded-full inline-block">বিশিষ্ট ব্যবসায়ী এবং সমাজ সেবক</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </>
        ) : activeTab === 'create' ? (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <CreateCampaign 
              user={user} 
              onSuccess={() => setActiveTab('home')} 
            />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <Auth onSuccess={(userObj) => {
              setUser(userObj);
              setActiveTab('home');
            }} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <Heart className="mx-auto mb-4 text-emerald-500" size={32} />
          <h2 className="text-white text-lg font-bold mb-2">গণ বিশ্ববিদ্যালয় কেন্দ্রীয় ছাত্র সংসদ (GUCSU)</h2>
          <p className="text-sm mb-8">মানুষ মানুষের জন্য, দুর্যোগে মানবতার হাতই হোক সবচেয়ে বড় আশ্রয়।</p>
          
          <div className="text-xs border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} GUCSU Relief Fund. সর্বস্বত্ব সংরক্ষিত।
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-end gap-6 mt-6 md:mt-0">
              {/* TechyPark Technologies Logo */}
              <a href="https://techypark.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 group">
                <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700 group-hover:border-emerald-500/50 group-hover:bg-slate-800 transition-all shadow-sm">
                  <Code2 size={18} className="text-emerald-400 group-hover:text-emerald-300" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 leading-none font-medium">Proudly Powered By</p>
                  <p className="text-emerald-400 font-bold font-sans text-sm leading-none group-hover:text-emerald-300 transition-colors">TechyPark Technologies</p>
                </div>
              </a>

              <div className="hidden md:block w-px h-8 bg-slate-800"></div>

              {/* Mosiur AI Logo */}
              <div className="flex items-center gap-2.5 group cursor-default">
                <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700 group-hover:border-blue-500/50 group-hover:bg-slate-800 transition-all shadow-sm">
                  <Cpu size={18} className="text-blue-400 group-hover:text-blue-300" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 leading-none font-medium">Hosted On</p>
                  <p className="text-slate-200 font-bold font-sans text-sm leading-none group-hover:text-white transition-colors">
                    Mosiur AI Engine <span className="font-medium text-slate-500 text-xs ml-0.5">v20.0.1</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
