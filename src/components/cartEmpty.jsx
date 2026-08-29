import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import '../styles/cartEmpty.css';

function CartEmpty() {
    const navigate = useNavigate();

    return (
        <div className="cart-empty-container">
            <div className="cart-empty-card">
                <div className="cart-icon-wrapper">
                    <FaShoppingCart className="cart-empty-icon" />
                </div>

                <h2>Your Cart is Empty</h2>

                <p>
                    Looks like you haven't added anything to your cart yet.
                    Explore our products and find something your pet will love! 🐾
                </p>

                <button
                    className="shop-now-btn"
                    onClick={() => navigate("/store")}
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
}

export default CartEmpty;