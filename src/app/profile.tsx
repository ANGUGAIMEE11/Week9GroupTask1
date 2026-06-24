import React, { useState } from 'react';
import { View, Text, TextInput, Image, ScrollView, StyleSheet, Pressable } from 'react-native';

export default function ProfileScreen() {
  const [name, setName] = useState<string>('');
  const [count, setCount] = useState<number>(0);

  const message =
    count === 0 && name === ''
      ? 'Tap the buttons!'
      : `${name ? `${name}, ` : ''}you tapped ${count} times!`;

  return (
    <View style={styles.mainContainer}>
      <View style={styles.topHeaderBar}>
        <Text style={styles.topHeaderTitle}>👤 User Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.profileContainer}>
        <Image source={{ uri: 'https://i.ibb.co/p6mT23yf/gray-user-profile-icon-png-f-P8-Q1-P.png' }} style={styles.image} />
        <TextInput placeholder="Enter your name" placeholderTextColor="#8A7B6E" onChangeText={setName} style={styles.input} />
        
        <Text style={styles.greeting}>
          {name === '' ? 'Hello!' : `Hello, ${name}!`}
        </Text>

        

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#F4EFEA' },
  topHeaderBar: { backgroundColor: '#EAE2D8', paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#DDD4C7' },
  topHeaderTitle: { color: '#523B26', fontSize: 16, fontWeight: 'bold' },
  profileContainer: { alignItems: 'center', padding: 40 },
  image: { width: 140, height: 140, borderRadius: 70, marginBottom: 30, backgroundColor: '#EDE6DD' },
  input: { height: 50, borderWidth: 1, borderColor: '#DDD4C7', paddingHorizontal: 15, marginBottom: 25, width: '100%', backgroundColor: '#EDE6DD', borderRadius: 6, color: '#523B26' },
  greeting: { fontSize: 18, fontWeight: 'bold', color: '#523B26', marginBottom: 8 },
  message: { fontSize: 16, color: '#735D47', marginBottom: 25 },
  buttonContainerBlock: { width: '100%', backgroundColor: '#735D47', borderRadius: 8, overflow: 'hidden' }, 
  buttonItem: { paddingVertical: 14, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#5E4A37' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});