<script setup>
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarHeader,
  CalendarHeading
} from '@/components/ui/calendar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { computed, ref, watch } from 'vue'
import { useVModel } from '@vueuse/core'
import { CalendarRoot, useDateFormatter } from 'reka-ui'
import { createDecade, createYear, toDate } from 'reka-ui/date'
import { DateFormatter, getLocalTimeZone, parseDate, today } from '@internationalized/date'
import { Calendar as CalendarIcon } from 'lucide-vue-next'

const df = new DateFormatter('en-US', {
  dateStyle: 'long'
})

// Props & Emits
const props = defineProps({
  modelValue: { type: String, default: '' }, // Expecting a string like "2023-10-01"
  placeholder: { type: String, default: '' },
  weekdayFormat: { type: String, default: 'short' },
  class: { type: String, default: '' },
  error: { type: [Boolean, String], default: false }
})
const emits = defineEmits(['update:modelValue'])

// Reactive date state
const selectedDate = useVModel(props, 'modelValue', emits)

// Format date function (YYYY-MM-DD)
const formatDate = (dateObj) => {
  return `${dateObj.year}-${String(dateObj.month).padStart(2, '0')}-${String(dateObj.day).padStart(2, '0')}`
}

// Convert stored date string into an object
const currentDate = ref(props.modelValue ? parseDate(props.modelValue) : today(getLocalTimeZone()))

// Formatter
const formatter = useDateFormatter('en')

// Handle Date Selection
const selectDate = (date) => {
  currentDate.value = date
  selectedDate.value = formatDate(date) // Emit formatted date
}

const value = computed({
  get: () => currentDate.value,
  set: (val) => val
})

const calendarValueUpdate = (date) => {
  const formattedDate = formatDate(date)
  selectedDate.value = formattedDate // Updates modelValue via v-model
}

const yearOptions = computed(() => {
  // array of years from this year to 100 years ago
  const currentYear = new Date().getFullYear()
  return Array.from({ length: 101 }, (_, i) => currentYear - i)
})

watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal) {
      currentDate.value = parseDate(newVal)
    } else {
      currentDate.value = today(getLocalTimeZone())
    }
  }
)
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :class="
          cn(
            'w-full px-4 border border-input text-sm text-muted-foreground text-start font-normal',
            !selectedDate && 'text-muted-foreground',
            error && 'border-2 border-destructive'
          )
        "
      >
        <span>{{ selectedDate ? selectedDate : 'Pick a date' }}</span>
        <CalendarIcon class="ms-auto h-4 w-4" />
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <CalendarRoot
        v-slot="{ date, grid, weekDays }"
        v-model="value"
        @update:modelValue="calendarValueUpdate"
        :class="cn('rounded-md border p-3', props.class)"
      >
        <CalendarHeader>
          <CalendarHeading class="flex w-full items-center justify-between gap-2">
            <Select
              :model-value="currentDate.month.toString()"
              @update:model-value="(v) => (currentDate = currentDate.set({ month: Number(v) }))"
            >
              <SelectTrigger aria-label="Select month" class="w-[60%] h-9">
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent class="max-h-[200px]">
                <SelectItem
                  v-for="month in createYear({ dateObj: date })"
                  :key="month.toString()"
                  :value="month.month.toString()"
                >
                  {{ formatter.custom(toDate(month), { month: 'long' }) }}
                </SelectItem>
              </SelectContent>
            </Select>

            <Select
              :model-value="currentDate.year.toString()"
              @update:model-value="(v) => (currentDate = currentDate.set({ year: Number(v) }))"
            >
              <SelectTrigger aria-label="Select year" class="w-[40%] h-9">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent class="max-h-[200px]">
                <SelectItem
                  v-for="yearValue in yearOptions"
                  :key="yearValue.toString()"
                  :value="yearValue.toString()"
                >
                  {{ yearValue }}
                </SelectItem>
              </SelectContent>
            </Select>
          </CalendarHeading>
        </CalendarHeader>

        <div class="flex flex-col space-y-4 pt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0">
          <CalendarGrid v-for="month in grid" :key="month.value.toString()">
            <CalendarGridHead>
              <CalendarGridRow>
                <CalendarHeadCell v-for="day in weekDays" :key="day">
                  {{ day }}
                </CalendarHeadCell>
              </CalendarGridRow>
            </CalendarGridHead>
            <CalendarGridBody class="grid">
              <CalendarGridRow
                v-for="(weekDates, index) in month.rows"
                :key="`weekDate-${index}`"
                class="mt-2 w-full"
              >
                <CalendarCell
                  v-for="weekDate in weekDates"
                  :key="weekDate.toString()"
                  :date="weekDate"
                  @click="selectDate(weekDate)"
                >
                  <CalendarCellTrigger :day="weekDate" :month="month.value" />
                </CalendarCell>
              </CalendarGridRow>
            </CalendarGridBody>
          </CalendarGrid>
        </div>
      </CalendarRoot>
    </PopoverContent>
  </Popover>
</template>
