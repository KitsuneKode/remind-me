import { RemindMeButton } from '@/components/remind-me-button'
import { useUserStore } from '@/store/user-store'
import { theme } from '@/theme'
import { View, StyleSheet } from 'react-native'

export default function ProfileScreen() {
  const toggleHasOnboarded = useUserStore((state) => state.toggleHadOnboarded)

  return (
    <View style={styles.container}>
      <RemindMeButton title="Back to onboarding" onPress={toggleHasOnboarded} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colorWhite,
  },
})
