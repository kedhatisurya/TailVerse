import {createSlice,configureStore} from "@reduxjs/toolkit";
import {useState} from "react";
const cartSlice=createSlice({
    name:"cart",
    initialState:{cart:[],search:""},
    reducers:{
      
       add:(state,action)=>{
        state.cart.push(action.payload);
       },
    remove: (state, action) => {
    state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    filter:(state,action)=>{
        console.log("filter recived");
        state.search=action.payload;
    }
    }
})

const redStore=configureStore({reducer:{
cart:cartSlice.reducer,
}});
export default redStore;
export const cartActions=cartSlice.actions;