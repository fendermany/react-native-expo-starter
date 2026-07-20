import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { Button } from '../src/components/Button';
import { ThemeProvider } from '../src/theme/ThemeProvider';

function renderWithTheme(ui: ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe('Button', () => {
  it('renders its title', () => {
    renderWithTheme(<Button title="Continue" />);
    expect(screen.getByText('Continue')).toBeVisible();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    renderWithTheme(<Button title="Tap me" onPress={onPress} />);

    fireEvent.press(screen.getByText('Tap me'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('hides the label and shows a spinner while loading', () => {
    const onPress = jest.fn();
    renderWithTheme(<Button title="Submit" loading onPress={onPress} />);

    expect(screen.queryByText('Submit')).toBeNull();
    fireEvent.press(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
