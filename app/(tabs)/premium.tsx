import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useVpn } from '@/context/VpnContext';
import { SUBSCRIPTION_PLANS } from '@/utils/constants';
import SubscriptionCard from '@/components/SubcriptionCard';
import { CreditCard, Shield, Lock } from 'lucide-react-native';

export default function PremiumScreen() {
  const { theme } = useTheme();
  const { isPremium, togglePremium } = useVpn();

  const handleSelectPlan = (planId: string) => {
    if (planId === 'free') {
      // If user is downgrading to free
      if (isPremium) {
        Alert.alert(
          'Downgrade to Free',
          'Are you sure you want to downgrade to the free plan? You will lose access to premium features.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Downgrade',
              style: 'destructive',
              onPress: () => togglePremium(),
            },
          ]
        );
      }
    } else {
      // For premium plans
      if (!isPremium) {
        // For demo purposes, just toggle premium status
        simulatePayment(planId);
      } else {
        // If they're already premium and selecting a different premium plan
        Alert.alert(
          'Change Plan',
          'Would you like to change your subscription plan?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Change Plan',
              onPress: () => simulatePayment(planId),
            },
          ]
        );
      }
    }
  };

  const simulatePayment = (planId: string) => {
    Alert.alert(
      'Payment Simulation',
      'In a real app, this would open a payment flow. For this demo, we will activate premium immediately.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Proceed',
          onPress: () => {
            togglePremium();
            Alert.alert('Success', 'Premium features activated!');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Upgrade</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {isPremium
            ? 'You are currently on a premium plan'
            : 'Upgrade to premium for full access'}
        </Text>
      </View>

      <ScrollView style={styles.plansContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.plansBanner}>
          <Shield size={24} color={theme.colors.primary} />
          <Text style={[styles.bannerText, { color: theme.colors.text }]}>
            Choose Your Protection Plan
          </Text>
        </View>

        {SUBSCRIPTION_PLANS.map((plan) => (
          <SubscriptionCard
            key={plan.id}
            id={plan.id}
            name={plan.name}
            price={plan.price}
            features={plan.features}
            limitations={plan.limitations}
            isActive={
              (isPremium && plan.id !== 'free') || (!isPremium && plan.id === 'free')
            }
            onSelect={() => handleSelectPlan(plan.id)}
          />
        ))}

        <View style={[styles.securityNote, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Lock size={20} color={theme.colors.primary} />
          <Text style={[styles.securityText, { color: theme.colors.textSecondary }]}>
            All plans include our basic security features. Premium plans offer enhanced
            protection and additional benefits.
          </Text>
        </View>

        <View style={[styles.paymentSection, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Text style={[styles.paymentTitle, { color: theme.colors.text }]}>
            Secure Payment
          </Text>
          <Text style={[styles.paymentText, { color: theme.colors.textSecondary }]}>
            Your subscription will be charged to your payment method. Subscriptions automatically renew unless auto-renew is turned off.
          </Text>
          <View style={styles.paymentIcons}>
            <CreditCard size={24} color={theme.colors.primary} />
            <Text style={[styles.paymentIconText, { color: theme.colors.text }]}>
              Payment methods supported
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  plansContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  plansBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    marginLeft: 12,
  },
  securityNote: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  securityText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  paymentSection: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  paymentTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    marginBottom: 8,
  },
  paymentText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginBottom: 16,
  },
  paymentIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIconText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    marginLeft: 12,
  },
});