import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { mockTeamMembers } from '../mock';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/sonner';
import { toast } from 'sonner';

const MeetUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Toaster position="top-center" />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Meet the <span className="text-cyan-400">Team</span></h1>
          <p className="text-xl text-white/85 leading-relaxed">
            We're a passionate group of creators, storytellers, and innovators dedicated to producing 
            exceptional content that resonates with audiences worldwide.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/vgihsuqy_Original%20Media%20Production%20Logo.png"
                alt="Original Media Production"
                className="w-full max-w-md"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Original Media Production</h2>
              <p className="text-lg text-white/85 mb-4 leading-relaxed">
                Founded with a vision to create compelling visual narratives, Original Media Production has grown 
                into a full-service production company specializing in documentaries, commercials, music videos, and branded content.
              </p>
              <p className="text-lg text-white/85 leading-relaxed">
                Our team combines technical expertise with creative vision to deliver productions that exceed expectations 
                and leave lasting impressions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Canada Cafe Podcast</h2>
              <p className="text-lg text-white/85 mb-4 leading-relaxed">
                Canada Cafe Podcast is where engaging conversations happen. We sit down with industry leaders, 
                creative minds, and fascinating individuals to explore their stories, insights, and experiences.
              </p>
              <p className="text-lg text-white/85 leading-relaxed">
                Through authentic dialogue and thoughtful exploration, we create content that informs, inspires, 
                and entertains our growing community of listeners.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/im7ly43k_Canada%20Cafe%20Podcast%20Logo.png"
                alt="Canada Cafe Podcast"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {mockTeamMembers.map((member) => (
              <div 
                key={member.id} 
                className="bg-white/5 border border-white/10 overflow-hidden transition-all duration-400 hover:border-cyan-400/50 group"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={member.name === 'John Abdelnour' ? { objectPosition: 'center 30%' } : {}}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-cyan-400 text-base mb-3">{member.role}</p>
                  <p className="text-white/70 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-6 md:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h2>
            <p className="text-xl text-white/85">Let's discuss your next project</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 border border-cyan-400/30">
                    <Mail className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Email</p>
                    <p className="text-white/70">info@originalmultimedia.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 border border-cyan-400/30">
                    <Phone className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Phone</p>
                    <p className="text-white/70">+1 (647) 821-9227</p>
                    <p className="text-white/70">+1 (431) 294-9493</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-400/10 border border-cyan-400/30">
                    <MapPin className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Location</p>
                    <p className="text-white/70">Winnipeg, Manitoba, Canada</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white mb-2 font-medium">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-white mb-2 font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-white mb-2 font-medium">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-white mb-2 font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Send Message
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MeetUs;
