import React from 'react';
import { Shield, Target, Users, Zap, CheckCircle2 } from 'lucide-react';
import { Section, SectionHeader } from '../components/ui/Section';

export default function About() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Intro */}
      <Section>
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">About <span className="text-brand-red">Visionary</span> Electric</h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">
            Founded with a mission to bring unmatched precision, safety, and reliability to the electrical industry. We don't just fix problems—we engineer robust solutions for homes and businesses across Canada.
          </p>
        </div>

        <div className="relative h-[400px] md:h-[600px] w-full mt-12 bg-dark-slate flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542013936693-884638332a6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center grayscale opacity-40"></div>
            <div className="relative z-10 text-white text-center p-8 border-4 border-brand-red bg-dark-slate/80 backdrop-blur-sm max-w-2xl mx-4">
              <Zap size={48} className="mx-auto mb-6 text-brand-red fill-current" />
              <h2 className="text-3xl font-black uppercase tracking-widest mb-4">Our Mission</h2>
              <p className="text-lg font-medium">To provide the highest standard of electrical safety and innovation, ensuring every connection we make powers a brighter, safer future.</p>
            </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section className="bg-slate-50">
        <SectionHeader title="Our Core Values" subtitle="What Drives Us" />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 border border-slate-200">
            <Shield size={40} className="text-brand-red mb-6" />
            <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Uncompromising Safety</h3>
            <p className="text-slate-600">Safety isn't a guideline; it's our rule. We adhere strictly to the National Electrical Code and local regulations to protect your property and our team.</p>
          </div>
          <div className="bg-white p-8 border border-slate-200">
            <Target size={40} className="text-brand-red mb-6" />
            <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Absolute Precision</h3>
            <p className="text-slate-600">Every wire stripped, every panel installed, and every connection made is executed with meticulous attention to detail.</p>
          </div>
          <div className="bg-white p-8 border border-slate-200">
            <Users size={40} className="text-brand-red mb-6" />
            <h3 className="text-xl font-bold uppercase tracking-wide mb-4">Client Transparency</h3>
            <p className="text-slate-600">Upfront pricing, clear communication, and honest diagnosis. We respect your time and your budget.</p>
          </div>
        </div>
      </Section>

      {/* Trust Signifiers */}
      <Section dark className="bg-dark-slate">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tight mb-6">Fully Licensed & Insured</h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                We are legally certified to operate across the province. Our master electricians are continually trained on the latest technologies and safety protocols. You are fully protected when Visionary Electric Inc is on the job.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white font-bold"><CheckCircle2 className="text-brand-red" /> WSIB Registered</li>
                <li className="flex items-center gap-3 text-white font-bold"><CheckCircle2 className="text-brand-red" /> Master Electrician License</li>
                <li className="flex items-center gap-3 text-white font-bold"><CheckCircle2 className="text-brand-red" /> 5 Million Liability Insurance</li>
                <li className="flex items-center gap-3 text-white font-bold"><CheckCircle2 className="text-brand-red" /> ECRA/ESA Licensed</li>
              </ul>
            </div>
            <div className="bg-white p-8">
               <h3 className="text-xl font-black text-dark-slate uppercase tracking-wider mb-6 text-center border-b-2 border-brand-red pb-4">Our Guarantee</h3>
               <p className="text-slate-700 italic text-center font-serif text-lg leading-relaxed">
                 "We stand behind our work. If you are not completely satisfied with the quality of our installation or service, we will make it right. Our reputation is built on your satisfaction."
               </p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
