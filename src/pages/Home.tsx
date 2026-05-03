import React from 'react';
import { ArrowRight, Zap, Shield, Timer, Award, CheckCircle2, Star, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Section, SectionHeader } from '../components/ui/Section';
import { Logo } from '../components/ui/Logo';

const SERVICES = [
  {
    title: 'Residential & Commercial',
    description: 'Complete electrical solutions for homes and businesses, from minor repairs to full rewiring.',
    icon: Zap
  },
  {
    title: 'Industrial & Maintenance',
    description: 'Heavy-duty electrical solutions and preventative maintenance for industrial facilities.',
    icon: Shield
  },
  {
    title: 'Panel Upgrades',
    description: 'Modernize your electrical panel to support high-demand appliances and ensure code compliance.',
    icon: Zap
  },
  {
    title: 'EV Charger Installs',
    description: 'Professional Level 2 EV charging station installations for safe and rapid home charging.',
    icon: Zap
  },
  {
    title: 'Heat Pumps & AC Work',
    description: 'Dedicated electrical circuits and connections for your heating and cooling systems.',
    icon: Star
  },
  {
    title: '24/7 Emergency Service',
    description: 'Rapid emergency response for critical power outages or hazardous electrical faults.',
    icon: Timer
  }
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-dark-slate">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-slate via-dark-slate/90 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-red/10 border border-brand-red text-brand-red text-sm font-bold uppercase tracking-wider mb-6">
              <Logo className="w-4 h-4" />
              <span>Visionary Electric Inc</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6 uppercase tracking-tight">
              Powering Your Vision <br />
              <span className="text-brand-red">With Precision.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl font-medium">
              We deliver premium residential and commercial electrical services. Licensed, fully insured, and built on a foundation of absolute precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2" size={20} /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-dark-slate" asChild>
                <a href="tel:778-302-0002">Call Now: (778) 302- 0002</a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm font-bold text-white uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-red" size={20} />
                <span>Fully Licensed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-brand-red" size={20} />
                <span>24/7 Emergency</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <Section className="bg-slate-50">
        <SectionHeader 
          title="Our Expertise" 
          subtitle="What We Do"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-white p-8 border border-slate-200 hover:border-brand-red transition-all group">
              <div className="w-14 h-14 bg-dark-slate text-white flex items-center justify-center mb-6 group-hover:bg-brand-red transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-tight">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <Link to="/services" className="inline-flex items-center text-sm font-bold text-brand-red uppercase tracking-wider group-hover:text-brand-red-dark">
                Learn More <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="secondary" size="lg" asChild>
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section dark className="bg-dark-slate">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-red/10 border border-brand-red text-brand-red text-sm font-bold uppercase tracking-wider mb-6">
              <Shield size={16} />
              <span>The Visionary Advantage</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight leading-tight">
              Why We Are The Industry Standard
            </h2>
            <p className="text-slate-300 mb-8 text-lg">
              Electrical work isn't a place for shortcuts. We pride ourselves on executing every project with absolute precision, code compliance, and an uncompromising commitment to safety.
            </p>
            
            <ul className="space-y-6">
              {[
                'Licensed, Bonded, and Insured Master Electricians',
                'Transparent, Upfront Pricing – No Surprises',
                'Rapids Response Times & 24/7 Availability',
                'LIfetime Guarantee on Our Workmanship'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-brand-red p-1 rounded-full"><CheckCircle2 size={16} className="text-white" /></div>
                  <span className="text-white font-bold text-lg">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-10">
              <Button variant="primary" size="lg" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-brand-red translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Electrician working on panel" 
              className="relative z-10 w-full h-auto grayscale contrast-125 border border-dark-slate"
            />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeader 
          title="Client Feedback" 
          subtitle="Real Reviews"
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Robert H.", role: "Homeowner", quote: "Installed a new EV charger and upgraded my panel. Visionary Electric Inc was professional, on time, and left the workspace cleaner than they found it." },
            { name: "Sarah J.", role: "Business Owner", quote: "Our commercial lighting completely transformed thanks to their team. Excellent communication and flawless execution throughout the project." },
            { name: "Michael T.", role: "Property Manager", quote: "We use them for all our properties. When there's an emergency, they are incredibly responsive. Best electrical contractor we've partnered with." }
          ].map((testimonial, i) => (
            <div key={i} className="bg-slate-50 p-8 border border-slate-200">
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} className="fill-brand-red text-brand-red" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold text-slate-900 uppercase tracking-wide">{testimonial.name}</p>
                <p className="text-sm text-slate-500 font-medium">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="bg-brand-red py-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">Need an Expert Electrician?</h2>
          <p className="text-white/90 text-xl font-medium mb-10">Contact us today for a free estimate or emergency service.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" className="text-white border-none shadow-xl" asChild>
              <Link to="/contact">Request a Quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-red" asChild>
              <a href="tel:778-302-0002"><Phone size={20} className="mr-2" /> (778) 302- 0002</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
