import mongoose from "mongoose";
import Cart from "../models/cartModel.js";
import { Product } from "../models/productModel.js";

const getCartResponse = async (userId) => {
    const cart = await Cart.findOne({ userId }).populate("items.productId");
    const products = (cart?.items ?? [])
        .filter((item) => item.productId)
        .map((item) => ({
            ...item.productId.toObject(),
            cartQuantity: item.quantity,
        }));
    const totalQuantity = products.reduce(
        (total, product) => total + product.cartQuantity,
        0
    );
    const subtotal = products.reduce(
        (total, product) => total + product.price * product.cartQuantity,
        0
    );

    return {
        success: true,
        cart: products,
        totalQuantity,
        subtotal,
        grandTotal: subtotal,
    };
};

const validateProductId = (productId) =>
    typeof productId === "string" && mongoose.isValidObjectId(productId);

export const getCart = async (req, res) => {
    try {
        return res.status(200).json(await getCartResponse(req.user._id));
    } catch (error) {
        console.error("Get cart error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve cart",
        });
    }
};

export const addCartItem = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (
            !validateProductId(productId) ||
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "A valid product ID and positive integer quantity are required",
            });
        }

        const productObjectId = new mongoose.Types.ObjectId(productId);
        const userId = new mongoose.Types.ObjectId(req.user._id);
        const productExists = await Product.exists({ _id: productObjectId });

        if (!productExists) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        const update = [
            {
                $set: {
                    userId,
                    items: {
                        $let: {
                            vars: {
                                currentItems: { $ifNull: ["$items", []] },
                            },
                            in: {
                                $cond: [
                                    {
                                        $in: [
                                            productObjectId,
                                            {
                                                $map: {
                                                    input: "$$currentItems",
                                                    as: "item",
                                                    in: "$$item.productId",
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        $map: {
                                            input: "$$currentItems",
                                            as: "item",
                                            in: {
                                                $cond: [
                                                    {
                                                        $eq: [
                                                            "$$item.productId",
                                                            productObjectId,
                                                        ],
                                                    },
                                                    {
                                                        $mergeObjects: [
                                                            "$$item",
                                                            {
                                                                quantity: {
                                                                    $add: [
                                                                        {
                                                                            $ifNull: [
                                                                                "$$item.quantity",
                                                                                0,
                                                                            ],
                                                                        },
                                                                        quantity,
                                                                    ],
                                                                },
                                                            },
                                                        ],
                                                    },
                                                    "$$item",
                                                ],
                                            },
                                        },
                                    },
                                    {
                                        $concatArrays: [
                                            "$$currentItems",
                                            [{ productId: productObjectId, quantity }],
                                        ],
                                    },
                                ],
                            },
                        },
                    },
                },
            },
        ];

        try {
            await Cart.findOneAndUpdate(
                { userId },
                update,
                { upsert: true, new: true, updatePipeline: true }
            );
        } catch (error) {
            if (error.code !== 11000) {
                throw error;
            }
            await Cart.findOneAndUpdate(
                { userId },
                update,
                { new: true, updatePipeline: true }
            );
        }

        return res.status(200).json(await getCartResponse(userId));
    } catch (error) {
        console.error("Add cart item error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update cart",
        });
    }
};

export const setCartItemQuantity = async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (
            !validateProductId(productId) ||
            !Number.isInteger(quantity) ||
            quantity < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "A valid product ID and non-negative integer quantity are required",
            });
        }

        const filter = {
            userId: req.user._id,
            "items.productId": new mongoose.Types.ObjectId(productId),
        };

        if (quantity === 0) {
            await Cart.updateOne(filter, {
                $pull: { items: { productId: new mongoose.Types.ObjectId(productId) } },
            });
        } else {
            await Cart.updateOne(
                filter,
                { $set: { "items.$[item].quantity": quantity } },
                {
                    arrayFilters: [
                        { "item.productId": new mongoose.Types.ObjectId(productId) },
                    ],
                }
            );
        }

        return res.status(200).json(await getCartResponse(req.user._id));
    } catch (error) {
        console.error("Set cart item quantity error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update cart quantity",
        });
    }
};

export const removeCartItem = async (req, res) => {
    try {
        const { productId } = req.params;
        if (!validateProductId(productId)) {
            return res.status(400).json({
                success: false,
                message: "A valid product ID is required",
            });
        }

        await Cart.updateOne(
            { userId: req.user._id },
            {
                $pull: {
                    items: { productId: new mongoose.Types.ObjectId(productId) },
                },
            }
        );

        return res.status(200).json(await getCartResponse(req.user._id));
    } catch (error) {
        console.error("Remove cart item error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to remove cart item",
        });
    }
};
