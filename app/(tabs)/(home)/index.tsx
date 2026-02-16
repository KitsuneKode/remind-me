import { RemindMeButton } from '@/components/remind-me-button'
import { ReminderCard } from '@/components/reminder-card'
import { useReminderStore } from '@/store/reminder-store'
import { theme } from '@/theme'
import { useRouter } from 'expo-router'
import { FlatList, StyleSheet, Text, View } from 'react-native'

export default function HomeScreen() {
  const reminders = useReminderStore((state) => state.reminders)
  const router = useRouter()

  return (
    <FlatList
      data={reminders}
      ListEmptyComponent={
        <RemindMeButton
          title="Add your first reminder"
          onPress={() => router.navigate('/new')}
        />
      }
      renderItem={({ item }) => <ReminderCard reminder={item} />}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colorWhite,
  },
  contentContainer: {
    padding: 12,
  },
})
