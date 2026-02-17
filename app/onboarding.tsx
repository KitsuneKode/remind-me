import { StyleSheet, StatusBar, Text, Platform } from 'react-native'
import { theme } from '@/theme'
import { useUserStore } from '@/store/user-store'
import { useRouter } from 'expo-router'
import { RemindMeButton } from '@/components/remind-me-button'
import { LinearGradient } from 'expo-linear-gradient'
import { RemindMeImage } from '@/components/remind-me-image'

export default function OnboardingScreen() {
  const toggleHasOnboarded = useUserStore((state) => state.toggleHadOnboarded)

  const router = useRouter()
  const handlePress = () => {
    toggleHasOnboarded()
    router.replace('/')
  }
  return (
    <LinearGradient
      colors={[theme.colorGreen, theme.colorAppleGreen, theme.colorLimeGreen]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" animated />
      <Text style={styles.heading}>RemindMe</Text>
      <Text style={styles.tagline}>
        Complete your work on time without missing a deadline
      </Text>
      <RemindMeImage />
      <RemindMeButton title="Let me in" onPress={handlePress} />
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colorWhite,
    paddingHorizontal: 8,
  },
  heading: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: theme.colorWhite,
  },
  tagline: {
    fontSize: 32,
    textAlign: 'center',
    color: theme.colorWhite,
    fontFamily: Platform.select({
      android: 'Caveat_400Regular',
      ios: 'Caveat-Regular',
    }),
  },
})
