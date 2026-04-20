import React, { useState } from 'react';
import { ArrowRight, Code2, Smartphone, Cloud, BrainCircuit, ShieldCheck, Layers } from 'lucide-react';

// Representative service showcases — not fake client case studies
const projects = [
  {
    title: 'Custom Web Applications',
    category: 'Web Development',
    description: 'We build fast, responsive web apps tailored to your business workflows — from internal dashboards to customer-facing portals.',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
    highlights: ['Responsive across all devices', 'SEO-optimized builds', 'Scalable architecture'],
    icon: Code2,
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Mobile App Development',
    category: 'Mobile',
    description: 'Native and cross-platform mobile applications for iOS and Android, designed for performance and a smooth user experience.',
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    highlights: ['iOS & Android', 'Offline-capable', 'Push notifications'],
    icon: Smartphone,
    color: 'from-orange-500 to-orange-600',
  },
  {
    title: 'Cloud Infrastructure',
    category: 'Cloud',
    description: 'Cloud architecture, migration, and DevOps services that make your systems reliable, secure, and cost-efficient.',
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes', 'Docker'],
    highlights: ['High availability', 'Auto-scaling', 'Cost optimisation'],
    icon: Cloud,
    color: 'from-red-500 to-red-600',
  },
  {
    title: 'AI & Machine Learning',
    category: 'AI/ML',
    description: 'Data pipelines, predictive models, and AI integrations that turn your raw data into actionable business intelligence.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'FastAPI'],
    highlights: ['Custom model training', 'API integration', 'NLP & vision'],
    icon: BrainCircuit,
    color: 'from-purple-500 to-purple-600',
  },
  {
    title: 'Cybersecurity Services',
    category: 'Security',
    description: 'Security audits, penetration testing, and secure-by-design development practices to protect your business and users.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['OWASP', 'Penetration Testing', 'SSL/TLS', 'SIEM', 'Zero Trust'],
    highlights: ['Vulnerability assessments', 'Compliance support', 'Security training'],
    icon: ShieldCheck,
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Digital Transformation',
    category: 'Strategy',
    description: 'End-to-end digitalisation of legacy workflows — from process mapping and tooling to change management and rollout.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Process Automation', 'ERP Integration', 'API Gateways', 'Analytics'],
    highlights: ['Legacy modernisation', 'Workflow automation', 'Team enablement'],
    icon: Layers,
    color: 'from-slate-500 to-slate-600',
  },
];

const categories = ['All', 'Web Development', 'Mobile', 'Cloud', 'AI/ML', 'Security', 'Strategy'];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4">
            <Layers className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="font-semibold text-xs sm:text-sm">What We Do</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Services &{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
            From a single feature to a full digital transformation — here's how we help businesses build and grow.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12" role="group" aria-label="Filter services by category">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-orange-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filtered.map((project, index) => {
            const Icon = project.icon;
            return (
              <article key={index} className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 group">
                {/* Image */}
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  <div className={`absolute top-3 left-3 w-10 h-10 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1 mb-4">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-center space-x-2 text-xs text-slate-600">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" aria-hidden="true"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center space-x-1.5 text-blue-600 font-semibold hover:text-blue-700 transition-colors group/link text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    <span>Discuss this service</span>
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Have a project in mind?
            </h3>
            <p className="text-base sm:text-lg text-slate-300 mb-4 sm:mb-6 max-w-2xl mx-auto">
              Tell us what you're building and we'll put together the right team for the job.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-orange-500 text-white px-6 sm:px-8 py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-800"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
