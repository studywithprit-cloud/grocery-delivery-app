import React,{useContext} from "react";
import {ScrollView,View,Text,Button} from "react-native";
import CartContext from "../CartContext";
const {subtotal}=require("../cart");

export default function CartScreen({navigation}) {
  const [items,dispatch]=useContext(CartContext);
  return <ScrollView contentContainerStyle={{padding:16}}>
    {items.length===0 && <Text>Your cart is empty.</Text>}
    {items.map(product=><View key={product._id} style={{marginBottom:12}}>
      <Text>{product.name} × {product.qty}</Text>
      <Button title={product.qty >= 99 ? "Limit reached" : "Add one"} disabled={product.qty >= 99} onPress={()=>dispatch({product,delta:1})}/>
      <Button title="Remove one" onPress={()=>dispatch({product,delta:-1})}/>
    </View>)}
    <Text>Subtotal · ${subtotal(items).toFixed(2)}</Text>
    <Button title="Browse catalog" onPress={()=>navigation.navigate("Home")}/>
  </ScrollView>;
}
