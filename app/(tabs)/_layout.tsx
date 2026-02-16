import { Redirect, Tabs } from 'expo-router'
import Feather from '@expo/vector-icons/Feather'
import Entypo from '@expo/vector-icons/Entypo'
import { theme } from '@/theme'
import { useUserStore } from '@/store/user-store'
import { Text } from 'react-native'

export default function Layout() {
  const hasFinishedOnboarding = useUserStore(
    (state) => state.hasFinishedOnboarding,
  )

  if (!hasFinishedOnboarding) {
    return <Redirect href="/onboarding" />
  }
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: theme.colorGreen }}>
      <Tabs.Screen
        name="(home)"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarLabel: ({ focused, color }) => {
            return focused && <Text style={{ color }}>Home</Text>
          },
          tabBarIcon: ({ color, size }) => (
            <Entypo name="leaf" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarLabel: ({ focused, color }) => {
            return focused && <Text style={{ color }}>Profile</Text>
          },
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  )
}
