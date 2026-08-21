import axios from "axios";
import { useEffect, useState } from "react";
import CardList from "../components/cardList";
import "bootstrap/dist/css/bootstrap.min.css";
import Loader from "../components/Loader";

function Store() {
  const [products, setProducts] = useState([]);
  const [loader, setLoader] = useState(false);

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

  return (
    <div className="container mt-4">

      {loader ? (
        <Loader />
      ) : (
        <div className="row g-4">
          {products.map((prod) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={prod._id}
            >
              <CardList product={prod} />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Store;