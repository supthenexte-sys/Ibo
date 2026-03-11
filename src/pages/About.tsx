import { Helmet } from 'react-helmet-async';
import { Info, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>About Us - iBomma Movie Info</title>
        <meta name="description" content="Learn more about ibomma.2bd.net, your trusted source for movie information and safe OTT streaming guides." />
      </Helmet>

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">About <span className="text-green-500">iBomma</span></h1>
        <p className="text-xl text-gray-400">Your trusted companion in the world of digital entertainment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-gray-900 p-8 rounded-2xl border border-green-500/20 text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Info className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-4">Information First</h3>
          <p className="text-gray-400 leading-relaxed">
            We provide comprehensive, accurate, and up-to-date information about movies, cast, crew, and release dates.
          </p>
        </div>
        <div className="bg-gray-900 p-8 rounded-2xl border border-green-500/20 text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-4">Safe Streaming</h3>
          <p className="text-gray-400 leading-relaxed">
            We advocate for legal consumption of media. We guide users to official OTT platforms to ensure digital safety.
          </p>
        </div>
        <div className="bg-gray-900 p-8 rounded-2xl border border-green-500/20 text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-4">Community Focused</h3>
          <p className="text-gray-400 leading-relaxed">
            Built for movie lovers, by movie lovers. We aim to enhance your cinematic experience through knowledge.
          </p>
        </div>
      </div>

      <div className="prose prose-invert prose-green max-w-none">
        <h2 className="text-3xl text-white font-bold mb-6">Our Story</h2>
        <p className="text-gray-300 leading-loose mb-6">
          The internet is vast, and finding reliable information about where and how to watch your favorite movies can be challenging. Many users search for terms like "ibomma" looking for content, only to be met with malicious websites, poor quality videos, and significant security risks.
        </p>
        <p className="text-gray-300 leading-loose mb-6">
          <strong>ibomma.2bd.net</strong> was created to change this narrative. We recognized the massive demand for movie information and decided to build a platform that satisfies this curiosity safely and legally. We do not host any pirated content. Instead, we serve as a bridge between the audience and the official creators.
        </p>
        <p className="text-gray-300 leading-loose">
          Our dedicated team works tirelessly to aggregate data, track OTT release schedules, and write informative guides. We believe that by educating users about the dangers of piracy and highlighting the superior experience of official platforms, we can contribute to a healthier digital ecosystem for everyone.
        </p>
      </div>
    </div>
  );
}
