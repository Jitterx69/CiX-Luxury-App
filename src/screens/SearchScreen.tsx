import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

// Use COLORS.accent for light pink, or define a new one if needed
const LIGHT_PINK = COLORS.accent || '#F8BBD0';
const GREY = COLORS.textSecondary || '#888';

const initialRecentSearches = [
  'Gucci Handbags',
  'Dior Cologne',
  'Hérmes',
  'MM Collection',
  'YSL Heels',
];

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(initialRecentSearches);

  const trendingTerms = [
    'ZARA Summer Dresses',
    'Omega Seamaster II',
    'Hérmes Bags',
    'YSL Cologne',
    'Footwear',
  ];

  // Handler for clicking a recent search
  const handleRecentPress = (term: string) => {
    setQuery(term);
    // Optionally, trigger search logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
      </View>
      {/* Search Input */}
      <View style={styles.searchInputContainer}>
        <Ionicons name="search-outline" size={20} color={GREY} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for products, brands, etc."
          placeholderTextColor={GREY}
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
        <TouchableOpacity style={styles.cameraButton} onPress={() => { /* Add camera action here if needed */ }}>
          <Ionicons name="camera-outline" size={22} color={GREY} />
        </TouchableOpacity>
      </View>
      {/* Trending Searches */}
      <View style={styles.sectionContainer}>
        <View style={styles.trendingList}>
          {trendingTerms.map((term, idx) => (
            <TouchableOpacity key={term + idx} style={styles.trendingItem} onPress={() => { /* Add trending search action here */ }}>
              <Ionicons name="trending-up-outline" size={16} color={GREY} style={{ marginRight: 8 }} />
              <Text style={styles.trendingText}>{term}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.base,
    backgroundColor: COLORS.background,
  },
  backButton: {
    marginRight: SPACING.lg,
    padding: 4,
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: -10,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.lg,
    paddingHorizontal: SPACING.base,
    paddingVertical: 8,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sizes.base,
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
  },
  cameraButton: {
    marginLeft: 8,
    padding: 2,
  },
  sectionContainer: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
    color: LIGHT_PINK,
    marginBottom: 8,
  },
  recentList: {
    flexDirection: 'column',
    gap: 8,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  recentText: {
    fontSize: FONTS.sizes.base,
    color: GREY,
    fontFamily: FONTS.families.sans,
  },
  trendingList: {
    flexDirection: 'column',
    gap: 8,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  trendingText: {
    fontSize: FONTS.sizes.base,
    color: GREY,
    fontFamily: FONTS.families.sans,
  },
  resultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: GREY,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
  },
}); 