---
title: OpenKey Pro — क्या unlock होता है (और क्या नहीं)
description: Free बनाम Pro limits, Nearby और LAN Pro, store IAP बनाम desktop, और हर platform पर क्या मुफ़्त रहता है।
date: 2026-08-06
cover: /blog/covers/openkey-pro.png
---

# OpenKey Pro — क्या unlock होता है (और क्या नहीं)

OpenKey का core vault बिना subscription ऑफ़लाइन काम करता है। **Pro** Nearby, sharing, attachments और custom icon खोलता है। यहाँ व्यावहारिक विभाजन — और LAN Pro caveat जो अक्सर भ्रमित करता है।

## क्या मुफ़्त रहता है

- स्थानीय एन्क्रिप्टेड vault, असीमित logins, collections, cards, wallets और secrets
- **Export** और encrypted **`.okbak`** backup
- Trash / हटाए गए items restore
- Self-hosted [server sync](/hi/guide/server) (केवल ciphertext)
- जहाँ OS अनुमति दे system Autofill / passkeys
- unlocked desktop ऐप का [browser extension](/hi/guide/extension) bridge
- Bitwarden, browser CSVs, KeePass और अधिक से **Import**

## Pro क्या unlock करता है

| क्षमता | नोट्स |
|--------|-------|
| Family plans | समान Pro सुविधाओं के लिए एक household subscription |
| 14-दिन trial | autofill, 10 logins या एक सप्ताह उपयोग के बाद ऐप में शुरू |
| **Nearby** LAN vault sync | QR pair, link vault, send entry — [guide](/hi/guide/nearby) |
| Organizations और sharing | वही self-hosted server |
| entries पर attachments | प्रत्येक ~20 MB, सर्वर पर ciphertext |
| Custom app icon | जहाँ platform support करे |

पूर्ण matrix: [Pricing](/hi/pricing) · [ऐप का उपयोग → मुफ़्त बनाम Pro](/hi/guide/app#free-vs-openkey-pro)।

## LAN Pro store receipt नहीं है

**बिना** store in-app purchase वाले platforms (आमतौर पर Windows / Linux) पर Pro peer Nearby के ज़रिए **LAN Pro** attestation साझा कर सकता है ताकि दूसरा डिवाइस LAN पर Pro limits unlock करे।

- केवल सुविधा — खरीदारी का **cryptographic proof नहीं**
- Android, iOS, और macOS LAN Pro **ignore** करते हैं; उस store पर Pro खरीदें या restore करें
- Unpairing attestation रोकता है


## और गहराई से

- [Pricing](/hi/pricing) — plans, खरीदना, cancel
- [सर्वर के बिना Nearby](/hi/blog/nearby-without-a-server)
- [Import और export](/hi/guide/import-export)
- [Sharing और organizations](/hi/guide/sharing)
- [FAQ](/hi/guide/faq)
- [सुरक्षा](/hi/guide/security)
