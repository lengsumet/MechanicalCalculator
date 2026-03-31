import { describe, it, expect } from 'vitest'
import { calculateEvenDistribution, calculateFillFirst } from '../../lib/container-cal/calculator'

describe('calculateEvenDistribution', () => {
  it('distributes 800 items across containers of 360 evenly', () => {
    // ceil(800/360) = 3 containers; base=266, remainder=2 → [267, 267, 266]
    expect(calculateEvenDistribution(800, 360)).toEqual([267, 267, 266])
  })

  it('handles exact multiple: 720 / 360 = 2 full containers', () => {
    expect(calculateEvenDistribution(720, 360)).toEqual([360, 360])
  })

  it('handles order of 1', () => {
    expect(calculateEvenDistribution(1, 360)).toEqual([1])
  })
})

describe('calculateFillFirst', () => {
  it('fills containers first: 800 items, standard 360 → [360, 360, 80]', () => {
    expect(calculateFillFirst(800, 360)).toEqual([360, 360, 80])
  })

  it('handles exact multiple: 720 / 360 = 2 full containers', () => {
    expect(calculateFillFirst(720, 360)).toEqual([360, 360])
  })

  it('handles order of 1', () => {
    expect(calculateFillFirst(1, 360)).toEqual([1])
  })
})
