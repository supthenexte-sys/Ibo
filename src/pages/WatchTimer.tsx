import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, ShieldCheck } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function WatchTimer() {
  const [count, setCount] = useState(20);
  const navigate = useNavigate();

  useEffect(() => {
    if (count <= 0) {
      navigate('/safe-streaming');
      return;
    }
    const interval = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [count, navigate]);

  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <Helmet>
        <title>Preparing Secure Connection | iBomma</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="bg-gray-900/80 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8 text-center shadow-[0_0_30px_rgba(34,197,94,0.05)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-800">
          <div 
            className="h-full bg-green-500 transition-all duration-1000 ease-linear"
            style={{ width: `${((20 - count) / 20) * 100}%` }}
          />
        </div>
        
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-6 border border-green-500/20">
          <ShieldCheck className="w-8 h-8 text-green-400" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-4">Establishing Secure Connection</h1>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto text-lg">
          Please wait while we verify your connection and prepare the safest streaming options for you.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-2 mb-6">
          <div className="flex items-center gap-4 text-6xl font-black text-white font-mono tracking-tighter">
            <Loader2 className="w-12 h-12 text-green-500 animate-spin" />
            <span className="w-20 text-center text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]">{count}</span>
          </div>
          <span className="text-sm text-gray-500 uppercase tracking-widest font-semibold mt-4">Seconds Remaining</span>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800">
          <p className="text-green-500/80 text-sm flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Ensuring a malware-free experience...
          </p>
        </div>
      </div>
    </div>
  );
}
