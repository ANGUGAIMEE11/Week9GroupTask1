import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarStyle: { backgroundColor: '#EAE2D8', borderTopColor: '#DDD4C7' },
        tabBarActiveTintColor: '#523B26', 
        tabBarInactiveTintColor: '#8A7B6E', 
      }}
    >
      <Tabs.Screen name="index" options={{ tabBarLabel: 'Home' }} />
      <Tabs.Screen name="cart" options={{ tabBarLabel: 'Orders' }} />
      <Tabs.Screen name="profile" options={{ tabBarLabel: 'Profile' }} />
    </Tabs>
  );
}