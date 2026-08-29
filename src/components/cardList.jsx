import {useDispatch} from "react-redux";
import {cartActions} from "../store/reduxStore";
import { useNavigate } from "react-router-dom";
function CardList({product}) {
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const handleCart=()=>{
        dispatch(cartActions.add(product));
    }
    const handleClick=()=>{
       navigate(`/product/${product._id}`);
    }
    return (
        <div onClick={handleClick}className="card h-100 shadow-sm border-0" style={{ display: 'flex', flexDirection: 'column' }}>

            <img
                src={`http://localhost:5172/uploads/products/${product.productPhoto}`}
                className="card-img-top"
                alt={product.productName}
                style={{ height: '220px', objectFit: 'cover', width: '100%' }}
            />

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