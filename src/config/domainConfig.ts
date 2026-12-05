/**
 * WarehouseFlow · Domain configuration
 *
 * Single source of truth for the WarehouseFlow AMR warehouse operations
 * product identity, its Material 3 accent mapping, and the feature surface
 * it exposes. Display-only constants — never mutate business/API/DB logic.
 */
export const domainConfig = {
  appName: 'WarehouseFlow',
  tagline: '3D warehouse operations & autonomous mobile robot fleet management',
  domain: 'warehouse-amr',
  accent: 'var(--m3-primary)',
  accentContainer: 'var(--m3-primary-container)',
  surface: 'var(--m3-surface-container-low)',
  outline: 'var(--m3-outline-variant)',
  features: ['3D floorplan', 'AMR fleet', 'Zone tracking', 'Task rail'],
  radius: {
    button: 'rounded-full',
    card: 'rounded-lg',
  },
} as const;
