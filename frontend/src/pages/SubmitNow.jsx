import React, { useState } from 'react';
import { Send, User, Mail, Phone, MessageSquare } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const SubmitNow = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const apiUrl = process.env.REACT_APP_BACKEND_URL 
        ? `${process.env.REACT_APP_BACKEND_URL}/api/submit`
        : '/api/submit';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        toast.success(data.message || 'Submission sent successfully! We\'ll get back to you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        toast.error(data.detail || 'Failed to send submission. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to send submission. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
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
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Submit <span className="text-cyan-400">Now</span>
          </h1>
          <p className="text-xl text-white/85 leading-relaxed">
            Have a project in mind? Want to collaborate? Get in touch with us and let's create something amazing together.
          </p>
        </div>
      </section>

      {/* Submit Form Section */}
      <section className="pb-20 px-6 md:px-20">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 border border-white/10 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <User className="text-cyan-400" size={28} />
                  Your Information
                </h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-white mb-2 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-white mb-2 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-white mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MessageSquare className="text-cyan-400" size={28} />
                  Your Message
                </h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="subject" className="block text-white mb-2 font-medium">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-white mb-2 font-medium">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project, ideas, or how we can help..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full justify-center"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Now'}
                  <Send size={20} />
                </button>
                <p className="text-white/60 text-sm mt-4 text-center">
                  * Required fields. We'll respond within 24 hours.
                </p>
              </div>
            </form>
          </div>

          {/* Contact Info Below Form */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <Mail className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Email Us</h3>
              <p className="text-white/70 text-sm">john@originalmultimedia.com</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <Phone className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Call Us</h3>
              <p className="text-white/70 text-sm">+1 (647) 821-9227</p>
              <p className="text-white/70 text-sm">+1 (431) 294-9493</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <MessageSquare className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Response Time</h3>
              <p className="text-white/70 text-sm">Within 24 hours</p>
              <p className="text-white/70 text-sm">Monday - Friday</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SubmitNow;
