import React from 'react';
import { MapPin, Calendar, Users, Award, TrendingUp, Globe } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Canada2025 = () => {
  const milestones = [
    {
      quarter: 'Q1 2025',
      title: 'National Expansion Launch',
      description: 'Expanding our media production services across major Canadian cities including Vancouver, Toronto, Montreal, and Calgary.',
      icon: Globe,
      status: 'in-progress'
    },
    {
      quarter: 'Q2 2025',
      title: 'Studio Infrastructure',
      description: 'Opening state-of-the-art recording studios in Winnipeg with cutting-edge equipment for podcast and video production.',
      icon: Award,
      status: 'upcoming'
    },
    {
      quarter: 'Q3 2025',
      title: 'Talent Network Growth',
      description: 'Building a network of 100+ Canadian creators, directors, and media professionals across the country.',
      icon: Users,
      status: 'upcoming'
    },
    {
      quarter: 'Q4 2025',
      title: 'International Projects',
      description: 'Launching international collaborations and showcasing Canadian talent on the global stage.',
      icon: TrendingUp,
      status: 'upcoming'
    }
  ];

  const initiatives = [
    {
      title: 'Indigenous Voices Initiative',
      description: 'Dedicated program to amplify Indigenous Canadian stories and perspectives through documentary and podcast series.',
      impact: '20+ Projects',
      color: 'cyan'
    },
    {
      title: 'Youth Creator Program',
      description: 'Mentorship and training program for emerging Canadian creators aged 18-25, providing equipment and guidance.',
      impact: '50+ Mentees',
      color: 'red'
    },
    {
      title: 'Sustainable Production',
      description: 'Commitment to carbon-neutral production practices and eco-friendly studio operations.',
      impact: '100% Green',
      color: 'cyan'
    },
    {
      title: 'Cultural Exchange Series',
      description: 'Cross-provincial documentary series highlighting Canada\'s diverse cultures and communities.',
      impact: '13 Episodes',
      color: 'red'
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-20 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block px-6 py-2 bg-red-600/10 border border-red-600/30 text-red-500 text-sm mb-6 font-semibold tracking-wider">
            VISION 2025
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Canada <span className="text-cyan-400">2025</span>
          </h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto mb-8">
            Our ambitious roadmap to transform Canadian media production and storytelling. 
            Building the future of content creation from coast to coast to coast.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-8 py-4 bg-white/5 border border-white/10">
              <p className="text-3xl font-bold text-cyan-400">10+</p>
              <p className="text-white/70 text-sm">New Cities</p>
            </div>
            <div className="px-8 py-4 bg-white/5 border border-white/10">
              <p className="text-3xl font-bold text-cyan-400">100+</p>
              <p className="text-white/70 text-sm">Projects</p>
            </div>
            <div className="px-8 py-4 bg-white/5 border border-white/10">
              <p className="text-3xl font-bold text-cyan-400">$5M+</p>
              <p className="text-white/70 text-sm">Investment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">2025 Roadmap</h2>
          <p className="text-xl text-white/70 text-center mb-16">Our strategic milestones for growth and impact</p>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative">
                {index !== milestones.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-transparent hidden md:block"></div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                  <div className="md:col-span-1">
                    <div className={`inline-block px-4 py-2 text-sm font-bold ${
                      milestone.status === 'in-progress' 
                        ? 'bg-cyan-400/10 border border-cyan-400/30 text-cyan-400'
                        : 'bg-white/5 border border-white/20 text-white/60'
                    }`}>
                      {milestone.quarter}
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <div className="bg-white/5 border border-white/10 p-8 transition-all duration-400 hover:border-cyan-400/50 relative">
                      <div className="absolute -left-4 top-8 w-8 h-8 bg-cyan-400 border-4 border-black flex items-center justify-center hidden md:flex">
                        <milestone.icon size={16} className="text-black" />
                      </div>
                      <div className="flex items-start gap-4">
                        <milestone.icon size={32} className="text-cyan-400 flex-shrink-0 md:hidden" />
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                          <p className="text-white/85 leading-relaxed">{milestone.description}</p>
                          {milestone.status === 'in-progress' && (
                            <div className="mt-4 inline-block px-3 py-1 bg-cyan-400 text-black text-xs font-semibold">
                              IN PROGRESS
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Initiatives */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Key Initiatives</h2>
          <p className="text-xl text-white/70 text-center mb-16">Programs driving positive impact across Canada</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((initiative, index) => (
              <div 
                key={index} 
                className={`bg-white/5 border p-8 transition-all duration-400 hover:scale-105 ${
                  initiative.color === 'cyan' 
                    ? 'border-cyan-400/20 hover:border-cyan-400'
                    : 'border-red-600/20 hover:border-red-600'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{initiative.title}</h3>
                  <div className={`px-3 py-1 text-xs font-bold ${
                    initiative.color === 'cyan'
                      ? 'bg-cyan-400/10 border border-cyan-400/30 text-cyan-400'
                      : 'bg-red-600/10 border border-red-600/30 text-red-500'
                  }`}>
                    {initiative.impact}
                  </div>
                </div>
                <p className="text-white/85 leading-relaxed">{initiative.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-t from-white/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/5 border border-white/10 p-12 text-center">
            <MapPin size={48} className="text-cyan-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-6">Coast to Coast Coverage</h2>
            <p className="text-xl text-white/85 leading-relaxed mb-8 max-w-3xl mx-auto">
              By the end of 2025, Original Media Production will have active operations in 10+ major Canadian cities, 
              bringing world-class production capabilities to every region.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {['Vancouver', 'Calgary', 'Edmonton', 'Winnipeg', 'Toronto', 'Ottawa', 'Montreal', 'Quebec City', 'Halifax', 'St. John\'s'].map((city) => (
                <div key={city} className="px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-sm font-semibold">
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join Us on This Journey</h2>
          <p className="text-xl text-white/85 mb-10 leading-relaxed">
            Be part of Canada's media revolution. Whether you're a creator, partner, or client, 
            there's a place for you in our 2025 vision.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="btn-primary">
              Partner With Us
              <Users size={20} />
            </button>
            <button className="btn-secondary">
              View Opportunities
              <TrendingUp size={20} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Canada2025;
