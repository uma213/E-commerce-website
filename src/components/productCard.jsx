function ProductCard() {
  return (
    <div className="card" style={{ width: "18rem" }}>
      
      {/* iPhone image */}
      <img 
        src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-pro-witb-cosmicorange-202509_FMT_WHH?wid=560&hei=744&fmt=jpeg&qlt=90&.v=NXh3OEZPWW1IYUpzT1hwc0dnVnRpNGpxQkRKUjFONlhiQkhUZXVydnkwSnRNV1RtaElLOWlibWpBaG1hcUZKYlZwRHBsN0J5WGltZHEvVEZYY0VZa3I2TGhYaGhMVkJpQ2RGWWVURTZNbXpJc0RDNGp0cUtNQmRxTjZCWlpwYmw" 
        className="card-img-top" 
        alt="iPhone 17 Pro Max"
      />

      <div className="card-body">
        <h5 className="card-title">iPhone 17 Pro Max</h5>

        <p className="card-text">
          Latest Apple flagship smartphone with A19 Bionic chip, Pro camera system,
          titanium design and ultra smooth performance.
        </p>

        <a href="#" className="btn btn-primary">
          Buy Now
        </a>
      </div>

    </div>
  );
}

export default ProductCard;