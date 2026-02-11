import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./features/products/productsSlice";

const Product = () => {
  const dispatch = useDispatch();

  const { items, loading, error } = useSelector(
    (state) => state.products
  );

  const allProduct = () => {
    dispatch(fetchProducts());
  };

  return (
    <div>
      <h2>Products</h2>
      <button onClick={allProduct}>All products by redux</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {items.map((item) => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <p>${item.price}</p>
          <img src={item.image} width="100" />
        </div>
      ))}
    </div>
  );
};

export default Product;
