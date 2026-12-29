const PATHS = {
  arrow: 'M7 17 17 7M8 7h9v9',
  down: 'M12 5v14M6 13l6 6 6-6',
  up: 'M12 19V5M6 11l6-6 6 6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  right: 'M5 12h14M13 6l6 6-6 6',
  close: 'M6 6l12 12M18 6 6 18',
  mail: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.500 7.500 12 13l8.500-5.500',
  phone: 'M6.500 3h3l1.500 5-2.200 1.400a12 12 0 0 0 5.800 5.800L16 13l5 1.500v3a2.500 2.500 0 0 1-2.700 2.500C10.500 19.400 4.600 13.500 4 5.700A2.500 2.500 0 0 1 6.500 3Z',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.300 6.700h.01',
  scissors: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 7.8 20 17M8.5 16.2 20 7',
  nail: 'M8 21v-10a4 4 0 0 1 8 0v10M10 12.5v-2a2 2 0 0 1 4 0v2Z',
  sparkle: 'M11 3c.6 5 2.6 7 7.5 7.5C13.6 11 11.600 13 11 18c-.6-5-2.600-7-7.500-7.500C8.400 10 10.400 8 11 3ZM18.500 16v5M16 18.500h5',
  lashes: 'M3 9c2.500 4 5.500 6 9 6s6.500-2 9-6M5.500 12.200 3.800 15M9.300 14.600 8.600 18M14.700 14.600l.7 3.4M18.500 12.200l1.700 2.8',
} as const

export type IconName = keyof typeof PATHS

export function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={PATHS[name]} /></svg>
}
