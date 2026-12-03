const banners = [
  { src: '/banner-1.webp', alt: 'Sports nutrition products with fitness athletes', title: 'Authenticity you can trust' },
  { src: '/banner-2.webp', alt: 'Premium supplement range and product authentication visual', title: 'Every pack. Every time.' },
];

export default function Banners() {
  return (
    <section className="promo-section" aria-label="Product and fitness highlights">
      <div className="section-shell promo-grid">
        {banners.map((banner) => (
          <div className="promo-frame" key={banner.src}>
            <img src={banner.src} alt={banner.alt} loading="lazy" />
            <span className="promo-caption">{banner.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
