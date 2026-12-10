'use client'

import PollenEntry from './PollenEntry'
import RequestIndicator from '@/components/Elements/RequestIndicator'
import { useLiveData } from '@schleegleixner/react-statamic-api'
import { PollenResult } from './dt'
import Slider from '@/components/Inputs/Slider/'
import { useState } from 'react'
import { TilePayloadType } from '@schleegleixner/react-statamic-api'
import { getString } from '@schleegleixner/react-statamic-api'

export default function PollenContent({
  tile_payload,
}: {
  tile_payload: TilePayloadType
}) {
  const { data: readings, status } = useLiveData<PollenResult[]>(
    'dwd/pollen',
    60,
    false,
  )

  const [day_index, setDayIndex] = useState<number>(0)

  const timeline = Array.from({ length: 3 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() + index)
    return date.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
    })
  })

  // gatekeeper
  if (!readings || !readings.length || status !== 'success') {
    return <RequestIndicator failed={status === 'error'} />
  }

  // Pick the values of the selected day, fallback to 0
  const filteredData = readings.map(entry => ({
    name: entry.name,
    value: entry.values[day_index] || 0,
  }))

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          {filteredData.map(({ name, value }) => (
            <PollenEntry
              key={name}
              title={getString(tile_payload, name, name)}
              value={value}
            />
          ))}
        </div>
      </div>

      <Slider
        default_value={0}
        labels={timeline.map(e => e.toString())}
        max={timeline.length - 1}
        min={0}
        onValueChange={setDayIndex}
        variant={'primary'}
      />
    </div>
  )
}
