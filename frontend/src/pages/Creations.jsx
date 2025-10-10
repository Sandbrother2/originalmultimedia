import React, { useState } from 'react';
import { Play, Calendar, Clock } from 'lucide-react';
import { mockCreations, categories } from '../mock';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Creations = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCreations = selectedCategory === 'All' 
    ? mockCreations 
    : mockCreations.filter(creation => creation.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Our <span className="text-cyan-400">Creations</span></h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto">
            Explore our portfolio of award-winning documentaries, commercials, music videos, and films. 
            Each project tells a unique story crafted with passion and precision.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="pb-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 border transition-all duration-400 ${
                  selectedCategory === category
                    ? 'bg-cyan-400 text-black border-cyan-400'
                    : 'bg-white/5 text-white border-white/20 hover:border-cyan-400/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Creations Grid */}
      <section className="pb-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCreations.map((creation) => (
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
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <div className="text-center">
                      <Play className="text-cyan-400 mx-auto mb-3" size={56} />
                      <p className="text-white font-semibold">Watch Now</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/80 border border-cyan-400/30 text-cyan-400 text-sm">
                    {creation.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{creation.title}</h3>
                  <p className="text-white/70 text-base mb-4 leading-relaxed">{creation.description}</p>
                  <div className="flex items-center gap-4 text-white/60 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{creation.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>{creation.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCreations.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No creations found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Creations;
