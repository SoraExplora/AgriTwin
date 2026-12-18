# <img src="assets/agritwin.png" width="40" height="40" alt=""> AgriTwin

**Le jumeau numérique de votre vignoble**

[Découvrir le site et tester la démo](https://soraexplora.github.io/AgriTwin/)

[![Accueil du site AgriTwin avec un drone au-dessus des vignes](assets/preview.jpg)](https://soraexplora.github.io/AgriTwin/)

AgriTwin est un projet français de viticulture de précision. Son objectif est de transformer les images prises par drone en une carte du vignoble pour guider les inspections sur le terrain.

## Essayer la carte

1. Sur la page d’accueil, choisissez **Tester la démo**.
2. Passez de la **Vue aérienne** aux **Zones à risque** et choisissez une parcelle.
3. Comparez les surfaces signalées au fil de six vols. Consultez les rangs à vérifier et les observations à réaliser sur place.
4. Cliquez sur **Valider l’inspection** pour suivre votre progression.

| Parcelle | Alerte | Rangs à inspecter |
| --- | --- | --- |
| 04 | Stress hydrique | 12 à 16 |
| 02 | Insectes et parasites | 5 à 8 |
| 07 | Risque de maladie fongique | 18 à 21 |

Les images du vignoble sont générées et les relevés sont simulés. Cette démonstration fonctionne sans drone connecté. Elle ne pose aucun diagnostic et ne conserve pas les inspections après le rechargement de la page.

## Utilisation locale

Ouvrez `index.html` dans un navigateur récent. Aucune installation ni clé d’accès n’est nécessaire.

- `index.html`, `style.css` et `app.js` composent la page de présentation.
- `twin.js` contient les parcelles de démonstration et la logique de la carte. `twin.css` gère son affichage.
- `assets/` contient les illustrations et les polices [DM Sans](assets/dm-sans-license.txt) et [Instrument Serif](assets/instrument-serif-license.txt).

GitHub Pages publie la racine de la branche `main`.

## Organisations

[<img src="assets/3il-ingenieurs.svg" width="130" alt="3iL Ingénieurs">](https://www.3il-ingenieurs.fr/campus-vie-etudiante/limoges/)

[Campus de Limoges, France](https://www.3il-ingenieurs.fr/campus-vie-etudiante/limoges/)
