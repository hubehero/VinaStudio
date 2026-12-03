import { describe, expect, it } from 'vitest'

import { PILOT_LIGAND_COUNT, pilotRows, shouldOfferPilot } from './batch-pilot'

describe('batch pilot', () => {
  it('keeps the pilot to the first three rows', () => {
    expect(PILOT_LIGAND_COUNT).toBe(3)
    expect(pilotRows([1, 2, 3, 4, 5])).toEqual([1, 2, 3])
    expect(pilotRows([1, 2])).toEqual([1, 2])
  })

  it('offers a pilot only when the run is larger than three', () => {
    expect(shouldOfferPilot(4)).toBe(true)
    expect(shouldOfferPilot(3)).toBe(false)
    expect(shouldOfferPilot(10)).toBe(true)
  })
})
