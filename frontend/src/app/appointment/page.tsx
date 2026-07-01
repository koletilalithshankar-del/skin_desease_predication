'use client';
import { useState } from 'react';

export default function Appointment() {
  const [success, setSuccess] = useState(false);
  const hospitals = [
    { name: "City Dermatology Clinic", distance: "1.2 miles away • Dr. Rebecca Miles", rating: "4.8" },
    { name: "Green Valley Skin Center", distance: "2.5 miles away • General Dermatology", rating: "4.5" },
    { name: "Metro General Hospital", distance: "3.0 miles away • Urgent Care Option", rating: "4.9", selected: true },
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="w-full flex-1 px-6 py-12 max-w-7xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold mb-3">Find Care Near You</h2>
        <p className="text-gray-500 dark:text-gray-400">Book an appointment with top dermatology specialists based on your visual diagnostics.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700">
          <h3 className="text-2xl font-bold mb-6">Nearby Specialists</h3>
          
          <div className="space-y-4">
            {hospitals.map((h, i) => (
              <div key={i} className={`p-5 rounded-2xl transition-colors cursor-pointer flex justify-between items-center ${h.selected ? 'border-2 border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 hover:border-primary-500'}`}>
                <div>
                  <h4 className={`font-bold text-lg ${h.selected ? 'text-primary-900 dark:text-primary-100' : ''}`}>{h.name}</h4>
                  <p className={`text-sm mt-1 ${h.selected ? 'text-primary-700 dark:text-primary-300' : 'text-gray-500'}`}>{h.distance}</p>
                </div>
                <div className={`flex items-center font-bold gap-1 px-3 py-1 rounded-full text-sm ${h.selected ? 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600' : 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/40'}`}>
                   ★ {h.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl dark:shadow-[0_20px_50px_rgb(0,0,0,0.2)] border border-primary-100 dark:border-primary-900/50 relative">
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full blur-2xl opacity-60"></div>
          {success ? (
             <div className="h-full flex flex-col items-center justify-center p-10 text-center space-y-4 font-bold relative z-10">
               <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                 <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               </div>
               <h3 className="text-3xl text-primary-600">Booking Validated!</h3>
               <p className="text-gray-500">The hospital has been notified and will contact you via email shortly.</p>
               <button onClick={() => window.location.href='/dashboard'} className="mt-6 font-semibold text-primary-600 hover:underline">Return to Dashboard</button>
             </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-5 relative z-10">
              <h3 className="text-2xl font-bold mb-6">Request Appointment</h3>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Selected Hospital</label>
                <input type="text" readOnly value="Metro General Hospital" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-100 dark:bg-slate-900/80 cursor-not-allowed" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Date</label>
                  <input type="date" required className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Time</label>
                  <select required className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-primary-500 outline-none">
                    <option>Morning (9AM - 12PM)</option>
                    <option>Afternoon (1PM - 5PM)</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Reason</label>
                <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="e.g. AI diagnostics detected high risk Melanoma"></textarea>
              </div>
              
              <button type="submit" className="w-full py-4 mt-6 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg shadow-primary-500/30 transition-all flex justify-center items-center gap-2">
                 Confirm Booking
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
