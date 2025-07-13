import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useVpn } from '@/context/VpnContext';
import { LinearGradient } from 'expo-linear-gradient';
import ConnectionButton from '@/components/ConnectionButton';
import ConnectionStats from '@/components/ConnectionStats';
import { Shield, CircleCheck as CheckCircle, Award } from 'lucide-react-native';

export default function HomeScreen() {
  const { user } = useAuth();
  const { theme, isDark } = useTheme();
  const { connectionStatus, selectedServer, connect, disconnect, isPremium } = useVpn();
  
  // Handle connection toggle
  const handleConnectionToggle = () => {
    if (connectionStatus === 'connected') {
      disconnect();
    } else if (connectionStatus === 'disconnected') {
      if (selectedServer) {
        connect(selectedServer.id);
      } else {
        // If no server is selected, connect to a default server
        connect('us-east'); // Default to US East
      }
    }
    // Do nothing if already connecting
  };
  
  // Get connection status text
  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'Connected';
      case 'connecting':
        return 'Connecting...';
      default:
        return 'Not Connected';
    }
  };
  
  // Get status color
  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected':
        return theme.colors.connected;
      case 'connecting':
        return theme.colors.connecting;
      default:
        return theme.colors.textSecondary;
    }
  };

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <LinearGradient
        colors={[theme.colors.primary + '30', 'transparent']}
        style={styles.headerGradient}
      />
      
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.colors.text }]}>
            Hello, {user?.name || 'User'}
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            {isPremium ? 'Premium Account' : 'Free Account'}
          </Text>
        </View>
        <View style={[styles.logoContainer, { backgroundColor: theme.colors.surface }]}>
          <Shield size={28} color={theme.colors.primary} />
        </View>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={[styles.statusText, { color: getStatusColor() }]}>
          {getStatusText()}
        </Text>
        {selectedServer && connectionStatus === 'connected' && (
          <Text style={[styles.serverText, { color: theme.colors.text }]}>
            {selectedServer.flag} {selectedServer.country}
          </Text>
        )}
      </View>
      
      <View style={styles.connectionButtonContainer}>
        <ConnectionButton onPress={handleConnectionToggle} />
      </View>
      
      <ConnectionStats />
      
      <View style={styles.featuresContainer}>
        <Text style={[styles.featuresTitle, { color: theme.colors.text }]}>
          Protection Features
        </Text>
        
        <View style={[styles.featureCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <View style={styles.featureRow}>
            <CheckCircle size={20} color={theme.colors.success} />
            <Text style={[styles.featureText, { color: theme.colors.text }]}>
              Encrypted Connection
            </Text>
          </View>
          
          <View style={styles.featureRow}>
            <CheckCircle size={20} color={theme.colors.success} />
            <Text style={[styles.featureText, { color: theme.colors.text }]}>
              IP Address Hidden
            </Text>
          </View>
          
          <View style={styles.featureRow}>
            <CheckCircle size={20} color={theme.colors.success} />
            <Text style={[styles.featureText, { color: theme.colors.text }]}>
              Browse Securely
            </Text>
          </View>
          
          {isPremium ? (
            <View style={styles.featureRow}>
              <CheckCircle size={20} color={theme.colors.success} />
              <Text style={[styles.featureText, { color: theme.colors.text }]}>
                Advanced Protection
              </Text>
            </View>
          ) : (
            <TouchableOpacity 
              style={[styles.upgradeButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => {}} // Navigate to premium tab
            >
              <Award size={16} color="#FFFFFF" />
              <Text style={styles.upgradeText}>Upgrade to Premium</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  headerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  greeting: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  statusContainer: {
    alignItems: 'center',
    marginTop: 48,
  },
  statusText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
  },
  serverText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    marginTop: 8,
  },
  connectionButtonContainer: {
    alignItems: 'center',
    marginTop: 32,
  },
  featuresContainer: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  featuresTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    marginBottom: 16,
  },
  featureCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginLeft: 12,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  upgradeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 8,
  },
});