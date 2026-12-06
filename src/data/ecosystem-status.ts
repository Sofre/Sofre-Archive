export type EcosystemCardState = 'available' | 'unavailable' | 'offline' | 'maintenance'

const statusOverrides: Partial<Record<string, EcosystemCardState>> = {}

export const getEcosystemCardState = (cardId: string): EcosystemCardState =>
  statusOverrides[cardId] ?? 'available'
