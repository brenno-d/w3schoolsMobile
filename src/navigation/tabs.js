import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Home from '../screens/home';
import Linguagens from '../screens/linguagens';

const Tab = createBottomTabNavigator();

export default function RootTabs() {
  return (
    <Tab.Navigator
  screenOptions={{
    headerShown: false,
    tabBarStyle: {
      backgroundColor: '#1e293b',
      borderTopWidth: 0,
    },
    tabBarActiveTintColor: '#038857', 
    tabBarInactiveTintColor: '#94a3b8',
  }}
>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Linguagens"
        component={Linguagens}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="code-slash"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}