
import { Tabs } from 'expo-router';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#245B49',
        tabBarInactiveTintColor: '#7A857F',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5EAE6',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home' }}
      />

      <Tabs.Screen
        name="schedule"
        options={{ title: 'Schedule' }}
      />

      <Tabs.Screen
        name="details"
        options={{ title: 'Details' }}
      />

      <Tabs.Screen
        name="explore"
        options={{ href: null }}
      />
    </Tabs>
  );
}
