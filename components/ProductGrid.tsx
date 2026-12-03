const products = [1, 2, 3, 4];

export default function ProductGrid() {
  return (
    <section className="products-section" aria-labelledby="products-heading">
      <div className="section-shell">
        <div className="section-heading">
          <span className="eyebrow">QUALITY · TRUST · AUTHENTICITY</span>
          <h2 id="products-heading">OUR <span className="gradient-text">AUTHENTIC PRODUCTS</span></h2>
          <p>Explore our product range. Verify every purchase with confidence.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product}>
              <div className="product-image-wrap"><img src={`/product-${product}.webp`} alt={`Authentic supplement product ${product}`} loading="lazy" /></div>
              <div className="product-meta"><span>AUTHENTIC RANGE</span><b>Product {product}</b><i aria-hidden="true">✓</i></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
