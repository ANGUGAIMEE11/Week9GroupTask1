import { View, Text, StyleSheet } from 'react-native';

export default function CartScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.topHeaderBar}>
        <Text style={styles.topHeaderTitle}>🛒 Orders</Text>
      </View>
      <View style={styles.centerBody}>
        <Text style={styles.text}>Your Orders List is Empty</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4EFEA' },
  topHeaderBar: { backgroundColor: '#EAE2D8', paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#DDD4C7' },
  topHeaderTitle: { color: '#523B26', fontSize: 16, fontWeight: 'bold' },
  centerBody: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, color: '#8A7B6E', fontWeight: '500' },
});