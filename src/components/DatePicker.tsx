import { useState } from 'react'
import DatePicker from 'react-datepicker'

function DatePickerComponent() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  return (
    <DatePicker
      selected={selectedDate}
      onChange={(date) => setSelectedDate(date)}
    />
  )
}

export default DatePickerComponent
