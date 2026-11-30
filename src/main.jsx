import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App";
import Home from "./components/Home";
import Login from "./components/login";
import Services from "./components/services";
import Assistant from "./components/assistant";
import { AuthProvider } from "./context/AuthContext";
import Profile from "./pages/profile";
import PetHome from "./pages/petHome";
import Store from "./pages/store";
import redStore from "./store/reduxStore";
import Cart from "./pages/cart";
import Adoption from "./pages/adoption";
import ProductDetails from "./components/productDetails";
import AdoptionForm from "./components/adoptionForm";
import AdoptionSuccesful from "./pages/adoptionSucessful";
import WishList from "./pages/wishList";
import CheckOut from "./pages/checkout";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "services",
        element: <Services />,
      },
      {
        path: "assistant",
        element: <Assistant />,
      },
      {
        path: "profile",
        element: <PetHome />,
      },
      {
        path: "add-pets",
        element: <Profile />,
      },
      {
        path: "store",
        element: <Store />,
      },
      {
        path:'/cart',
        element:<Cart/>
      },
      {
        path:'/product/:id',
        element:<ProductDetails/>
      },
      {
        path:'/adoption',
        element:<Adoption/>
      },
      {
        path:'/adoptForm/:petId',
        element:<AdoptionForm/>
      },
      {
        path:'/adoptionSuccesful',
        element:<AdoptionSuccesful/>
      },
      {
        path:'/wishlist',
        element:<WishList/>
      },
      {
        path:'/buy',
        element:<CheckOut/>
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Provider store={redStore}>
       
      <RouterProvider router={router} />
       </Provider>
    </AuthProvider>
  </StrictMode>
);