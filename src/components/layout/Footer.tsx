import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="bg-dark-slate pt-20 pb-10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex flex-col items-start gap-4 mb-6 group">
              <div className="flex items-center gap-3">
                <Logo className="w-12 h-12 text-brand-red group-hover:text-brand-red-dark transition-colors" />
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-white uppercase leading-none">
                    VISIONARY ELECTRIC INC
                  </span>
                  <span className="text-[0.65rem] font-bold tracking-widest text-brand-red mt-1 uppercase">
                    POWERING YOUR VISION WITH PRECISION
                  </span>
                </div>
              </div>
            </Link>
            <p className="mb-6 leading-relaxed">
              Premium residential and commercial electrical services in Canada. Licensed, insured, and dedicated to precision.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-dark-gray flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-gray flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-dark-gray flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 font-medium uppercase text-sm">
              <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-red transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Our Services</Link></li>
              <li><Link to="/reviews" className="hover:text-brand-red transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 font-medium text-sm">
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Residential Electrical</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Commercial Electrical</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Panel Upgrades</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">EV Charger Installation</Link></li>
              <li><Link to="/services" className="hover:text-brand-red transition-colors">Emergency Repairs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-1 text-brand-red"><MapPin size={20} /></div>
                <span>123 Spark Street, Suite 400<br/>Toronto, ON M5V 2T6</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-brand-red"><Phone size={20} /></div>
                <a href="tel:778-302-0002" className="hover:text-white font-bold text-lg transition-colors">(778) 302- 0002</a>
              </li>
              <li className="flex items-center gap-4">
                <div className="text-brand-red"><Mail size={20} /></div>
                <a href="mailto:info@visionaryelectricinc.ca" className="hover:text-white transition-colors">info@visionaryelectricinc.ca</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} Visionary Electric Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
