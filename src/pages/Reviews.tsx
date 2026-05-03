import React from 'react';
import { Section, SectionHeader } from '../components/ui/Section';
import { Star, Quote } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const REVIEWS = [
  {
    author: "James Mitchell",
    location: "Toronto, ON",
    service: "Panel Upgrade",
    rating: 5,
    date: "October 2023",
    content: "Absolutely phenomenal service. We needed our old 100A panel upgraded to 200A to support our new hot tub and EV charger. The team arrived on time, were extremely polite, and completed the job precisely when they said they would. The inspector even commented on how clean the wiring was."
  },
  {
    author: "Samantha R.",
    location: "Mississauga, ON",
    service: "Emergency Repair",
    rating: 5,
    date: "September 2023",
    content: "Half my house lost power at 9 PM on a Friday. Visionary Electric Inc picked up immediately and sent a technician out within the hour. He found a burned-out connection in a junction box, fixed it safely, and charged a very reasonable emergency rate. Lifesavers!"
  },
  {
    author: "David Chen",
    location: "Markham, ON",
    service: "Commercial Lighting",
    rating: 5,
    date: "August 2023",
    content: "Hired them to retrofit our entire warehouse with LED lighting. Professional proposal, transparent pricing, and they worked around our operating hours to ensure no downtime. Highly recommend for any commercial needs."
  },
  {
    author: "Elena G.",
    location: "Vaughan, ON",
    service: "EV Charger Installation",
    rating: 5,
    date: "July 2023",
    content: "Seamless experience getting my Tesla Wall Connector installed. They pulled the permits, did the load calculation, and ran the conduit beautifully so it's barely visible in the garage. Super clean work."
  },
  {
    author: "Marcus T.",
    location: "Richmond Hill, ON",
    service: "Residential Rewiring",
    rating: 5,
    date: "June 2023",
    content: "We bought an older home with knob and tube wiring and needed it completely remediated before insurance would cover us. It was a massive job, but Visionary made it stress-free. They communicated daily on progress."
  },
  {
    author: "Karen Williams",
    location: "Oakville, ON",
    service: "Outdoor Lighting",
    rating: 5,
    date: "May 2023",
    content: "Designed and installed gorgeous landscape lighting for our front and backyard. It looks like a luxury resort now. The team was fantastic to deal with from start to finish."
  }
];

export default function Reviews() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Intro */}
      <Section className="bg-dark-slate text-white pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Client <span className="text-brand-red">Reviews</span></h1>
          <p className="text-xl text-slate-300 font-medium leading-relaxed">
            Don't just take our word for it. Read what our customers across the GTA have to say about our commitment to excellence.
          </p>
        </div>
      </Section>

      <Section className="bg-slate-50">
        
        {/* Aggregated Rating summary */}
        <div className="mb-16 bg-white border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="text-center">
                <p className="text-5xl font-black text-dark-slate mb-2">4.9</p>
                <div className="flex gap-1 justify-center mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={24} className="fill-brand-red text-brand-red" />
                    ))}
                </div>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">Based on 150+ Reviews</p>
            </div>
            
            <div className="hidden md:block w-px h-24 bg-slate-200"></div>

            <div className="text-center max-w-sm">
                <Quote size={40} className="mx-auto text-brand-red/20 mb-4" />
                <p className="font-medium text-slate-700 italic">"The highest standard of electrical safety and customer service in the industry."</p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {REVIEWS.map((review, i) => (
            <div key={i} className="bg-white p-8 border border-slate-200 shadow-sm relative group hover:border-brand-red transition-all">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <h3 className="font-black uppercase tracking-wide text-lg text-slate-900 border-b-2 border-brand-red inline-block mb-1">{review.author}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <span>{review.location}</span>
                        <span>•</span>
                        <span>{review.service}</span>
                    </div>
                 </div>
                 <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-brand-red text-brand-red" />
                    ))}
                 </div>
              </div>
              <p className="text-slate-700 leading-relaxed font-medium">"{review.content}"</p>
              <div className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                  {review.date}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
             <Button variant="primary" size="lg" asChild>
                <Link to="/contact">Ready to Experience the Best?</Link>
             </Button>
        </div>
      </Section>
    </div>
  );
}
