import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Check } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const services = [
    'Documentary Production',
    'Commercial Video',
    'Music Video Production',
    'Podcast Recording',
    'Corporate Video',
    'Event Coverage',
    'Post-Production Services',
    'Photography Session',
    'Other'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Use relative URL for Vercel deployment
      const apiUrl = process.env.REACT_APP_BACKEND_URL 
        ? `${process.env.REACT_APP_BACKEND_URL}/api/booking`
        : '/api/booking';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        toast.success(data.message || 'Booking request submitted successfully! Check your email for confirmation.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          time: '',
          message: ''
        });
      } else {
        toast.error(data.detail || 'Failed to submit booking. Please try again.');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error('Failed to submit booking. Please check your connection and try again.');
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
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Book Your <span className="text-cyan-400">Session</span>
          </h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto">
            Ready to bring your vision to life? Schedule a consultation with our team and let's 
            create something extraordinary together.
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="pb-20 px-6 md:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 border border-white/10 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <User className="text-cyan-400" size={28} />
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-white mb-2 font-medium">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Check className="text-cyan-400" size={28} />
                  Service Details
                </h2>
                <div>
                  <label htmlFor="service" className="block text-white mb-2 font-medium">
                    Select Service *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="" className="bg-black">Choose a service...</option>
                    {services.map((service) => (
                      <option key={service} value={service} className="bg-black">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date and Time */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Calendar className="text-cyan-400" size={28} />
                  Preferred Date & Time
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-white mb-2 font-medium">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-white mb-2 font-medium">
                      Preferred Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                    >
                      <option value="" className="bg-black">Select time...</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot} className="bg-black">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MessageSquare className="text-cyan-400" size={28} />
                  Additional Information
                </h2>
                <div>
                  <label htmlFor="message" className="block text-white mb-2 font-medium">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us more about your project, budget, timeline, and any specific requirements..."
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button type="submit" className="btn-primary w-full justify-center">
                  Submit Booking Request
                  <Calendar size={20} />
                </button>
                <p className="text-white/60 text-sm mt-4 text-center">
                  * Required fields. We'll contact you within 24 hours to confirm your booking.
                </p>
              </div>
            </form>
          </div>

          {/* Contact Info Below Form */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <Mail className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Email Us</h3>
              <p className="text-white/70 text-sm">info@originalmultimedia.com</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <Phone className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Call Us</h3>
              <p className="text-white/70 text-sm">+1 (647) 821-9227</p>
              <p className="text-white/70 text-sm">+1 (431) 294-9493</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <Clock className="text-cyan-400 mx-auto mb-3" size={32} />
              <h3 className="text-white font-semibold mb-2">Business Hours</h3>
              <p className="text-white/70 text-sm">Mon-Fri: 9AM - 6PM</p>
              <p className="text-white/70 text-sm">Sat-Sun: By Appointment</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Booking;
