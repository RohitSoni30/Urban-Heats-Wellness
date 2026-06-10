const SESSIONS = [
  {
    title: 'Communal Sauna',
    desc: 'Our communal sessions are relaxed and social. You’ll share the space with others, but there’s no pressure to talk - some guests come for quiet time, others for conversation.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/70850e26-b9ff-4ac6-aab0-86ccb751b25e/3+sauna+.jpg'
  },
  {
    title: 'Quiet Sauna',
    desc: 'A calm, grounding session created for those who prefer silence. The sauna becomes a space for meditation, stillness and deep rest. A gentle reset for the mind.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/9807989e-0050-46fa-b074-4aacacb03f98/lady+ice+bath+.jpg'
  },
  {
    title: 'Same-gender Sauna',
    desc: 'Designed for those who feel more at ease in a single-gender environment. These sessions offer the same gentle, restorative sauna experience as our communal times.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/d5e087cd-ab3f-4209-a105-6c7d5d847691/4+hats+.jpg'
  },
  {
    title: 'Parent & Baby Sauna',
    desc: 'A small group session designed for parents with pre-crawl babies. Enjoy soothing heat, calm surroundings, and space to breathe and connect with other parents.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/b17a722b-8b9a-408b-9511-fb35b350a309/Screenshot+2026-02-15+at+13.33.19.png'
  },
  {
    title: 'Guided Sauna Rituals',
    desc: 'A small group, longer (90min) facilitated session incorporating breathwork, traditional techniques and aromatics inspired by European sauna culture. Slower and more immersive.',
    image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/7c36355b-e42c-454f-807a-730caec3197c/Screenshot+2026-01-15+at+08.40.15.png'
  }
];

export default function Events() {
  return (
    <section className="py-32 px-6 md:px-16 bg-background text-dark" id="events">
      <div className="max-w-5xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight mb-4 text-primary">
            Weekly Sessions
          </h2>
          <p className="font-sans text-lg text-primary/70 max-w-2xl mx-auto">
            We run a regular program of mixed-gender, same-gender, quiet and parent & baby sauna sessions. We also offer guided sauna rituals twice a month.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24 mb-20">
          {SESSIONS.map((session, i) => (
            <div 
              key={i} 
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2 h-64 md:h-96 rounded-[2.5rem] overflow-hidden shadow-md">
                <img 
                  src={session.image} 
                  alt={session.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="font-sans font-bold text-3xl text-primary mb-4">{session.title}</h3>
                <p className="font-sans text-lg text-primary/70 leading-relaxed max-w-lg">
                  {session.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="btn-hover-slide bg-accent text-background px-12 py-5 rounded-[2rem] font-sans font-semibold text-xl overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.97] shadow-xl">
            <span>Book your session</span>
          </button>
        </div>
      </div>
    </section>
  );
}
