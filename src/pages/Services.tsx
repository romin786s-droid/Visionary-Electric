import React from 'react';
import { Section } from '../components/ui/Section';
import { CheckCircle2, Zap, Home, Building2, BatteryCharging, Lightbulb, AlertTriangle, Factory, Wrench, Wind, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const SERVICES_LIST = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Electrical",
    description: "Complete home electrical solutions, from minor repairs to full house rewiring.",
    features: ["Renovations & New Builds", "Custom home wiring", "Basement renovations", "Baseboards & Fans"]
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Services",
    description: "Keeping your business powered with reliable, code-compliant electrical infrastructure.",
    features: ["Office build-outs", "Retail lighting design", "Data cabling & networks", "Equipment hookups"]
  },
  {
    id: "industrial",
    icon: Factory,
    title: "Industrial",
    description: "Heavy-duty electrical solutions for manufacturing and industrial facilities.",
    features: ["Electrical Installations", "Repairs & Upgrades", "Machine wiring", "High-voltage systems"]
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance",
    description: "Ongoing electrical maintenance to ensure safety, efficiency, and continuous operation.",
    features: ["Preventative maintenance", "Safety inspections", "System upgrades", "Fault diagnosis"]
  },
  {
    id: "panels",
    icon: Zap,
    title: "Panel Upgrades",
    description: "Modernize your electrical panel to handle today's heavy power demands safely.",
    features: ["100A to 200A upgrades", "Breaker replacement", "Sub-panel installation", "Surge protection"]
  },
  {
    id: "ev-charging",
    icon: BatteryCharging,
    title: "EV Charger Installs",
    description: "Fast and safe Level 2 charging stations installed for any electric vehicle make and model.",
    features: ["Tesla Wall Connectors", "Universal J1772 chargers", "Load calculation", "Permitting assistance"]
  },
  {
    id: "lighting",
    icon: Lightbulb,
    title: "Lighting Installs",
    description: "Energy-efficient lighting design and installation for both interior and exterior spaces.",
    features: ["LED Lighting Solutions", "Lighting & Wiring Solutions", "Landscape & security lighting", "Chandeliers & pendants"]
  },
  {
    id: "hvac",
    icon: Wind,
    title: "Heat Pumps & AC Work",
    description: "Dedicated electrical circuits and connections for your heating and cooling systems.",
    features: ["Heat pump wiring", "Air conditioning connections", "Thermostat installation", "HVAC disconnects"]
  },
  {
    id: "emergency",
    icon: AlertTriangle,
    title: "24/7 Emergency Service",
    description: "Rapid response for sudden power losses, sparking outlets, and critical faults.",
    features: ["Fault finding & diagnosis", "Immediate hazard removal", "Temporary power setup", "Storm damage repair"]
  }
];

export default function Services() {
  return (
    <div className="pt-24 lg:pt-32">
       {/* Intro */}
       <Section className="bg-dark-slate text-white pb-12 lg:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 border-2 border-brand-red text-brand-red font-bold uppercase tracking-widest mb-6 bg-brand-red/10">
            <Zap size={18} className="fill-current" />
            <span>Professional Electrical Services</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Our <span className="text-brand-red">Services</span></h1>
          <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
            Providing reliable electrical installations, repairs, and upgrades. Licensed, insured, and certified electricians committed to fair pricing.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-bold uppercase tracking-wider text-slate-400">
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-red" /> Licensed</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-red" /> Insured</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-red" /> Reliable</span>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {SERVICES_LIST.map((service) => (
            <div key={service.id} id={service.id} className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 bg-brand-red flex items-center justify-center text-white shrink-0">
                  <service.icon size={28} />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tight">{service.title}</h2>
              </div>
              
              <div>
                <p className="text-slate-600 mb-6 leading-relaxed hidden sm:block">
                  {service.description}
                </p>
                <div className="bg-slate-50 p-5 border-l-4 border-dark-slate h-full hidden lg:block">
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-brand-red mt-1 shrink-0" />
                        <span className="text-slate-800 font-medium text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:hidden bg-slate-50 p-4 border-l-4 border-brand-red">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-brand-red mt-0.5 shrink-0" />
                        <span className="text-slate-800 font-medium text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Service Areas */}
      <Section className="bg-slate-100 py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 mb-4 text-brand-red">
            <MapPin size={32} />
          </div>
          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">Proudly Serving</h3>
          <p className="text-lg md:text-xl text-slate-700 font-bold">
            Surrey, Vancouver, Burnaby, Richmond, Coquitlam, Langley, & all surrounding cities
          </p>
        </div>
      </Section>

      {/* CTA Box */}
      <Section className="bg-white pt-10">
        <div className="bg-dark-slate text-white p-12 md:p-16 text-center max-w-5xl mx-auto border-t-4 border-brand-red shadow-2xl relative overflow-hidden">
             {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 text-white/5">
                <Zap size={300} />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 text-brand-red">24/7 Emergency Service</h3>
                <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto font-medium">
                   We offer a wide range of custom electrical services. Call now for priority dispatch.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <Button size="lg" variant="primary" className="text-xl h-14 px-8 w-full sm:w-auto" asChild>
                      <a href="tel:778-865-3500">Call Now: 778-865-3500</a>
                  </Button>
                  <Button size="lg" variant="outline" className="text-xl h-14 px-8 border-white text-white hover:bg-white hover:text-dark-slate w-full sm:w-auto" asChild>
                      <a href="tel:778-302-0002">Call Now: (778) 302- 0002</a>
                  </Button>
                </div>
            </div>
        </div>
      </Section>
    </div>
  );
}
