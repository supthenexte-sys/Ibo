import { useState, useEffect } from 'react';
import { Loader2, ExternalLink } from 'lucide-react';

export default function Timer() {
  const [count, setCount] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8 my-12 text-center max-w-3xl mx-auto shadow-[0_0_30px_rgba(34,197,94,0.05)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-800">
        <div 
          className="h-full bg-green-500 transition-all duration-1000 ease-linear"
          style={{ width: `${(count / 30) * 100}%` }}
        />
      </div>
      
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-6 border border-green-500/20">
        <ExternalLink className="w-8 h-8 text-green-400" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-2">Preparing Your Link</h3>
      <p className="text-gray-400 mb-8 max-w-lg mx-auto">
        Please wait while we securely generate your redirect to the original site. This process ensures you are directed to safe, official platforms.
      </p>
      
      <div className="flex flex-col items-center justify-center gap-2 mb-6">
        <div className="flex items-center gap-4 text-5xl font-black text-white font-mono tracking-tighter">
          <Loader2 className="w-10 h-10 text-green-500 animate-spin" />
          <span className="w-16 text-center text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">{count}</span>
        </div>
        <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold mt-2">Seconds Remaining</span>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-800">
        <p className="text-green-500/80 text-sm flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Note: We are an informational portal. We do not host pirated movies.
        </p>
      </div>
    </div>
  );
}
