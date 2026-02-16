import { Redirect, Tabs } from 'expo-router'
import Feather from '@expo/vector-icons/Feather'
import Entypo from '@expo/vector-icons/Entypo'
import { theme } from '@/theme'
import { Text } from 'react-native'

const hasFinishedOnboarding = true

export default function Layout() {
  if (!hasFinishedOnboarding) {
    return <Redirect href="/onboarding" />
  }
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: theme.colorGreen }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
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
