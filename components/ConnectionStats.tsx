import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useVpn } from '@/context/VpnContext';
import { Clock, ArrowUpDown } from 'lucide-react-native';

export default function ConnectionStats() {
  const { theme } = useTheme();
  const { connectionStatus, bytesTransferred, connectionTime, selectedServer } = useVpn();
  
  // Only show stats when connected
  if (connectionStatus !== 'connected' || !selectedServer) {
    return null;
  }
  
  // Format connection time (seconds to HH:MM:SS)
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Format bytes transferred (B, KB, MB, GB)
  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1073741824) return `${(bytes / 1048576).toFixed(2)} MB`;
    return `${(bytes / 1073741824).toFixed(2)} GB`;
  };
  
  return (
    <View style={styles.container}>
      <View style={[styles.statCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <View style={styles.iconContainer}>
              <Clock size={20} color={theme.colors.primary} />
            </View>
            <View>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Duration</Text>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>{formatTime(connectionTime)}</Text>
            </View>
          </View>
          
          <View style={styles.statItem}>
            <View style={styles.iconContainer}>
              <ArrowUpDown size={20} color={theme.colors.primary} />
            </View>
            <View>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>Data Transferred</Text>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>{formatBytes(bytesTransferred)}</Text>
            </View>
          </View>
        </View>
        
        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
        
        <View style={styles.serverInfo}>
          <Text style={[styles.serverLabel, { color: theme.colors.textSecondary }]}>Connected to:</Text>
          <Text style={[styles.serverValue, { color: theme.colors.text }]}>
            {selectedServer.flag} {selectedServer.country} - {selectedServer.city}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  statCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(62, 146, 204, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  serverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serverLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginRight: 8,
  },
  serverValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
  },
});