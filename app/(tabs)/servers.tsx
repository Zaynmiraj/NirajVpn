import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useVpn } from '@/context/VpnContext';
import { VPN_SERVERS, FREE_SERVER_LIMIT } from '@/utils/constants';
import ServerCard from '@/components/ServerCard';
import { Search, Lock } from 'lucide-react-native';

export default function ServersScreen() {
  const { theme } = useTheme();
  const { connectionStatus, selectedServer, connect, isPremium } = useVpn();
  
  const [searchText, setSearchText] = useState('');
  
  // Filter servers based on search text
  const filteredServers = VPN_SERVERS.filter(server => {
    const searchLower = searchText.toLowerCase();
    return (
      server.country.toLowerCase().includes(searchLower) ||
      server.city.toLowerCase().includes(searchLower)
    );
  });
  
  // Split servers into free and premium
  const freeServers = filteredServers.filter(server => !server.premium);
  const premiumServers = filteredServers.filter(server => server.premium);
  
  // Handle server selection
  const handleServerSelect = (serverId: string) => {
    // Don't allow changing servers while connecting
    if (connectionStatus === 'connecting') return;
    
    // If already connected to this server, do nothing
    if (connectionStatus === 'connected' && selectedServer?.id === serverId) return;
    
    // Connect to the selected server
    connect(serverId);
  };
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>VPN Servers</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {isPremium ? 'Connect to any server worldwide' : `${FREE_SERVER_LIMIT} servers available in free plan`}
        </Text>
      </View>
      
      <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Search size={20} color={theme.colors.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text }]}
          placeholder="Search servers..."
          placeholderTextColor={theme.colors.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      
      <ScrollView style={styles.serversContainer} showsVerticalScrollIndicator={false}>
        {/* Free Servers */}
        <View style={styles.serverSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Free Servers</Text>
          
          {freeServers.length === 0 ? (
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              No servers match your search
            </Text>
          ) : (
            freeServers.map((server) => (
              <ServerCard
                key={server.id}
                id={server.id}
                country={server.country}
                city={server.city}
                flag={server.flag}
                premium={server.premium}
                ping={server.ping}
                load={server.load}
                onPress={() => handleServerSelect(server.id)}
              />
            ))
          )}
        </View>
        
        {/* Premium Servers */}
        <View style={styles.serverSection}>
          <View style={styles.premiumHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Premium Servers</Text>
            
            {!isPremium && (
              <View style={[styles.premiumBadge, { backgroundColor: theme.colors.premium }]}>
                <Lock size={12} color="#FFFFFF" />
                <Text style={styles.premiumBadgeText}>Premium</Text>
              </View>
            )}
          </View>
          
          {!isPremium && (
            <Text style={[styles.premiumText, { color: theme.colors.textSecondary }]}>
              Upgrade to Premium to access all servers worldwide
            </Text>
          )}
          
          {premiumServers.length === 0 ? (
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              No servers match your search
            </Text>
          ) : (
            premiumServers.map((server) => (
              <ServerCard
                key={server.id}
                id={server.id}
                country={server.country}
                city={server.city}
                flag={server.flag}
                premium={server.premium}
                ping={server.ping}
                load={server.load}
                onPress={() => handleServerSelect(server.id)}
              />
            ))
          )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    marginLeft: 8,
    height: 48,
  },
  serversContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  serverSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    marginBottom: 12,
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  premiumBadgeText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  premiumText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginBottom: 16,
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 16,
  },
});