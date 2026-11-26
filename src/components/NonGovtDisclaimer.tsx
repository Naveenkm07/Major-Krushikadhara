import { View, Text, TouchableOpacity, StyleSheet, Linking } from "react-native"
import { AlertCircle, ExternalLink, Shield } from "lucide-react-native"
import { OFFICIAL_GOVT_SOURCES, type OfficialSourceItem } from "../data/officialSources"

type Variant = "schemes-top" | "schemes-full" | "insurance" | "market" | "about"

const INSURANCE_SOURCES: OfficialSourceItem[] = [
  { id: "pmfby", label: "PMFBY (pmfby.gov.in)", url: "https://pmfby.gov.in" },
  { id: "samrakshane", label: "Samrakshane (samrakshane.karnataka.gov.in)", url: "https://samrakshane.karnataka.gov.in" },
]

const MARKET_SOURCES: OfficialSourceItem[] = [
  { id: "agmarknet", label: "AGMARKNET (agmarknet.gov.in)", url: "https://agmarknet.gov.in" },
  { id: "datagov", label: "OGD India (data.gov.in)", url: "https://data.gov.in" },
]

export default function NonGovtDisclaimer({
  isKn,
  variant = "schemes-top",
}: {
  isKn: boolean
  variant?: Variant
}) {
  let titleEn = "Non-Government Independent App"
  let titleKn = "ಸರ್ಕಾರೇತರ ಸ್ವತಂತ್ರ ಆ್ಯಪ್ ಸೂಚನೆ"
  let bodyEn =
    "KrushikaDhara is developed privately by NeedIO and does NOT represent, endorse, or affiliate with any government entity."
  let bodyKn =
    "ಕೃಷಿಕಧಾರಾ NeedIO ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ ಸ್ವತಂತ್ರ ಆ್ಯಪ್ ಆಗಿದ್ದು, ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯನ್ನು ಪ್ರತಿನಿಧಿಸುವುದಿಲ್ಲ."
  let sources: OfficialSourceItem[] = []

  if (variant === "schemes-top") {
    titleEn = "Non-Government Independent Directory"
    titleKn = "ಸರ್ಕಾರೇತರ ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ನಿರ್ದೇಶಿಕೆ"
    bodyEn =
      "KrushikaDhara is an independent decision-support app by NeedIO and does NOT represent any government entity. All 13 scheme overviews are sourced strictly from the 18 official portals listed in the Sources section below and on each scheme card."
    bodyKn =
      "ಕೃಷಿಕಧಾರಾ NeedIO ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ ಸ್ವತಂತ್ರ ಆ್ಯಪ್ ಆಗಿದ್ದು, ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯನ್ನು ಪ್ರತಿನಿಧಿಸುವುದಿಲ್ಲ. ಎಲ್ಲಾ 13 ಯೋಜನೆಗಳ ವಿವರಗಳನ್ನು ಕೆಳಗಿನ ಅಧಿಕೃತ ಮೂಲಗಳ ಪಟ್ಟಿಯಲ್ಲಿರುವ 18 ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ."
  } else if (variant === "schemes-full") {
    titleEn = "Non-Government Disclaimer & Official Sources (18 Portals)"
    titleKn = "ಸರ್ಕಾರೇತರ ಸೂಚನೆ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳು (18 ಪೋರ್ಟಲ್‌ಗಳು)"
    bodyEn =
      "KrushikaDhara is developed privately by NeedIO and does NOT represent or affiliate with any government agency. All scheme details and mandi data in this app come exclusively from these 18 official public government portals:"
    bodyKn =
      "ಕೃಷಿಕಧಾರಾ NeedIO ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ ಸ್ವತಂತ್ರ ಆ್ಯಪ್ ಆಗಿದ್ದು, ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಗೆ ಸೇರಿಲ್ಲ. ಆ್ಯಪ್‌ನಲ್ಲಿನ ಎಲ್ಲಾ ಯೋಜನೆ ಹಾಗೂ ಮಂಡಿ ಮಾಹಿತಿ ಕೆಳಗಿನ 18 ಸಾರ್ವಜನಿಕ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ:"
    sources = OFFICIAL_GOVT_SOURCES
  } else if (variant === "insurance") {
    titleEn = "Independent Crop Insurance Planning Tool (Non-Govt)"
    titleKn = "ಸ್ವತಂತ್ರ ಬೆಳೆ ವಿಮೆ ಯೋಜನಾ ಸಾಧನ (ಸರ್ಕಾರೇತರ)"
    bodyEn =
      "KrushikaDhara is NOT affiliated with the Government of India, PMFBY, or Karnataka Samrakshane. Premium calculators and checklists are planning aids only. Official policy enrollment and claim settlements occur solely on:"
    bodyKn =
      "ಕೃಷಿಕಧಾರಾ ಭಾರತ ಸರ್ಕಾರ, PMFBY ಅಥವಾ ಕರ್ನಾಟಕ ಸಂರಕ್ಷಣೆಗೆ ಸಂಬಂಧಿಸಿಲ್ಲ. ವಿಮಾ ಕಂತು ಲೆಕ್ಕಾಚಾರವು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಮಾತ್ರ. ಅಧಿಕೃತ ನೋಂದಣಿ ಮತ್ತು ಪರಿಹಾರಕ್ಕಾಗಿ ಈ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಬಳಸಿ:"
    sources = INSURANCE_SOURCES
  } else if (variant === "market") {
    titleEn = "Public APMC Data Notice (Non-Government App)"
    titleKn = "ಸಾರ್ವಜನಿಕ APMC ದತ್ತಾಂಶ ಸೂಚನೆ (ಸರ್ಕಾರೇತರ)"
    bodyEn =
      "KrushikaDhara is an independent app by NeedIO and is NOT affiliated with any APMC or government board. Commodity ruling rates are fetched from official public sources:"
    bodyKn =
      "ಕೃಷಿಕಧಾರಾ NeedIO ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ ಸ್ವತಂತ್ರ ಆ್ಯಪ್ ಆಗಿದ್ದು, ಯಾವುದೇ APMC ಅಥವಾ ಸರ್ಕಾರಿ ಮಂಡಳಿಗೆ ಸಂಬಂಧಿಸಿಲ್ಲ. ದರಗಳನ್ನು ಸಾರ್ವಜನಿಕ ಮೂಲಗಳಿಂದ ಪಡೆಯಲಾಗಿದೆ:"
    sources = MARKET_SOURCES
  } else if (variant === "about") {
    titleEn = "Non-Government Entity Disclosure"
    titleKn = "ಸರ್ಕಾರೇತರ ಸಂಸ್ಥೆ ಸ್ಪಷ್ಟೀಕರಣ"
    bodyEn =
      "KrushikaDhara is an independent agritech app by NeedIO. We do NOT represent any government department. Official welfare & APMC data is cited transparently from public portals (pmkisan.gov.in, pmfby.gov.in, fruits.karnataka.gov.in, kkisan.karnataka.gov.in, samrakshane.karnataka.gov.in, jansamarth.in, myscheme.gov.in, soilhealth.dac.gov.in, pmksy.gov.in, agrimachinery.nic.in, pmkusum.mnre.gov.in, maandhan.in, nfsm.gov.in, pgsindia-ncof.gov.in, agmarknet.gov.in, data.gov.in, raitamitra.karnataka.gov.in, agriwelfare.gov.in)."
    bodyKn =
      "ಕೃಷಿಕಧಾರಾ NeedIO ನಿರ್ಮಿಸಿದ ಸ್ವತಂತ್ರ ಕೃಷಿ ಆ್ಯಪ್ ಆಗಿದ್ದು, ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಯನ್ನು ಪ್ರತಿನಿಧಿಸುವುದಿಲ್ಲ. ಎಲ್ಲಾ ಯೋಜನೆ ಹಾಗೂ ಮಂಡಿ ದತ್ತಾಂಶವನ್ನು ಸಾರ್ವಜನಿಕ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಂದ (pmkisan.gov.in, pmfby.gov.in, fruits.karnataka.gov.in, kkisan.karnataka.gov.in, samrakshane.karnataka.gov.in, jansamarth.in, myscheme.gov.in, soilhealth.dac.gov.in, pmksy.gov.in, agrimachinery.nic.in, pmkusum.mnre.gov.in, maandhan.in, nfsm.gov.in, pgsindia-ncof.gov.in, agmarknet.gov.in, data.gov.in, raitamitra.karnataka.gov.in, agriwelfare.gov.in) ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ."
  }

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        {variant === "schemes-full" ? (
          <Shield size={16} color="#b45309" />
        ) : (
          <AlertCircle size={16} color="#b45309" />
        )}
        <Text style={styles.title}>{isKn ? titleKn : titleEn}</Text>
      </View>
      <Text style={styles.body}>{isKn ? bodyKn : bodyEn}</Text>

      {sources.length > 0 && (
        <View style={styles.linksGrid}>
          {sources.map((src) => (
            <TouchableOpacity
              key={src.id}
              onPress={() => {
                Linking.openURL(src.url).catch(() => {})
              }}
              style={styles.pill}
              activeOpacity={0.8}
            >
              <ExternalLink size={12} color="#15803d" />
              <Text style={styles.pillText}>{src.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fffbeb",
    borderWidth: 1,
    borderColor: "#fde68a",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#92400e",
    flex: 1,
  },
  body: {
    fontSize: 11,
    lineHeight: 16,
    color: "#78350f",
  },
  linksGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 9,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#bbf7d0",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  pillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#15803d",
  },
})
