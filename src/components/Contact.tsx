import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Users, Award, MessageSquare, Calendar, Globe, Shield, Loader2, AlertCircle } from 'lucide-react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string;
const ACCESS_KEY = import.meta.env.VITE_CONTACT_FORM_ACCESS_KEY as string;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    timeline: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      if (!ENDPOINT || !ACCESS_KEY || ACCESS_KEY === 'YOUR_WEB3FORMS_KEY_HERE') {
        // Fallback: open mailto when no endpoint is configured
        const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:projects@asaninnovators.com?subject=${subject}&body=${body}`;
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', budget: '', timeline: '', service: '', message: '' });
        return;
      }

      const payload = {
        access_key: ACCESS_KEY,
        subject: `New Project Inquiry from ${formData.name} — ASAN Innovators`,
        from_name: formData.name,
        ...formData,
      };

      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed. Please try again.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', budget: '', timeline: '', service: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please email us directly at projects@asaninnovators.com');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === 'error') setStatus('idle');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 8121253906',
      subtitle: 'Mon–Sat, 9 AM – 8 PM IST',
      color: 'from-blue-500 to-blue-600',
      action: 'tel:+918121253906'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'projects@asaninnovators.com',
      subtitle: 'We reply within one business day',
      color: 'from-orange-500 to-orange-600',
      action: 'mailto:projects@asaninnovators.com'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'Ground Floor No. 33, NMIT College Road',
      subtitle: 'Yelahanka, Jayamuni Nagar, Bengaluru 560064',
      color: 'from-red-500 to-red-600',
      action: 'https://maps.google.com/?q=NMIT+College+Road+Yelahanka+Bengaluru'
    }
  ];

  const whyChooseUs = [
    { icon: Clock, title: 'Quick Turnaround', description: 'Project kick-off within days of alignment' },
    { icon: Users, title: 'Dedicated Team', description: 'Experienced engineers on every engagement' },
    { icon: Award, title: 'Quality Focus', description: 'Rigorous testing before every delivery' },
    { icon: MessageSquare, title: 'Clear Communication', description: 'Regular updates throughout the project' },
    { icon: Shield, title: 'Secure & Reliable', description: 'Security-first development practices' },
    { icon: Globe, title: 'Remote-Ready', description: 'Seamless collaboration across time zones' },
  ];

  const budgetRanges = ['Under ₹5 Lakhs', '₹5–10 Lakhs', '₹10–25 Lakhs', '₹25–50 Lakhs', '₹50 Lakhs+', "Let's discuss"];
  const timelines = ['1–3 months', '3–6 months', '6–12 months', '12+ months', 'Ongoing partnership'];
  const services = ['Web Development', 'Mobile App Development', 'Cloud Infrastructure', 'AI & Machine Learning', 'Cybersecurity', 'Digital Transformation', 'E-commerce Solutions', 'Custom Software Development'];

  const officeHours = [
    { day: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
    { day: 'Saturday', hours: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4">
            <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="font-semibold text-xs sm:text-sm">Get In Touch</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight leading-tight">
            Let's Build Something
            <span className="block bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>
          <p className="max-w-4xl mx-auto text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed font-light">
            Ready to transform your business with the right technology? Tell us about your project and we'll be in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Connect With Us</h3>

            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.action}
                  target={item.action.startsWith('http') ? '_blank' : '_self'}
                  rel={item.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group block"
                >
                  <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm sm:text-base font-semibold text-white mb-0.5">{item.title}</h4>
                      <p className="text-white font-medium mb-0.5 text-xs sm:text-sm break-words">{item.content}</p>
                      <p className="text-slate-400 text-xs">{item.subtitle}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Office Hours */}
            <div className="bg-gradient-to-br from-blue-500/10 to-orange-500/10 backdrop-blur-sm p-4 sm:p-6 rounded-lg sm:rounded-xl border border-blue-500/20 mb-4 sm:mb-6">
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4 flex items-center">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" aria-hidden="true" />
                Office Hours
              </h4>
              <div className="space-y-1.5 sm:space-y-2">
                {officeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-white font-medium text-xs sm:text-sm">{schedule.day}</span>
                    <span className="text-blue-400 font-semibold text-xs sm:text-sm">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm p-4 sm:p-6 rounded-lg sm:rounded-xl border border-orange-500/20">
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Why Choose ASAN Innovators?</h4>
              <div className="space-y-2 sm:space-y-3">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-3 h-3 sm:w-4 sm:h-4 text-white" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h5 className="text-white font-semibold mb-0.5 text-xs sm:text-sm">{item.title}</h5>
                      <p className="text-slate-300 text-xs">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-white/10">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Start Your Project</h3>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Sent!</h4>
                  <p className="text-slate-300 max-w-sm">
                    Thank you for reaching out. We'll review your project details and get back to you within one business day.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6">
                  {status === 'error' && (
                    <div role="alert" className="flex items-start space-x-3 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-red-300 text-sm">{errorMsg}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text" id="name" name="name" value={formData.name} onChange={handleChange}
                        required autoComplete="name"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                        required autoComplete="email"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Phone Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange}
                        required autoComplete="tel"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Company Name
                      </label>
                      <input
                        type="text" id="company" name="company" value={formData.company} onChange={handleChange}
                        autoComplete="organization"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                      Service Required <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="service" name="service" value={formData.service} onChange={handleChange} required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                    >
                      <option value="" className="bg-slate-800">Select a service</option>
                      {services.map((s) => <option key={s} value={s} className="bg-slate-800">{s}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="budget" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Project Budget
                      </label>
                      <select
                        id="budget" name="budget" value={formData.budget} onChange={handleChange}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                      >
                        <option value="" className="bg-slate-800">Select budget range</option>
                        {budgetRanges.map((r) => <option key={r} value={r} className="bg-slate-800">{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                        Timeline
                      </label>
                      <select
                        id="timeline" name="timeline" value={formData.timeline} onChange={handleChange}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                      >
                        <option value="" className="bg-slate-800">Select timeline</option>
                        {timelines.map((t) => <option key={t} value={t} className="bg-slate-800">{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-white mb-1.5 sm:mb-2">
                      Project Details <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message" name="message" value={formData.message} onChange={handleChange}
                      required rows={5}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none text-sm"
                      placeholder="Describe your project goals, requirements, and any specific challenges..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-gradient-to-r from-blue-500 to-orange-500 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" aria-hidden="true" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                        <span>Send Project Details</span>
                      </>
                    )}
                  </button>

                  <p className="text-slate-400 text-xs text-center">
                    Your information is kept confidential and used only to respond to your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold text-xs sm:text-sm">Prefer to speak directly?</p>
              <p className="text-slate-300 text-xs">Call or WhatsApp us during business hours</p>
            </div>
            <div className="flex gap-2">
              <a href="tel:+918121253906" className="bg-white/10 hover:bg-white/20 text-white px-4 sm:px-5 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300">
                Call
              </a>
              <a href="https://wa.me/918121253906" target="_blank" rel="noopener noreferrer" className="bg-green-600/80 hover:bg-green-600 text-white px-4 sm:px-5 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
