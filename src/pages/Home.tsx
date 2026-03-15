import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Timer from '../components/Timer';
import { Film, ShieldCheck, MonitorPlay, AlertTriangle, Play } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-16">
      <Helmet>
        <title>iBomma - Top Movie Information & Safe OTT Streaming Guide</title>
        <meta name="description" content="ibomma.2bd.net is your ultimate guide for movie information, OTT release dates, and safe streaming. Discover free movies online info without piracy." />
        <meta name="keywords" content="ibomma, ibomma telugu movies, free movies online, new movie releases, OTT platforms, safe streaming, ibomma.2bd.net, movie information" />
        <link rel="canonical" href="https://ibomma.2bd.net" />
        <meta property="og:title" content="iBomma - Top Movie Information & Safe OTT Streaming Guide" />
        <meta property="og:description" content="Your ultimate guide for movie information, OTT release dates, and safe streaming." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ibomma.2bd.net" />
      </Helmet>

      {/* Hero Section */}
      <section className="text-center py-20 px-4 relative overflow-hidden rounded-3xl bg-gray-900 border border-green-500/20 shadow-[0_0_50px_rgba(34,197,94,0.05)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.05),transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">iBomma</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed">
            Your ultimate destination for comprehensive movie information, OTT release updates, and safe streaming guides. At <strong className="text-green-500 font-semibold">ibomma.2bd.net</strong>, we prioritize your digital safety while keeping you informed about the latest in cinema.
          </p>
          
          <div className="flex justify-center mb-10">
            <Link 
              to="/watch-timer" 
              className="group relative inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]"
            >
              <Play className="w-6 h-6 fill-current" />
              <span>Watch Now</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-300"></div>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-6 py-3 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium flex items-center gap-2">
              <Film className="w-5 h-5" /> Movie Info
            </span>
            <span className="px-6 py-3 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium flex items-center gap-2">
              <MonitorPlay className="w-5 h-5" /> OTT Updates
            </span>
            <span className="px-6 py-3 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Safe Streaming
            </span>
          </div>
        </div>
      </section>

      {/* Timer Section */}
      <section id="redirect-timer" className="scroll-mt-24">
        <Timer />
      </section>

      {/* Long Form SEO Article */}
      <article className="prose prose-invert prose-green max-w-4xl mx-auto prose-lg prose-headings:font-bold prose-headings:tracking-tight prose-a:text-green-400 hover:prose-a:text-green-300">
        <h2 className="text-3xl md:text-4xl text-white border-b border-green-500/20 pb-4 mb-8">
          The Ultimate Guide to iBomma and Safe Movie Streaming
        </h2>
        
        <p className="text-gray-300 leading-loose text-lg mb-6">
          In today's fast-paced digital world, finding reliable information about your favorite films can be a daunting task. Welcome to <strong>ibomma.2bd.net</strong>, the premier informational portal dedicated to providing you with the most accurate, up-to-date, and comprehensive details about the cinematic universe. Whether you are searching for the latest blockbuster releases, indie gems, or classic masterpieces, our platform is designed to be your ultimate companion. It is important to clarify from the outset: while the name <em>ibomma</em> is widely recognized, our website is strictly an informational directory. We do not host, upload, or distribute any pirated movies or illegal content. Our mission is to guide you toward safe, legal, and high-quality entertainment.
        </p>

        <h3 className="text-2xl text-green-400 mt-12 mb-6 flex items-center gap-3">
          <Film className="w-6 h-6" />
          What is iBomma? Understanding Our Mission
        </h3>
        <p className="text-gray-300 leading-loose mb-6">
          The term "ibomma" has become synonymous with movie consumption for millions of users worldwide, particularly among fans of regional cinema such as Telugu, Tamil, and Hindi films. However, the digital landscape is fraught with risks. At <strong>ibomma.2bd.net</strong>, we have redefined the concept. Instead of offering unauthorized streams that compromise your device's security and the filmmakers' livelihoods, we offer a rich database of movie knowledge. 
        </p>
        <p className="text-gray-300 leading-loose mb-6">
          Here, you will find detailed synopses, cast and crew information, release dates, box office performance, and critical reviews. We aggregate data to help you decide what to watch next. Think of us as your digital movie encyclopedia. When you search for "free movies online," you are often met with a barrage of misleading links. Our goal is to cut through the noise and provide you with genuine information about where you can legally access these films, often pointing you toward official OTT platforms that offer free trials or ad-supported tiers.
        </p>

        <h3 className="text-2xl text-green-400 mt-12 mb-6 flex items-center gap-3">
          <AlertTriangle className="w-6 h-6" />
          The Hidden Dangers of Piracy and Illegal Websites
        </h3>
        <p className="text-gray-300 leading-loose mb-6">
          It is tempting to click on links promising the latest theatrical releases for free. However, visiting illegal streaming websites comes with significant, often unseen, risks. First and foremost is digital security. Pirated movie sites are notorious breeding grounds for malware, ransomware, and intrusive adware. A single misclick on a deceptive "Download" button can compromise your personal data, leading to identity theft or severe hardware damage.
        </p>
        <p className="text-gray-300 leading-loose mb-6">
          Furthermore, the quality of content on these platforms is notoriously poor. You often encounter "cam prints" with terrible audio, blurry visuals, and distracting watermarks. This completely ruins the cinematic experience that directors and cinematographers worked so hard to create. Beyond the technical and security risks, there is a profound ethical and legal dimension. Piracy actively harms the entertainment industry. It deprives thousands of hardworking professionals—from actors and directors to set designers and makeup artists—of their rightful earnings. By choosing to seek out information on <strong>ibomma.2bd.net</strong> and watching on legal platforms, you are directly supporting the art form you love.
        </p>

        <div className="bg-green-900/20 border-l-4 border-green-500 p-6 my-10 rounded-r-xl">
          <h4 className="text-xl font-bold text-white mb-2">A Note on "Free Movies Online"</h4>
          <p className="text-gray-300 italic">
            While many search for "free movies online," we strongly advise against using unauthorized platforms. Many legitimate services offer free, ad-supported viewing options (like YouTube, Tubi, or Pluto TV) that are 100% legal and safe. Always prioritize your digital safety over a quick, illegal stream.
          </p>
        </div>

        <h3 className="text-2xl text-green-400 mt-12 mb-6 flex items-center gap-3">
          <MonitorPlay className="w-6 h-6" />
          Why You Should Choose Official OTT Platforms
        </h3>
        <p className="text-gray-300 leading-loose mb-6">
          The rise of Over-The-Top (OTT) platforms has revolutionized how we consume media. Services like Netflix, Amazon Prime Video, Disney+ Hotstar, Aha, and Zee5 offer unparalleled benefits that illegal sites simply cannot match. 
        </p>
        <ul className="list-disc pl-6 space-y-4 text-gray-300 mb-8">
          <li><strong className="text-white">Unmatched Picture and Audio Quality:</strong> Official platforms provide content in stunning 4K Ultra HD, HDR, and Dolby Atmos surround sound. To truly appreciate the visual spectacle of modern cinema, a genuine OTT platform is essential.</li>
          <li><strong className="text-white">Seamless User Experience:</strong> No pop-ups, no fake download buttons, and no buffering issues caused by overloaded, illicit servers. OTT platforms offer smooth playback across all your devices, from your smartphone to your smart TV.</li>
          <li><strong className="text-white">Subtitles and Multi-Language Audio:</strong> Enjoy movies the way you want. Legal platforms provide accurate subtitles and professionally dubbed audio tracks in multiple languages, making cinema accessible to everyone.</li>
          <li><strong className="text-white">Offline Viewing:</strong> Most official apps allow you to download movies legally to your device, so you can watch them during a flight or commute without needing an internet connection.</li>
        </ul>

        <h3 className="text-2xl text-green-400 mt-12 mb-6 flex items-center gap-3">
          <ShieldCheck className="w-6 h-6" />
          How ibomma.2bd.net Helps You Navigate the Streaming World
        </h3>
        <p className="text-gray-300 leading-loose mb-6">
          With so many streaming services available, it can be confusing to know where a specific movie is hosted. This is where <strong>ibomma.2bd.net</strong> excels. We provide comprehensive tracking of digital release dates. When a movie finishes its theatrical run, we update our database to inform you exactly which OTT platform has acquired the digital rights. 
        </p>
        <p className="text-gray-300 leading-loose mb-6">
          Our platform is designed to be fast, responsive, and user-friendly. We utilize the latest web technologies to ensure that when you search for "ibomma" or specific movie details, you get the information instantly. We cover a wide array of genres, from action-packed blockbusters and spine-tingling thrillers to heartwarming romances and thought-provoking documentaries. 
        </p>

        <h3 className="text-2xl text-green-400 mt-12 mb-6">
          Frequently Asked Questions (FAQs)
        </h3>
        <div className="space-y-6 mb-12">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="text-lg font-bold text-white mb-2">Does ibomma.2bd.net host any movies?</h4>
            <p className="text-gray-400">No. We are strictly an informational website. We provide details, reviews, and OTT release information. We do not host, upload, or link to any pirated video files.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="text-lg font-bold text-white mb-2">Why is there a timer on the page?</h4>
            <p className="text-gray-400">The timer is a simulated feature designed to demonstrate how redirect systems work on the web. It is part of our educational approach to show users the mechanics of link generation, though it does not redirect to any illegal content.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h4 className="text-lg font-bold text-white mb-2">How can I watch movies safely?</h4>
            <p className="text-gray-400">We highly recommend subscribing to official OTT platforms like Amazon Prime, Netflix, or regional services like Aha. This ensures you get the best quality while supporting the film industry.</p>
          </div>
        </div>

        <h3 className="text-2xl text-green-400 mt-12 mb-6">
          Conclusion: Embrace the Future of Cinema
        </h3>
        <p className="text-gray-300 leading-loose mb-6">
          The magic of cinema lies in its ability to transport us to different worlds, evoke deep emotions, and tell stories that resonate with our shared humanity. To preserve this art form, it is crucial that we consume content responsibly. <strong>ibomma.2bd.net</strong> is proud to be your trusted source for movie information, guiding you away from the pitfalls of piracy and toward the premium, secure, and high-quality experiences offered by legitimate streaming services.
        </p>
        <p className="text-gray-300 leading-loose mb-6">
          Thank you for visiting our platform. We encourage you to bookmark this page for the latest updates on movie releases, cast details, and OTT streaming guides. Remember, the best way to enjoy a movie is the right way—safely, legally, and in the highest quality possible. Say no to piracy, and yes to genuine entertainment!
        </p>
      </article>
    </div>
  );
}
