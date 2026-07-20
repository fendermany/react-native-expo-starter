import { StyleSheet, Text } from 'react-native';

import { Card } from '../components/Card';
import { ScreenContainer } from '../components/ScreenContainer';
import type { HomeStackScreenProps } from '../navigation/types';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeProvider';

export function DetailsScreen({ route }: HomeStackScreenProps<'Details'>) {
  const { palette } = useTheme();
  const { id, title } = route.params;

  return (
    <ScreenContainer scroll>
      <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
      <Card style={styles.card}>
        <Text style={[styles.label, { color: palette.textMuted }]}>Item id</Text>
        <Text style={[styles.value, { color: palette.text }]}>{id}</Text>
      </Card>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        Replace this screen with your own feature. Route params are fully typed through
        HomeStackParamList, so `route.params` is safe to use without casting.
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: typography.h1,
  card: {
    gap: spacing.xs,
  },
  label: typography.caption,
  value: typography.h2,
  body: typography.body,
});
