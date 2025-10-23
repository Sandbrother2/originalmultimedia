import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Mic } from 'lucide-react';
import { mockCreations, mockPodcastEpisodes } from '../mock';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  const featuredCreations = mockCreations.slice(0, 3);
  const latestEpisode = mockPodcastEpisodes[0];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pb-20 px-6 md:px-20 overflow-hidden" style={{ paddingTop: '180px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                <a href="https://sabaho.ca" target="_blank" rel="noopener noreferrer" className="sabaho-hero">Sabaho</a> Canada
              </h1>
              <p className="text-xl text-white/85 mb-8 leading-relaxed">
                Original Media Production brings your vision to life through exceptional storytelling, 
                cutting-edge production, and the engaging conversations of Canada Cafe Podcast.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/creations">
                  <button className="btn-primary">
                    View Our Work
                    <ArrowRight size={20} />
                  </button>
                </Link>
                <Link to="/podcast">
                  <button className="btn-secondary">
                    Listen to Podcast
                    <Mic size={20} />
                  </button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/im7ly43k_Canada%20Cafe%20Podcast%20Logo.png"
                alt="Canada Cafe Podcast"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Creations */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Creations</h2>
              <p className="text-xl text-white/70">Showcasing our latest and greatest work</p>
            </div>
            <Link to="/creations" className="hidden md:block">
              <button className="btn-secondary">View All</button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCreations.map((creation) => (
              <div 
                key={creation.id} 
                className="group relative overflow-hidden bg-white/5 border border-white/10 transition-all duration-400 hover:border-cyan-400/50"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={creation.thumbnail} 
                    alt={creation.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <Play className="text-cyan-400" size={48} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-sm mb-3">
                    {creation.category}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{creation.title}</h3>
                  <p className="text-white/70 text-base">{creation.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="md:hidden mt-8 text-center">
            <Link to="/creations">
              <button className="btn-secondary">View All Creations</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Podcast Episode */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block px-4 py-2 bg-red-600/10 border border-red-600/30 text-red-500 text-sm mb-4">
                  LATEST EPISODE
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{latestEpisode.title}</h2>
                <p className="text-lg text-white/85 mb-6 leading-relaxed">{latestEpisode.description}</p>
                <div className="flex items-center gap-6 mb-8 text-white/70">
                  <span>Season {latestEpisode.season}, Episode {latestEpisode.episode}</span>
                  <span>•</span>
                  <span>{latestEpisode.duration}</span>
                </div>
                <Link to="/podcast">
                  <button className="btn-primary">
                    Listen Now
                    <Play size={20} />
                  </button>
                </Link>
              </div>
              <div className="relative">
                <img 
                  src={latestEpisode.thumbnail}
                  alt={latestEpisode.title}
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Create Something Amazing?</h2>
          <p className="text-xl text-white/85 mb-10 leading-relaxed">
            Let's collaborate on your next project. From concept to completion, we're here to bring your vision to life.
          </p>
          <Link to="/meet-us">
            <button className="btn-primary">
              Get in Touch
              <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
