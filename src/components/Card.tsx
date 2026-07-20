import { StyleSheet, View, type ViewProps } from 'react-native';

import { radius, spacing } from '../theme';
import { useTheme } from '../theme/ThemeProvider';

export function Card({ style, children, ...rest }: ViewProps) {
  const { palette } = useTheme();
  return (
    <View
      style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
  },
});
