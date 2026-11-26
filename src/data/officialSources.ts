export interface OfficialSourceItem {
  id: string
  label: string
  url: string
}

/**
 * Exhaustive, SSL-verified list of public government portals referenced in KrushikaDhara.
 * Kept 1:1 synchronized with the Google Play Store listing and Legal disclosures.
 */
export const OFFICIAL_GOVT_SOURCES: OfficialSourceItem[] = [
  { id: "pmkisan", label: "PM-KISAN (pmkisan.gov.in)", url: "https://pmkisan.gov.in" },
  { id: "pmfby", label: "PMFBY (pmfby.gov.in)", url: "https://pmfby.gov.in" },
  { id: "fruits", label: "FRUITS Karnataka (fruits.karnataka.gov.in)", url: "https://fruits.karnataka.gov.in" },
  { id: "kkisan", label: "K-KISAN Karnataka (kkisan.karnataka.gov.in)", url: "https://kkisan.karnataka.gov.in" },
  { id: "samrakshane", label: "Samrakshane (samrakshane.karnataka.gov.in)", url: "https://samrakshane.karnataka.gov.in" },
  { id: "jansamarth", label: "JanSamarth KCC (jansamarth.in)", url: "https://www.jansamarth.in" },
  { id: "myscheme", label: "myScheme Portal (myscheme.gov.in)", url: "https://www.myscheme.gov.in" },
  { id: "shc", label: "Soil Health Card (soilhealth.dac.gov.in)", url: "https://soilhealth.dac.gov.in" },
  { id: "pmksy", label: "PMKSY (pmksy.gov.in)", url: "https://pmksy.gov.in" },
  { id: "smam", label: "SMAM Mechanization (agrimachinery.nic.in)", url: "https://agrimachinery.nic.in" },
  { id: "pmkusum", label: "PM-KUSUM (pmkusum.mnre.gov.in)", url: "https://pmkusum.mnre.gov.in" },
  { id: "pmkmy", label: "PM-KMY Pension (maandhan.in)", url: "https://maandhan.in" },
  { id: "nfsm", label: "NFSM Pulses & Seeds (nfsm.gov.in)", url: "https://nfsm.gov.in" },
  { id: "pkvy", label: "PKVY Organic (pgsindia-ncof.gov.in)", url: "https://pgsindia-ncof.gov.in" },
  { id: "agmarknet", label: "AGMARKNET Mandi (agmarknet.gov.in)", url: "https://agmarknet.gov.in" },
  { id: "datagov", label: "Open Govt Data (data.gov.in)", url: "https://data.gov.in" },
  { id: "raitamitra", label: "Raita Mitra (raitamitra.karnataka.gov.in)", url: "https://raitamitra.karnataka.gov.in" },
  { id: "agriwelfare", label: "MoA&FW (agriwelfare.gov.in)", url: "https://agriwelfare.gov.in" },
]

