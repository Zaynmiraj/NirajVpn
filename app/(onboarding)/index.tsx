import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, useColorScheme } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Shield, Globe, Lock, Zap } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

export default function OnboardingScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const handleGetStarted = () => {
    router.replace('/(auth)/sign-in');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <LinearGradient
        colors={['transparent', theme.colors.primary + '40']}
        style={styles.gradient}
      />

      <View style={styles.logoContainer}>
        <Shield size={64} color={theme.colors.primary} strokeWidth={1.5} />
        <Text style={[styles.logoText, { color: theme.colors.text }]}>SecureVPN</Text>
      </View>
      
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Ultra Fast & Secure VPN
      </Text>
      
      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Protect your privacy, unlock the internet, and secure your connection with our premium VPN service.
      </Text>
      
      <View style={styles.featuresContainer}>
        <View style={styles.featureRow}>
          <View style={[styles.featureItem, { backgroundColor: theme.colors.surface }]}>
            <Globe size={32} color={theme.colors.primary} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>Global Access</Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              Connect to servers around the world
            </Text>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: theme.colors.surface }]}>
            <Lock size={32} color={theme.colors.primary} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>Secure Browsing</Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              Military-grade encryption
            </Text>
          </View>
        </View>
        
        <View style={styles.featureRow}>
          <View style={[styles.featureItem, { backgroundColor: theme.colors.surface }]}>
            <Zap size={32} color={theme.colors.primary} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>Lightning Fast</Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              Optimized for speed
            </Text>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: theme.colors.surface }]}>
            <Shield size={32} color={theme.colors.primary} />
            <Text style={[styles.featureTitle, { color: theme.colors.text }]}>Privacy First</Text>
            <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>
              No-logs policy
            </Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.colors.buttonBackground }]}
        onPress={handleGetStarted}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  logoText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    marginLeft: 12,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 32,
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
  },
  featuresContainer: {
    marginBottom: 48,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  featureItem: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  featureTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  featureDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    textAlign: 'center',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
});