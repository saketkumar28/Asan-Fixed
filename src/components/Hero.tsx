import React from 'react';
import { ArrowRight, TrendingUp, Users, Award, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-slate-800 to-orange-900 pt-16 sm:pt-20 lg:pt-24">
      {/* Background pattern */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(239,68,68,0.1),transparent_50%)]"></div>
      </div>

      {/* Decorative floating dots */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-orange-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-red-400 rounded-full animate-ping delay-500"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-[1.1] tracking-tight">
            Transform Your Business with
            <span className="block bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 bg-clip-text text-transparent mt-1 sm:mt-2">
              Expert IT Solutions
            </span>
          </h1>

          <div className="max-w-4xl mx-auto mb-6 sm:mb-8">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 leading-relaxed font-light">
              We build web applications, mobile apps, cloud infrastructure, and AI-powered systems
              for businesses that are serious about growth.
            </p>
          </div>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
            {[
              { icon: CheckCircle, text: '24/7 Support' },
              { icon: CheckCircle, text: 'On-Time Delivery' },
              { icon: CheckCircle, text: 'Scalable Solutions' },
              { icon: CheckCircle, text: 'Experienced Team' },
            ].map((benefit, index) => (
              <div key={index} className="flex items-center space-x-1.5 sm:space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 border border-white/20">
                <benefit.icon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                <span className="text-white font-medium text-xs sm:text-sm whitespace-nowrap">{benefit.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 max-w-lg sm:max-w-none mx-auto">
            <a
              href="#contact"
              className="group bg-gradient-to-r from-blue-500 to-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="group bg-white/10 backdrop-blur-sm text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
          </div>

          {/* Stats — conservative, verifiable */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { icon: TrendingUp, number: 'Web', label: 'Development', sublabel: 'Custom solutions', color: 'from-blue-500 to-blue-600' },
              { icon: Users, number: 'Mobile', label: 'Applications', sublabel: 'iOS & Android', color: 'from-orange-500 to-orange-600' },
              { icon: Award, number: 'Cloud', label: 'Infrastructure', sublabel: 'Scalable & secure', color: 'from-red-500 to-red-600' },
              { icon: CheckCircle, number: 'AI/ML', label: 'Solutions', sublabel: 'Data-driven growth', color: 'from-blue-600 to-orange-500' },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${stat.color} rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" aria-hidden="true" />
                </div>
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-slate-300 font-semibold text-xs sm:text-sm lg:text-base">{stat.label}</div>
                <div className="text-slate-400 text-xs hidden sm:block">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2" aria-hidden="true">
        <div className="flex flex-col items-center space-y-2 animate-bounce">
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 sm:h-3 bg-white/50 rounded-full mt-1 sm:mt-2 animate-pulse"></div>
          </div>
          <span className="text-white/60 text-xs font-medium hidden sm:block">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
