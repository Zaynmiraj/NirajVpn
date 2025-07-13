import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Check, X } from 'lucide-react-native';

type SubscriptionCardProps = {
  id: string;
  name: string;
  price: number;
  features: string[];
  limitations: string[];
  isActive: boolean;
  onSelect: () => void;
};

export default function SubscriptionCard({
  id,
  name,
  price,
  features,
  limitations,
  isActive,
  onSelect,
}: SubscriptionCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.cardBackground,
          borderColor: isActive ? theme.colors.primary : theme.colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{name}</Text>
        <View style={styles.priceContainer}>
          {price > 0 ? (
            <>
              <Text style={[styles.currency, { color: theme.colors.text }]}>$</Text>
              <Text style={[styles.price, { color: theme.colors.text }]}>{price}</Text>
              <Text style={[styles.period, { color: theme.colors.textSecondary }]}>/mo</Text>
            </>
          ) : (
            <Text style={[styles.freeText, { color: theme.colors.text }]}>Free</Text>
          )}
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={`feature-${index}`} style={styles.featureItem}>
            <Check size={16} color={theme.colors.success} />
            <Text style={[styles.featureText, { color: theme.colors.text }]}>
              {feature}
            </Text>
          </View>
        ))}

        {limitations.length > 0 && (
          <>
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            {limitations.map((limitation, index) => (
              <View key={`limitation-${index}`} style={styles.featureItem}>
                <X size={16} color={theme.colors.error} />
                <Text
                  style={[styles.limitationText, { color: theme.colors.textSecondary }]}
                >
                  {limitation}
                </Text>
              </View>
            ))}
          </>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: isActive
              ? theme.colors.success
              : theme.colors.buttonBackground,
          },
        ]}
        onPress={onSelect}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {isActive ? 'Current Plan' : price === 0 ? 'Select' : 'Upgrade'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    marginBottom: 16,
  },
  name: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 24,
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  currency: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
  },
  price: {
    fontFamily: 'Poppins-Bold',
    fontSize: 36,
  },
  period: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    marginBottom: 8,
  },
  freeText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 36,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: 16,
  },
  featuresContainer: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginLeft: 8,
  },
  limitationText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginLeft: 8,
  },
  button: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#FFFFFF',
  },
});