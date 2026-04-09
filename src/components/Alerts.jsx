import React from 'react';
import { 
  Bell, 
  ShieldAlert, 
  Info, 
  Zap, 
  PhoneCall, 
  AlertTriangle 
} from 'lucide-react';
import { motion } from 'framer-motion';

const Alerts = ({ alerts }) => {
  const localAdvisories = [
    {
      id: 1,
      title: "Heat Wave Warning",
      source: "Health Dept",
      desc: "Stay hydrated. Avoid direct sun between 12 PM - 4 PM.",
      type: "Weather",
      severity: "Yellow"
    },
    {
      id: 2,
      title: "Seasonal Flu Advisory",
      source: "Local Clinic Network",
      desc: "Increasing cases of seasonal flu reported in Zone 4. Vaccination recommended.",
      type: "Health",
      severity: "Yellow"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 mt-4 pb-12">
      {/* Active Surveillance Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <Bell className="w-8 h-8 text-primary-500" />
          Real-time Surveillance Alerts
        </h2>
        <div className="flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-xl text-sm font-bold border border-primary-500/20">
          <Zap size={16} />
          Scanning active...
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Main Alerts */}
        <div className="lg:col-span-2 space-y-6">
          {alerts.length === 0 ? (
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }}
               className="glass-morphism p-16 rounded-3xl text-center border-dashed border-2 border-slate-800"
            >
              <ShieldAlert className="w-20 h-20 text-slate-800 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-slate-500">No Critical Spikes Detected</h3>
              <p className="text-slate-600 mt-2">Area-wise infection levels are currently within safe thresholds.</p>
            </motion.div>
          ) : (
            alerts.map((alert, i) => (
              <motion.div 
                key={i} 
                initial={{ x: -20, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }}
                className="glass-morphism p-6 rounded-3xl border-l-4 border-red-500 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-800/30 transition-all cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-red-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">Critical Spike</span>
                    <span className="text-slate-500 text-xs font-bold">{new Date(alert.date).toLocaleString()}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white uppercase tracking-tight">{alert.message}</h4>
                  <p className="text-sm text-slate-400">Immediate epidemiological investigation suggested for this cluster.</p>
                </div>
                <button className="whitespace-nowrap bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-red-600/20 transition-all flex items-center gap-2">
                  <ShieldAlert size={18} /> Take Action
                </button>
              </motion.div>
            ))
          )}

          {/* Local Advisories Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest pl-2">Regional Advisories</h3>
            {localAdvisories.map((adv) => (
              <div key={adv.id} className="glass-morphism p-6 rounded-3xl border border-slate-800 flex items-start gap-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${adv.severity === 'Yellow' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>
                   {adv.severity === 'Yellow' ? <AlertTriangle /> : <Info />}
                </div>
                <div className="space-y-1">
                   <h4 className="text-white font-bold text-lg">{adv.title}</h4>
                   <p className="text-slate-400 text-sm leading-relaxed">{adv.desc}</p>
                   <p className="text-xs text-slate-600 font-bold mt-2">Source: {adv.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Emergency & Insights */}
        <div className="space-y-8">
          <div className="glass-morphism p-6 rounded-3xl bg-primary-600/5 border-primary-500/20">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <PhoneCall size={18} className="text-primary-400" /> Emergency Protocols
            </h3>
            <div className="space-y-4">
               <ProtocolCard icon="🚑" title="Rapid Response" desc="Call +91 108 for immediate ambulance dispatch." />
               <ProtocolCard icon="🧪" title="Lab Testing" desc="Pincode 600028 verified for COVID/H1N1 testing." />
               <ProtocolCard icon="🏥" title="Isolation Units" desc="8 beds vacant at Apollo City Clinic." />
            </div>
          </div>

          <div className="glass-morphism p-6 rounded-3xl">
             <h3 className="text-lg font-bold text-white mb-2">AI Insights</h3>
             <p className="text-sm text-slate-500 leading-relaxed italic">Based on the last 7 days of data, we predict a 15% increase in respiratory cases due to sudden temperature drop.</p>
             <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
               <div className="w-1/3 bg-blue-500 h-full" />
             </div>
             <p className="text-[10px] text-slate-600 font-bold mt-2 uppercase tracking-wide">Confidence: Medium</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProtocolCard = ({ icon, title, desc }) => (
  <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/50 hover:border-primary-500/30 transition-all cursor-pointer">
    <div className="flex items-center gap-3 mb-1">
      <span className="text-xl">{icon}</span>
      <h4 className="text-white font-bold text-sm">{title}</h4>
    </div>
    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
  </div>
);

export default Alerts;
