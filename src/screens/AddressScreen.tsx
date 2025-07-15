import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, Alert, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

export default function AddressScreen({ navigation }: any) {
  const [modalVisible, setModalVisible] = useState(false);
  const [addressInput, setAddressInput] = useState('');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleAddAddress = () => {
    if (!addressInput.trim()) {
      Alert.alert('Error', 'Please enter an address');
      return;
    }
    setAddresses(prev => [...prev, addressInput.trim()]);
    setModalVisible(false);
    setAddressInput('');
    setSelectedIndex(addresses.length); // select the newly added address
  };

  const renderAddress = ({ item, index }: { item: string; index: number }) => (
    <TouchableOpacity
      style={styles.addressRow}
      onPress={() => setSelectedIndex(index)}
      activeOpacity={0.8}
    >
      <View style={styles.radioOuter}>
        {selectedIndex === index && <View style={styles.radioInner} />}
      </View>
      <Text style={styles.addressText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Address</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.content}>
        {addresses.length === 0 ? (
          <>
            <Ionicons name="location-outline" size={48} color={COLORS.textLight} style={{ marginBottom: SPACING.lg }} />
            <Text style={styles.noAddressText}>No saved addresses found.</Text>
          </>
        ) : (
          <FlatList
            data={addresses}
            renderItem={renderAddress}
            keyExtractor={(_, idx) => idx.toString()}
            style={{ width: '100%' }}
            contentContainerStyle={{ paddingBottom: SPACING.xl }}
          />
        )}
        <TouchableOpacity style={styles.addAddressButton} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={20} color={COLORS.background} />
          <Text style={styles.addAddressText}>Add Address</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[styles.proceedButton, { opacity: selectedIndex === null ? 0.5 : 1 }]}
        onPress={() => selectedIndex !== null && Alert.alert('Proceed to Pay', 'Continue to payment!')}
        disabled={selectedIndex === null}
      >
        <Text style={styles.proceedButtonText}>Proceed to Pay</Text>
      </TouchableOpacity>
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your address"
              value={addressInput}
              onChangeText={setAddressInput}
              multiline
            />
            <View style={styles.modalButtonRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleAddAddress}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    marginTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  noAddressText: {
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    marginTop: SPACING.lg,
  },
  addAddressText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: 'bold',
    marginLeft: SPACING.sm,
  },
  proceedButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    margin: SPACING.lg,
  },
  proceedButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.sans,
    fontWeight: 'bold',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.base,
    marginHorizontal: 2,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  addressText: {
    flex: 1,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.text,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: FONTS.sizes.lg,
    fontFamily: FONTS.families.serif,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    color: COLORS.text,
    marginBottom: SPACING.lg,
    minHeight: 60,
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    marginRight: SPACING.sm,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.text,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: FONTS.weights.medium,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    marginLeft: SPACING.sm,
    alignItems: 'center',
  },
  saveButtonText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.base,
    fontFamily: FONTS.families.sans,
    fontWeight: 'bold',
  },
}); 