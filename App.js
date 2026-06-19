import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import StackNav from './src/navigation/stacks';

export default function App() {
  return (
    <NavigationContainer>
      <StackNav />
    </NavigationContainer>
  );
}

