/** Visible search-effort presets; they change only Vina's exhaustiveness. */
export type DockingPreset = 'quick' | 'standard' | 'thorough' | 'custom'

export const DOCKING_PRESETS: Record<Exclude<DockingPreset, 'custom'>, number> = {
  quick: 8,
  standard: 16,
  thorough: 32,
}

export function presetForExhaustiveness(value: number): DockingPreset {
  for (const [name, exhaustiveness] of Object.entries(DOCKING_PRESETS) as [
    Exclude<DockingPreset, 'custom'>,
    number,
  ][]) {
    if (value === exhaustiveness) return name
  }
  return 'custom'
}
