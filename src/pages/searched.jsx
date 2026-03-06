//import { Header } from "../components/header";
//import { formatMoney } from "../utils/money";
import { Products } from "./home/products";
export function Searched({ filterProducts, loadCart }) {
  if (filterProducts.length === 0) {
    return <div className="no-results">No products found.</div>;
  }
  return (
    <div className="products-grid">
      {filterProducts.map((product) => {
        return (
          <Products key={product.id} product={product} loadCart={loadCart} />
        );
      })}
    </div>
  );
}
