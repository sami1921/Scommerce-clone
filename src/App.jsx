import "./App.css";
import { Routes, Route } from "react-router";
import { Homepage } from "./pages/home/Homepage";
import { CheckOut } from "./pages/checkout/CheckoutPage";
import { Orders } from "./pages/orders/OrdersPage";
import { Tracking } from "./pages/TrackingPage";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [Cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const loadCart = async () => {
    const resoonse = await axios.get(
      "http://localhost:3000/api/cart-items?expand=product"
    );
    setCart(resoonse.data);
  };
  useEffect(() => {
    loadCart();
  }, []);
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Homepage
              Cart={Cart}
              loadCart={loadCart}
              setSearch={setSearch}
              search={search}
            />
          }
        />
        <Route
          path="checkout"
          element={<CheckOut Cart={Cart} loadCart={loadCart} />}
        />
        <Route path="orders" element={<Orders Cart={Cart} />} />
        <Route path="tracking" element={<Tracking />} />
      </Routes>
    </>
  );
}

export default App;
