import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

const categories = [
  { id: 1, name: 'Clothing' },
  { id: 2, name: 'Watches' },
  { id: 3, name: 'Accessories' },
];

const subcategories: { [key: string]: string[] } = {
  Clothing: ['All', 'Dresses', 'Blazers', 'Skirts', 'Co-ords', 'Tops', 'Pants', 'Shirts', 'Veils'],
  Watches: ['All', 'Retro', 'Classic', 'Designer', 'Luxury'],
  Accessories: ['All', 'Bags', 'Sunglasses', 'Jewelry', 'Belts', 'Shoes'],
};

export default function FilterScreen({ navigation, route }: any) {
  const [selectedCategory, setSelectedCategory] = useState('Clothing');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleApply = () => {
    navigation.navigate('Shop', {
      filters: {
        category: selectedCategory,
        subcategory: selectedSubcategory,
        minPrice,
        maxPrice,
      },
    });
  };

  const handleReset = () => {
    setSelectedCategory('Clothing');
    setSelectedSubcategory('All');
    setMinPrice(0);
    setMaxPrice(5000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>Filter</Text>
      {/* Category Filter */}
      <Text style={styles.sectionTitle}>Category</Text>
      <View style={styles.chipGroup}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.chip, selectedCategory === cat.name && styles.chipSelected]}
            onPress={() => {
              setSelectedCategory(cat.name);
              setSelectedSubcategory('All');
            }}
          >
            <Text style={[styles.chipText, selectedCategory === cat.name && styles.chipTextSelected]}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Subcategory Filter */}
      <Text style={styles.sectionTitle}>Subcategory</Text>
      <View style={styles.chipGroup}>
        {subcategories[selectedCategory].map((sub: string) => (
          <TouchableOpacity
            key={sub}
            style={[styles.chip, selectedSubcategory === sub && styles.chipSelected]}
            onPress={() => setSelectedSubcategory(sub)}
          >
            <Text style={[styles.chipText, selectedSubcategory === sub && styles.chipTextSelected]}>{sub}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Price Range Filter */}
      <Text style={styles.sectionTitle}>Price Range</Text>
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>${minPrice}</Text>
        <Text style={styles.priceLabel}>${maxPrice}</Text>
      </View>
      {/* Sliders (replace with a dual slider if available) */}
      <View style={styles.sliderRow}>
        <Text style={styles.sliderLabel}>Min</Text>
        <Slider
          style={{ flex: 1 }}
          minimumValue={0}
          maximumValue={maxPrice}
          value={minPrice}
          onValueChange={setMinPrice}
          minimumTrackTintColor={COLORS.primary}
          maximumTrackTintColor={COLORS.textLight}
        />
      </View>
      <View style={styles.sliderRow}>
        <Text style={styles.sliderLabel}>Max</Text>
        <Slider
          style={{ flex: 1 }}
          minimumValue={minPrice}
          maximumValue={5000}
          value={maxPrice}
          onValueChange={setMaxPrice}
          minimumTrackTintColor={COLORS.primary}
          maximumTrackTintColor={COLORS.textLight}
        />
      </View>
      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Ionicons name="refresh" size={20} color={COLORS.primary} />
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.text,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    marginBottom: SPACING.lg,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.base,
    color: COLORS.primary,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.base,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: COLORS.background,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
  },
  priceLabel: {
    fontSize: FONTS.sizes.base,
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  sliderLabel: {
    width: 40,
    color: COLORS.textSecondary,
    fontFamily: FONTS.families.sans,
    fontSize: FONTS.sizes.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resetButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
    marginLeft: 8,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  applyButtonText: {
    color: COLORS.background,
    fontFamily: FONTS.families.sans,
    fontWeight: '700',
  },
}); 