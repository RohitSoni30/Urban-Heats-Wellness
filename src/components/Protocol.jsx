import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    id: '01',
    title: 'Heat Up',
    desc: 'Enter the 95°C Finnish sauna. Breathe deep, let your heart rate rise, and allow your body to begin the cardiovascular workout and detoxification process.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/16cf3094-db63-45db-bf1a-98861dd97402/full+ladies+sauna+.jpg'
  },
  {
    id: '02',
    title: 'Cool Down',
    desc: 'Step into the 5°C or 10°C plunge. A rapid constriction of blood vessels flushes out lactic acid and triggers a massive endorphin release.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/9807989e-0050-46fa-b074-4aacacb03f98/lady+ice+bath+.jpg'
  },
  {
    id: '03',
    title: 'Repeat & Rest',
    desc: 'Return to the lounge. Let your nervous system regulate before repeating the cycle. This contrast builds resilience and provides deep, functional recovery.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/9179cb56-6a4e-413c-8983-b65a0c58bf7e/sauna+ladies+chat+.jpg'
  }
];

export default function Protocol() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Stacking logic without heavy blur to ensure smooth scrolling
      cardsRef.current.forEach((card, i) => {
        if (i === CARDS.length - 1) return; // Last card doesn't get covered
        
        const nextCard = cardsRef.current[i + 1];
        
        ScrollTrigger.create({
          trigger: nextCard,
          start: "top bottom",
          end: "top top",
          scrub: true,
          animation: gsap.to(card, {
            scale: 0.95,
            opacity: 0.5,
            ease: "none"
          })
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-background" id="protocol">
      {CARDS.map((card, i) => (
        <div 
          key={card.id}
          ref={el => cardsRef.current[i] = el}
          className="sticky top-0 w-full h-[100dvh] flex items-center justify-center p-6 md:p-16"
        >
          <div className="w-full max-w-6xl h-auto min-h-[80vh] md:h-[80vh] bg-white rounded-[3rem] border border-primary/10 shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
            
            {/* Image Side */}
            <div className="w-full md:w-1/2 h-[40vh] md:h-full bg-dark relative shrink-0 overflow-hidden">
              <img 
                src={card.image} 
                alt={card.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Content Side */}
            <div className="w-full md:w-1/2 flex-1 md:h-full p-8 md:p-16 flex flex-col justify-center bg-background/50 overflow-y-auto">
              <span className="font-data text-accent font-semibold tracking-widest mb-4 md:mb-6 text-sm md:text-base">
                PHASE {card.id}
              </span>
              <h2 className="font-sans font-bold text-3xl md:text-6xl text-primary mb-4 md:mb-6 tracking-tight">
                {card.title}.
              </h2>
              <p className="font-sans text-base md:text-lg text-primary/70 leading-relaxed max-w-md">
                {card.desc}
              </p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
