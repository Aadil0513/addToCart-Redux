import { Routes, Route } from "react-router-dom";
import { Counter } from "./Counter";
import Cart from "./AddToCart"; // ye naya page banayenge


function App() {
  return (
    <Routes>
      <Route path="/" element={<Counter />} />
      <Route path="/cart" element={<Cart />} />
      {/* <Route path="/product" element={<Product />} /> */}
    

    </Routes>
  );
}

export default App;
