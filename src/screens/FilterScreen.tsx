import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';

export default function FilterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter Options Coming Soon!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    color: COLORS.text,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
  },
}); 