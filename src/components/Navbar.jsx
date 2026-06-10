import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-in-out w-[95%] lg:w-[85%] max-w-5xl rounded-[2rem] ${
          isScrolled 
            ? 'py-2.5 bg-background/90 backdrop-blur-xl border border-primary/10 shadow-lg' 
            : 'py-4 bg-transparent'
        } ${isOpen ? '!bg-background shadow-none' : ''}`}
      >
        <div className="w-full px-5 md:px-8 flex items-center justify-between relative">
          
          {/* Brand / Logo */}
          <a href="#" className="flex items-center gap-2 z-50 shrink-0" onClick={() => setIsOpen(false)}>
            <img 
              src="http://static1.squarespace.com/static/6796a079543711495fdc5532/t/687a65226aeba1739a90bc8d/1752851746848/Logo___Wordmark_Red_2x-removebg-preview.png?format=1500w" 
              alt="Urban Heat Logo" 
              className="h-8 md:h-9 object-contain"
            />
            <span className={`font-outfit font-bold tracking-tight text-lg md:text-xl hidden md:block mt-1 ${isScrolled || isOpen ? 'text-primary' : 'text-background'}`}>
              URBAN HEAT
            </span>
          </a>

          {/* Desktop Links (Centered) */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2 w-max">
            <a href="#events" className={`font-sans font-medium text-sm hover:text-accent transition-colors ${isScrolled ? 'text-primary' : 'text-background'}`}>Sessions</a>
            <a href="#memberships" className={`font-sans font-medium text-sm hover:text-accent transition-colors ${isScrolled ? 'text-primary' : 'text-background'}`}>Memberships</a>
            <a href="#events" className={`font-sans font-medium text-sm hover:text-accent transition-colors whitespace-nowrap ${isScrolled ? 'text-primary' : 'text-background'}`}>Upcoming Events</a>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-3 md:gap-4 z-50 shrink-0">
            <motion.a 
              href="#memberships"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className={`hidden sm:block btn-hover-slide px-5 py-2 rounded-full font-sans font-semibold text-xs md:text-sm overflow-hidden whitespace-nowrap ${
                isScrolled || isOpen ? 'bg-accent text-background' : 'bg-white text-primary'
              }`}
            >
              <span>Book a Session</span>
            </motion.a>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-1.5 -mr-1.5 rounded-full focus:outline-none transition-colors flex items-center justify-center"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X size={24} className="text-primary" />
              ) : (
                <Menu size={24} className={isScrolled ? 'text-primary' : 'text-white'} />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background flex flex-col pt-32 px-8 pb-12 lg:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-outfit font-medium text-primary">
              <a href="#events" onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">Sessions</a>
              <a href="#memberships" onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">Memberships</a>
              <a href="#events" onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">Upcoming Events</a>
            </div>
            
            <div className="mt-auto flex flex-col gap-6">
              <a 
                href="#memberships" 
                onClick={() => setIsOpen(false)}
                className="w-full bg-accent text-background py-4 rounded-[2rem] font-sans font-semibold text-lg hover:opacity-90 transition-opacity text-center block"
              >
                Book a Session
              </a>
              <div className="flex items-center justify-between text-primary/60 text-sm font-sans">
                <span>London SE5 9JN</span>
                <span>Open Daily</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
