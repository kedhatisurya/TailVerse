import './App.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { Outlet } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AuthContext } from './context/AuthContext';
import {
  cartActions,
  fetchCart,
  fetchWishlist,
  wishlistActions,
} from './store/reduxStore';

function App() {
  const dispatch = useDispatch();
  const { isLoggedIn } = useContext(AuthContext);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(cartActions.activate());
      dispatch(fetchCart());
      dispatch(fetchWishlist());
    } else {
      dispatch(cartActions.clear());
      dispatch(wishlistActions.clearWishlist());
    }
  }, [dispatch, isLoggedIn]);

  return (
    <div className="app-shell">
      <Navbar />
      <Outlet />
    </div>
  );
}

export default App;