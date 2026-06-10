import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const TIERS = [
  {
    name: 'Casual',
    price: '£25',
    period: '/session',
    desc: 'Perfect for drop-ins and occasional recovery.',
    features: ['1x Contrast Therapy Session', 'Full facility access', 'Complimentary towel', 'Herbal tea in lounge'],
    isPopular: false,
    buttonText: 'Book Drop-in'
  },
  {
    name: 'Routine',
    price: '£80',
    period: '/month',
    desc: 'For those building a consistent biological reset.',
    features: ['4x Contrast Therapy Sessions per month', 'Priority booking window', 'Bring a guest pass (1/mo)', '10% off retail'],
    isPopular: true,
    buttonText: 'Start Routine'
  },
  {
    name: 'Unlimited',
    price: '£150',
    period: '/month',
    desc: 'Maximum adaptation and community connection.',
    features: ['Unlimited Sessions', 'Priority booking window', 'Bring a guest pass (2/mo)', '20% off retail', 'Exclusive member events'],
    isPopular: false,
    buttonText: 'Become a Member'
  }
];

export default function Pricing() {
  return (
    <section className="py-32 px-6 md:px-16 bg-background" id="memberships">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight mb-4 text-primary">
            Commit to Recovery
          </h2>
          <p className="font-sans text-lg text-primary/70 max-w-2xl mx-auto">
            Choose the protocol that fits your lifestyle. Consistency is where the real adaptation happens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {TIERS.map((tier, i) => (
            <div 
              key={tier.name}
              className={`rounded-[3rem] p-10 relative transition-transform duration-300 hover:-translate-y-2 ${
                tier.isPopular 
                  ? 'bg-primary text-background shadow-2xl scale-105 border border-primary z-10' 
                  : 'bg-white text-primary border border-primary/10 shadow-lg'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-background px-4 py-1 rounded-full font-data text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h3 className="font-sans font-bold text-2xl mb-2">{tier.name}</h3>
              <p className={`font-sans text-sm mb-8 min-h-[2.5rem] ${tier.isPopular ? 'text-background/70' : 'text-primary/60'}`}>
                {tier.desc}
              </p>
              
              <div className="mb-8 flex items-baseline">
                <span className="font-sans font-bold text-5xl">{tier.price}</span>
                <span className={`font-data text-sm ml-2 ${tier.isPopular ? 'text-background/50' : 'text-primary/40'}`}>
                  {tier.period}
                </span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {tier.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${tier.isPopular ? 'text-accent' : 'text-primary/40'}`} />
                    <span className="font-sans text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
              
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-full font-sans font-semibold transition-colors ${
                  tier.isPopular 
                    ? 'bg-accent text-background hover:bg-accent/90' 
                    : 'bg-primary/5 text-primary hover:bg-primary/10'
                }`}
              >
                {tier.buttonText}
              </motion.button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
