import React from 'react';
import { TrendingUp, Target, BarChart, Megaphone, Eye, Zap } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const DigitalMarketing = () => {
  const services = [
    {
      icon: Target,
      title: 'Social Media Marketing',
      description: 'Engage your audience across all major platforms with strategic content and targeted campaigns.',
      features: ['Content Strategy', 'Community Management', 'Paid Advertising', 'Analytics & Reporting']
    },
    {
      icon: Megaphone,
      title: 'Brand Development',
      description: 'Build a powerful brand identity that resonates with your target audience and stands out.',
      features: ['Brand Strategy', 'Visual Identity', 'Messaging', 'Brand Guidelines']
    },
    {
      icon: TrendingUp,
      title: 'SEO & Content Marketing',
      description: 'Increase your online visibility and attract quality traffic with optimized content.',
      features: ['Keyword Research', 'On-Page SEO', 'Content Creation', 'Link Building']
    },
    {
      icon: Eye,
      title: 'Video Marketing',
      description: 'Captivate your audience with compelling video content that drives engagement and conversions.',
      features: ['Video Production', 'Video SEO', 'YouTube Strategy', 'Video Ads']
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Make data-driven decisions with comprehensive tracking and performance analysis.',
      features: ['Google Analytics', 'Custom Dashboards', 'ROI Tracking', 'Competitor Analysis']
    },
    {
      icon: Zap,
      title: 'Influencer Marketing',
      description: 'Amplify your reach through strategic partnerships with relevant influencers.',
      features: ['Influencer Outreach', 'Campaign Management', 'Performance Tracking', 'Content Collaboration']
    }
  ];

  const caseStudies = [
    {
      client: 'Tech Startup Launch',
      result: '300% increase in engagement',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    },
    {
      client: 'E-commerce Brand',
      result: '150% ROI in 6 months',
      image: 'https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=800&h=600&fit=crop'
    },
    {
      client: 'Local Restaurant Chain',
      result: '50K+ new followers',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Digital <span className="text-cyan-400">Marketing</span>
          </h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto mb-8">
            Transform your digital presence with data-driven strategies that deliver real results. 
            From social media to SEO, we've got you covered.
          </p>
          <Link to="/submit-now">
            <button className="btn-primary">
              Get Started
              <TrendingUp size={20} />
            </button>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white/5 border border-white/10 p-8 transition-all duration-400 hover:border-cyan-400/50 hover:scale-105">
                <service.icon size={48} className="text-cyan-400 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-white/85 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-white/70 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-cyan-400"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4 text-center">Success Stories</h2>
          <p className="text-xl text-white/70 text-center mb-12">Real results for real businesses</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="group overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all duration-400">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.client}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 bg-white/5">
                  <h3 className="text-xl font-bold text-white mb-2">{study.client}</h3>
                  <p className="text-cyan-400 font-semibold">{study.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-t from-white/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl text-white/85 mb-10 leading-relaxed">
            Let's create a digital marketing strategy that delivers measurable results.
          </p>
          <Link to="/submit-now">
            <button className="btn-primary">
              Start Your Campaign
              <Megaphone size={20} />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DigitalMarketing;