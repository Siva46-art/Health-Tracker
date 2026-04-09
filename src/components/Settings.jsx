import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabaseClient';
import { 
  User, 
  Bell, 
  Globe, 
  Shield, 
  MapPin, 
  Mail, 
  Fingerprint,
  Save,
  Moon,
  Sun
} from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = ({ user }) => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    outbreaks: true
  });

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const sections = [
    { id: 'profile', icon: <User />, label: 'Profile' },
    { id: 'notifications', icon: <Bell />, label: 'Notifications' },
    { id: 'regional', icon: <MapPin />, label: 'Regional' },
    { id: 'appearance', icon: <Globe />, label: 'Preferences' },
    { id: 'security', icon: <Shield />, label: 'Security' }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-4 h-[calc(100vh-250px)]">
      {/* Sidebar Tabs */}
      <div className="w-full lg:w-64 space-y-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveTab(section.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${
              activeTab === section.id 
                ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30 font-bold' 
                : 'text-slate-400 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            {React.cloneElement(section.icon, { size: 20 })}
            <span>{section.label}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 glass-morphism rounded-3xl p-8 overflow-y-auto border border-slate-800/50">
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Public Profile</h3>
              <p className="text-slate-400 text-sm">Manage how you appear on the platform.</p>
            </div>

            <div className="flex items-center gap-6 pb-8 border-b border-slate-800">
              <div className="relative group">
                <div className="w-24 h-24 rounded-3xl bg-primary-600 flex items-center justify-center text-4xl font-bold text-white shadow-xl shadow-primary-600/20">
                  {user?.email?.[0].toUpperCase()}
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity flex items-center justify-center cursor-pointer">
                  <span className="text-xs font-bold text-white uppercase">Change</span>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-bold text-lg">{user?.email?.split('@')[0]}</h4>
                <p className="text-slate-500 text-sm">Health Inspector • ID: SURV-2024-089</p>
                <span className="inline-block px-2 py-1 bg-green-500/10 text-green-500 text-[10px] rounded-full font-bold uppercase tracking-wider">Verified Account</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                <input type="text" defaultValue={user?.email?.split('@')[0]} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary-500 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                <input type="email" defaultValue={user?.email} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary-500 text-white" />
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'notifications' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Notification Settings</h3>
              <p className="text-slate-400 text-sm">Choose what data you want to be alerted about.</p>
            </div>

            <div className="space-y-4 pt-4">
              <ToggleRow 
                label="Email Alerts" 
                desc="Receive weekly health summaries and outbreak reports." 
                active={notifications.email}
                onClick={() => setNotifications({...notifications, email: !notifications.email})}
              />
              <ToggleRow 
                label="Critical Outbreaks" 
                desc="Instantly alert when cases in your area cross the threshold." 
                active={notifications.outbreaks}
                onClick={() => setNotifications({...notifications, outbreaks: !notifications.outbreaks})}
              />
              <ToggleRow 
                label="Platform Updates" 
                desc="Stay informed about new surveillance features." 
                active={notifications.push}
                onClick={() => setNotifications({...notifications, push: !notifications.push})}
              />
            </div>
          </motion.div>
        )}

        {activeTab === 'regional' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Regional Monitoring</h3>
              <p className="text-slate-400 text-sm">Configure your primary surveillance areas.</p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-white">Target Pincodes</span>
                  <button className="text-primary-400 text-sm font-bold hover:underline">Add New</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['600001', '600028', '600100'].map(pin => (
                    <span key={pin} className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-sm flex items-center gap-2">
                       {pin}
                       <button className="text-slate-500 hover:text-red-400">×</button>
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Surveillance Radius (km)</label>
                <input type="range" className="w-full" />
                <div className="flex justify-between text-xs text-slate-500 font-bold">
                  <span>5 km</span>
                  <span>25 km</span>
                  <span>50 km</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'appearance' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Display & Language</h3>
              <p className="text-slate-400 text-sm">Customize how the dashboard looks and speaks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Active Language</h4>
                <div className="flex gap-4">
                  <button 
                    onClick={() => changeLanguage('en')}
                    className={`flex-1 p-4 rounded-2xl border transition-all ${i18n.language === 'en' ? 'border-primary-500 bg-primary-500/10 text-white' : 'border-slate-800 text-slate-500 hover:border-slate-700'}`}
                  >
                    English (US)
                  </button>
                  <button 
                    onClick={() => changeLanguage('ta')}
                    className={`flex-1 p-4 rounded-2xl border transition-all ${i18n.language === 'ta' ? 'border-primary-500 bg-primary-500/10 text-white' : 'border-slate-800 text-slate-500 hover:border-slate-700'}`}
                  >
                    தமிழ் (Tamil)
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">System Theme</h4>
                <div className="flex gap-4">
                  <button className="flex-1 p-4 rounded-2xl border border-primary-500 bg-primary-500/10 text-white flex items-center justify-center gap-2">
                    <Moon size={18} /> Dark
                  </button>
                  <button className="flex-1 p-4 rounded-2xl border border-slate-800 text-slate-500 flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
                    <Sun size={18} /> Light
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'security' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Security & Privacy</h3>
              <p className="text-slate-400 text-sm">Manage your account security and authentication methods.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-4 p-6 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Fingerprint size={16} className="text-primary-400" /> Change Password
                  </h4>
                  <div className="space-y-3">
                    <input type="password" placeholder="Current Password" id="curr_pass" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-primary-500" />
                    <input type="password" placeholder="New Password" id="new_pass" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-primary-500" />
                    <button 
                      onClick={async () => {
                        const newPass = document.getElementById('new_pass').value;
                        if (!newPass) return alert('Please enter a new password');
                        const { error } = await supabase.auth.updateUser({ password: newPass });
                        if (error) alert(error.message);
                        else alert('Password updated successfully!');
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-sm transition-colors"
                    >
                      Update Password
                    </button>
                  </div>
                </div>

                <ToggleRow 
                  label="Two-Factor Auth" 
                  desc="Add an extra layer of security to your account." 
                  active={notifications.twoFactor}
                  onClick={() => setNotifications({...notifications, twoFactor: !notifications.twoFactor})}
                />
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-4">
                  <h4 className="text-sm font-bold text-white">Active Sessions</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-slate-300">Chrome on Windows (Current)</span>
                      </div>
                      <span className="text-slate-500 italic">This device</span>
                    </div>
                    <div className="flex items-center justify-between text-xs opacity-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-slate-600" />
                        <span className="text-slate-300">Safari on iPhone 15</span>
                      </div>
                      <span className="text-slate-500 uppercase tracking-tighter">logged out</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-red-500/5 rounded-2xl border border-red-500/10 space-y-4">
                  <h4 className="text-sm font-bold text-red-400">Danger Zone</h4>
                  <p className="text-xs text-slate-500">Permanently delete your account and all associated surveillance data. This action is irreversible.</p>
                  <button className="text-xs font-bold text-red-500 hover:underline">Delete Account</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-12 pt-8 border-t border-slate-800 flex justify-end gap-4">
           <button className="px-6 py-2.5 text-slate-400 font-bold hover:text-white transition-colors">Discard</button>
           <button className="px-8 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 flex items-center gap-2">
             <Save size={18} /> Save Changes
           </button>
        </div>
      </div>
    </div>
  );
};

const ToggleRow = ({ label, desc, active, onClick }) => (
  <div className="flex items-center justify-between p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50">
    <div className="space-y-1">
      <h4 className="text-white font-bold">{label}</h4>
      <p className="text-slate-500 text-xs">{desc}</p>
    </div>
    <button 
      onClick={onClick}
      className={`w-12 h-6 rounded-full transition-all relative ${active ? 'bg-primary-600' : 'bg-slate-700'}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${active ? 'right-1' : 'left-1'}`} />
    </button>
  </div>
);

export default Settings;
