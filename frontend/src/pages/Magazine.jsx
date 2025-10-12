import React, { useState } from 'react';
import { BookOpen, Download, Eye, Calendar } from 'lucide-react';\nimport Header from '../components/Header';
import Footer from '../components/Footer';
import { mockMagazines } from '../mock';

const Magazine = () => {
  const [magazines] = useState(mockMagazines);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Industry Insights', 'Photography', 'Digital Media', 'Marketing', 'Film', 'Creators'];

  const featuredMagazines = magazines.filter(mag => mag.featured);
  const regularMagazines = selectedCategory === 'All'
    ? magazines.filter(mag => !mag.featured)
    : magazines.filter(mag => mag.category === selectedCategory && !mag.featured);

  return (
    <div className=\"min-h-screen bg-black\">
      <Header />

      {/* Hero Section */}
      <section className=\"pb-16 px-6 md:px-20\" style={{ paddingTop: '180px' }}>
        <div className=\"max-w-6xl mx-auto text-center\">
          <BookOpen size={64} className=\"text-cyan-400 mx-auto mb-6\" />
          <h1 className=\"text-5xl md:text-6xl font-bold text-white mb-6\">
            Digital <span className=\"text-cyan-400\">Magazine</span>
          </h1>
          <p className=\"text-xl text-white/85 leading-relaxed max-w-3xl mx-auto\">
            Explore our collection of digital publications featuring industry insights, creative stories, and inspiration from the world of media production.
          </p>
        </div>
      </section>

      {/* Featured Magazines */}
      {featuredMagazines.length > 0 && (
        <section className=\"pb-20 px-6 md:px-20\">
          <div className=\"max-w-6xl mx-auto\">
            <h2 className=\"text-3xl font-bold text-white mb-8\">Latest Issues</h2>
            <div className=\"grid grid-cols-1 md:grid-cols-2 gap-8\">
              {featuredMagazines.map((magazine) => (
                <div 
                  key={magazine.id}
                  className=\"group bg-white/5 border border-white/10 overflow-hidden transition-all duration-400 hover:border-cyan-400/50\"
                >
                  <div className=\"grid grid-cols-1 md:grid-cols-2 gap-6\">
                    <div className=\"aspect-[3/4] overflow-hidden\">
                      <img 
                        src={magazine.coverImage}
                        alt={magazine.title}
                        className=\"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110\"
                      />
                    </div>
                    <div className=\"p-6 flex flex-col justify-between\">
                      <div>
                        <div className=\"inline-block px-3 py-1 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-xs font-semibold mb-3\">
                          {magazine.category}
                        </div>
                        <h3 className=\"text-2xl font-bold text-white mb-3\">{magazine.title}</h3>
                        <p className=\"text-white/85 mb-4 leading-relaxed\">{magazine.description}</p>
                        <div className=\"flex items-center gap-4 text-white/60 text-sm mb-4\">
                          <div className=\"flex items-center gap-2\">
                            <Calendar size={14} />
                            <span>{magazine.issue}</span>
                          </div>
                          <div className=\"flex items-center gap-2\">
                            <BookOpen size={14} />
                            <span>{magazine.pages} pages</span>
                          </div>
                        </div>
                      </div>
                      <div className=\"flex gap-3\">
                        <button className=\"flex-1 px-4 py-3 bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition-all duration-400 flex items-center justify-center gap-2\">
                          <Eye size={18} />
                          Read Now
                        </button>
                        <button className=\"px-4 py-3 bg-white/10 text-white border border-white/20 hover:border-cyan-400 transition-all duration-400 flex items-center justify-center gap-2\">
                          <Download size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter */}
      <section className=\"pb-12 px-6 md:px-20\">
        <div className=\"max-w-6xl mx-auto\">
          <div className=\"flex flex-wrap gap-3\">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 transition-all duration-400 text-sm font-semibold ${
                  selectedCategory === category
                    ? 'bg-cyan-400 text-black'
                    : 'bg-white/5 text-white border border-white/20 hover:border-cyan-400/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Magazine Archive */}
      <section className=\"pb-20 px-6 md:px-20\">
        <div className=\"max-w-6xl mx-auto\">
          <h2 className=\"text-3xl font-bold text-white mb-8\">Archive</h2>
          <div className=\"grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6\">
            {regularMagazines.map((magazine) => (
              <div 
                key={magazine.id}
                className=\"group cursor-pointer\"
              >
                <div className=\"aspect-[3/4] overflow-hidden border border-white/10 mb-4 transition-all duration-400 hover:border-cyan-400/50\">
                  <img 
                    src={magazine.coverImage}
                    alt={magazine.title}
                    className=\"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110\"
                  />
                </div>
                <div className=\"space-y-2\">
                  <div className=\"text-xs text-white/60\">{magazine.issue}</div>
                  <h3 className=\"text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2\">
                    {magazine.title}
                  </h3>
                  <div className=\"text-xs text-white/60\">{magazine.pages} pages</div>
                </div>
              </div>
            ))}
          </div>

          {regularMagazines.length === 0 && (
            <div className=\"text-center py-20\">
              <p className=\"text-white/60 text-xl\">No magazines found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className=\"py-20 px-6 md:px-20 bg-gradient-to-t from-white/5 to-transparent\">
        <div className=\"max-w-4xl mx-auto text-center\">
          <h2 className=\"text-4xl font-bold text-white mb-6\">Never Miss an Issue</h2>
          <p className=\"text-xl text-white/85 mb-8 leading-relaxed\">
            Subscribe to receive our latest digital magazines and exclusive content directly to your inbox.
          </p>
          <div className=\"flex flex-col md:flex-row gap-4 max-w-2xl mx-auto\">
            <input
              type=\"email\"
              placeholder=\"Enter your email address\"
              className=\"flex-1 px-6 py-4 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors\"
            />
            <button className=\"btn-primary justify-center\">
              Subscribe
              <BookOpen size={20} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Magazine;
