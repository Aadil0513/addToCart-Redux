import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './features/counter/counterSlice.js'
import {TotalValue} from "./TotalValue.jsx"
import axios from 'axios'
import { useState } from 'react'

import { addToCart } from "./features/card/cardSlice";

import { Link } from "react-router-dom";
import Product from "./product";

// import AddToCart from './AddToCart.jsx'


export function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  const [products , setProduct] = useState([])


    const cart = useSelector(
        (state) => state.cart
      );


      console.log("all cart" , cart)
// 
//   useEffect(()=>{
//     const fakeApi = async()=>{

//       try {
        
//         const res= await fetch("https://fakestoreapi.com/products")
//         const data = await res.json()
//         setProduct(data)
//         // console.log("data" , data)
//       } catch (error) {

//         console.log("error" , error)
        
//       }


//     } 
//     fakeApi()
  
//   },[])

 const fakeApi = async()=>{

      try {
        
        const res= await axios.get("https://fakestoreapi.com/products")
        const data = res.data
        setProduct(data)
        console.log("data" , data)
      } catch (error) {

        console.log("error" , error)
        
      }


    }
  
    
return (
  <div>
    

    <Link to="/cart">Go To Cart</Link>
    <h2>Products</h2>

    {products?.map((item) => (
      <div key={item.id}>
        <h3>{item.title}</h3>
        <p>${item.price}</p>
          <img src={item.image} width="100" />

          <button onClick={() => dispatch(addToCart(item))}>
      Add to Cart
    </button>
      </div>
    ))}

    {/* <TotalValue />


    <button onClick={() => dispatch(increment())}>Increment</button>
    <span>{count}</span>
    <button onClick={() => dispatch(decrement())}>Decrement</button> */}
    {/* <button onClick={fakeApi}>show all product</button> */}

   <Product/> 
  </div>
);
}
