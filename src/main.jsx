import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";
import Home from "./components/Home";
import Login from "./components/login";
import Services from "./components/services";
import Assistant from "./components/assistant";
import { AuthProvider } from "./context/AuthContext";
import Profile from "./pages/profile";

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
        element: <Profile />,
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);