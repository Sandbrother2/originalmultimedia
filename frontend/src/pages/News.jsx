import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { mockNews } from '../mock';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Company News', 'Milestone', 'Community', 'Projects', 'Education', 'Industry Insights', 'Sustainability', 'Partnerships'];
  
  const featuredNews = mockNews.filter(news => news.featured);
  const regularNews = mockNews.filter(news => !news.featured);
  
  const filteredNews = selectedCategory === 'All' 
    ? regularNews 
    : regularNews.filter(news => news.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Latest <span className="text-cyan-400">News</span>
          </h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto">
            Stay updated with the latest developments, projects, and announcements from Original Media Production and Canada Cafe Podcast.
          </p>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews.length > 0 && (
        <section className="pb-20 px-6 md:px-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">Featured Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredNews.map((news) => (
                <div 
                  key={news.id}
                  className="group bg-white/5 border border-white/10 overflow-hidden transition-all duration-400 hover:border-cyan-400/50"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="px-3 py-1 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-xs font-semibold">
                        {news.category}
                      </div>
                      <div className="flex items-center gap-2 text-white/60 text-sm">
                        <Calendar size={14} />
                        <span>{new Date(news.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-white/85 mb-4 leading-relaxed">{news.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/70 text-sm">
                        <User size={16} />
                        <span>{news.author}</span>
                      </div>
                      <button className="flex items-center gap-2 text-cyan-400 hover:gap-3 transition-all duration-400">
                        Read More
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter Section */}
      <section className="pb-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Tag className="text-white/60" size={20} />
            <span className="text-white/60 text-sm font-semibold">Filter by Category:</span>
          </div>
          <div className="flex flex-wrap gap-3">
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

      {/* All News */}
      <section className="pb-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">All News</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <div 
                key={news.id}
                className="group bg-white/5 border border-white/10 overflow-hidden transition-all duration-400 hover:border-cyan-400/50"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-col gap-2 mb-3">
                    <div className="inline-block self-start px-3 py-1 bg-white/5 border border-white/20 text-white/70 text-xs font-semibold">
                      {news.category}
                    </div>
                    <div className="flex items-center gap-2 text-white/60 text-xs">
                      <Calendar size={12} />
                      <span>{new Date(news.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-white/70 text-sm mb-4 leading-relaxed line-clamp-3">{news.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/60 text-xs">
                      <User size={14} />
                      <span>{news.author}</span>
                    </div>
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors text-xs font-semibold">
                      Read →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No news found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-t from-white/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Stay Updated</h2>
          <p className="text-xl text-white/85 mb-8 leading-relaxed">
            Subscribe to our newsletter for the latest news, project updates, and exclusive content.
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
            />
            <button className="btn-primary justify-center">
              Subscribe
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
