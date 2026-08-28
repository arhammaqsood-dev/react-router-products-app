import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div className="product-content">
        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>${product.price}</h3>

        <Link
          to={`/product/${product.id}`}
          className="details-btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;