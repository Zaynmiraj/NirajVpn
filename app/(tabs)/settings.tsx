import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useVpn } from '@/context/VpnContext';
import { User, Moon, Sun, Bell, Shield, LogOut, CreditCard, Globe, Languages, CircleHelp as HelpCircle } from 'lucide-react-native';

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const { isPremium } = useVpn();
  
  const [notifications, setNotifications] = useState(true);
  const [autoConnect, setAutoConnect] = useState(false);
  const [killSwitch, setKillSwitch] = useState(false);
  
  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', onPress: () => signOut() },
      ]
    );
  };
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
      </View>
      
      <ScrollView style={styles.settingsContainer} showsVerticalScrollIndicator={false}>
        {/* User Profile Section */}
        <View style={[styles.profileCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <View style={styles.profileInfo}>
            <View style={[styles.avatar, { backgroundColor: theme.colors.primary + '30' }]}>
              <User size={28} color={theme.colors.primary} />
            </View>
            <View style={styles.profileText}>
              <Text style={[styles.profileName, { color: theme.colors.text }]}>
                {user?.name || 'User'}
              </Text>
              <Text style={[styles.profileEmail, { color: theme.colors.textSecondary }]}>
                {user?.email || 'user@example.com'}
              </Text>
            </View>
          </View>
          <TouchableOpacity 
            style={[styles.subscriptionBadge, { 
              backgroundColor: isPremium ? theme.colors.premium + '20' : theme.colors.textSecondary + '20' 
            }]}
          >
            <Text style={[styles.subscriptionText, { 
              color: isPremium ? theme.colors.premium : theme.colors.textSecondary 
            }]}>
              {isPremium ? 'Premium' : 'Free Plan'}
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* App Settings */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>App Settings</Text>
          
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <View style={styles.settingIconContainer}>
                  {isDark ? (
                    <Moon size={20} color={theme.colors.primary} />
                  ) : (
                    <Sun size={20} color={theme.colors.primary} />
                  )}
                </View>
                <Text style={[styles.settingText, { color: theme.colors.text }]}>
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
                thumbColor={isDark ? theme.colors.primary : '#f4f3f4'}
              />
            </View>
            
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <View style={styles.settingIconContainer}>
                  <Bell size={20} color={theme.colors.primary} />
                </View>
                <Text style={[styles.settingText, { color: theme.colors.text }]}>
                  Notifications
                </Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
                thumbColor={notifications ? theme.colors.primary : '#f4f3f4'}
              />
            </View>
          </View>
        </View>
        
        {/* Connection Settings */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Connection Settings</Text>
          
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <View style={styles.settingIconContainer}>
                  <Shield size={20} color={theme.colors.primary} />
                </View>
                <View>
                  <Text style={[styles.settingText, { color: theme.colors.text }]}>
                    Auto-Connect
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Connect automatically on app launch
                  </Text>
                </View>
              </View>
              <Switch
                value={autoConnect}
                onValueChange={setAutoConnect}
                trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
                thumbColor={autoConnect ? theme.colors.primary : '#f4f3f4'}
              />
            </View>
            
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <View style={styles.settingIconContainer}>
                  <Shield size={20} color={theme.colors.primary} />
                </View>
                <View>
                  <Text style={[styles.settingText, { color: theme.colors.text }]}>
                    Kill Switch
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.colors.textSecondary }]}>
                    Block internet if VPN disconnects {!isPremium ? '(Premium)' : ''}
                  </Text>
                </View>
              </View>
              <Switch
                value={killSwitch}
                onValueChange={() => {
                  if (isPremium) {
                    setKillSwitch(!killSwitch);
                  } else {
                    Alert.alert('Premium Feature', 'Kill Switch is only available in Premium plan.');
                  }
                }}
                disabled={!isPremium}
                trackColor={{ false: '#767577', true: theme.colors.primary + '80' }}
                thumbColor={killSwitch ? theme.colors.primary : '#f4f3f4'}
              />
            </View>
          </View>
        </View>
        
        {/* Other Options */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>More Options</Text>
          
          <View style={[styles.settingsCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <TouchableOpacity style={styles.optionRow}>
              <View style={styles.settingIconContainer}>
                <CreditCard size={20} color={theme.colors.primary} />
              </View>
              <Text style={[styles.optionText, { color: theme.colors.text }]}>
                Subscription
              </Text>
            </TouchableOpacity>
            
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            
            <TouchableOpacity style={styles.optionRow}>
              <View style={styles.settingIconContainer}>
                <Globe size={20} color={theme.colors.primary} />
              </View>
              <Text style={[styles.optionText, { color: theme.colors.text }]}>
                Language
              </Text>
            </TouchableOpacity>
            
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            
            <TouchableOpacity style={styles.optionRow}>
              <View style={styles.settingIconContainer}>
                <HelpCircle size={20} color={theme.colors.primary} />
              </View>
              <Text style={[styles.optionText, { color: theme.colors.text }]}>
                Help & Support
              </Text>
            </TouchableOpacity>
            
            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
            
            <TouchableOpacity style={styles.optionRow} onPress={handleSignOut}>
              <View style={styles.settingIconContainer}>
                <LogOut size={20} color={theme.colors.error} />
              </View>
              <Text style={[styles.optionText, { color: theme.colors.error }]}>
                Sign Out
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: theme.colors.textSecondary }]}>
            SecureVPN v1.0.0
          </Text>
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
  settingsContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  profileCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileText: {},
  profileName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  profileEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  subscriptionBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  subscriptionText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
  },
  settingsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    marginBottom: 12,
  },
  settingsCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(62, 146, 204, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
  },
  settingDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  divider: {
    height: 1,
    width: '100%',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  optionText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
  },
  versionContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
});