import {fetchProducts} from '../services/api';
import React, { useEffect, useState } from 'react';
import { View, Button, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);

  const [status,setStatus] = useState("Loading…");
  const [attempt,setAttempt] = useState(0);
  useEffect(() => {
    let active=true;
    setStatus("Loading…");
    fetchProducts().then(rows=>{
      if (!active) return;
      setProducts(rows);
      setStatus(rows.length ? "" : "No products available.");
    }).catch(()=>{if (active) setStatus("Catalog unavailable.");});
    return ()=>{active=false;};
  },[attempt]);

  return (
    <View style={styles.container}>
      <Button title="View cart" onPress={()=>navigation.navigate("Cart")}/>
      {status ? <Text>{status}</Text> : null}
      {status === "Catalog unavailable." && <Button title="Retry" onPress={()=>setAttempt(n=>n+1)}/>}
      <FlatList
        data={products}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => navigation.navigate('ProductDetails', { productId: item._id })}
          >
            <Text style={styles.itemText}>{item.name} - ${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  itemContainer: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  itemText: { fontSize: 18 },
});
