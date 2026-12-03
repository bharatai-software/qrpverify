const gallery = [
  { src: '/gallery-1.png', alt: 'Athletic man in a bright studio fitness portrait' },
  { src: '/gallery-2.png', alt: 'Woman in activewear in a modern gym' },
  { src: '/gallery-3.png', alt: 'Athletic man preparing for a workout' },
  { src: '/gallery-4.png', alt: 'Woman in activewear in a clean fitness studio' },
];

export default function Gallery() {
  return (
    <section className="gallery-section" aria-labelledby="gallery-heading">
      <div className="section-shell">
        <div className="section-heading gallery-heading">
          <span className="eyebrow">MOVE WITH CONFIDENCE</span>
          <h2 id="gallery-heading">BUILT FOR YOUR <span className="gradient-text">FITNESS JOURNEY</span></h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => <figure className="gallery-card" key={item.src}><img src={item.src} alt={item.alt} loading="lazy" /></figure>)}
        </div>
      </div>
    </section>
  );
}
