import { Outlet, Link } from 'react-router-dom';
import { Film, Info, Shield, Mail } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-300 font-sans selection:bg-green-500/30 selection:text-green-400">
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-green-500/20 shadow-[0_4px_30px_rgba(34,197,94,0.05)]">
        <script src="https://pl28896975.effectivegatecpm.com/d7/a3/ab/d7a3abf3c4996c7ff04c1b49773e741d.js"></script>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-green-600 p-2 rounded-lg shadow-[0_0_15px_rgba(34,197,94,0.4)] group-hover:shadow-[0_0_25px_rgba(34,197,94,0.6)] transition-shadow duration-300">
                <Film className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                i<span className="text-green-500">Bomma</span>
              </span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-300 hover:text-green-400 transition-colors font-medium text-sm uppercase tracking-wider">Home</Link>
              <Link to="/about" className="text-gray-300 hover:text-green-400 transition-colors font-medium text-sm uppercase tracking-wider">About</Link>
              <Link to="/privacy" className="text-gray-300 hover:text-green-400 transition-colors font-medium text-sm uppercase tracking-wider">Privacy Policy</Link>
              <Link to="/contact" className="text-gray-300 hover:text-green-400 transition-colors font-medium text-sm uppercase tracking-wider">Contact</Link>
            </nav>
            {/* Mobile menu button could go here, keeping it simple for now */}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-900 border-t border-green-500/20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <Film className="w-6 h-6 text-green-500" />
                <span className="text-xl font-bold text-white">iBomma</span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                ibomma.2bd.net is your premier informational portal for the latest movie updates, OTT release dates, and safe streaming guides. We do not host any pirated content.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2"><Film className="w-4 h-4"/> Home</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2"><Info className="w-4 h-4"/> About Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2"><Shield className="w-4 h-4"/> Privacy Policy</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2"><Mail className="w-4 h-4"/> Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} ibomma.2bd.net. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2 md:mt-0">
              Say NO to piracy. Support creators by watching on official OTT platforms.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
