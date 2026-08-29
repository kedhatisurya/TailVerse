import { useSelector } from "react-redux";
import CartList from "../components/cartList";
import CartEmpty from "../components/cartEmpty";
function Cart(){
    const cart=useSelector((state)=>state.cart.cart);

    return (
        <div className="container mt-4">
            {cart.length === 0 ? (
                <CartEmpty/>
            ) : (
                <div className="row g-4">
                    {cart.map((prod) => (
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={prod._id}>
                            <CartList product={prod} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default Cart;