import {useEffect, useState} from 'react'
import './index.css'

const Timer = ({duration, onTimerEnd}) => {
  const [timeLeft, setTimeLeft] = useState(duration)

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimerEnd()
      return undefined
    }

    const timerId = setInterval(() => {
      setTimeLeft(previousTime => previousTime - 1)
    }, 1000)

    return () => clearInterval(timerId)
  }, [timeLeft, onTimerEnd])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const formattedTime = `${String(minutes).padStart(
    2,
    '0',
  )}:${String(seconds).padStart(2, '0')}`

  return (
    <div className="timer-container">
      <p className="timer-label">Time Left</p>
      <p className="timer-value">{formattedTime}</p>
    </div>
  )
}

export default Timer