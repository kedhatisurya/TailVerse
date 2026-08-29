import { createSlice, configureStore } from "@reduxjs/toolkit";


// ---------------- CART ----------------

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cart: []
    },

    reducers: {

        add: (state, action) => {
            state.cart.push(action.payload);
        },

        remove: (state, action) => {
            state.cart = state.cart.filter(
                item => item._id !== action.payload
            );
        }

    }
});


// ---------------- PRODUCTS ----------------

const productSlice = createSlice({
    name: "storeProducts",

    initialState: {
        search: ""
    },

    reducers: {

        setSearch: (state, action) => {
            state.search = action.payload;
        }

    }
});


// ---------------- STORE ----------------

const redStore = configureStore({
    reducer: {

        cart: cartSlice.reducer,

        storeProducts: productSlice.reducer

    }
});


export default redStore;

export const cartActions = cartSlice.actions;

export const productActions = productSlice.actions;