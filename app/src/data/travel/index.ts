import type { TravelScenario } from '../../types'
import PART1 from './part1'
import PART2 from './part2'

export const SCENARIOS: TravelScenario[] = [...PART1, ...PART2]
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id)
