import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { File, Paths } from 'expo-file-system'

export type ReminderType = {
  id: string
  name: string
  reminderFrequencyDays: number
  lastRemindedAtTimestamp?: number
  imageUri?: string
}

type ReminderStateType = {
  nextId: number
  reminders: ReminderType[]
  addReminder: ({
    name,
    reminderFrequencyDays,
    imageUri,
  }: AddReminderArgs) => void
  removeReminder: (reminderId: string) => void
  remind: (reminderId: string) => void
}

type AddReminderArgs = {
  name: string
  reminderFrequencyDays: number
  imageUri?: string
}

export const useReminderStore = create(
  persist<ReminderStateType>(
    (set) => ({
      reminders: [],
      nextId: 1,

      addReminder({ name, reminderFrequencyDays, imageUri }) {
        const fileName = `${new Date().getTime()}-${imageUri?.split('/').slice(-1)[0]}`
        const destinationFile = new File(Paths.document, fileName)

        if (imageUri) {
          const sourceFile = new File(imageUri)
          sourceFile.copy(destinationFile)
        }

        set((state) => {
          return {
            ...state,
            nextId: state.nextId + 1,
            reminders: [
              {
                id: String(state.nextId),
                name,
                reminderFrequencyDays,
                imageUri: imageUri ?? undefined,
              },
              ...state.reminders,
            ],
          } satisfies ReminderStateType
        })
      },

      removeReminder: (reminderId: string) => {
        set((state) => {
          return {
            ...state,
            reminders: state.reminders.filter(
              (reminder) => reminder.id !== reminderId,
            ),
          }
        })
      },

      remind: (reminderId: string) => {
        set((state) => {
          return {
            ...state,
            reminders: state.reminders.map((reminder) => {
              if (reminder.id === reminderId) {
                return {
                  ...reminder,
                  lastRemindedAtTimestamp: Date.now(),
                }
              }
              return reminder
            }),
          }
        })
      },
    }),
    {
      name: 'remind-me-reminders-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
