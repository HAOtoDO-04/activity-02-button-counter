/**
 * ActionButton Component (PRE-BUILT - 100% Complete)
 *
 * A reusable button component with proper touch targets and variants.
 *
 * Features:
 * - 44px minimum touch target (iOS/Android standard)
 * - TouchableOpacity for smooth press feedback
 * - Primary (blue) and secondary (gray) variants
 * - Accessible labels
 *
 * Props:
 * - title: Button text
 * - onPress: Function to call when pressed
 * - variant: 'primary' or 'secondary' (default: 'primary')
 * - testID: For testing purposes
 *
 * You can use this component as-is! No changes needed.
 */

import React, { useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { buttonStyles } from '../styles/buttonStyles';

export default function ActionButton({
  title,
  onPress,
  variant = 'primary',
  testID
}) {
  const timerRef = useRef(null);
  const delayTimerRef = useRef(null);

  const startTicking = () => {
    // Initial delay before starting the continuous "tick"
    delayTimerRef.current = setTimeout(() => {
      timerRef.current = setInterval(() => {
        onPress();
      }, 80); // Ticking every 80ms for a "smooth" feel
    }, 350); // Start repeating after 350ms of holding
  };

  const stopTicking = () => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <TouchableOpacity
      style={[
        buttonStyles.button,
        variant === 'secondary' && buttonStyles.secondaryButton
      ]}
      onPress={onPress}
      onPressIn={startTicking}
      onPressOut={stopTicking}
      activeOpacity={0.7}
      testID={testID}
    >
      <Text style={[
        buttonStyles.buttonText,
        variant === 'secondary' && buttonStyles.secondaryButtonText
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
