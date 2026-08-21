import {Product} from "../models/productModel.js";
const getAllProducts = async (req, res) => {

    try {

        console.log("getAllProducts called");

        const products = await Product.find();

        console.log("Products:", products);

        res.status(200).json({
            success: true,
            products
        });

    } catch (err) {

        console.error("GET PRODUCTS ERROR:", err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};

export { getAllProducts };