import React, { useState } from 'react';
import { Section, SectionHeader } from '../components/ui/Section';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'repair',
    message: ''
  });

  const [status, setStatus] = useState<null | 'success'>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: 'repair', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-24 lg:pt-32">
      {/* Intro */}
      <Section className="bg-dark-slate text-white pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Contact <span className="text-brand-red">Us</span></h1>
          <p className="text-xl text-slate-300 font-medium leading-relaxed">
            Request a quote, schedule service, or get immediate 24/7 emergency assistance.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight mb-8">Get In Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 border border-slate-200 bg-slate-50 hover:border-brand-red transition-colors">
                  <div className="bg-dark-slate text-white p-3"><Phone size={24} /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-sm text-slate-500 mb-1">Phone (24/7)</p>
                    <a href="tel:778-302-0002" className="text-lg font-bold text-dark-slate hover:text-brand-red transition-colors">(778) 302- 0002</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-slate-200 bg-slate-50 hover:border-brand-red transition-colors">
                  <div className="bg-dark-slate text-white p-3"><Mail size={24} /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-sm text-slate-500 mb-1">Email</p>
                    <a href="mailto:info@visionaryelectricinc.ca" className="text-lg font-bold text-dark-slate hover:text-brand-red transition-colors">info@visionaryelectricinc.ca</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-slate-200 bg-slate-50 hover:border-brand-red transition-colors">
                  <div className="bg-dark-slate text-white p-3"><MapPin size={24} /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wider text-sm text-slate-500 mb-1">Headquarters</p>
                    <p className="text-lg font-bold text-dark-slate font-sans">123 Spark Street, Suite 400<br/>Toronto, ON M5V 2T6</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-4">Business Hours</h3>
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="py-3 font-medium text-slate-600">Mon - Fri</td>
                    <td className="py-3 font-bold text-right">7:00 AM - 6:00 PM</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="py-3 font-medium text-slate-600">Saturday</td>
                    <td className="py-3 font-bold text-right">8:00 AM - 4:00 PM</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-slate-600">Sunday</td>
                    <td className="py-3 font-bold text-right text-brand-red">Emergency Only</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="bg-brand-red p-6 text-white text-center">
                <Clock size={32} className="mx-auto mb-4" />
                <h4 className="font-black uppercase tracking-wide text-lg mb-2">24/7 Emergency Service</h4>
                <p className="font-medium text-white/90">Calls answered around the clock.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border-2 border-dark-slate p-8 md:p-10 shadow-xl relative">
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-red flex items-center justify-center text-white translate-x-3 -translate-y-3">
                  <Send size={24} />
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tight mb-2">Request A Quote</h2>
              <p className="text-slate-600 mb-8 font-medium">Fill out the form below and our team will get back to you within 1 business day.</p>
              
              {status === 'success' ? (
                <div className="bg-green-50 text-green-800 border 2 border-green-200 p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">Message Sent Successfully!</h3>
                  <p>Thank you for contacting Visionary Electric Inc. We will be in touch shortly.</p>
                  <Button variant="outline" className="mt-6" onClick={() => setStatus(null)}>Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-300 px-4 py-3 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-300 px-4 py-3 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Service Needed *</label>
                    <select 
                      id="service" 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors"
                    >
                      <option value="repair">General Repair</option>
                      <option value="panel">Panel Upgrade</option>
                      <option value="ev">EV Charger Installation</option>
                      <option value="commercial">Commercial Electrical</option>
                      <option value="emergency">Emergency Service</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold uppercase tracking-wider text-slate-700 mb-2">Project Details *</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-300 px-4 py-3 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-colors resize-none"
                      placeholder="Please describe the issue or project..."
                    ></textarea>
                  </div>

                  <Button type="submit" size="lg" className="w-full group">
                    Submit Request <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
