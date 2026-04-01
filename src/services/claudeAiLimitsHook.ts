import { useEffect, useState } from 'react'
import {
  type ZetaAILimits,
  currentLimits,
  statusListeners,
} from './zetaAiLimits.js'

export function useZetaAiLimits(): ZetaAILimits {
  const [limits, setLimits] = useState<ZetaAILimits>({ ...currentLimits })

  useEffect(() => {
    const listener = (newLimits: ZetaAILimits) => {
      setLimits({ ...newLimits })
    }
    statusListeners.add(listener)

    return () => {
      statusListeners.delete(listener)
    }
  }, [])

  return limits
}
