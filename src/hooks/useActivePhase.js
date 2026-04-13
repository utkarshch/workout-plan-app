import { useMemo } from 'react'
import { getActivePhaseId } from '../utils/dateUtils'

export function useActivePhase() {
  const activePhaseId = useMemo(() => getActivePhaseId(new Date()), [])
  return activePhaseId
}
