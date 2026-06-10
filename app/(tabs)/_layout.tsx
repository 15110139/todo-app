import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

type TabBarIconProps = {
  name: 'home' | 'calendar';
  color: ColorValue;
};

const TabBarIcon = ({ name, color }: TabBarIconProps) => {
  const icons = {
    home: {
      ios: 'house.fill',
      android: 'home',
      web: 'home',
    },
    calendar: {
      ios: 'calendar',
      android: 'calendar_today',
      web: 'calendar_today',
    },
  } as const;

  return (
    <SymbolView name={icons[name]} tintColor={color} size={28} />
  );
};

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="calendar" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
