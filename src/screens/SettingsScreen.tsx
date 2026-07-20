import { StyleSheet, Text } from 'react-native';

import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ScreenContainer } from '../components/ScreenContainer';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeProvider';

export function SettingsScreen() {
  const { palette, mode, toggle } = useTheme();

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: palette.text }]}>Settings</Text>
      <Card style={styles.card}>
        <Text style={[styles.label, { color: palette.text }]}>Appearance</Text>
        <Text style={[styles.value, { color: palette.textMuted }]}>
          Current theme: {mode}
        </Text>
        <Button
          title="Toggle theme"
          variant="secondary"
          style={styles.button}
          onPress={toggle}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    marginBottom: spacing.sm,
  },
  card: {
    gap: spacing.sm,
  },
  label: typography.h2,
  value: typography.body,
  button: {
    marginTop: spacing.sm,
  },
});
