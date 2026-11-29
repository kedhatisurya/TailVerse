
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function WishList() {
    const [wishList, setWishList] = useState([]);
    const navigate=useNavigate()
    useEffect(() => {
        const fetchWishList = async () => {
            try {
                const response = await axios.get(
                    '/api/wishlist/getWishList',
                    { withCredentials: true }
                );

                setWishList(response.data.products || []);
            } catch (error) {
                console.error("Error fetching wishlist:", error);
            }
        };

        fetchWishList();
    }, []);

    const handleRemove = async (productId) => {
        try {
            await axios.post(
                '/api/wishlist/removeFromWishList',
                { productId },
                { withCredentials: true }
            );

            setWishList((prev) =>
                prev.filter((item) => item._id !== productId)
            );
        } catch (error) {
            console.error("Error removing product:", error);
        }
    };
    const handleClick= (prodId)=>{
         navigate(`/product/${prodId}`);
    }
    return (
        <div className="container mt-5">
            <h1 className="text-center fw-bold mb-4">
                My Wishlist
            </h1>

            {wishList.length === 0 ? (
                <p className="text-center">
                    Your wishlist is empty.
                </p>
            ) : (
                <div className="row g-4" >
                    {wishList.map((item) => 
                    (  
                        <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={item._id}>
                            <div className="card h-100 shadow-sm border-0">

                                <img
                                   onClick={()=>{handleClick(item._id)}}
                                    src={`http://localhost:5172/uploads/products/${item.productPhoto}`}
                                    className="card-img-top"
                                    alt={item.productName}
                                    style={{
                                        height: '200px',
                                        objectFit: 'cover'
                                    }}
                                />

                                <div className="card-body d-flex flex-column">

                                    <h5 className="card-title">
                                        {item.productName}
                                    </h5>

                                    <p className="text-muted mb-2">
                                        {item.brand}
                                    </p>

                                    <h5 className="mb-3">
                                        ₹{item.price}
                                    </h5>

                                    <button
                                        className="btn btn-outline-danger mt-auto"
                                        onClick={() => handleRemove(item._id)}
                                    >
                                        Remove from Wishlist
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WishList;
