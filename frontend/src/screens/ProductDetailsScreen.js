import React, {useContext,useEffect,useState} from "react";
import {View,Text,Button} from "react-native";
import CartContext from "../CartContext";
import {fetchProductById} from "../services/api";

export default function ProductDetailsScreen({route,navigation}) {
  const {productId}=route.params;
  const [,dispatch]=useContext(CartContext);
  const [product,setProduct]=useState(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    let active=true;
    setFailed(false);
    setProduct(null);
    fetchProductById(productId).then(item=>{if(active)setProduct(item);})
      .catch(()=>{if(active)setFailed(true);});
    return ()=>{active=false;};
  },[productId]);
  if (failed) return <Text>Product unavailable. Go back to the catalog.</Text>;
  if (!product) return <Text>Loading…</Text>;
  return <View style={{padding:20}}>
    <Text>{product.name} · ${product.price.toFixed(2)}</Text>
    <Button title="Add to cart" onPress={()=>{
      dispatch({product,delta:1});
      navigation.navigate("Cart");
    }}/>
  </View>;
}
