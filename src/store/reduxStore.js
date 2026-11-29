import { createAsyncThunk, createSlice, configureStore } from "@reduxjs/toolkit";
import axios from "axios";

const CART_API = "/api/cart";

export const fetchWishlist = createAsyncThunk(
    "wishlist/fetch",
    async () => {
        const response = await axios.get("/api/wishlist/getWishList", {
            withCredentials: true,
        });
        return response.data.products ?? [];
    }
);

export const fetchCart = createAsyncThunk(
    "cart/fetch",
    async () => {
        const response = await axios.get(CART_API, { withCredentials: true });
        return response.data.cart;
    }
);


export const addToCart = createAsyncThunk(
    "cart/add",
    async ({ product, quantity = 1 }) => {
        await axios.post(
            `${CART_API}/items`,
            { productId: product._id, quantity },
            { withCredentials: true }
        );
        return { product, quantity };
    }
);

export const removeFromCart = createAsyncThunk(
    "cart/remove",
    async (productId) => {
        await axios.delete(`${CART_API}/items/${productId}`, {
            withCredentials: true,
        });
        return productId;
    }
);

export const setCartQuantity = createAsyncThunk(
    "cart/setQuantity",
    async ({ productId, quantity }) => {
        await axios.put(
            `${CART_API}/items/${productId}`,
            { quantity },
            { withCredentials: true }
        );
        return { productId, quantity };
    }
);

const updateTotals = (state) => {
    state.totalQuantity = state.cart.reduce(
        (total, product) => total + product.cartQuantity,
        0
    );
    state.subtotal = state.cart.reduce(
        (total, product) => total + product.price * product.cartQuantity,
        0
    );
    state.grandTotal = state.subtotal;
};

// ---------------- CART ----------------

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cart: [],
        totalQuantity: 0,
        subtotal: 0,
        grandTotal: 0,
        loading: false,
        error: null,
        revision: 0,
        fetchRevision: 0,
        enabled: false,
    },

    reducers: {
        activate: (state) => {
            state.enabled = true;
        },
        clear: (state) => {
            state.cart = [];
            state.error = null;
            state.enabled = false;
            state.revision += 1;
            updateTotals(state);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.fetchRevision = state.revision;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                if (state.enabled && state.revision === state.fetchRevision) {
                    state.cart = action.payload;
                    updateTotals(state);
                }
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                if (!state.enabled) {
                    return;
                }

                const { product, quantity } = action.payload;
                const existing = state.cart.find(
                    (item) => String(item._id) === String(product._id)
                );

                if (existing) {
                    Object.assign(existing, product);
                    existing.cartQuantity += quantity;
                } else {
                    state.cart.push({ ...product, cartQuantity: quantity });
                }
                state.revision += 1;
                updateTotals(state);
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                if (!state.enabled) {
                    return;
                }

                state.cart = state.cart.filter(
                    (item) => String(item._id) !== String(action.payload)
                );
                state.revision += 1;
                updateTotals(state);
            })
            .addCase(setCartQuantity.fulfilled, (state, action) => {
                if (!state.enabled) {
                    return;
                }

                const { productId, quantity } = action.payload;
                if (quantity <= 0) {
                    state.cart = state.cart.filter(
                        (item) => String(item._id) !== String(productId)
                    );
                } else {
                    const item = state.cart.find(
                        (product) => String(product._id) === String(productId)
                    );
                    if (item) {
                        item.cartQuantity = quantity;
                    }
                }
                state.revision += 1;
                updateTotals(state);
            })
            .addMatcher(
                (action) =>
                    [addToCart, removeFromCart, setCartQuantity].some(
                        (thunk) => thunk.rejected.match(action)
                    ),
                (state, action) => {
                    state.error =
                        action.payload?.message || action.error.message;
                }
            );
    },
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
// WISHLIST SLICE
const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:{
         wishlist:[],
         error:null,
         revision:0,
         fetchRevision:0
    },
    reducers:{
        addToWishListRedux:(state,action)=>{
            const productId = String(action.payload);
            if (!state.wishlist.includes(productId)) {
                state.wishlist.push(productId);
                state.revision += 1;
            }
        },
        removeFromWishListRedux:(state,action)=>{
            state.wishlist = state.wishlist.filter(
                (productId) => productId !== String(action.payload)
            );
            state.revision += 1;
        },
        clearWishlist:(state)=>{
            state.wishlist = [];
            state.error = null;
            state.revision += 1;
        },
    },
    extraReducers:(builder)=>{
        builder
            .addCase(fetchWishlist.pending,(state)=>{
                state.error = null;
                state.fetchRevision = state.revision;
            })
            .addCase(fetchWishlist.fulfilled,(state,action)=>{
                if (state.revision === state.fetchRevision) {
                    state.wishlist = action.payload.map(
                        (product) => String(product._id)
                    );
                }
            })
            .addCase(fetchWishlist.rejected,(state,action)=>{
                state.error = action.error.message;
            });
    },
})


// ---------------- STORE ----------------

const redStore = configureStore({
    reducer: {

        cart: cartSlice.reducer,
        wishlist:wishlistSlice.reducer,
        storeProducts: productSlice.reducer

    }
});


export default redStore;

export const cartActions = cartSlice.actions;

export const productActions = productSlice.actions;
export const wishlistActions=wishlistSlice.actions;