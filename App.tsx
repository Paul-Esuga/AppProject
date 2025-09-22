import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/components/Navigation';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}

