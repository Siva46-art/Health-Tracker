/**
 * AI Prediction Logic (Rule-based for production level)
 * Predicts possible disease and risk assessment based on symptoms
 */
export const predictDisease = (symptoms) => {
  const s = symptoms.toLowerCase();
  
  let prediction = "General Viral Infection";
  let risk = "Low";
  let description = "Common viral symptoms detected. Monitor and rest.";

  // Mock rule-based logic
  if (s.includes('fever') && s.includes('breathing')) {
    prediction = "Respiratory Infection (Severe)";
    risk = "High";
    description = "Potential respiratory outbreak. Urgent monitoring required.";
  } else if (s.includes('cough') && s.includes('fever') && s.includes('exhaustion')) {
    prediction = "Influenza-like Illness";
    risk = "Medium";
    description = "Cluster of flu symptoms. Tracking local spread.";
  } else if (s.includes('rash') && s.includes('fever')) {
    prediction = "Viral Exanthem outbreak";
    risk = "Medium";
    description = "Infectious rash reported. Contact local health authorities.";
  }

  return { prediction, risk, description };
};

/**
 * Spike Detection Logic
 * Detects abnormal increases in reports for a specific area/symptom
 */
export const detectSpikes = (reports) => {
  const alerts = [];
  const areaCounts = {};
  
  // Group by pincode
  reports.forEach(r => {
    areaCounts[r.pincode] = (areaCounts[r.pincode] || 0) + 1;
  });

  // Simple threshold alert
  Object.keys(areaCounts).forEach(zip => {
    if (areaCounts[zip] > 3) {
      alerts.push({
        type: 'High',
        message: `Abnormal spike detected in area ${zip}`,
        date: new Date().toISOString()
      });
    }
  });

  return alerts;
};
