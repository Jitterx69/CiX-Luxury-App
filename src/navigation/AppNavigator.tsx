import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Removed: import { supabase } from '../lib/supabase';

// Screens
// Removed: import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import ShopScreen from '../screens/ShopScreen';
import WishlistScreen from '../screens/WishlistScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import AddressScreen from '../screens/AddressScreen';
import CartScreen from '../screens/CartScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import SearchScreen from '../screens/SearchScreen';
import FilterScreen from '../screens/FilterScreen';
import WishlistFilterScreen from '../screens/WishlistFilterScreen';
// Removed: import CheckoutScreen from '../screens/CheckoutScreen';
// Removed: import OrderConfirmationScreen from '../screens/OrderConfirmationScreen';

// Components
import TabBarIcon from '../components/TabBarIcon';

// Types
export type RootStackParamList = {
  // Removed: Onboarding: undefined;
  Main: undefined;
  ProductDetails: { product: any };
  Search: undefined;
  Filter: undefined;
  WishlistFilter: undefined;
  EditProfile: undefined;
  Address: undefined;
  // Removed: Checkout: undefined;
  // Removed: OrderConfirmation: { orderId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Shop: undefined;
  Wishlist: undefined;
  Profile: undefined;
  Cart: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Main Tab Navigator
const MainTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => (
        <TabBarIcon route={route.name} focused={focused} color={color} size={size} />
      ),
      tabBarActiveTintColor: '#D4AF37',
      tabBarInactiveTintColor: '#999999',
      tabBarStyle: {
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        paddingBottom: 10,
        paddingTop: 10,
        height: 80,
      },
      headerShown: false,
    })}
  >
    <Tab.Screen 
      name="Home" 
      component={HomeScreen}
      options={{
        tabBarLabel: 'Home',
      }}
    />
    <Tab.Screen 
      name="Shop" 
      component={ShopScreen}
      options={{
        tabBarLabel: 'Shop',
      }}
    />
    <Tab.Screen 
      name="Wishlist" 
      component={WishlistScreen}
      options={{
        tabBarLabel: 'Wishlist',
      }}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{
        tabBarLabel: 'Profile',
      }}
    />
    <Tab.Screen 
      name="Cart" 
      component={CartScreen}
      options={{
        tabBarLabel: 'Cart',
      }}
    />
  </Tab.Navigator>
);

// Root Navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Filter" component={FilterScreen} />
        <Stack.Screen name="WishlistFilter" component={WishlistFilterScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Address" component={AddressScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
