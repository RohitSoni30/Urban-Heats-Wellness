import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Sarah M.',
    text: '"Urban Heat gives us the space to breathe, be calm, and connect with each other along with contrast therapy. Exactly what Camberwell needed."',
    rating: 5,
    source: 'Google Review'
  },
  {
    name: 'James T.',
    text: '"Really positive experience. The staff were super friendly and approachable throughout. A genuinely welcoming community atmosphere."',
    rating: 5,
    source: 'Google Review'
  },
  {
    name: 'Elena R.',
    text: '"Urban Heat delivers a luxury-spa experience with a neighborhood feel. The 95C heat followed by the 5C plunge completely reset my nervous system."',
    rating: 5,
    source: 'Google Review'
  },
  {
    name: 'Alex D.',
    text: '"Absolutely incredible. The cold plunges are perfectly chilled and the sauna is beautifully designed. Best contrast therapy in South London."',
    rating: 5,
    source: 'Google Review'
  },
  {
    name: 'Chloe P.',
    text: '"Love the women-only sessions. It feels incredibly safe, empowering, and relaxing. Cannot recommend this place enough to my friends."',
    rating: 5,
    source: 'Google Review'
  },
  {
    name: 'Tom W.',
    text: '"First time trying contrast therapy and I am hooked. The facility is immaculate and the guided ritual session was deeply restorative."',
    rating: 5,
    source: 'Google Review'
  }
];

export default function Testimonials() {
  // Duplicate reviews to create a seamless infinite loop
  const duplicatedReviews = [...REVIEWS, ...REVIEWS];

  return (
    <section className="py-32 bg-dark text-background overflow-hidden relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 px-6 md:px-16">
        <div className="mb-20 text-center">
          <span className="font-data text-accent font-semibold tracking-widest uppercase mb-4 block">
            The Community
          </span>
          <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight mb-4">
            Don't just take our word for it.
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span className="font-sans text-xl font-semibold">4.9</span>
            <div className="flex text-accent">
              {[...Array(5)].map((_, i) => <Star key={`header-star-${i}`} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-sans text-background/60 text-sm ml-2">Based on 160+ reviews</span>
          </div>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex z-10 group">
        <style>
          {`
            @keyframes infinite-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-infinite-scroll {
              animation: infinite-scroll 75s linear infinite;
              will-change: transform;
            }
            .group:hover .animate-infinite-scroll {
              animation-play-state: paused;
            }
          `}
        </style>
        <div className="flex gap-6 md:gap-8 px-4 animate-infinite-scroll w-max">
          {duplicatedReviews.map((review, i) => (
            <div 
              key={`review-${i}`}
              className="w-[300px] md:w-[450px] flex-shrink-0 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between hover:bg-white/10 transition-colors cursor-default"
            >
              <div>
                <div className="flex text-accent mb-6">
                  {[...Array(review.rating)].map((_, j) => <Star key={`star-${i}-${j}`} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-sans text-base md:text-lg leading-relaxed mb-8 font-light italic text-background/90">
                  {review.text}
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <span className="font-sans font-bold">{review.name}</span>
                <span className="font-data text-xs text-background/40 uppercase tracking-widest">{review.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
