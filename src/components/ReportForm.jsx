import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { Send, MapPin, Activity, Info, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import { predictDisease } from '../services/aiService';
import { useTranslation } from 'react-i18next';

const ReportForm = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [symptoms, setSymptoms] = useState('');
  const [pincode, setPincode] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [aiResult, setAiResult] = useState(null);

  const handleSymptomChange = (val) => {
    setSymptoms(val);
    if (val.length > 3) {
      setAiResult(predictDisease(val));
    } else {
      setAiResult(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const latitude = 15 + Math.random() * 15;
      const longitude = 70 + Math.random() * 20;

      const { error } = await supabase
        .from('reports')
        .insert([
          {
            symptoms,
            pincode,
            latitude,
            longitude,
            clinic_id: user.id
          }
        ]);

      if (error) throw error;

      setSymptoms('');
      setPincode('');
      setAiResult(null);
      setStatus({ type: 'success', message: t('submit_success') || 'Report submitted!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-morphism p-6 rounded-2xl h-full border-l-4 border-l-primary-500"
    >
      <div className="flex items-center gap-3 mb-6 focus-within:ring-2">
        <Activity className="text-primary-400 w-6 h-6" />
        <h2 className="text-xl font-bold text-white">{t('new_report')}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-slate-400 text-sm mb-2 text-left">{t('symptoms')}</label>
          <textarea
            value={symptoms}
            onChange={(e) => handleSymptomChange(e.target.value)}
            placeholder="e.g. High fever, dry cough, breathing difficulty..."
            className="w-full bg-slate-900/50 border border-slate-700 text-white p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[140px] transition-all"
            required
          />
        </div>

        {aiResult && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary-500/10 border border-primary-500/20 p-4 rounded-xl flex items-start gap-4"
          >
            <BrainCircuit className="text-primary-400 w-8 h-8 flex-shrink-0 mt-1" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-primary-400 uppercase tracking-widest">{t('ai_prediction')}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  aiResult.risk === 'High' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-black'
                }`}>
                  {aiResult.risk} Risk
                </span>
              </div>
              <p className="text-sm font-semibold text-white">{aiResult.prediction}</p>
              <p className="text-xs text-slate-400 mt-1">{aiResult.description}</p>
            </div>
          </motion.div>
        )}

        <div>
          <label className="block text-slate-400 text-sm mb-2 text-left">{t('pincode')}</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="e.g. 600001"
              className="w-full bg-slate-900/50 border border-slate-700 text-white pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>

        {status && (
          <div className={`p-4 rounded-xl text-sm flex items-center gap-2 ${
            status.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
          }`}>
            <Info className="w-5 h-5" />
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 group shadow-xl shadow-primary-500/10"
        >
          {loading ? 'Transmitting...' : t('submit_report')}
          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </form>
    </motion.div>
  );
};

export default ReportForm;
