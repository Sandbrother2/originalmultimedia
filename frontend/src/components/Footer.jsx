import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/25 mt-40" style={{ minHeight: '150px' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/vgihsuqy_Original%20Media%20Production%20Logo.png" 
              alt="Original Media" 
              className="mb-6"
              style={{ height: '100px' }}
            />
            <p className="text-white/85 text-base mb-6 max-w-md">
              Creating exceptional media content and hosting engaging conversations through Canada Cafe Podcast. We bring stories to life.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-cyan-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-white/60 hover:text-cyan-400 transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="text-white/60 hover:text-cyan-400 transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/creations" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Our Creations
                </Link>
              </li>
              <li>
                <Link to="/podcast" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Podcast
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  News
                </Link>
              </li>
              <li>
                <Link to="/submit-now" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Submit Now
                </Link>
              </li>
              <li>
                <Link to="/radio" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Radio
                </Link>
              </li>
              <li>
                <Link to="/digital-marketing" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/magazine" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Magazine
                </Link>
              </li>
              <li>
                <Link to="/canada-2025" className="text-white/70 hover:text-cyan-400 transition-colors text-base">
                  Canada 2025
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70 text-base">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>john@originalmultimedia.com</span>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-base">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <span>+1 (647) 821-9227</span>
                  <span>+1 (431) 294-9493</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-base">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Winnipeg, Manitoba, Canada</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/25 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2024 Original Media Production. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/60 hover:text-cyan-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-cyan-400 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
