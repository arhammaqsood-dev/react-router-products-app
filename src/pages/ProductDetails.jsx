import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h1 className="loading">Loading Product...</h1>;
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-btn">
        ← Back to Dashboard
      </Link>

      <div className="details-card">
        <div className="details-image">
          <img
            src={product.thumbnail}
            alt={product.title}
          />
        </div>

        <div className="details-content">
          <h1>{product.title}</h1>

          <p className="description">
            {product.description}
          </p>

          <h2>Price: ${product.price}</h2>

          <p>
            <b>Category:</b> {product.category}
          </p>

          <p>
            <b>Brand:</b> {product.brand}
          </p>

          <p>
            <b>Rating:</b> ⭐ {product.rating}
          </p>

          <p>
            <b>Stock:</b> {product.stock}
          </p>

          <p>
            <b>SKU:</b> {product.sku}
          </p>

          <p>
            <b>Weight:</b> {product.weight}
          </p>

          <p>
            <b>Availability:</b> {product.availabilityStatus}
          </p>

          <p>
            <b>Shipping:</b> {product.shippingInformation}
          </p>

          <p>
            <b>Warranty:</b> {product.warrantyInformation}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;