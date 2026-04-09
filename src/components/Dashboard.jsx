import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import Heatmap from './Heatmap';
import ReportForm from './ReportForm';
import Analytics from './Analytics';
import { 
  Users, 
  Map as MapIcon, 
  Activity, 
  Settings, 
  LogOut, 
  Bell,
  Search,
  Download,
  Languages,
  LayoutDashboard,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Papa from 'papaparse';
import { detectSpikes } from '../services/aiService';

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const { t, i18n } = useTranslation();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('heatmap');
  const [alerts, setAlerts] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState(null);

  useEffect(() => {
    fetchReports();
    fetchClinics();

    const channel = supabase
      .channel('reports-channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'reports' },
        (payload) => {
          setReports((prev) => [payload.new, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    if (reports.length > 0) {
      setAlerts(detectSpikes(reports));
    }
  }, [reports]);

  const fetchReports = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReports(data || []);
    } catch (err) {
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchClinics = async () => {
    try {
      const { data, error } = await supabase
        .from('clinics')
        .select('*');
      if (error) throw error;
      setClinics(data || []);
    } catch (err) {
      console.error('Error fetching clinics:', err);
    }
  };

  const exportCSV = () => {
    const csv = Papa.unparse(reports);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "health_report_data.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    
    // Simple local geocoding dictionary
    const locations = {
      'chennai': [13.0827, 80.2707],
      'madurai': [9.9252, 78.1198],
      'coimbatore': [11.0168, 76.9558],
      'trichy': [10.7905, 78.7047],
      'salem': [11.6643, 78.1460],
      'dharmapuri': [12.1211, 78.1582],
      'sankarapuram': [11.8887, 78.9103],
      '600001': [13.0900, 80.2800],
      '625001': [9.9200, 78.1200],
      '600002': [13.0600, 80.2700]
    };

    const found = locations[val.toLowerCase()];
    if (found) {
      setMapCenter(found);
    }
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ta' : 'en');
  };

  const renderContent = () => {
    switch(activeView) {
      case 'heatmap':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8 text-left">
              <div className="glass-morphism rounded-3xl p-6 shadow-2xl overflow-hidden relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-3">
                    <MapIcon className="w-6 h-6 text-primary-400" />
                    Live Outbreak Heatmap
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="relative group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-primary-400 transition-colors" />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="Search city / pincode..." 
                        className="bg-slate-900/50 border border-slate-700/50 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 w-48 transition-all"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] bg-primary-500/10 text-primary-400 px-4 py-2 rounded-xl border border-primary-500/20 font-black uppercase tracking-widest whitespace-nowrap">
                      <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
                      Live Updates
                    </div>
                  </div>
                </div>
                <Heatmap reports={reports} center={mapCenter} />
              </div>

              <div className="glass-morphism rounded-3xl p-6 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">{t('recent_reports')}</h3>
                  <button 
                    onClick={exportCSV}
                    className="flex items-center gap-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" /> {t('export_csv')}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-slate-500 text-xs border-b border-slate-800 uppercase tracking-widest">
                        <th className="pb-4 font-bold">Symptoms</th>
                        <th className="pb-4 font-bold">Pincode</th>
                        <th className="pb-4 font-bold text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      <AnimatePresence mode='popLayout'>
                        {reports.slice(0, 10).map((report) => (
                          <motion.tr 
                            key={report.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="group hover:bg-slate-800/30 transition-all cursor-default"
                          >
                            <td className="py-4 text-sm font-medium text-slate-200">{report.symptoms}</td>
                            <td className="py-4 text-sm text-slate-400">
                              <span className="bg-primary-500/10 text-primary-400 border border-primary-500/10 px-2 py-1 rounded-md text-[10px] font-bold">
                                {report.pincode}
                              </span>
                            </td>
                            <td className="py-4 text-sm text-slate-500 text-right">
                              {new Date(report.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <ReportForm />
            </div>
          </div>
        );
      case 'analytics':
        return <Analytics reports={reports} />;
      case 'alerts':
        return <AlertsPage alerts={alerts} />;
      case 'clinics':
        return <ClinicsPage clinics={clinics} />;
      case 'settings':
        return <SettingsPage user={user} />;
      default:
        return <div className="glass-morphism p-20 rounded-3xl text-center text-slate-500 text-xl font-medium">This module is under development.</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 overflow-hidden font-sans">
      <aside className="w-20 lg:w-72 border-r border-slate-800/50 bg-[#020617]/50 backdrop-blur-3xl flex flex-col items-center lg:items-start p-6 transition-all z-50">
        <div className="flex items-center gap-4 mb-12 w-full px-2">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary-500/20 ring-4 ring-primary-500/10">
            <Activity className="text-white w-7 h-7" />
          </div>
          <div className="hidden lg:block">
            <h2 className="text-2xl font-black text-white leading-tight underline-offset-4 decoration-primary-500 uppercase">Health Tracker</h2>
            <p className="text-[10px] text-primary-400 uppercase font-black tracking-widest">Surveillance Platform</p>
          </div>
        </div>

        <nav className="flex-1 w-full space-y-3">
          <NavItem 
            icon={<LayoutDashboard />} 
            label={t('dashboard')} 
            active={activeView === 'heatmap'} 
            onClick={() => setActiveView('heatmap')}
          />
          <NavItem 
            icon={<Activity />} 
            label={t('analytics')} 
            active={activeView === 'analytics'} 
            onClick={() => setActiveView('analytics')}
          />
          <NavItem 
            icon={<Bell />} 
            label={t('alerts')} 
            badge={alerts.length > 0 ? alerts.length : "0"}
            active={activeView === 'alerts'} 
            onClick={() => setActiveView('alerts')}
          />
          <NavItem 
            icon={<Users />} 
            label={t('clinics')} 
            active={activeView === 'clinics'} 
            onClick={() => setActiveView('clinics')}
          />
          <NavItem 
            icon={<Settings />} 
            label={t('settings')} 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')}
          />
        </nav>

        <div className="mt-8 pt-8 border-t border-slate-800/50 w-full space-y-4">
          <button 
            onClick={toggleLanguage}
            className="w-full flex items-center gap-4 p-4 hover:bg-slate-800/50 hover:text-white rounded-2xl transition-all font-bold text-sm text-slate-400 group"
          >
            <Languages className="w-5 h-5 group-hover:text-primary-400" />
            <span className="hidden lg:block">English / தமிழ்</span>
          </button>

          <button 
            onClick={signOut}
            className="w-full flex items-center gap-4 p-4 hover:bg-red-500/10 hover:text-red-500 rounded-2xl transition-all font-bold text-sm text-slate-400 group"
          >
            <LogOut className="w-5 h-5 group-hover:text-red-500" />
            <span className="hidden lg:block">{t('logout')}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
        
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div className="text-left">
            <motion.h1 
              key={activeView}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-4xl font-black text-white mb-2"
            >
              {t(activeView)}
            </motion.h1>
            <p className="text-slate-400 font-medium font-inter">Global health surveillance and predictive monitoring unit</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search case matrix..." 
                className="bg-slate-900/50 border border-slate-800/50 rounded-2xl pl-12 pr-6 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary-500/50 w-full lg:w-80 text-sm backdrop-blur-xl transition-all font-medium"
              />
            </div>
            <div className="flex items-center gap-4 p-1.5 bg-slate-900/50 border border-slate-800/50 rounded-2xl pr-5 backdrop-blur-xl">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-black text-lg shadow-lg">
                {user?.email?.[0].toUpperCase()}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-black text-white uppercase tracking-wider">{user?.email?.split('@')[0]}</p>
                <p className="text-[10px] text-slate-500 font-bold">Authenticated User</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <StatCard 
            title={t('total_reports')} 
            value={reports.length} 
            trend="+12%" 
            color="primary"
          />
          <StatCard 
            title={t('active_hotspots')} 
            value={Math.ceil(reports.length / 5)} 
            trend="+2" 
            color="red"
          />
          <StatCard 
            title={t('clinics_online')} 
            value="24" 
            trend="+4" 
            color="green"
          />
        </div>

        <section className="relative z-10 min-h-[600px]">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, badge, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 font-bold group ${
      active ? 'bg-primary-600 text-white shadow-2xl shadow-primary-600/30' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
    }`}
  >
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-white/20' : 'bg-slate-800/50 group-hover:bg-primary-500/10 group-hover:text-primary-400'}`}>
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </div>
    <span className="text-sm flex-1 text-left hidden lg:block">{label}</span>
    {badge && badge !== "0" && (
      <span className="hidden lg:block bg-red-500 text-white text-[10px] px-2 py-1 rounded-lg font-black">{badge}</span>
    )}
  </button>
);

const StatCard = ({ title, value, trend, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-morphism p-8 rounded-[32px] relative overflow-hidden group shadow-2xl"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 -mr-12 -mt-12 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-700 ${
      color === 'primary' ? 'bg-primary-500' : color === 'red' ? 'bg-red-500' : 'bg-green-500'
    }`} />
    <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-3 text-left">{title}</p>
    <div className="flex items-end justify-between">
      <h4 className="text-3xl font-bold text-white">{value}</h4>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
        trend.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
      }`}>
        {trend}
      </span>
    </div>
  </motion.div>
);

const ClinicsPage = ({ clinics }) => {
  const mockClinics = [
    { id: '1', name: 'Government General Hospital', email: 'gh_chennai@health.tn.gov', created_at: new Date().toISOString() },
    { id: '2', name: 'Apollo Speciality Clinic', email: 'info@apollo.com', created_at: new Date().toISOString() },
    { id: '3', name: 'Fortis Healthcare', email: 'ops@fortis.in', created_at: new Date().toISOString() },
  ];
  const list = clinics.length > 0 ? clinics : mockClinics;

  return (
    <div className="glass-morphism rounded-[32px] p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-700">
      <h3 className="text-2xl font-black text-white mb-8 text-left">Connected Healthcare Network</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {list.map((clinic) => (
          <motion.div key={clinic.id} whileHover={{ y: -5 }} className="bg-slate-900/40 border border-slate-800/50 p-6 rounded-[24px] text-left border-t-4 border-t-primary-500/50">
            <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-5 text-primary-400">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-black text-white mb-1">{clinic.name}</h4>
            <p className="text-xs text-slate-500 font-bold mb-6 tracking-wide">{clinic.email}</p>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/30">
              <span className="text-[10px] font-black text-green-500 bg-green-500/10 px-2 py-1 rounded uppercase tracking-tighter">Verified</span>
              <span className="text-[10px] text-slate-600 font-bold uppercase">{new Date(clinic.created_at).toLocaleDateString()}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AlertsPage = ({ alerts }) => (
  <div className="space-y-6 max-w-4xl mx-auto">
    <h2 className="text-2xl font-black text-white flex items-center gap-4 mb-10 text-left">
      <div className="p-3 bg-red-500/10 rounded-2xl"><Bell className="w-8 h-8 text-red-500" /></div>
      Active Surveillance Alerts
    </h2>
    {alerts.length === 0 ? (
      <div className="glass-morphism p-20 rounded-[32px] text-center border-dashed border-2 border-slate-800">
        <ShieldAlert className="w-16 h-16 text-slate-800 mx-auto mb-6 opacity-20" />
        <p className="text-slate-500 text-xl font-bold tracking-tight">No high-risk outbreaks detected.</p>
      </div>
    ) : (
      alerts.map((alert, i) => (
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} key={i} className="glass-morphism p-6 rounded-3xl border-l-[6px] border-l-red-500 flex items-center justify-between shadow-xl">
          <div className="text-left">
            <h4 className="text-xl font-bold text-white">{alert.message}</h4>
            <p className="text-sm text-slate-400 mt-1 font-medium italic opacity-60">Severity Level: {alert.type} | {new Date(alert.date).toLocaleString()}</p>
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-red-500/20">Protocol X-1</button>
        </motion.div>
      ))
    )}
  </div>
);

const SettingsPage = ({ user }) => (
  <div className="max-w-3xl mx-auto glass-morphism rounded-[32px] p-10 text-left divide-y divide-slate-800/50">
    <div className="pb-8">
      <h3 className="text-2xl font-black text-white mb-6">Account Configuration</h3>
      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2">Authenticated Identity</label>
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800/50 text-slate-300 font-bold">{user?.email}</div>
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2">Access Permissions</label>
          <div className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-400 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-primary-500/20">
            <ShieldAlert className="w-4 h-4" /> Global Admin Access
          </div>
        </div>
      </div>
    </div>
    <div className="pt-8">
      <h3 className="text-xl font-bold text-white mb-4">Platform Security</h3>
      <button className="text-red-400 text-sm font-bold hover:underline">Revoke all active sessions</button>
    </div>
  </div>
);

export default Dashboard;
