/** Dati dell'azienda e dei prodotti: un solo posto da aggiornare. */
export const company = {
  name: 'THASAN',
  tagline: 'Your Business, Evolved',
  founder: 'Fabio Dos Santos',
  role: 'Founder & Developer',
  email: 'info@thasan.eu',
  street: 'Via Antonio Maria Valsalva 31',
  postalCode: '47014',
  city: 'Meldola',
  province: 'FC',
  description:
    'THASAN sviluppa prodotti digitali, software e automazioni per ristoranti, strutture ricettive, stabilimenti balneari e piccole e medie imprese.',
} as const;

export const products = {
  dsService: { name: 'DS Service', url: 'https://dsfabio.com', domain: 'dsfabio.com' },
  ciaorder: { name: 'Ciaorder', url: 'https://ciaorder.com', domain: 'ciaorder.com' },
} as const;

export const nav = [
  { label: 'Azienda', href: '/#azienda' },
  { label: 'Attività', href: '/#attivita' },
  { label: 'Soluzioni', href: '/#soluzioni' },
  { label: 'Metodo', href: '/#metodo' },
  { label: 'Contatti', href: '/#contatti' },
] as const;
