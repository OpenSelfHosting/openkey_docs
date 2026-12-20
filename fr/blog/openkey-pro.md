---
title: OpenKey Pro — ce qui se débloque (et ce qui ne se débloque pas)
description: Limites Gratuit vs Pro, Nearby et LAN Pro, IAP magasin vs bureau, et ce qui reste gratuit sur chaque plateforme.
date: 2026-08-06
cover: /blog/covers/openkey-pro.png
---

# OpenKey Pro — ce qui se débloque (et ce qui ne se débloque pas)

Le coffre de base d'OpenKey fonctionne hors ligne sans abonnement. **Pro** débloque Nearby, le partage, les pièces jointes et une icône personnalisée. Voici la répartition pratique — et l'avertissement LAN Pro qui confond souvent.

## Ce qui reste gratuit

- Coffre local chiffré avec identifiants, collections, cartes, portefeuilles et secrets illimités
- **Export** et sauvegarde **`.okbak`** chiffrée
- Corbeille / restauration des éléments supprimés
- [Sync serveur](/fr/guide/server) auto-hébergée (ciphertext uniquement)
- Autofill système / passkeys là où l'OS le permet
- Pont [extension navigateur](/fr/guide/extension) vers l'app bureau déverrouillée
- **Import** depuis Bitwarden, CSV navigateur, KeePass et plus

## Ce que Pro débloque

| Capacité | Notes |
|----------|-------|
| Offres famille | Un abonnement foyer pour les mêmes fonctions Pro |
| Essai de 14 jours | Démarre dans l’app après l’autofill, 10 identifiants ou une semaine d’usage |
| Sync de coffre **Nearby** sur LAN | Appariement QR, liaison du coffre, envoi d'entrée — [guide](/fr/guide/nearby) |
| Organisations et partage | Même serveur auto-hébergé |
| Pièces jointes sur les entrées | ~20 Mo chacune, ciphertext sur le serveur |
| Icône d'app personnalisée | Là où la plateforme le supporte |

Matrice complète : [Tarifs](/fr/pricing) · [Utiliser l'application → Gratuit vs Pro](/fr/guide/app#free-vs-openkey-pro).

## LAN Pro n'est pas un reçu de magasin

Sur les plateformes **sans** achat intégré au magasin (typiquement Windows / Linux), un pair Pro peut partager une attestation **LAN Pro** via Nearby pour que l'autre appareil débloque les limites Pro sur le LAN.

- Confort uniquement — **pas** une preuve cryptographique d'achat
- Android, iOS et macOS **ignorent** LAN Pro ; achetez ou restaurez Pro sur ce magasin
- Dissocier arrête l'attestation

## Builds web

**Les builds web n'appliquent pas encore Pro.** Les builds mobile et bureau magasin/bureau le font. Planifiez en conséquence si vous testez dans le navigateur.

## Aller plus loin

- [Tarifs](/fr/pricing) — forfaits, achat, annulation
- [Nearby sans serveur](/fr/blog/nearby-without-a-server)
- [Import et export](/fr/guide/import-export)
- [Partage et organisations](/fr/guide/sharing)
- [FAQ](/fr/guide/faq)
- [Sécurité](/fr/guide/security)
