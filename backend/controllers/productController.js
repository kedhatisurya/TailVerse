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
const getProductById=async(req,res)=>{
     try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            product
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}
export { getAllProducts,getProductById };