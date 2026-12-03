/** Batch pilot helpers: run a small setup check before the full queue. */

export const PILOT_LIGAND_COUNT = 3

export function pilotRows<T>(rows: T[]): T[] {
  return rows.slice(0, PILOT_LIGAND_COUNT)
}

export function shouldOfferPilot(count: number): boolean {
  return count > PILOT_LIGAND_COUNT
}
