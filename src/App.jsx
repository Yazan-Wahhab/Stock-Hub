import "./App.css";
import {
    BrowserRouter,
    Router,
    Route,
    Routes,
    Navigate,
} from "react-router-dom";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import Redirect from "./components/Redirect";
import Home from "./components/Home";
import Stocks from "./components/Stocks";
import Companies from "./components/Companies";
import Portfolio from "./components/Portfolio";
import PriceHistory from "./components/PriceHistory";
import Comments from "./components/Comments";
import { Toaster } from "react-hot-toast";
import ViewPage from "./components/ViewPage";
import StocksCart from "./components/StocksCart";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {
      useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);
    return (
        <>
            <Toaster position="top-center" />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Redirect />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/stocks" element={<Stocks />} />
                    <Route path="/companies" element={<Companies />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/price" element={<PriceHistory />} />
                    <Route path="/comments" element={<Comments />} />
                    <Route path="/ViewPage" element={<ViewPage />} />
                    <Route path="/StocksCart" element={<StocksCart />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
