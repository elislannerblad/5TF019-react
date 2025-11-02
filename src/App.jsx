import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Sell from "./pages/Sell";
import Header from "./components/Header";
import Footer from "./components/Footer";

import "./App.css";

export default function App() {
  return (
    <Router>
      <Header />
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/about" element={<About />} />
			<Route path="/products" element={<Products />} /> 
			<Route path="/sell" element={<Sell />} /> 
		</Routes>
      <Footer />
    </Router>
  );
}