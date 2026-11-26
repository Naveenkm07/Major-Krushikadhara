# KrushikaDhara — Google Play Console Launch Guide

Ready-to-paste fields and assets for releasing `com.krushikadhara.app` on Google Play Store.

---

## 1. App Identity & Backend URLs
- **App Name**: `KrushikaDhara`
- **Package Name**: `com.krushikadhara.app`
- **Default Language**: English (India) (`en-IN`) + Kannada (`kn-IN`)
- **Production Backend API**: `https://krushikadhara-api.onrender.com/api`
- **Privacy Policy URL**: `https://krushikadhara-api.onrender.com/privacy`
- **Terms of Service URL**: `https://krushikadhara-api.onrender.com/terms`
- **Account & Data Deletion URL**: `https://krushikadhara-api.onrender.com/delete-account`

---

## 2. Store Listing Copy (Ready to Copy-Paste)

### Short Description (max 80 chars — 74 chars)
`AI Crop Pest Scan, Live APMC Mandi Prices, Kannada Voice AI & Weather App`

### Full Description (Google Play Policy Compliant)
```text
IMPORTANT DISCLAIMER — NOT A GOVERNMENT ENTITY:
KrushikaDhara is an independent agricultural decision-support app developed privately by NeedIO. KrushikaDhara is NOT affiliated with, associated with, authorized by, endorsed by, or officially connected with any government entity, ministry, or agency. This app does NOT represent a government entity or provide official government services. Official scheme applications and claim settlements must be submitted directly through the official portals listed below.

KrushikaDhara is a bilingual (English & Kannada) farming companion for Indian farmers.

Key Features:
• AI Pest & Disease Scanner: Capture or upload crop leaf photos for instant AI-based pest/disease identification and dosage guidance.
• Live APMC Mandi Prices: View nearby APMC wholesale prices (sourced exclusively from data.gov.in and agmarknet.gov.in) and haulage estimates.
• Kannada & English Voice AI Agronomist: Ask farming questions by voice or text in Kannada or English.
• Weather & Spray Advisories: 3-day and hourly weather forecasts sourced from non-government meteorological APIs (https://www.weatherapi.com and https://open-meteo.com).
• Crop Stage Tracker: Stage-by-stage guidance from sowing to harvest for Paddy, Ragi, Tomato, Sugarcane, Maize, and vegetables.
• Welfare Schemes & Crop Insurance Organizer: Informational checklists and direct links to the 18 official government portals listed below.
• Equipment Rental Discovery: Browse local tractor, rotavator, sprayer, and harvester listings.

COMPLETE LIST OF ALL 18 SOURCES OF GOVERNMENT INFORMATION:
Every government scheme summary, eligibility checklist, and APMC mandi price displayed in KrushikaDhara is sourced exclusively from the following 18 official public government websites (no other government sources are used):

1. Pradhan Mantri Kisan Samman Nidhi (PM-KISAN): https://pmkisan.gov.in
2. Pradhan Mantri Fasal Bima Yojana (PMFBY): https://pmfby.gov.in
3. Karnataka FRUITS Portal: https://fruits.karnataka.gov.in
4. Karnataka K-KISAN Portal (Krishi Bhagya & Subsidies): https://kkisan.karnataka.gov.in
5. Karnataka Samrakshane Crop Insurance Portal: https://samrakshane.karnataka.gov.in
6. Kisan Credit Card (JanSamarth National Portal): https://www.jansamarth.in
7. National Portal for Government Schemes (myScheme): https://www.myscheme.gov.in
8. Soil Health Card Portal: https://soilhealth.dac.gov.in
9. Pradhan Mantri Krishi Sinchayee Yojana (PMKSY): https://pmksy.gov.in
10. Sub-Mission on Agricultural Mechanization (SMAM): https://agrimachinery.nic.in
11. PM-KUSUM Solar Water Pump Portal (MNRE): https://pmkusum.mnre.gov.in
12. Pradhan Mantri Kisan Maan Dhan Yojana (PM-KMY): https://maandhan.in
13. National Food Security Mission (NFSM): https://nfsm.gov.in
14. Paramparagat Krishi Vikas Yojana (PKVY / PGS-India): https://pgsindia-ncof.gov.in
15. Directorate of Marketing & Inspection (AGMARKNET): https://agmarknet.gov.in
16. Open Government Data (OGD) Platform India: https://data.gov.in
17. Karnataka Dept. of Agriculture (Raita Mitra): https://raitamitra.karnataka.gov.in
18. Ministry of Agriculture & Farmers Welfare (MoA&FW): https://agriwelfare.gov.in
```

---

## 3. Store Listing Graphics Included in This Folder
- **App Icon (`512 × 512 px`)**: `play-store-assets/app-icon-512x512.png`
- **Feature Graphic (`1024 × 500 px`)**: `play-store-assets/feature-graphic-1024x500.png`
- **Phone Screenshots (minimum 2 required)**: Capture screenshots directly on your Android device after installing the `preview` `.apk`.

---

## 4. Mandatory App Content Declarations (To Pass Play Review First Try)

### App Access (CRITICAL — OTP Login)
Select **"All or some functionality in my app is restricted"** and add a test credential:
- **Instruction Name**: `Demo Farmer OTP Login`
- **Mobile Number**: `9591502209`
- **OTP Code**: `1234`
- **Note for Reviewer**: `Enter 9591502209 on the Login screen, tap Request OTP, enter 1234, and tap Verify to access all screens.`

### Ads
- Select: **No, my app does not contain ads**.

### Government Apps
- Select: **No** (KrushikaDhara is an independent agricultural decision-support app referencing public PMFBY/MyScheme/data.gov.in data, not a government entity).

### Data Safety Summary
- **Collects user data?**: **Yes** (Account phone number, optional farmer/farm profile, optional crop leaf photos, optional voice audio, approximate/precise location while in use for nearby mandis/weather).
- **Sold to third parties?**: **No**
- **Encrypted in transit?**: **Yes** (HTTPS)
- **Users can request deletion?**: **Yes** (In-app `Settings → Privacy Policy → Delete My Account & Data`, plus web link `https://krushikadhara-api.onrender.com/delete-account`)

---

## 5. Upload & Release Steps
1. Download the finished **`production` `.aab`** (`versionCode: 2`) from Expo EAS.
2. Open **Google Play Console** → **Create app** (`KrushikaDhara`, Free, App).
3. Complete all **App content** forms & **Store listing** graphics above.
4. Go to **Testing → Internal testing** (first `.aab` MUST be uploaded manually in Play Console; later updates `versionCode: 3+` can use `npx eas-cli submit -p android --profile production`).
5. **Personal Account Requirement**: New personal Play Console accounts require **Closed Testing** with **12–20 opted-in testers for 14 continuous days** before applying for Production access.

