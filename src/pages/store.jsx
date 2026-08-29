import axios from "axios";
import { useEffect, useState } from "react";
import CardList from "../components/cardList";
import "bootstrap/dist/css/bootstrap.min.css";
import Loader from "../components/Loader";
import Search from "../components/search";
import { useSelector } from "react-redux";

function Store() {
  const [products, setProducts] = useState([]);
  const [loader, setLoader] = useState(false);

  const searchText = useSelector(
    state => state.storeProducts.search
  );

  useEffect(() => {
    console.log("Store page loaded");

    setLoader(true);

    axios
      .get("http://localhost:5172/api/products/getAllProducts")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      })
      .finally(() => {
        setLoader(false);
      });
  }, []);

  // Filter products based on search
  const filteredProducts = products.filter((prod) =>
    prod.productName
      ?.toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <>
      <Search />

      <div className="container mt-4">

        {loader ? (
          <Loader />
        ) : filteredProducts.length > 0 ? (

          <div className="row g-4">

            {filteredProducts.map((prod) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={prod._id}
              >
                <CardList product={prod} />
              </div>
            ))}

          </div>

        ) : (

          <div className="text-center mt-5">
            <h4>No products found</h4>
          </div>

        )}

      </div>
    </>
  );
}

export default Store;