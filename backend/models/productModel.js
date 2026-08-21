import mongoose from "mongoose";
const productSchema =new mongoose.Schema(
   {  
       productPhoto: {
         type: String,
         default: "",
       },
       productName: {
         type: String,
         required: true,
         trim: true,
       },
       brand: {
         type: String,
         required: true,
         trim: true,
       },
       price: {
         type: Number,
         required: true,
         min: 0,
       },
       quantity: {
         type: Number,
         required: true,
         min: 0,
       },
       rating:{
        type: Number,
        required: true,
        min: 0,
        max: 5,
       }
      
     },
     {
       timestamps: true,
     }

    
);
export const Product = mongoose.model("Product", productSchema);