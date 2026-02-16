import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router'
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native'
import { useReminderStore } from '@/store/reminder-store'
import { differenceInCalendarDays, format } from 'date-fns'
import { RemindMeButton } from '@/components/remind-me-button'
import { theme } from '@/theme'
import { useEffect } from 'react'
import { RemindMeImage } from '@/components/remind-me-image'

const fullDateFormat = 'LLL d yyyy, h:mm aaa'

export default function ReminderDetails() {
  const router = useRouter()
  const remind = useReminderStore((store) => store.remind)
  const removePlant = useReminderStore((store) => store.removeReminder)
  const params = useLocalSearchParams()
  const reminderId = params.reminderId
  const reminder = useReminderStore((state) =>
    state.reminders.find((reminder) => String(reminder.id) === reminderId),
  )
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      title: reminder?.name,
    })
  }, [reminder?.name, navigation])

  const handleWaterPlant = () => {
    if (typeof reminderId === 'string') {
      remind(reminderId)
    }
  }

  const handleDeletePlant = () => {
    if (!reminder?.id) {
      return
    }

    Alert.alert(
      `Are you sure you want to delete ${reminder?.name}?`,
      'It will be gone for good',
      [
        {
          text: 'Yes',
          onPress: () => {
            removePlant(reminder.id)
            router.back()
          },
          style: 'destructive',
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    )
  }

  if (!reminder) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Reminder with ID {reminderId} not found
        </Text>
      </View>
    )
  }

  return (
    <View style={styles.detailsContainer}>
      <View style={{ alignItems: 'center' }}>
        <RemindMeImage imageUri={reminder.imageUri} />
        <View style={styles.spacer} />
        <Text style={styles.key}>Water me every</Text>
        <Text style={styles.value}>{reminder.reminderFrequencyDays} days</Text>
        <Text style={styles.key}>Last performed at</Text>
        <Text style={styles.value}>
          {reminder.lastRemindedAtTimestamp
            ? `${format(reminder.lastRemindedAtTimestamp, fullDateFormat)}`
            : 'Never 😟'}
        </Text>
        <Text style={styles.key}>Days since last performed</Text>
        <Text style={styles.value}>
          {reminder.lastRemindedAtTimestamp
            ? differenceInCalendarDays(
                Date.now(),
                reminder.lastRemindedAtTimestamp,
              )
            : 'N/A'}
        </Text>
      </View>
      <RemindMeButton title="Complete me!" onPress={handleWaterPlant} />
      <Pressable style={styles.deleteButton} onPress={handleDeletePlant}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colorWhite,
  },
  notFoundText: {
    fontSize: 18,
  },
  detailsContainer: {
    padding: 12,
    backgroundColor: theme.colorWhite,
    flex: 1,
    justifyContent: 'center',
  },
  key: {
    marginRight: 8,
    fontSize: 16,
    color: theme.colorBlack,
    textAlign: 'center',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: theme.colorGreen,
  },
  deleteButton: {
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: theme.colorGrey,
    fontWeight: 'bold',
  },
  spacer: {
    height: 18,
  },
})
