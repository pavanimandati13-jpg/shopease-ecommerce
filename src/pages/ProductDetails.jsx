
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    setAdded(false);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  if (loading) return <h2>Loading product...</h2>;
  if (!product) return <h2>Product not found!</h2>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>

        <h2>${product.price.toFixed(2)}</h2>

        <p>{product.description}</p>

        <p>Category: {product.category}</p>

        <p>⭐ {product.rating.rate} / 5</p>

        <p>Reviews: {product.rating.count}</p>

        <button
          className="add-btn"
          onClick={handleAddToCart}
        >
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>

        <br /><br />

        <Link to="/">Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
