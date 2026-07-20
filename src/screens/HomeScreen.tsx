import { FlatList, StyleSheet, Text } from 'react-native';

import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ScreenContainer } from '../components/ScreenContainer';
import type { HomeStackScreenProps } from '../navigation/types';
import { spacing, typography } from '../theme';
import { useTheme } from '../theme/ThemeProvider';

interface Feature {
  id: string;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    id: '1',
    title: 'Typed navigation',
    description: 'React Navigation with fully typed routes and params.',
  },
  {
    id: '2',
    title: 'Theming',
    description: 'Light/dark palettes wired into navigation and components.',
  },
  {
    id: '3',
    title: 'API layer',
    description: 'A small typed fetch wrapper with error handling, ready to extend.',
  },
  {
    id: '4',
    title: 'Testing & CI',
    description: 'Jest + Testing Library with a ready GitHub Actions workflow.',
  },
];

export function HomeScreen({ navigation }: HomeStackScreenProps<'Home'>) {
  const { palette } = useTheme();

  return (
    <ScreenContainer>
      <FlatList
        data={FEATURES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[styles.title, { color: palette.text }]}>What&apos;s inside</Text>
        }
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Text style={[styles.cardTitle, { color: palette.text }]}>{item.title}</Text>
            <Text style={[styles.cardDescription, { color: palette.textMuted }]}>
              {item.description}
            </Text>
            <Button
              title="Open details"
              style={styles.button}
              onPress={() => navigation.navigate('Details', { id: item.id, title: item.title })}
            />
          </Card>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.sm,
  },
  card: {
    gap: spacing.sm,
  },
  cardTitle: typography.h2,
  cardDescription: typography.body,
  button: {
    marginTop: spacing.sm,
  },
});
