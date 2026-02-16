import { StyleSheet, View, Text, Pressable } from 'react-native'
import { theme } from '@/theme'
import type { ReminderType } from '@/store/reminder-store'
import { RemindMeImage } from './remind-me-image'
import { Link } from 'expo-router'

export function ReminderCard({ reminder }: { reminder: ReminderType }) {
  return (
    <Link href={`/reminders/${reminder.id}`} asChild>
      <Pressable style={styles.plantCard}>
        <RemindMeImage size={100} imageUri={reminder.imageUri} />

        <View style={styles.details}>
          <Text numberOfLines={1} style={styles.plantName}>
            {reminder.name}
          </Text>
          <Text style={styles.subtitle}>
            Water every {reminder.reminderFrequencyDays} days
          </Text>
        </View>
      </Pressable>
    </Link>
  )
}

const styles = StyleSheet.create({
  plantCard: {
    flexDirection: 'row',
    shadowColor: theme.colorBlack,
    backgroundColor: theme.colorWhite,
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  details: {
    padding: 14,
    justifyContent: 'center',
  },
  plantName: {
    fontSize: 18,
    marginBottom: 4,
  },
  subtitle: {
    color: theme.colorGrey,
  },
})
