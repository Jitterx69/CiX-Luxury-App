import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

// Mock user data
const user = {
  avatarUrl: '', // Add a URL or leave blank for placeholder
  name: 'Jyotshna Ranee',
  email: 'jyotshnaranee@gmail.com',
  orders: 0,
  wishlist: 2,
  rating: 4.9,
};

const ProfileScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton} onPress={() => alert('Settings coming soon!')}>
          <Ionicons name="settings-outline" size={26} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Avatar, Name, Email */}
      <View style={styles.centerSection}>
        <View style={styles.avatarContainer}>
          {user.avatarUrl ? (
            <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={54} color={COLORS.textLight} />
            </View>
          )}
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <TouchableOpacity style={styles.editProfileButton} onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editProfileText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.orders}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.wishlist}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* Navigation Cards */}
      <View style={styles.cardList}>
        <TouchableOpacity style={styles.cardItem} onPress={() => alert('Personal Info coming soon!')}>
          <View style={[styles.cardIcon, { backgroundColor: COLORS.primary }]}>
            <Ionicons name="person-outline" size={22} color={COLORS.background} />
          </View>
          <Text style={styles.cardText}>Personal Information</Text>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textLight} style={styles.chevron} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardItem} onPress={() => navigation.navigate('Address')}>
          <View style={[styles.cardIcon, { backgroundColor: COLORS.secondary }]}>
            <Ionicons name="location-outline" size={22} color={COLORS.background} />
          </View>
          <Text style={styles.cardText}>Address Book</Text>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textLight} style={styles.chevron} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cardItem} onPress={() => alert('Terms & Conditions coming soon!')}>
          <View style={[styles.cardIcon, { backgroundColor: COLORS.accent }]}>
            <Ionicons name="document-text-outline" size={22} color={COLORS.background} />
          </View>
          <Text style={styles.cardText}>Terms & Condition</Text>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textLight} style={styles.chevron} />
        </TouchableOpacity>
        {/* Add more card items as needed */}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    marginTop: -30,
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
  },
  settingsButton: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    padding: 8,
    ...SHADOWS.sm,
  },
  centerSection: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  avatarContainer: {
    marginBottom: 12,
    ...SHADOWS.lg,
    borderRadius: BORDER_RADIUS.full,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  name: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  email: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  editProfileButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: 8,
    paddingHorizontal: 32,
    marginTop: 6,
    marginBottom: 2,
    ...SHADOWS.sm,
  },
  editProfileText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.xl,
    marginBottom: 18,
    ...SHADOWS.base,
    paddingVertical: 18,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    fontFamily: FONTS.families.sans,
    marginBottom: 2,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.surface,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.textLight,
    marginHorizontal: 2,
  },
  cardList: {
    marginTop: 8,
    marginHorizontal: SPACING.xl,
    gap: 14,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 2,
    ...SHADOWS.sm,
  },
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardText: {
    flex: 1,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    color: COLORS.text,
    fontWeight: '500',
  },
  chevron: {
    marginLeft: 8,
  },
});

export default ProfileScreen; 