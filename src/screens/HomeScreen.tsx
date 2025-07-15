import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  SafeAreaView,
} from 'react-native';
import Carousel from 'react-native-snap-carousel';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const featuredCollections = [
  {
    id: 1,
    title: 'ZARA Summer Haul',
    subtitle: 'New Summer Collections',
    image: null,
  },
  {
    id: 2,
    title: 'New Swiss Watches',
    subtitle: 'Explore Omega, Rolex & More',
    image: null,
  },
  {
    id: 3,
    title: "The MM's Collection",
    subtitle: 'Met Gala x Manish Malhotra',
    image: null,
  },
];

const quickAccessCategories = [
  { id: 1, title: 'Clothing', icon: 'shirt', color: '#9B7EBD' },
  { id: 2, title: 'Watches', icon: 'watch', color: '#A6D6D6' },
  { id: 3, title: 'Accs', icon: 'rose', color: 'pink' },
];

const newArrivals = [
  {
    id: 1,
    name: 'ZARA',
    price: 'Shirts, Dress & more',
    image: 'https://example.com/dress.jpg',
  },
  {
    id: 2,
    name: 'Valentino',
    price: 'Gowns, Veil & more',
    image: 'https://example.com/watch.jpg',
  },
  {
    id: 3,
    name: 'Dolce & Gabbana',
    price: 'Bags, Coats & more',
    image: 'https://example.com/handbag.jpg',
  },
  {
    id: 4,
    name: 'Ralph Lauren',
    price: 'Cologne & more',
    image: 'https://example.com/blouse.jpg',
  },
];

const bannerImages = [
  {
    id: 1,
    image: 'https://example.com/banner1.jpg',
    title: 'New Arrivals',
    subtitle: 'Discover our latest collection',
  },
  {
    id: 2,
    image: 'https://example.com/banner2.jpg',
    title: 'Summer Sale',
    subtitle: 'Up to 50% off on selected items',
  },
  {
    id: 3,
    image: 'https://example.com/banner3.jpg',
    title: 'Exclusive Brands',
    subtitle: 'Shop luxury brands now',
  },
];

export default function HomeScreen({ navigation }: any) {
  const [activeSlide, setActiveSlide] = useState(0);

  const renderBannerItem = ({ item }: any) => (
    <View style={styles.banner}>
      <Image source={{ uri: item.image }} style={styles.bannerImage} />
      <View style={styles.bannerContent}>
        <Text style={styles.bannerTitle}>{item.title}</Text>
        <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning !</Text>
            <Text style={styles.name}>Jyotshna Ranee</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search-outline" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Carousel
            data={bannerImages}
            renderItem={renderBannerItem}
            sliderWidth={width}
            itemWidth={width * 0.9}
            onSnapToItem={(index: React.SetStateAction<number>) => setActiveSlide(index)}
          />
          <View style={styles.dotsContainer}>
            {bannerImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { backgroundColor: index === activeSlide ? COLORS.primary : COLORS.textLight },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickAccessGrid}>
            {quickAccessCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => navigation.navigate('Shop', { category: category.title })}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Ionicons name={category.icon as any} size={24} color={COLORS.background} />
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Collections */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Collections</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredCollections.map((collection) => (
              <TouchableOpacity
                key={collection.id}
                style={styles.collectionCard}
                onPress={() => navigation.navigate('Shop', { collection: collection.title })}
              >
                {collection.image ? (
                  <Image source={{ uri: collection.image }} style={styles.collectionImage} />
                ) : (
                  <View style={[styles.collectionImage, styles.placeholderImage]}>
                    <Ionicons name="image-outline" size={32} color={COLORS.textLight} />
                  </View>
                )}
                <View style={styles.collectionOverlay}>
                  <Text style={styles.collectionTitle}>{collection.title}</Text>
                  <Text style={styles.collectionSubtitle}>{collection.subtitle}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Shop New Arrivals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop New Arrivals</Text>
          <View style={styles.newArrivalsGrid}>
            {newArrivals.map((item) => (
              <TouchableOpacity key={item.id} style={styles.productCard}>
                <View style={styles.productImagePlaceholder}>
                  {item.image ? (
                    <Image source={{ uri: item.image }} style={styles.productImage} />
                  ) : (
                    <Ionicons name="shirt-outline" size={32} color={COLORS.textLight} />
                  )}
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>{item.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  greeting: {
    fontSize: 24,
    fontFamily: FONTS.families.sans,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginTop: -20,
  },
  name: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: '600',
    color: COLORS.text,
  },
  searchButton: {
    width: 40,
    height: 40,
    marginTop: -30,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerContainer: {
    marginBottom: SPACING.xl,
  },
  banner: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    alignItems: 'center',
  },
  bannerImage: {
    width: '100%',
    height: 200,
    borderRadius: BORDER_RADIUS.xl,
  },
  bannerContent: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  bannerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.background,
  },
  bannerSubtitle: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '400',
    color: COLORS.background,
    opacity: 0.9,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '500',
    color: COLORS.primary,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.xs,
    ...SHADOWS.sm,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  categoryTitle: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: '500',
    color: COLORS.text,
    textAlign: 'center',
  },
  collectionCard: {
    width: width * 0.7,
    height: 200,
    marginRight: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.base,
  },
  collectionImage: {
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUS.lg,
  },
  placeholderImage: {
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  collectionOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: SPACING.lg,
    borderBottomLeftRadius: BORDER_RADIUS.lg,
    borderBottomRightRadius: BORDER_RADIUS.lg,
  },
  collectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.background,
    marginBottom: SPACING.xs,
  },
  collectionSubtitle: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: '400',
    color: COLORS.background,
    opacity: 0.9,
  },
  newArrivalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: (width - SPACING.lg * 3) / 2,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  productImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.base,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: BORDER_RADIUS.base,
  },
  productInfo: {
    alignItems: 'center',
  },
  productName: {
    fontSize: FONTS.sizes.sm,
    fontFamily: FONTS.families.sans,
    fontWeight: '500',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: 12,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.primary,
  },
});