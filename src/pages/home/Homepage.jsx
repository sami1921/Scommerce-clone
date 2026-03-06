import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/header";
import "./HomePage.css";
import { ProductsGrid } from "./prodctsGrid";
import { Searched } from "../searched";
export function Homepage({ Cart, loadCart, search, setSearch }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((Response) => {
      setProducts(Response.data);
    });
  }, []);
  /*
useEffect(() => {
  const fetchAPPdata=async()=>{
   const response=await axios.get("http://localhost:3000/api/products");
      setProducts(response.data);
    };
     fetchAPPdata();
  }, []);

*/
  /* fetch("http://localhost:3000/api/products")
    .then((Response) => {
      Response.json();
    })
    .then((data) => {
      console.log(data);
    });*/
  /*const addToCart = async () => {
    await axios.post("/api/cart-items", {
      productId: product.id,
      quantity: quantity,
    });
    await loadCart();
  };*/
  const filterProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
      <Header
        Cart={Cart}
        products={products}
        loadCart={loadCart}
        setSearch={setSearch}
      />
      {search !== "" ? (
        <div className="home-page">
          <Searched filterProducts={filterProducts} loadCart={loadCart} />
        </div>
      ) : (
        <div className="home-page">
          <ProductsGrid products={products} loadCart={loadCart} />
        </div>
      )}
    </>
  );
}
