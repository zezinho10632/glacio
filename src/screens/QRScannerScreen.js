import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export default function QRScannerScreen() {
  const [fakeCode, setFakeCode] = useState(null);
  const line = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(line, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(line, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
    const t = setTimeout(() => setFakeCode('PT-RF-300'), 2500);
    return () => clearTimeout(t);
  }, []);

  const translateY = line.interpolate({ inputRange: [0,1], outputRange: [10, 170] });

  return (
    <View style={styles.container}>
      <View style={styles.frame}>
        <Animated.View style={[styles.line, { transform: [{ translateY }] }]} />
      </View>
      <Text style={styles.text}>Scanner simulado — resultado: {fakeCode || 'lendo...'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  frame: { width: 220, height: 220, borderRadius: 12, borderWidth: 3, borderColor: '#0066CC', overflow: 'hidden', backgroundColor: '#111' },
  line: { height: 2, width: '100%', backgroundColor: '#00e5ff' },
  text: { marginTop: 12, color: '#003D7A', fontWeight: '700' },
});