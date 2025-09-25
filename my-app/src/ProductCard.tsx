type ProductProps = {
  title: string;
  price: string;
  img: string;
  hasIcon?: boolean;
};

function ProductCard({ title, price, img, hasIcon }: ProductProps) {
  return (
    <div className="card">
      <div className="card-top">
        <span className="badge">NEW</span>
      </div>
      <div className="card-content">
        <div className="card-info">
          <p className="card-title">{title}</p>
          <p className="card-price">{price}</p>
          <div className="card-actions">
            <button className="buy-btn">Купити</button>
            {hasIcon && (
              <img
                src="public/icon.png" 
                alt="Extra icon"
                className="extra-icon"
              />
            )}
          </div>
        </div>
        <div className="card-image">
          <img src={img} alt={title} className="card-img" />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
