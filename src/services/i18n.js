import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "dashboard": "Dashboard",
      "heatmap": "Heatmap",
      "analytics": "Analytics",
      "alerts": "Alerts",
      "clinics": "Clinics",
      "settings": "Settings",
      "submit_report": "Submit Report",
      "new_report": "New Outbreak Report",
      "symptoms": "Symptoms & Observations",
      "pincode": "Pincode / Area",
      "total_reports": "Total Reports",
      "active_hotspots": "Active Hotspots",
      "clinics_online": "Clinics Online",
      "recent_reports": "Recent Reports",
      "ai_prediction": "AI Prediction",
      "risk_level": "Risk Level",
      "low": "Low",
      "medium": "Medium",
      "high": "High",
      "export_csv": "Export CSV",
      "logout": "Logout"
    }
  },
  ta: {
    translation: {
      "dashboard": "டாஷ்போர்டு",
      "heatmap": "வெப்பநிலை வரைபடம்",
      "analytics": "புள்ளிவிவரங்கள்",
      "alerts": "எச்சரிக்கைகள்",
      "clinics": "கிளினிக்குகள்",
      "settings": "அமைப்புகள்",
      "submit_report": "அறிக்கை சமர்ப்பி",
      "new_report": "புதிய அறிக்கை",
      "symptoms": "அறிகுறிகள்",
      "pincode": "அஞ்சல் குறியீடு",
      "total_reports": "மொத்த அறிக்கைகள்",
      "active_hotspots": "செயலில் உள்ள பாதிப்பு பகுதிகள்",
      "clinics_online": "கிளினிக்குகள் ஆன்லைனில்",
      "recent_reports": "சமீபத்திய அறிக்கைகள்",
      "ai_prediction": "AI கணிப்பு",
      "risk_level": "அபாய நிலை",
      "low": "குறைந்த",
      "medium": "நடுத்தர",
      "high": "அதிக",
      "export_csv": "CSV தரவு இறக்கம்",
      "logout": "வெளியேறு"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
