import { describe, expect, it } from 'vitest'

import {
  DOCKING_PRESETS,
  presetForExhaustiveness,
} from './docking-presets'

describe('docking presets', () => {
  it('maps the documented values to presets', () => {
    expect(DOCKING_PRESETS).toEqual({ quick: 8, standard: 16, thorough: 32 })
    expect(presetForExhaustiveness(8)).toBe('quick')
    expect(presetForExhaustiveness(16)).toBe('standard')
    expect(presetForExhaustiveness(32)).toBe('thorough')
  })

  it('keeps other values as an explicit custom choice', () => {
    expect(presetForExhaustiveness(1)).toBe('custom')
    expect(presetForExhaustiveness(12)).toBe('custom')
  })
})
