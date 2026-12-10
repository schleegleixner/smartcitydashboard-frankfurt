import AnimatedNumber from '@/components/Elements/Animated/AnimatedNumber'
import Title from '@/components/Elements/Title'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import { useEffect, useState } from 'react'

// Remote source is disabled for now, resolves to 0 (component renders nothing)
async function fetchDifference(): Promise<number> {
  /*const request = await fetch(
    'https://long-term-average.klimadashboard-ms.reedu.de/',
  )
  const data = await request.json()
  return data.value*/
  return 0
}

export default function LongTermAverageDiff() {
  const [difference, setDifference] = useState<number>()

  useEffect(() => {
    fetchDifference()
      .then(setDifference)
      .catch(error => {
        // eslint-disable-next-line no-console
        console.error("Couldn't fetch long term average difference", error)
      })
  }, [])

  if (!difference) {
    return null
  }

  return (
    <Title as={'h4'}>
      <span className="text-primary">
        <AnimatedNumber decimals={2}>{Math.abs(difference)}</AnimatedNumber>{' '}
        Grad {difference > 0 ? 'wärmer' : 'kälter'}
      </span>{' '}
      ist der{' '}
      <span className="text-primary">
        {format(new Date(), 'LLLL', { locale: de })}
      </span>{' '}
      bisher im Vergleich zum langjährigen Mittel (1961-1990).
    </Title>
  )
}
