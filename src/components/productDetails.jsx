import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/reduxStore";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/ProductDetails.css";
import { useNavigate } from "react-router-dom";
function ProductDetails() {
    const navigate=useNavigate();
    const { id } = useParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loader, setLoader] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        axios
            .get(`http://localhost:5172/api/products/${id}`)
            .then((response) => {
                setProduct(response.data.product);
            })
            .catch((error) => {
            })
            .finally(() => {
                setLoader(false);
            });

    }, [id]);
    const increaseQuantity = () => {
        if (quantity < product.quantity) {
            setQuantity(prev => prev + 1);
        }
    };
    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };
    const handleCart = () => {
        dispatch(addToCart({ product, quantity }));
    };
    const handleBuy=(productId)=>{
        navigate(`/buy/${productId}`)
    }


    if (loader) {
        return (
            <div className="product-loading">
                <div className="spinner-border" role="status"></div>
                <p>Loading product...</p>
            </div>
        );
    }


    if (!product) {
        return (
            <div className="product-not-found">
                <h3>Product not found</h3>
            </div>
        );
    }


    const outOfStock = product.quantity === 0;


    return (
        <div className="product-page">

            <div className="container">

                {/* Breadcrumb */}

                <div className="product-breadcrumb">
                    Store <span>/</span> {product.productName}
                </div>


                {/* MAIN PRODUCT */}

                <div className="product-main-card">

                    {/* IMAGE */}

                    <div className="product-image-section">

                        <div className="product-image-wrapper">

                            <img
                                src={`http://localhost:5172/uploads/products/${product.productPhoto}`}
                                alt={product.productName}
                                className="product-main-image"
                            />

                        </div>

                    </div>


                    {/* DETAILS */}

                    <div className="product-details-section">

                        <div className="product-brand">
                            {product.brand}
                        </div>


                        <h1 className="product-title">
                            {product.productName}
                        </h1>


                        {/* Rating */}

                        <div className="product-rating-row">

                            <span className="rating-badge">
                                ★ {product.rating}
                            </span>

                            <span className="rating-text">
                                Customer rating
                            </span>

                        </div>


                        <div className="product-divider"></div>


                        {/* Price */}

                        <div className="price-section">

                            <span className="product-price">
                                ₹{product.price}
                            </span>

                        </div>


                        {/* Stock */}

                        <div className="stock-section">

                            {outOfStock ? (
                                <span className="out-of-stock">
                                    Out of stock
                                </span>
                            ) : (
                                <span className="in-stock">
                                    <span className="stock-dot"></span>
                                    In stock
                                </span>
                            )}

                            {!outOfStock && (
                                <span className="available-text">
                                    {product.quantity} units available
                                </span>
                            )}

                        </div>


                        {/* Quantity */}

                        {!outOfStock && (

                            <div className="quantity-section">

                                <p>Quantity</p>

                                <div className="quantity-control">

                                    <button
                                        onClick={decreaseQuantity}
                                    >
                                        −
                                    </button>

                                    <span>
                                        {quantity}
                                    </span>

                                    <button
                                        onClick={increaseQuantity}
                                    >
                                        +
                                    </button>

                                </div>

                            </div>

                        )}


                        {/* Total */}

                        {!outOfStock && (

                            <div className="total-section">

                                <span>Total</span>

                                <strong>
                                    ₹{product.price * quantity}
                                </strong>

                            </div>

                        )}


                        {/* Buttons */}

                        <div className="product-actions">

                            <button
                                className="add-cart-btn"
                                disabled={outOfStock}
                                onClick={handleCart}
                            >
                                Add to Cart
                            </button>

                            <button
                               onClick={()=>handleBuy(product._id)}
                                className="buy-now-btn"
                                disabled={outOfStock}
                            >
                                Buy Now
                            </button>

                        </div>


                        {/* Small benefits */}

                        <div className="product-benefits">

                            <div>
                                <strong>✓</strong>
                                Quality product
                            </div>

                            <div>
                                <strong>✓</strong>
                                Secure shopping
                            </div>

                            <div>
                                <strong>✓</strong>
                                Trusted brand
                            </div>

                        </div>

                    </div>

                </div>


                {/* PRODUCT INFORMATION */}

                <div className="information-section">

                    <h2>Product Information</h2>

                    <div className="information-grid">

                        <div className="information-item">
                            <span>Product</span>
                            <strong>{product.productName}</strong>
                        </div>

                        <div className="information-item">
                            <span>Brand</span>
                            <strong>{product.brand}</strong>
                        </div>

                        <div className="information-item">
                            <span>Price</span>
                            <strong>₹{product.price}</strong>
                        </div>

                        <div className="information-item">
                            <span>Rating</span>
                            <strong>★ {product.rating} / 5</strong>
                        </div>

                        <div className="information-item">
                            <span>Available Quantity</span>
                            <strong>{product.quantity}</strong>
                        </div>

                        <div className="information-item">
                            <span>Product ID</span>
                            <strong className="product-id">
                                {product._id}
                            </strong>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;