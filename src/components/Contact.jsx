import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-32 px-6 md:px-16 bg-background text-dark" id="contact">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Info Side */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <span className="font-data text-accent font-semibold tracking-widest uppercase mb-4">
            Get in touch
          </span>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-primary mb-6 tracking-tight leading-tight">
            Message Us.
          </h2>
          <p className="font-sans text-lg text-primary/70 mb-10 max-w-md leading-relaxed">
            Have questions? Send us a short message and we'll get back to you soon. We're here to help you start your functional recovery journey.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="font-sans font-bold text-primary mb-1">Location</h4>
              <p className="font-sans text-primary/70">Arch 347, Camberwell Station Road<br/>London, SE5 9JN</p>
            </div>
            <div>
              <h4 className="font-sans font-bold text-primary mb-1">Hours</h4>
              <p className="font-sans text-primary/70">Monday - Sunday: 7:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:w-1/2">
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-primary/10 shadow-xl relative overflow-hidden">
            {submitted ? (
              <div className="absolute inset-0 bg-primary flex flex-col items-center justify-center text-background z-10 p-8 text-center animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-sans font-bold text-3xl mb-3">Message Sent</h3>
                <p className="font-sans text-background/70">Thanks for reaching out! We will get back to you shortly.</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block font-sans text-sm font-semibold text-primary mb-2">First Name *</label>
                  <input required type="text" id="firstName" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block font-sans text-sm font-semibold text-primary mb-2">Last Name *</label>
                  <input required type="text" id="lastName" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block font-sans text-sm font-semibold text-primary mb-2">Email *</label>
                  <input required type="email" id="email" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-sans text-sm font-semibold text-primary mb-2">Phone</label>
                  <input type="tel" id="phone" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 font-sans focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-sans text-sm font-semibold text-primary mb-2">Message *</label>
                <textarea required id="message" rows="4" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 font-sans resize-none focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"></textarea>
              </div>

              <div className="flex items-start gap-3">
                <input required type="checkbox" id="privacy" className="mt-1 w-4 h-4 rounded border-primary/20 text-accent focus:ring-accent" />
                <label htmlFor="privacy" className="font-sans text-xs text-primary/60 leading-relaxed">
                  I agree to the collection and storage of my personal data for communication and scheduling purposes, in accordance with the privacy policy. *
                </label>
              </div>

              <button type="submit" className="w-full btn-hover-slide bg-primary text-background py-4 rounded-xl font-sans font-bold text-lg overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]">
                <span>Send Message</span>
              </button>
              
              <p className="text-center font-sans text-[10px] text-primary/40 pt-2 uppercase tracking-widest">
                Powered by Momence Integration
              </p>
            </form>
          </div>
        </div>
        
      </div>
    </section>
  );
}
