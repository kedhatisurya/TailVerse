import {useDispatch} from "react-redux";
import {cartActions} from "../store/reduxStore";
import { useNavigate } from "react-router-dom";
import { GoHeartFill } from "react-icons/go";
import {useState,useEffect} from "react";
function CardList({product}) {
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const handleCart=()=>{
        dispatch(cartActions.add(product));
    }
    const handleClick=()=>{
       navigate(`/product/${product._id}`);
    }
    const [isWishlisted, setIsWishlisted] = useState(false);
    useEffect(() => {
    const checkWishlist = async () => {
        try {
            const response = await fetch('/api/wishlist/getWishList', {
                credentials: 'include'
            });

            if (!response.ok) {
                return;
            }
            const data = await response.json();

            const exists = data.products?.some(
                (item) => item._id === product._id
            );

            setIsWishlisted(exists);
        }
        catch (err) {
            console.error("Error checking wishlist:", err);
        }
    };
    checkWishlist();
}, [product._id]);
    // Function to handle wishlist toggle

const handleWishlist = async (productId) => {
    try {
        const isRemoving = isWishlisted;
        const response = await fetch(
           isRemoving
                ? '/api/wishlist/removeFromWishList'
                : '/api/wishlist/addToWishList',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ productId })
            }
        );

        if (!response.ok) {
            throw new Error('Failed to update wishlist');
        }

        setIsWishlisted(!isRemoving);
    }
    catch (err) {
        console.error("Wishlist error:", err);
    }
};

    return (
        <div onClick={handleClick}className="card h-100 shadow-sm border-0" style={{ display: 'flex', flexDirection: 'column' }}>
    
            <img
                src={`http://localhost:5172/uploads/products/${product.productPhoto}`}
                className="card-img-top"
                alt={product.productName}
                style={{ height: '220px', objectFit: 'cover', width: '100%' }}
            />
            <span className="position-absolute top-0 end-0 p-2">
             <GoHeartFill
               size={24}
              onClick={(e) => {
               e.stopPropagation();
               handleWishlist(product._id);
               }}
         style={{
        color: isWishlisted ? "red" : "gray",
        cursor: "pointer",
        fontSize: "22px"
    }}
/>
            </span>
            <div className="card-body d-flex flex-column" style={{ flex: '1' }}>

                <h5 className="card-title mb-2" style={{ minHeight: '48px', lineHeight: '1.4' }}>
                    {product.productName}
                </h5>

                <p className="card-text text-muted mb-2" style={{ minHeight: '24px' }}>
                    {product.brand}
                </p>

                <p className="mb-2" style={{ minHeight: '24px' }}>
                    ⭐ {product.rating}
                </p>

                <h5 className="mt-auto mb-3">
                    ₹{product.price}
                </h5>
                <button className="btn btn-primary mt-auto" onClick={handleCart}>
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default CardList;