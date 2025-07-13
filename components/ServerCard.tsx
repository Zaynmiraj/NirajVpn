import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useVpn } from '@/context/VpnContext';
import { BadgeCheck, Lock } from 'lucide-react-native';

type ServerCardProps = {
  id: string;
  country: string;
  city: string;
  flag: string;
  premium: boolean;
  ping: number;
  load: number;
  onPress: () => void;
};

export default function ServerCard({
  id,
  country,
  city,
  flag,
  premium,
  ping,
  load,
  onPress,
}: ServerCardProps) {
  const { theme } = useTheme();
  const { connectionStatus, selectedServer, isPremium } = useVpn();
  
  const isSelected = selectedServer?.id === id;
  const isDisabled = premium && !isPremium;
  
  // Function to get ping color based on ping value
  const getPingColor = () => {
    if (ping < 100) return theme.colors.success;
    if (ping < 150) return theme.colors.warning;
    return theme.colors.error;
  };
  
  // Function to get load color based on load value
  const getLoadColor = () => {
    if (load < 30) return theme.colors.success;
    if (load < 70) return theme.colors.warning;
    return theme.colors.error;
  };
  
  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.cardBackground,
          borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          opacity: isDisabled ? 0.5 : 1,
        },
      ]}
      onPress={onPress}
      disabled={isDisabled || connectionStatus === 'connecting'}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Text style={styles.flag}>{flag}</Text>
          <View style={styles.locationInfo}>
            <Text style={[styles.country, { color: theme.colors.text }]}>
              {country}
            </Text>
            <Text style={[styles.city, { color: theme.colors.textSecondary }]}>
              {city}
            </Text>
          </View>
        </View>
        
        {premium && (
          <View 
            style={[styles.premiumBadge, { backgroundColor: theme.colors.premium + '20' }]}
          >
            {isPremium ? (
              <BadgeCheck size={16} color={theme.colors.premium} />
            ) : (
              <Lock size={16} color={theme.colors.premium} />
            )}
            <Text style={[styles.premiumText, { color: theme.colors.premium }]}>
              Premium
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Ping
          </Text>
          <Text style={[styles.statValue, { color: getPingColor() }]}>
            {ping} ms
          </Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            Load
          </Text>
          <Text style={[styles.statValue, { color: getLoadColor() }]}>
            {load}%
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    fontSize: 24,
    marginRight: 12,
  },
  locationInfo: {
    flexDirection: 'column',
  },
  country: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  },
  city: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  premiumText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    paddingTop: 12,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    marginBottom: 2,
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
  },
});