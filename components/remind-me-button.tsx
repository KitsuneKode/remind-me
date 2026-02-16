import { theme } from '@/theme'
import { StyleSheet, Text, Pressable, Platform } from 'react-native'
import * as Haptics from 'expo-haptics'

type Props = {
  title: string
  onPress: () => void
}

export function RemindMeButton({ title, onPress }: Props) {
  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    }
    onPress()
  }
  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => {
        if (!pressed) {
          return styles.button
        }
        return [styles.button, styles.buttonPress]
      }}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  text: {
    color: theme.colorWhite,
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  button: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: theme.colorGreen,
    textAlign: 'center',
  },
  buttonPress: {
    backgroundColor: theme.colorLeafyGreen,
  },
})
