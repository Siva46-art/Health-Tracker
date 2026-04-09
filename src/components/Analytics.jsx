import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';

const Analytics = ({ reports }) => {
  // Mock data for demonstration if database is empty
  const mockData = [
    { symptoms: 'fever', pincode: '600001', latitude: 13.0, created_at: '2024-03-01' },
    { symptoms: 'cough', pincode: '600002', latitude: 13.1, created_at: '2024-03-02' },
    { symptoms: 'fever, cold', pincode: '600001', latitude: 13.0, created_at: '2024-03-03' },
    { symptoms: 'pain', pincode: '600003', latitude: 13.2, created_at: '2024-03-04' },
    { symptoms: 'fever', pincode: '600002', latitude: 13.1, created_at: '2024-03-05' },
  ];

  const dataToUse = reports.length > 0 ? reports : mockData;

  // Prepare data for charts
  const symptomData = [
    { name: 'Fever', value: dataToUse.filter(r => r.symptoms.toLowerCase().includes('fever')).length },
    { name: 'Cough', value: dataToUse.filter(r => r.symptoms.toLowerCase().includes('cough')).length },
    { name: 'Cold', value: dataToUse.filter(r => r.symptoms.toLowerCase().includes('cold')).length },
    { name: 'Body Pain', value: dataToUse.filter(r => r.symptoms.toLowerCase().includes('pain')).length },
  ];

  const regionData = dataToUse.reduce((acc, curr) => {
    acc[curr.pincode] = (acc[curr.pincode] || 0) + 1;
    return acc;
  }, {});

  const barData = Object.keys(regionData).map(key => ({ name: key, cases: regionData[key] })).slice(0, 5);

  const COLORS = ['#0ea5e9', '#f43f5e', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Chart */}
        <div className="glass-morphism p-6 rounded-2xl h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">Case Growth Trend</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={dataToUse.slice(0, 10).reverse()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="created_at" stroke="#94a3b8" fontSize={10} tickFormatter={(str) => new Date(str).toLocaleDateString()} />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ color: '#0ea5e9' }}
              />
              <Line type="monotone" dataKey="latitude" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Symptoms Breakdown */}
        <div className="glass-morphism p-6 rounded-2xl h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">Symptom Distribution</h3>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={symptomData}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {symptomData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-morphism p-6 rounded-2xl h-[400px]">
        <h3 className="text-lg font-bold text-white mb-6">Cases by Pincode</h3>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            />
            <Bar dataKey="cases" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
