import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-dark text-background pt-24 pb-12 px-6 md:px-16 mt-12 rounded-t-[4rem] border-t border-primary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Col */}
          <div className="md:col-span-2">
            <h2 className="font-outfit font-bold tracking-tight text-3xl mb-4">
              URBAN HEAT
            </h2>
            <p className="font-sans text-background/60 max-w-sm mb-4 leading-relaxed">
              Precision longevity and functional recovery through contrast therapy. Arch 347, Camberwell Station Road, London SE5 9JN.
            </p>
            <p className="font-sans text-background/80 text-sm max-w-sm mb-8 font-semibold">
              Opening Hours: Monday - Sunday, 7:00 AM - 10:00 PM
            </p>
            
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="font-data text-xs text-background/50 tracking-widest uppercase">
                System Operational
              </span>
            </div>
          </div>
          
          {/* Nav Links */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 text-accent">Explore</h4>
            <ul className="space-y-4 font-sans text-background/70">
              <li><a href="#science" className="hover:text-background transition-colors">The Science</a></li>
              <li><a href="#sessions" className="hover:text-background transition-colors">Sessions</a></li>
              <li><a href="#memberships" className="hover:text-background transition-colors">Memberships</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-sans font-bold text-lg mb-6 text-accent">Updates</h4>
            <p className="font-sans text-background/60 text-sm mb-4">
              Sign up to our newsletter for updates, news and offers.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-dark font-sans font-semibold text-sm py-3 rounded-xl hover:bg-white/90 transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
          
        </div>
        
        {/* Legal */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 font-sans text-xs text-background/40">
          <p>© {new Date().getFullYear()} Urban Heat Wellness Ltd. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
