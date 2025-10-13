import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

// Mock initial address data
const initialAddresses: { id: string; address: string; city: string; pin: string }[] = [
  // Uncomment to test with a saved address
  // { id: '1', address: 'ABC, XYZ, Paradip, Odisha, 754142', city: 'Paradip', pin: '754142' },
];

const AddressScreen = () => {
  const navigation = useNavigation<any>();
  const [addresses, setAddresses] = useState(initialAddresses);
  const [selectedId, setSelectedId] = useState(addresses[0]?.id || null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ address: '', city: '', pin: '' });

  const handleAddAddress = () => {
    if (!form.address || !form.city || !form.pin) return;
    const newAddress = {
      id: Date.now().toString(),
      address: form.address + ', ' + form.city + ', ' + form.pin,
      city: form.city,
      pin: form.pin,
    };
    setAddresses([...addresses, newAddress]);
    setSelectedId(newAddress.id);
    setForm({ address: '', city: '', pin: '' });
    setShowForm(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Address</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Address List or Empty State */}
        {!showForm && addresses.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="location-outline" size={48} color={COLORS.textLight} style={{ marginBottom: 16 }} />
            <Text style={styles.emptyText}>No saved addresses found.</Text>
          </View>
        )}
        {!showForm && addresses.length > 0 && (
          <View style={styles.addressList}>
            {addresses.map((addr) => (
              <TouchableOpacity
                key={addr.id}
                style={[styles.addressCard, selectedId === addr.id && styles.addressCardSelected]}
                onPress={() => setSelectedId(addr.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={selectedId === addr.id ? 'radio-button-on' : 'radio-button-off'}
                  size={24}
                  color={COLORS.primary}
                  style={{ marginRight: 16 }}
                />
                <Text style={styles.addressText}>{addr.address}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {/* Add Address Button or Form */}
        {!showForm ? (
          <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(true)}>
            <Ionicons name="add" size={22} color={COLORS.background} style={{ marginRight: 8 }} />
            <Text style={styles.addButtonText}>Add Address</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add New Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Address"
              value={form.address}
              onChangeText={(t) => setForm({ ...form, address: t })}
              placeholderTextColor={COLORS.textLight}
            />
            <TextInput
              style={styles.input}
              placeholder="City"
              value={form.city}
              onChangeText={(t) => setForm({ ...form, city: t })}
              placeholderTextColor={COLORS.textLight}
            />
            <TextInput
              style={styles.input}
              placeholder="Pin Code"
              value={form.pin}
              onChangeText={(t) => setForm({ ...form, pin: t })}
              keyboardType="number-pad"
              placeholderTextColor={COLORS.textLight}
            />
            <View style={styles.formActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowForm(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleAddAddress}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Proceed to Pay Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.payButton, { opacity: selectedId ? 1 : 0.5 }]}
          disabled={!selectedId}
          onPress={() => alert('Proceeding to payment...')}
        >
          <Text style={styles.payButtonText}>Proceed to Pay</Text>
        </TouchableOpacity>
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
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    marginTop: -30,
  },
  backButton: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    padding: 6,
    ...SHADOWS.sm,
  },
  headerTitle: {
    fontSize: FONTS.sizes['2xl'],
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingBottom: 24,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  emptyText: {
    color: COLORS.textLight,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
  },
  addressList: {
    width: '100%',
    marginBottom: 24,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: 18,
    marginBottom: 14,
    ...SHADOWS.sm,
  },
  addressCardSelected: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  addressText: {
    fontSize: FONTS.sizes.base,
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
    flex: 1,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginTop: 10,
    marginBottom: 10,
    ...SHADOWS.sm,
  },
  addButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
  },
  formCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: 24,
    ...SHADOWS.base,
    marginBottom: 18,
  },
  formTitle: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.base,
    borderWidth: 1,
    borderColor: COLORS.surface,
    padding: 14,
    fontSize: FONTS.sizes.base,
    color: COLORS.text,
    fontFamily: FONTS.families.sans,
    marginBottom: 14,
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 12,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: BORDER_RADIUS.base,
    backgroundColor: COLORS.surface,
    ...SHADOWS.sm,
  },
  cancelButtonText: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
  },
  saveButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: BORDER_RADIUS.base,
    backgroundColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  saveButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
  },
  footer: {
    padding: 18,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
  },
  payButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  payButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: '600',
  },
});

export default AddressScreen; 