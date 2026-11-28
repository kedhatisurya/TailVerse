import WishList from '../models/wishListModel.js';

export const getWishList = async (req, res) => {
    try {
        const user = req.session?.user;

        if (!user) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const wishlist = await WishList.findOne({
            userId: user.id
        }).populate('products');

        if (!wishlist) {
            return res.status(200).json({
                products: []
            });
        }

        return res.status(200).json(wishlist);
    }
    catch (err) {
        console.error("Get wishlist error:", err);

        return res.status(500).json({
            message: err.message
        });
    }
};
export const addToWishList = async (req, res) => {
    try {
        const user = req.session?.user;

        if (!user) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { productId } = req.body;

        const wishlist = await WishList.findOneAndUpdate(
            { userId: user.id },
            { $addToSet: { products: productId } },
             {
        returnDocument: 'after',
        upsert: true
    }
        );

        return res.status(200).json(wishlist);
    }
    catch (err) {
        console.error("Wishlist error:", err);
        return res.status(500).json({
            message: err.message
        });
    }
};
 
export const removeFromWishList = async (req, res) => {
    try {
        const user = req.session?.user;

        if (!user) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const { productId } = req.body;

        const wishlist = await WishList.findOneAndUpdate(
            { userId: user.id },
            { $pull: { products: productId } },
            { returnDocument: 'after' }
        );

        return res.status(200).json(wishlist);
    }
    catch (err) {
        console.error("Remove wishlist error:", err);

        return res.status(500).json({
            message: err.message
        });
    }
};

