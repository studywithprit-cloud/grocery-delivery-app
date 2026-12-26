import React, {useReducer} from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import CartContext from "./src/CartContext";
const {change} = require("./src/cart");

export default function App() {
  const state = useReducer(change, []);
  return <CartContext.Provider value={state}><AppNavigator /></CartContext.Provider>;
}
