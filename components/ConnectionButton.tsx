import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Power } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, cancelAnimation, Easing } from 'react-native-reanimated';
import { useVpn } from '@/context/VpnContext';
import { useTheme } from '@/context/ThemeContext';

export default function ConnectionButton({ onPress }: { onPress: () => void }) {
  const { connectionStatus } = useVpn();
  const { theme } = useTheme();
  
  // Animation for the pulsing effect when connecting
  const pulseAnim = useSharedValue(1);
  
  // Animation for the ring when connected
  const ringAnim = useSharedValue(0);

  useEffect(() => {
    if (connectionStatus === 'connecting') {
      // Start pulsing animation when connecting
      pulseAnim.value = withRepeat(
        withTiming(1.2, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      // Stop pulsing animation
      cancelAnimation(pulseAnim);
      pulseAnim.value = withTiming(1);
    }
    
    if (connectionStatus === 'connected') {
      // Start the ring animation when connected
      ringAnim.value = withRepeat(
        withTiming(1, { duration: 2000, easing: Easing.linear }),
        -1,
        false
      );
    } else {
      // Stop the ring animation
      cancelAnimation(ringAnim);
      ringAnim.value = withTiming(0);
    }
  }, [connectionStatus]);

  const pulseAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnim.value }],
    };
  });

  const ringAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - ringAnim.value,
      transform: [{ scale: 1 + ringAnim.value * 0.5 }],
    };
  });

  // Get button color based on connection status
  const getButtonColor = () => {
    switch (connectionStatus) {
      case 'connected':
        return theme.colors.connected;
      case 'connecting':
        return theme.colors.connecting;
      default:
        return theme.colors.disconnected;
    }
  };

  return (
    <View style={styles.container}>
      {connectionStatus === 'connected' && (
        <Animated.View 
          style={[
            styles.ring, 
            { borderColor: theme.colors.connected },
            ringAnimatedStyle
          ]} 
        />
      )}
      
      <Animated.View style={pulseAnimatedStyle}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: getButtonColor() }]}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <Power size={32} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  ring: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
  },
});