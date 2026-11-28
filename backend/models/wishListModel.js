import mongoose from "mongoose";
const wishListSchema=mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
        unique:true
    },
    products:[{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Product"
    }]
    
})
const WishList=mongoose.model('WishList',wishListSchema);
export default WishList;