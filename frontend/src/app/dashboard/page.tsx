'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch History Data
    fetch('http://localhost:5000/api/reports/history')
      .then(res => res.json())
      .then(data => {
        setHistory(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        // Fallback demo data
        setHistory([
          { disease: 'Acne', confidence_score: '91.2%', date: '2026-05-24 10:23' },
          { disease: 'Eczema', confidence_score: '84.8%', date: '2026-05-22 14:15' },
          { disease: 'Healthy', confidence_score: '98.1%', date: '2026-05-18 09:44' },
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 px-6 py-10 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Manage your diagnostic history.</p>
        </div>
        <a 
          href="/dashboard/predict"
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold shadow flex items-center gap-2 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          New Analysis
        </a>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 font-medium">Total Scans</p>
          <p className="text-4xl font-black mt-2 text-primary-600">3</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 font-medium">Most Common Result</p>
          <p className="text-2xl font-black mt-2">Acne</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
           <p className="text-sm text-gray-500 font-medium">System Status</p>
           <p className="text-2xl font-black mt-2 text-green-500 flex items-center gap-2">
             <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span> Online
           </p>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold">Recent Prediction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-slate-900/50">
              <tr>
                <th className="px-6 py-4 font-medium text-gray-500 text-sm">Date</th>
                <th className="px-6 py-4 font-medium text-gray-500 text-sm">Diagnosis</th>
                <th className="px-6 py-4 font-medium text-gray-500 text-sm">AI Confidence</th>
                <th className="px-6 py-4 font-medium text-gray-500 text-sm text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {loading ? (
                <tr><td colSpan={4} className="text-center py-10">Loading history...</td></tr>
              ) : history.length === 0 ? (
                <tr><td colSpan={4} className="text-center py-10 text-gray-500">No prediction history found.</td></tr>
              ) : history.map((item, i) => (
                 <tr key={i} className="hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{item.date}</td>
                    <td className="px-6 py-4 text-primary-600 font-semibold">{item.disease}</td>
                    <td className="px-6 py-4">{item.confidence_score}</td>
                    <td className="px-6 py-4 text-right">
                       <button className="text-sm text-blue-600 hover:underline">View Report</button>
                    </td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
