export default function Features() {
  const facilities = [
    {
      id: 1,
      title: 'Hot Finnish-style sauna',
      desc: 'A beautiful 15-seater sauna which we maintain at 90-95°C — designed for deep, consistent heat. Perfect to sweat, breathe and really stretch out.',
      image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/16cf3094-db63-45db-bf1a-98861dd97402/full+ladies+sauna+.jpg'
    },
    {
      id: 2,
      title: 'Icy Cold Plunges',
      desc: 'Two outdoor ice baths set at 5°C and 10°C - cold, quick, and very alive. Or, try our bucket shower if you don’t fancy a plunge.',
      image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/9179cb56-6a4e-413c-8983-b65a0c58bf7e/sauna+ladies+chat+.jpg'
    },
    {
      id: 3,
      title: 'Indoor Lounge',
      desc: 'Plenty of space to relax in our lounge with the worlds comfiest armchairs (according to our customers!). Have a cup of tea, read a book or chat.',
      image: 'https://images.squarespace-cdn.com/content/v1/6796a079543711495fdc5532/0266ade8-5fa7-428e-a1b9-f46fa2c889a8/IMG_9688.jpg'
    }
  ];

  return (
    <section className="py-32 px-6 md:px-16 bg-background text-dark" id="facilities">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight mb-4 text-primary">
            What's inside?
          </h2>
          <p className="font-sans text-lg text-primary/70 max-w-2xl mx-auto">
            We’ve kept things simple and considered with hot showers, toiletries, hairdryers, lockers, water stations, tea, sauna hats and everything you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((item) => (
            <div key={item.id} className="group flex flex-col bg-white border border-primary/10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="h-64 w-full overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="font-sans font-bold text-2xl text-primary mb-3">{item.title}</h3>
                <p className="font-sans text-primary/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
