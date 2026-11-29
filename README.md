# Nashqad Sameeye – Midabeeyaha Plots

HTML app (`index.html`) oo PDF vector ah ka aqoonsada plots iyo blocks, lagu midabeeyo, khariirada laba qaybood loogu kala jaro, kadibna loo export gareeyo (PDF, PNG, SVG, CSV, JSON).

## ⬇ Soo deji APK-ga

**Version-ka ugu dambeeyay (had iyo jeer):**
https://github.com/Soomaali211/NashqadSameeye/releases/latest/download/Midabeeye-Plots.apk

Dhammaan version-nada: https://github.com/Soomaali211/NashqadSameeye/releases

- Android 8.0 ama ka sareeya.
- Marka ugu horreysa: u oggolow "Install unknown apps" browser-ka ama file manager-ka.
- Version cusub wuxuu ku rakibmaa kii hore dushiisa (isla furaha signing), xogta app-kuna way ku jiraysaa.
- Export-ka waxaa lagu kaydiyaa **Download/Midabeeye**.
- APK-gu internet uma baahna (pdf.js iyo jsPDF waa ku jiraan).

## Sida version cusub u samaysmo

Mar kasta oo `index.html` (ama `android/`) laga beddelo oo `main` lagu push gareeyo, GitHub Actions
(`.github/workflows/android-release.yml`) ayaa si toos ah:
1. web app-ka u gelinaya APK-ga (offline),
2. u dhisaya APK release ah oo **signed** ah,
3. u daabacaya GitHub Release cusub: `v1.0.<N>`.

Gacan ahaan: Actions → *Build signed APK & release* → **Run workflow**.

## Signing

Keystore-ku wuxuu ku jiraa `android/signing/release.jks.b64`. Haddii GitHub Secrets
`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` la dejiyo, kuwaas ayaa mudnaanta leh.
Ha beddelin furaha – haddii la beddelo, version-nada cusub kuma rakibmi doonaan kuwii hore dushooda.
