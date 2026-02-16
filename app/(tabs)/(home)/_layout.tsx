import { Link, Stack } from 'expo-router'
import { Pressable } from 'react-native'
import AntDesign from '@expo/vector-icons/AntDesign'
import { theme } from '@/theme'

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Home',
          headerRight: () => {
            return (
              <Link href="/new" asChild>
                <Pressable
                  hitSlop={20}
                  style={{
                    marginHorizontal: 6,
                  }}
                >
                  <AntDesign
                    name="plus-circle"
                    size={24}
                    color={theme.colorGreen}
                  />
                </Pressable>
              </Link>
            )
          },
        }}
      />
      <Stack.Screen name="reminders/[reminderId]" options={{ title: '' }} />
    </Stack>
  )
}
