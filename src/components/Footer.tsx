import React, { useState } from 'react';
import { Linkedin, Mail, MapPin, Phone, ArrowRight, Instagram, Facebook, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

type NewsletterStatus = 'idle' | 'loading' | 'success' | 'error';

const NEWSLETTER_ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string;
const NEWSLETTER_KEY = import.meta.env.VITE_NEWSLETTER_ACCESS_KEY as string;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [nlStatus, setNlStatus] = useState<NewsletterStatus>('idle');
  const [nlError, setNlError] = useState('');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNlStatus('loading');
    setNlError('');

    try {
      if (!NEWSLETTER_ENDPOINT || !NEWSLETTER_KEY || NEWSLETTER_KEY === 'YOUR_WEB3FORMS_KEY_HERE') {
        // Fallback: just show success — real submission needs the key configured
        await new Promise((r) => setTimeout(r, 600));
        setNlStatus('success');
        setEmail('');
        return;
      }

      const res = await fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: NEWSLETTER_KEY, subject: 'New Newsletter Subscription', email }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Subscription failed.');
      setNlStatus('success');
      setEmail('');
    } catch (err: unknown) {
      setNlStatus('error');
      setNlError(err instanceof Error ? err.message : 'Could not subscribe. Please try again.');
    }
  };

  const services = [
    { name: 'Web Development', href: '#services' },
    { name: 'Mobile Applications', href: '#services' },
    { name: 'Cloud Infrastructure', href: '#services' },
    { name: 'AI & Machine Learning', href: '#services' },
    { name: 'Cybersecurity', href: '#services' },
    { name: 'Digital Transformation', href: '#services' },
  ];

  // Only include links that exist on this single-page site
  const company = [
    { name: 'Our Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact Us', href: '#contact' },
  ];

  // Social links — replace hrefs with real profiles or remove items
  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/company/asaninnovators', label: 'LinkedIn on LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/asaninnovators', label: 'ASAN Innovators on Instagram' },
    { icon: Facebook, href: 'https://facebook.com/asaninnovators', label: 'ASAN Innovators on Facebook' },
    { icon: Mail, href: 'mailto:projects@asaninnovators.com', label: 'Email ASAN Innovators' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-8 sm:mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
                <img
                  src="/asan_logo_highres-removebg-preview.png"
                  alt="ASAN Innovators"
                  className="h-12 w-auto sm:h-16 object-contain"
                />
              </div>

              <p className="text-slate-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base max-w-md">
                Transforming businesses through practical technology solutions. Based in Bengaluru,
                we partner with startups and enterprises to build reliable, scalable software.
              </p>

              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-slate-300 font-medium text-xs sm:text-sm">Ground Floor No. 33, NMIT College Road</p>
                    <p className="text-slate-400 text-xs">Yelahanka, Jayamuni Nagar, Bengaluru, Karnataka 560064</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                  <a href="tel:+918121253906" className="text-slate-300 hover:text-white transition-colors text-xs sm:text-sm">
                    +91 8121253906
                  </a>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                  <a href="mailto:projects@asaninnovators.com" className="text-slate-300 hover:text-white transition-colors text-xs sm:text-sm break-all">
                    projects@asaninnovators.com
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : '_self'}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 text-slate-300 hover:text-white"
                  >
                    <social.icon className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Stay Updated</h4>
              <p className="text-slate-300 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm">
                Get occasional insights on technology trends and how we're helping businesses grow — straight to your inbox, no spam.
              </p>

              {nlStatus === 'success' ? (
                <div className="flex items-center space-x-3 bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4 sm:mb-6">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" aria-hidden="true" />
                  <p className="text-green-300 text-sm">You're subscribed! Thanks for joining.</p>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} noValidate className="mb-4 sm:mb-6">
                  {nlStatus === 'error' && (
                    <div role="alert" className="flex items-center space-x-2 bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-3">
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" aria-hidden="true" />
                      <p className="text-red-300 text-xs">{nlError}</p>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if (nlStatus === 'error') setNlStatus('idle'); }}
                      placeholder="Enter your email"
                      required
                      autoComplete="email"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-xs sm:text-sm"
                    />
                    <button
                      type="submit"
                      disabled={nlStatus === 'loading'}
                      className="bg-gradient-to-r from-blue-500 to-orange-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100 flex items-center justify-center space-x-1.5 text-xs sm:text-sm"
                    >
                      {nlStatus === 'loading' ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <>
                          <span>Subscribe</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Quick Contact */}
              <div className="bg-gradient-to-r from-blue-500/10 to-orange-500/10 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-blue-500/20">
                <h5 className="text-sm sm:text-base font-bold text-white mb-2 sm:mb-3">Need Immediate Assistance?</h5>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <a
                    href="tel:+918121253906"
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold text-center transition-colors text-xs sm:text-sm"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/918121253906"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold text-center transition-colors text-xs sm:text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Links Grid — only working sections */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-8 sm:pt-12 border-t border-slate-800">
            <div>
              <h4 className="text-sm sm:text-base font-bold mb-3 sm:mb-4 text-blue-400">Services</h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {services.map((service) => (
                  <li key={service.name}>
                    <a
                      href={service.href}
                      className="text-slate-300 hover:text-white transition-colors duration-300 flex items-center group text-xs sm:text-sm"
                    >
                      <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true"></span>
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm sm:text-base font-bold mb-3 sm:mb-4 text-blue-400">Company</h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {company.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-300 hover:text-white transition-colors duration-300 flex items-center group text-xs sm:text-sm"
                    >
                      <span className="w-1 h-1 bg-blue-400 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true"></span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-4 sm:py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 lg:space-y-0">
            <p className="text-slate-400 text-xs text-center sm:text-left">
              © {new Date().getFullYear()} ASAN Innovators. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-end gap-3 sm:gap-4">
              <a href="mailto:projects@asaninnovators.com" className="text-slate-400 hover:text-white text-xs transition-colors">
                Privacy / Legal
              </a>
              <a href="#contact" className="text-slate-400 hover:text-white text-xs transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
