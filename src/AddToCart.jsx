


import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, addToCart } from "./features/card/cardSlice";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

  return (
    <div>
      <h2>Your Cart</h2>

      {items.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <img src={item.image} width="80" />  {/* 🔥 IMAGE YAHA */}
          <h4>{item.title}</h4>
          <p>Qty: {item.quantity}</p>
          <p>Total: ${item.totalPrice}</p>
        <button onClick={() => dispatch(removeFromCart(item.id))}>−</button>
        </div>
      ))}
    </div>
  );
}

