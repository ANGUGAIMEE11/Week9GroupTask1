import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, ScrollView } from 'react-native';

const coffees = [
  { id: '1', category: 'HOT DRINKS', name: 'Americano', price: '₱120', desc: 'Bold and strong black coffee brewed with espresso shots.' },
  { id: '2', category: 'HOT DRINKS', name: 'Cappuccino', price: '₱150', desc: 'A perfectly balanced espresso beverage featuring rich steamed milk and foam.' },
  { id: '3', category: 'HOT DRINKS', name: 'Latte', price: '₱160', desc: 'Creamy espresso combined with smooth freshly steamed milk.' },
  { id: '4', category: 'COLD DRINKS', name: 'Iced Coffee', price: '₱130', desc: 'Freshly brewed house blend chilled over ice cubes.' },
  { id: '5', category: 'COLD DRINKS', name: 'Frappuccino', price: '₱175', desc: 'Blended beverage combining espresso coffee syrup, milk, and ice.' },
];

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.topHeaderBar}>
        <Text style={styles.topHeaderTitle}>☕ Coffee Shop</Text>
      </View>
      
      <View style={styles.contentBody}>
        <Text style={styles.menuTitle}>☕ Coffee Shop Menu</Text>
        <Text style={styles.sectionHeading}>Drinks</Text>
        
        <FlatList
          data={coffees}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable 
              style={styles.menuCard} 
              onPress={() => navigation.navigate('Detail', { coffee: item })}
            >
              <Text style={styles.cardCategory}>{item.category}</Text>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardPrice}>{item.price}</Text>
            </Pressable>
          )}
        />
      </View>
    </View>
  );
}

function DetailScreen({ route, navigation }: any) {
  const { coffee } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.topHeaderBar}>
        <Text style={styles.topHeaderTitle}>☕ Coffee Details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentBody}>
        <View style={styles.detailContainer}>
          <Text style={styles.detailCategory}>{coffee.category}</Text>
          <Text style={styles.detailName}>{coffee.name}</Text>
          <Text style={styles.detailPrice}>{coffee.price}</Text>
          <Text style={styles.detailDescription}>{coffee.desc}</Text>

          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>← Back to Menu</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'Menu' | 'Detail'>('Menu');
  const [routeParams, setRouteParams] = useState<any>({});

  const navigationMock = {
    navigate: (screenName: string, params: any) => {
      setRouteParams({ params });
      setCurrentScreen('Detail');
    },
    goBack: () => {
      setCurrentScreen('Menu');
    }
  };

  if (currentScreen === 'Detail') {
    return <DetailScreen route={routeParams} navigation={navigationMock} />;
  }

  return <HomeScreen navigation={navigationMock} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4EFEA' }, // Soft, muted warm sand/cream background
  topHeaderBar: { backgroundColor: '#EAE2D8', paddingVertical: 18, paddingHorizontal: 20, width: '100%', borderBottomWidth: 1, borderBottomColor: '#DDD4C7' },
  topHeaderTitle: { color: '#523B26', fontSize: 16, fontWeight: 'bold' },
  contentBody: { paddingHorizontal: 25, paddingTop: 20, paddingBottom: 30 },
  menuTitle: { fontSize: 22, fontWeight: 'bold', color: '#523B26', marginBottom: 5 },
  sectionHeading: { fontSize: 16, fontWeight: 'bold', color: '#735D47', marginBottom: 15 },
  menuCard: { backgroundColor: '#EDE6DD', padding: 18, borderRadius: 8, borderWidth: 1, borderColor: '#DDD4C7', borderLeftWidth: 5, borderLeftColor: '#735D47', marginBottom: 14 },
  cardCategory: { fontSize: 10, fontWeight: 'bold', color: '#8A7B6E', marginBottom: 4 },
  cardName: { fontSize: 18, fontWeight: 'bold', color: '#523B26' },
  cardPrice: { fontSize: 13, color: '#735D47', fontWeight: '600', marginTop: 2 },
  detailContainer: { paddingTop: 20 },
  detailCategory: { fontSize: 12, fontWeight: 'bold', color: '#8A7B6E', marginBottom: 6 },
  detailName: { fontSize: 32, fontWeight: 'bold', color: '#523B26', marginBottom: 4 },
  detailPrice: { fontSize: 20, fontWeight: 'bold', color: '#735D47', marginBottom: 25 },
  detailDescription: { fontSize: 15, color: '#523B26', lineHeight: 22, marginBottom: 40 },
  backButton: { backgroundColor: '#735D47', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  backButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});