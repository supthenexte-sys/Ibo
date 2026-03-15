import { Helmet } from 'react-helmet-async';
import { ShieldAlert, CheckCircle, MonitorPlay, Tv, Film } from 'lucide-react';

export default function SafeStreaming() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Watch Now Safely - Stop Visiting Unwanted Sites | iBomma</title>
        <meta name="description" content="Discover why you should stop visiting unwanted and illegal streaming sites. Learn the benefits of using official platforms like Amazon Prime, Netflix, and HBO for original content." />
        <meta name="keywords" content="safe streaming, watch movies online, Netflix, Amazon Prime, HBO, stop piracy, legal streaming, original content" />
      </Helmet>

      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 mb-6 border border-red-500/20">
          <ShieldAlert className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Stop Visiting <span className="text-red-500">Unwanted Sites</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Protect your devices, your privacy, and support the creators you love by choosing official streaming platforms over illegal alternatives.
        </p>
      </div>

      <div className="prose prose-invert prose-green max-w-none">
        <h2 className="text-3xl text-white font-bold mb-6 border-b border-gray-800 pb-4">The Hidden Costs of "Free" Streaming</h2>
        <p className="text-gray-300 leading-loose mb-6 text-lg">
          We know it's tempting to click a link that promises the latest blockbuster for free. However, these unwanted sites come with severe hidden costs. Illegal streaming platforms are often riddled with malicious software, intrusive pop-ups, and tracking scripts designed to steal your personal information. 
        </p>
        <p className="text-gray-300 leading-loose mb-8 text-lg">
          Beyond the risks to your digital security, these sites offer a subpar viewing experience. You are often subjected to low-resolution video, out-of-sync audio, and constant buffering. More importantly, piracy directly harms the film industry, depriving thousands of hardworking professionals of their rightful income.
        </p>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl border border-green-500/20 mb-12 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-500" />
            Why Choose Official Platforms?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <MonitorPlay className="w-6 h-6 text-green-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-2">4K UHD & Dolby Atmos</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Experience movies exactly as the director intended, with crystal-clear visuals and immersive surround sound.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-green-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-2">100% Safe & Secure</h4>
                <p className="text-gray-400 text-sm leading-relaxed">No malware, no deceptive ads, and no risk of identity theft. Your digital safety is guaranteed.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Tv className="w-6 h-6 text-green-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-2">Seamless Cross-Device Playback</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Start watching on your TV, continue on your phone, and finish on your tablet without missing a beat.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Film className="w-6 h-6 text-green-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-2">Support Original Content</h4>
                <p className="text-gray-400 text-sm leading-relaxed">Your subscription directly funds the creation of new, high-quality movies and series.</p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl text-white font-bold mb-8 border-b border-gray-800 pb-4">Top Recommended Official Platforms</h2>
        
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-colors">
            <div className="w-24 h-24 bg-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
              <span className="text-white font-black text-2xl">PRIME</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Amazon Prime Video</h3>
              <p className="text-gray-400 mb-4">A massive library of regional and international movies, award-winning Amazon Originals, and the added benefit of Prime shipping.</p>
              <a href="https://www.primevideo.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium">
                Visit Amazon Prime Video &rarr;
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-red-500/50 transition-colors">
            <div className="w-24 h-24 bg-red-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
              <span className="text-white font-black text-xl">NETFLIX</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Netflix</h3>
              <p className="text-gray-400 mb-4">The global leader in streaming, offering an unparalleled selection of original series, documentaries, and feature films across all genres.</p>
              <a href="https://www.netflix.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-red-400 hover:text-red-300 font-medium">
                Visit Netflix &rarr;
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-colors">
            <div className="w-24 h-24 bg-purple-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
              <span className="text-white font-black text-2xl">HBO</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">HBO Max / JioCinema</h3>
              <p className="text-gray-400 mb-4">Home to prestige television, blockbuster Warner Bros. movies, and exclusive premium content that defines modern entertainment.</p>
              <a href="https://www.max.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-purple-400 hover:text-purple-300 font-medium">
                Visit HBO &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-gray-300 mb-8">
            Make the right choice today. Enjoy your favorite movies safely and legally.
          </p>
        </div>
      </div>
    </div>
  );
}
