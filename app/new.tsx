import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import {
  Text,
  StyleSheet,
  TextInput,
  Alert,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native'
import { theme } from '@/theme'
import { useState } from 'react'
import { RemindMeImage } from '@/components/remind-me-image'
import { RemindMeButton } from '@/components/remind-me-button'
import { useReminderStore } from '@/store/reminder-store'
import { useRouter } from 'expo-router'
import { launchImageLibraryAsync } from 'expo-image-picker'

export default function NewScreen() {
  const [name, setName] = useState<string>()
  const [days, setDays] = useState<string>()
  const [imageUri, setImageUri] = useState<string>()
  const addReminder = useReminderStore((state) => state.addReminder)
  const router = useRouter()

  const handleSubmit = () => {
    if (!name) {
      return Alert.alert('Validation Error', 'Give your plant a name')
    }

    if (!days) {
      return Alert.alert(
        'Validation Error',
        `How often does ${name} need to be watered?`,
      )
    }

    if (Number.isNaN(Number(days))) {
      return Alert.alert(
        'Validation Error',
        'Watering frequency must be a be a number',
      )
    }

    addReminder({ name, reminderFrequencyDays: Number(days), imageUri })

    router.back()

    console.log('Adding plant', name, days)
  }

  const handleChooseImage = async () => {
    if (Platform.OS === 'web') {
      return
    }
    const result = await launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })

    if (!result.canceled) {
      setImageUri(result.assets[0].uri)
    }
  }

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.centered}
        activeOpacity={0.8}
        onPress={handleChooseImage}
      >
        <RemindMeImage imageUri={imageUri} />
      </TouchableOpacity>
      <Text style={styles.label}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholder="E.g. Casper the Cactus"
        autoCapitalize="words"
      />
      <Text style={styles.label}>Watering Frequency (every x days)</Text>
      <TextInput
        value={days}
        onChangeText={setDays}
        style={styles.input}
        placeholder="E.g. 6"
        keyboardType="number-pad"
      />
      <RemindMeButton title="Add plant" onPress={handleSubmit} />
    </KeyboardAwareScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colorWhite,
  },
  contentContainer: {
    paddingTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  input: {
    borderWidth: 2,
    borderColor: theme.colorLightGrey,
    padding: 12,
    borderRadius: 6,
    marginBottom: 24,
    fontSize: 18,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
  },
  centered: {
    alignItems: 'center',
    marginBottom: 24,
  },
})
