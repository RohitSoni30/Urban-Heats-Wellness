import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  
  // Manual text splitting since we don't have the premium SplitText plugin
  const statement1 = "Most saunas focus on: quick visits and standard stock experiences.";
  const statement2 = "We focus on: deep rest, functional recovery, and community.";

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax Background
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Text Reveal Animation
      gsap.fromTo(".reveal-word-1", 
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.04, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".statement-1",
            start: "top 80%",
          }
        }
      );

      gsap.fromTo(".reveal-word-2", 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.08, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".statement-2",
            start: "top 75%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderWords = (text, className) => {
    return text.split(' ').map((word, i) => (
      <span key={i} className={`inline-block mr-[0.25em] ${className}`}>
        {word}
      </span>
    ));
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-40 bg-dark text-background overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Background */}
      <div 
        ref={bgRef}
        className="absolute -top-[20%] left-0 w-full h-[140%] bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full px-6 md:px-16 flex flex-col items-center text-center">
        <div className="statement-1 font-sans text-xl md:text-2xl text-background/60 mb-12 max-w-2xl font-light">
          {renderWords("Most wellness spaces focus on: rushing you through a superficial experience.", "reveal-word-1")}
        </div>
        
        <div className="statement-2 font-drama italic text-5xl md:text-7xl lg:text-[6rem] leading-[1.1] max-w-4xl">
          {renderWords("We focus on:", "reveal-word-2")}
          <br />
          <span className="text-accent">
            {renderWords("deep rest,", "reveal-word-2")}
          </span>
          <br />
          {renderWords("contrast therapy, and", "reveal-word-2")}
          <br />
          <span className="font-sans font-bold not-italic tracking-tight text-4xl md:text-6xl text-background">
            {renderWords("community.", "reveal-word-2")}
          </span>
        </div>
      </div>
    </section>
  );
}
