import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/Home/HomePage';
import SignUp from './pages/Authentication/Sign-up/Sign-up';
import Login from './pages/Authentication/Log-In/Log-In';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import AdminPage from './pages/Admin/AdminPage';
import CartPage from './pages/Cart/CartPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import './App.css';
import RestaurantPage from './pages/RestaurantPage/RestaurantPage';
import SearchPage from './pages/SearchPage/SearchPage';
import { useRef } from 'react';

function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="content">{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  const location = useLocation();
  const renderCount = useRef(0);



  renderCount.current += 1;
  console.log('App render #', renderCount.current, 'Path:', location.pathname);
  return (
    <>
     <ScrollToTop/>
        <Routes location={location} key={location.pathname}>
          <Route path="/auth/sign-up" element={<SignUp />} />
          <Route path="/auth/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <Layout>
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/myaccount" element={<AdminPage />} />
                    <Route path="/search" element={<SearchPage />}></Route>
                    <Route path="/restaraunts/:id" element={<RestaurantPage />} />
                    <Route path='/admin' element={<AdminPage />} />
                  </Routes>
                </AnimatePresence>
              </Layout>
            }
          />
        </Routes>
      
    </>
  );
}

export default App;