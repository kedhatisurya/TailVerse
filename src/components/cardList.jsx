import {useDispatch} from "react-redux";
import {cartActions} from "../store/reduxStore";
function CardList({ product }) {
    const dispatch=useDispatch();
    const handleCart=()=>{
        dispatch(cartActions.add(product));
    }
    return (
        <div className="card h-100">

            <img
                src={`/uploads/products/${product.productPhoto}`}
                className="card-img-top"
                alt={product.productName}
            />

            <div className="card-body">

                <h5 className="card-title">
                    {product.productName}
                </h5>

                <p className="card-text">
                    {product.brand}
                </p>

                <p>
                    ⭐ {product.rating}
                </p>

                <h5>
                    ₹{product.price}
                </h5>

                <button className="btn btn-primary" onClick={handleCart}>
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default CardList;