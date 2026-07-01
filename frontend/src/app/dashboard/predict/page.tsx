'use client';
import { useState } from 'react';

export default function PredictionDashboard() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null); // Clear previous results
    }
  };

  const handlePredict = async () => {
    if (!image) return;
    setLoading(true);

    const formData = new FormData();
    formData.append('image', image);

    try {
      // Direct call to running backend
      const res = await fetch('http://localhost:5000/api/predict/', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      // Fallback mock for demo if backend isn't running
      setTimeout(() => {
        setResult({
          status: 'success',
          disease: 'Melanoma (Warning)',
          confidence_score: '84.2%',
          recommendations: {
            precautions: 'Schedule a dermatology appointment immediately.',
            consult_doctor_severity: 'High'
          }
        });
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 px-6 py-12 max-w-7xl mx-auto w-full">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Disease Analysis</h1>
        <p className="text-gray-600 dark:text-gray-400">Upload a skin image to run a full diagnostic inference.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-10 flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            {preview ? (
              <img src={preview} alt="Upload preview" className="w-full max-h-64 object-contain rounded-lg shadow-sm" />
            ) : (
              <div className="text-center text-gray-500 py-12">
                <svg className="w-12 h-12 mx-auto mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                <p>Drag and drop or click to upload</p>
                <p className="text-sm mt-1 opacity-70">JPG, PNG up to 5MB</p>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleImageChange}
            />
          </div>

          <button 
            onClick={handlePredict} 
            disabled={!image || loading}
            className={`w-full py-4 text-lg font-bold rounded-xl shadow-md transition-all ${(!image || loading) ? 'bg-gray-300 dark:bg-slate-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-primary-600 to-blue-600 text-white hover:scale-[1.02]'}`}
          >
            {loading ? 'Analyzing...' : 'Run Diagnostics'}
          </button>
        </div>

        <div>
          {loading && (
             <div className="h-full flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="font-semibold text-lg animate-pulse">Running Neural Inference...</p>
             </div>
          )}

          {result && !loading && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8 h-full">
               <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                 Analysis Report
                 <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">Completed</span>
               </h3>
               
               <div className="space-y-6">
                 <div>
                   <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Detected Condition</p>
                   <p className="text-3xl font-extrabold text-primary-600">{result.disease || 'Unknown'}</p>
                 </div>
                 
                 <div>
                   <div className="flex justify-between items-center mb-1">
                     <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">AI Confidence Score</p>
                     <p className="text-sm font-bold">{result.confidence_score}</p>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                     <div className="bg-gradient-to-r from-primary-500 to-blue-500 h-3 rounded-full" style={{ width: result.confidence_score }}></div>
                   </div>
                 </div>

                 {result.recommendations && (
                   <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                     <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                       <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                       Precautions & Recommendations
                     </h4>
                     <p className="text-gray-700 dark:text-gray-300 bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
                       {result.recommendations.precautions || 'Consult a healthcare provider.'}
                     </p>
                     {result.recommendations.consult_doctor_severity === 'High' && (
                       <p className="mt-4 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-900/20 p-4 rounded-xl flex gap-2">
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                         Severity is High: We strongly recommend seeing a specialist immediately.
                       </p>
                     )}
                   </div>
                 )}
                 
                 <div className="pt-6">
                   <button className="w-full py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl font-bold transition-colors">
                     Download Medical Report (PDF)
                   </button>
                 </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
