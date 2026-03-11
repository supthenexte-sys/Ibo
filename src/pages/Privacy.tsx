import { Helmet } from 'react-helmet-async';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Privacy Policy - iBomma Movie Info</title>
        <meta name="description" content="Privacy Policy for ibomma.2bd.net. Learn how we handle your data and our commitment to safe, legal movie information." />
      </Helmet>

      <div className="prose prose-invert prose-green max-w-none">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-8">Privacy Policy</h1>
        
        <p className="text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">1. Introduction</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          Welcome to <strong>ibomma.2bd.net</strong>. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
        </p>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">2. Important Notice Regarding Content</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          Please be aware that <strong>ibomma.2bd.net</strong> is strictly an informational website. We do not host, upload, or distribute any copyrighted material, movies, or illegal content. Our platform is designed to provide movie information, reviews, and guides to official OTT platforms.
        </p>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">3. The Data We Collect About You</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-6">
          <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
          <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
        </ul>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">4. How We Use Your Data</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-300 mb-6">
          <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
          <li>Where we need to comply with a legal obligation.</li>
        </ul>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">5. Third-Party Links</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          This website may include links to third-party websites, plug-ins and applications (such as official OTT platforms like Netflix, Amazon Prime, etc.). Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements.
        </p>

        <h2 className="text-2xl font-bold text-green-400 mt-8 mb-4">6. Contact Us</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          If you have any questions about this privacy policy or our privacy practices, please contact us via our Contact page.
        </p>
      </div>
    </div>
  );
}
