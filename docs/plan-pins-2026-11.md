# Plan de publication des pins — 18/11 → 13/12/2026

**Décidé le 15/11/2026 après le relevé n°3** (`docs/suivi-trafic-mensuel.md`).
Ce plan remplace la règle « 2 cheveux / 1 corps » du 13/11.

> ## ⚠️ RÉVISION DU 15/11 (soir) — passage à 3 pins/jour
>
> Décision de Farid. Les sections 2 et 3 ci-dessous (1 pin/jour) sont **remplacées** par ce
> qui suit. Le reste du document reste valable.
>
> ### Répartition forcée par le nombre de pages, pas par choix
>
> 3/jour = **21 pins/semaine**. Avec la règle « une URL une seule fois par semaine », il faut
> 21 destinations distinctes. Le site n'en compte que **29** (hors pages d'index) :
>
> | Tableau | Pages disponibles | Pins/semaine |
> |---|---|---|
> | Cheveux | 6 | **6** (toutes, chaque semaine) |
> | Makeup | 6 | **6** (toutes, chaque semaine) |
> | Skincare | 6 | **6** (toutes, chaque semaine) |
> | Corps | 10 | **3** (rotation) |
>
> Conséquence heureuse : le body care tombe à 3 pins/semaine sur 21, soit **14 %** au lieu de
> 73 % des impressions actuelles. Le passage à 3/jour corrige de lui-même le biais body.
>
> ### Grille hebdomadaire type
>
> ⚠️ **Corrigé le 19/11 : les créneaux sont 14 h · 20 h · 2 h, heure algérienne.**
> Pinterest programme à l'heure locale du compte, pas en GMT. Preuve : P29 saisi à 22 h 30
> est sorti à 21:33 GMT, soit 22 h 33 en Algérie. Donc « 9 h » dans Pinterest = 8 h GMT
> = **4 h du matin à New York** : le créneau ne touchait personne.
>
> Trois créneaux espacés : **14 h · 20 h · 2 h** (= 13 h · 19 h · 1 h GMT = 8 h · 14 h · 20 h
> à New York). Jamais trois pins d'affilée.
>
> | Jour | 14 h | 20 h | 2 h |
> |---|---|---|---|
> | Lundi | cheveux 1 | makeup 1 | skincare 1 |
> | Mardi | cheveux 2 | skincare 2 | makeup 2 |
> | Mercredi | cheveux 3 | makeup 3 | skincare 3 |
> | Jeudi | cheveux 4 | skincare 4 | makeup 4 |
> | Vendredi | cheveux 5 | makeup 5 | skincare 5 |
> | Samedi | cheveux 6 | skincare 6 | makeup 6 |
> | Dimanche | corps 1 | corps 2 | corps 3 |
>
> Chaque page reçoit **un pin par semaine**, soit 3 à 4 angles par mois.
>
> ### La réserve d'angles : 6 à 8 semaines
>
> Une fiche produit tient 4 à 6 promesses honnêtes distinctes. 29 pages × 5 angles ≈ **145 pins
> possibles avant de répéter**. À 90 pins/mois, la réserve est épuisée vers **fin décembre /
> début janvier**. Au-delà, il faudra **de nouvelles pages** : environ 18 par mois pour tenir le
> rythme indéfiniment — ce qui n'est pas réaliste.
>
> **3/jour est donc un sprint de 6 à 8 semaines, pas une vitesse de croisière.** Il doit être
> accompagné d'un plan de pages neuves (1 à 2 par semaine), sinon il se transforme en répétition
> et les pins se cannibalisent.
>
> ### Ce que ça devrait rapporter
>
> | Hypothèse | Pins/mois | Clics sortants | Par pin | Clics Amazon/mois | Qualification 3 ventes |
> |---|---|---|---|---|---|
> | Aujourd'hui (1/jour) | 30 | 22 | **0,73** | ~39 | vers avril |
> | 3/jour, +50 % d'impressions | 90 | 33 | 0,37 | ~59 | vers janvier |
> | 3/jour, +70 % d'impressions | 90 | 37 | 0,42 | ~66 | vers janvier |
>
> Les +50 / +70 % sont une **hypothèse, pas une mesure** : Pinterest ne donne pas trois fois plus
> de portée parce qu'on publie trois fois plus. La portée par pin baisse mécaniquement.
>
> ### Règle d'arrêt (test de 14 jours, du 18/11 au 01/12)
>
> Métrique de décision : **clics sortants par pin publié**.
>
> | Valeur observée | Lecture |
> |---|---|
> | ≥ 0,55 | 3/jour fonctionne, on continue |
> | 0,40 – 0,55 | neutre : plus de travail pour le même résultat, on garde si le rythme tient |
> | **< 0,40** | les pins supplémentaires sont du bruit, on revient à 2/jour |
>
> ### Production à tenir
>
> 90 visuels par mois, aucun réemploi. Photos Pexels + `scripts/make_pins_editorial.py`.
> Si la cadence des visuels décroche, c'est la publication qui décroche : mieux vaut 2/jour
> tenus que 3/jour abandonnés au bout de dix jours.
>
> ### Test visuel du 20/11 — pins sans texte
>
> Constat du 19/11 : les deux pins les plus vus du compte (1 171 et 639 impressions) sont des
> **photos nues**, publiées avant la charte éditoriale. Trois des quatre meilleurs pins n'ont
> aucun texte sur l'image. Mais ils ont trois semaines d'avance et vivent sur le tableau body,
> qui porte 72 % de la portée : cela ne prouve pas la causalité.
>
> Test : trois pins **strictement sans texte** (P34, P35, P36), même tableau que le trio du
> 19/11, mêmes créneaux (14 h · 20 h · 2 h), donc même âge au moment de la mesure. Le titre
> porte seul l'angle.
>
> Lecture le **26/11** (J+7) : impressions par pin, comparées à P31/P32/P33.
>
> Décision : si les pins sans texte font au moins **1,5 fois** les impressions des pins à
> bandeau, la charte passe en photo seule. Sinon, retour au bandeau. Coût du test : 3 pins.
>
> À noter pour l'avenir : `make_pins_editorial.py` régénère **tous** les visuels à chaque
> exécution. Les fichiers de `docs/contenus-a-valider/visuels/` ne sont donc plus la preuve de
> ce qui est en ligne — seul Pinterest l'est.
>
> ### Journal des écarts
>
> | Date | Écart | Conséquence |
> |---|---|---|
> | 16/11 | P21 publié le 16/11 à 16:46 GMT au lieu du 17/11, soit 4 h 46 après P26 (même duel d'appareils) | le **17/11 est vide** : un pin de remplacement est nécessaire, sur une page non pinnée cette semaine |
> | 16/11 | 2 pins le même jour (P26 + P21) | autorisé (2/jour maximum avant le 18/11), mais à ne pas reproduire deux jours de suite |
> | 16/11 | 17/11 vide → **P30** créé, puis **changé de page** : le concealer Age Rewind avait déjà un pin le 01/11 (doublon) → lingettes Neutrogena, angle « wipe first, cleanse second » | 17/11 couvert par un angle réellement neuf ; page pinnée pour la dernière fois le 17/10 |
> | 17/11 | **P27** publié à 16:09 GMT, avec un angle réécrit (l'huile change l'aspect, pas la pousse) et un tag produit corrigé (karité → jojoba) | 2 pins le 17/11 ; le créneau 9 h du 18/11 est vide |
> | 17/11 | option **A** retenue : P28 avancé à 9 h, P29 à 13 h | 18/11 = **2 pins**, pas 3. Le sprint à 3/jour démarre donc à 2 : il faudra 3 pins le 19/11 pour compenser |
> | 17/11 | **Nouvelle fiche produit** : `cliganic-jojoba-oil-4oz` (B01A74442I, 9,98 $, jamais affiché). Rend cohérent le tag de P27, déjà en ligne | nouvelle destination jamais pinnée, disponible pour le sprint |
> | 17/11 | **Deux fiches huile corps** : `neutrogena-body-oil-light-sesame` (B000052YOR, 13,99 $) et `bio-oil-skincare-oil-4-2oz` (B004AI97MA, 21,49 $). Comblent un trou : six guides parlaient d'huile corps sans proposer d'huile corps | 2 destinations neuves ; la fiche Neutrogena est exclue du guide « fragrance-free » (contient du parfum) |
> | 17/11 | **Section make-up « outils »** : 3 fiches (`real-techniques-miracle-complexion-sponge`, `elf-professional-12-brush-set`, `real-techniques-everyday-essentials`) + guide `makeup-brush-set-how-many-brushes` | 4 destinations neuves, jamais pinnées. Couvre les mots-clés Pinterest « makeup brushes / brush set / blending brush / concealer brush / makeup kit ». Reste le gisement « cils » (6 mots-clés) et « beginner makeup / makeup routine » |
> | 17/11 | **Vague 2** : fiche `tweezerman-classic-lash-curler` + guides `beginner-makeup-routine-5-steps` et `lashes-fall-flat-by-noon` ; 3 guides maillés entre eux et vers le comparatif fondation | 3 destinations neuves de plus (12 pages jamais pinnées au total). Le gisement cils et « beginner makeup » est désormais couvert côté site. Sitemap : 54 URL, les 12 pages vérifiées en ligne |
> | 18/11 | **P28 publié à 16:04 GMT**, pas à 9 h : le créneau du matin n'a pas été utilisé (deuxième jour de suite avec un pin d'après-midi) | le pin est en ligne et visible dans le flux du tableau, donc rien à rattraper. Mais si les créneaux 9 h et 13 h sautent tous les jours, la grille « 3 pins/jour » devient « 3 pins le soir » : l'espacement est ce qui protège le compte, pas le total |
> | 18/11 | **P29 programmé pour 22:30 GMT** (et non 13 h comme prévu dans la fiche) | pas de conflit : P28 est parti à 16:04, soit 6 h 26 avant, et le pin du 19/11 à 9 h suivra 10 h 30 après. L'heure est en fin de journée GMT, donc en fin d'après-midi aux États-Unis — correct pour l'audience visée. Le test de 14 jours démarre donc à **2 pins le 18/11**, 3 le 19/11 |
> | 19/11 | **3 pins « outils make-up »** : guide brosses (P31), set 12 brosses (P32), éponge (P33) — trois destinations jamais pinnées, toutes sur le même tableau | la grille 1 cheveux / 1 make-up / 1 skincare est suspendue un jour : les 9 fiches outils n'ont aucun pin, et une page sans pin ne produit rien. Les cheveux et le skincare gardent leurs pins déjà en ligne. Conséquence assumée : 3 pins le même jour sur le tableau make-up |
> | 19/11 | **P31 publié à 16:35:45 GMT** (= 17 h 35 en Algérie), puis **P32 programmé à 22 h 00** et **P33 à 01 h 00 le 20/11** (heure algérienne) | créneaux réels : 17 h 35 → 22 h → 1 h, soit 4 h 24 puis 3 h d'écart ; en heure de New York 11 h 35 → 16 h → 19 h. La grille corrigée est tenue pour la première fois |
> | 19/11 | **Fuseau horaire élucidé** : Pinterest programme à l'heure locale du compte (UTC+1), pas en GMT. P29 saisi à 22 h 30 → publié 21:33 GMT = 22 h 33 locale | la grille « 9 h · 13 h · 19 h » tombait à 4 h, 8 h et 14 h à New York. Remplacée par **14 h · 20 h · 2 h** locales (= 8 h · 14 h · 20 h à New York) |
> | 19/11 | **P34, P35, P36 produits** : trois pins sans texte (photo nue), destinations jamais pinnées — set 5 outils, recourbeur, guide routine débutante | applique le test visuel du 20/11. Le tableau make-up reçoit 6 pins en 3 jours : assumé pour que la comparaison 19/11 ↔ 20/11 se fasse à tableau et à âge égaux |
> | 20/11 | **P32 publié à 21:06:09 GMT** et **P33 à 00:07:01 GMT** : les deux sont en ligne aux heures prévues, mais sur le tableau **`Skincare Routine for Beginners`** au lieu de `Makeup for Dry Skin Natural Base` (vérifié par les flux : ils apparaissent dans le flux skincare, absents du flux make-up) | à corriger : déplacer les deux pins vers le tableau make-up (1 modification chacun, quota 2 par 24 h). Conséquence sur le test : tant que ce n'est pas corrigé, P31 et P32/P33 ne sont plus sur le même tableau, donc le témoin « même tableau » du test visuel est cassé |
> | 20/11 | **P32 et P33 déplacés vers le tableau make-up** — vérifié à 15:22 GMT : les deux figurent dans le flux `makeup-for-dry-skin-natural-base` et ont disparu du flux skincare | écart réparé, aucun lien touché. Réserve à garder pour la lecture du 26/11 : P32 et P33 ont passé environ 15 h sur le mauvais tableau, donc leur distribution a démarré sur un thème skincare |
> | 20/11 | **P34 publié à 15:15:00 GMT = 16 h 15 en Algérie** au lieu de 14 h (2 h 15 de retard), sur le bon tableau | pas de doublon d'URL, pas de collision : P35 prévu à 20 h passe 3 h 45 après. L'espacement du trio devient 3 h 45 puis 6 h au lieu de 6 h et 6 h. Acceptable une fois, à ne pas laisser dériver |
>
> **21/11 — incident clics de test.** Farid a confirmé avoir ouvert ses propres liens Amazon,
> connecté à son compte, sans passer commande. Nombre exact inconnu ; l'écart 39/22 (17 clics)
> sert de borne haute. Conséquence : le scénario prudent (0,71 clic/j) devient la référence, le
> scénario optimiste est écarté. Règle rappelée : **plus jamais de clic sur ses propres liens**,
> même pour « vérifier ». Aucune commande personnelle → pas d'infraction à la règle d'achat, pas
> de message à envoyer à Amazon.

---

## 1. Pourquoi la répartition change

Données du relevé n°3 (14/10 → 13/11) :

| Tableau | Part des impressions | Clics sortants | Taux sortant | Pour 1 000 impr. |
|---|---|---|---|---|
| Body Care & Dry Skin | **73,3 %** | 1 | 0,05 % | 0,5 |
| Hot Air Brush | 10,2 % | 11 | 3,62 % | **36,2** |
| Skincare Routine | 10,8 % | 6 | 1,86 % | 18,6 |
| Makeup for Dry Skin | 5,7 % | 4 | 2,34 % | 23,4 |

Le body care occupe les trois quarts de la surface et produit **un** clic sortant sur vingt-deux.
Les intervalles de confiance ne se recoupent pas (body ≤ 0,26 % · cheveux ≥ 2,03 %) : ce n'est pas
un accident d'échantillon.

**Mais on ne supprime rien.** Les pins body déjà en ligne continuent de tourner seuls et
continuent de produire les impressions. On arrête simplement d'en **fabriquer**.

---

## 2. Nouvelle répartition hebdomadaire

| Tableau | Pins/semaine | Avant | Motif |
|---|---|---|---|
| Hot Air Brush | **3 à 4** | 2 | 3,62 %, meilleur volume de clics sortants |
| Skincare Routine | **2** | 1 (irrégulier) | 1,86 %, deux pages jamais pinnées |
| Makeup for Dry Skin | **1** | ~0 | **80 % de clic pin → sortant**, le meilleur du compte |
| Body Care & Dry Skin | **1** | 1 sur 3 | 0,05 % : entretien seulement |

**Total : 7 pins/semaine = 1 par jour**, jamais deux vers la même URL dans la même semaine.

### Le plafond réel des cheveux

Six destinations seulement, et une seule fois par semaine chacune :

| Page | Dernier pin |
|---|---|
| `/comparisons/best-hot-air-brush-2026/` | 16/11 (P26) |
| `/comparisons/one-step-brush-vs-powerful-dryer/` | 17/11 (P21) |
| `/guides/alternatives-to-viral-heated-brush/` | 12/11 (P20) |
| `/guides/hair-oil-vs-body-oil/` | 09/11 (P08) |
| `/product/revlon-one-step-dryer-volumizer/` | 15/11 (P25) |
| `/product/revlon-compact-hair-dryer-1875w/` | 13/11 (P23) |

C'est pourquoi 3-4/semaine est un plafond, pas un objectif. Pour aller au-delà il faudra
**de nouvelles pages cheveux**, pas de nouveaux pins.

---

## 3. Calendrier

Une ligne = un pin. La fiche détaillée (image, titre, description, alt, tag produit) s'écrit
**48 h avant** la date, jamais le jour même.

### Semaine 16 → 22/11

| Date | Tableau | Destination | Angle |
|---|---|---|---|
| 16/11 | cheveux | `comparisons/best-hot-air-brush-2026` | ✅ **P26 programmé 12 h** — cheveux épais |
| 17/11 | cheveux | `comparisons/one-step-brush-vs-powerful-dryer` | **P21** — cheveux longs |
| 18/11 | cheveux | `guides/hair-oil-vs-body-oil` | les deux huiles ne sont pas interchangeables |
| 19/11 | makeup | `comparisons/best-foundation-for-dry-skin` | **jamais pinnée** — la teinte qui ne marque pas les squames |
| 20/11 | skincare | `guides/how-to-choose-vitamin-c-serum` | **jamais pinnée** — le % et le flacon |
| 21/11 | cheveux | `product/revlon-one-step-dryer-volumizer` | à quoi servent les 3 chaleurs / 2 vitesses |
| 22/11 | corps | `product/raw-shea-butter-16oz` | **P39** — beurre solide, pas une huile : comment l'utiliser · ✅ **publié 17 h 38** (16:38:44 GMT) |
| 22/11 (2e pin) | corps | `product/neutrogena-body-oil-light-sesame` | **P40** — l'ingrédient n° 1 n'est pas le sésame · programmé 20 h |
| 22/11 (3e pin) | corps | `product/bio-oil-skincare-oil-4-2oz` | **P41** — deux fois par jour, trois mois · programmé 2 h (soit 23/11 à 2 h) |

### Semaine 23 → 29/11

| Date | Tableau | Destination | Angle |
|---|---|---|---|
| 23/11 | cheveux | `guides/alternatives-to-viral-heated-brush` | **P43** — 2 alternatives, et pour qui chacune · programmé 20 h |
| 23/11 (2e pin) | cheveux | `product/moroccanoil-treatment-original` | **P42** — une huile de soin, pas un flacon d'huile d'argan · ✅ publié 17 h 39 (16:39:32 GMT) |
| 23/11 (3e pin) | cheveux | `product/olaplex-no7-bonding-oil` | **P44** — 2 à 3 gouttes, et pourquoi les % de la marque sont à lire de près · ✅ **en ligne** (créé 24/11 00:08 UTC) |
| 24/11 | skincare | `product/ceramide-moisturizing-cream` | **P45** — céramides : ce que ça remplace, ce que ça ne remplace pas · ✅ publié 19 h 34 |
| 24/11 (2e pin) | makeup | `product/ilia-multi-stick-cheek-lip` | **P46** — crème, pas poudre : la texture pour peau sèche · ✅ publié 22 h 04 (21:04 GMT) |
| 24/11 (3e pin) | skincare | `guides/beginner-glow-routine` | **P47** — 4 étapes, 5 minutes · ✅ publié 25/11 à 1 h 03 (00:03 GMT) |
| 25/11 | cheveux | `product/olaplex-no7-bonding-oil` | **P44** — 2 à 3 gouttes · ✅ en ligne : https://www.pinterest.com/pin/1115133557773966758/ |
| 25/11 (2e pin) | cheveux | `product/oribe-swept-up-volume-powder` | **P48** — poudre de racines, sans séchoir · ✅ publié 17 h 43 (16:43:34 GMT) |
| 26/11 | corps | `guides/dry-body-oil-vs-body-lotion` | **P49** — d'où vient le mot « dry » · la page à 1 227 impressions · ✅ publié 26/11 à 18 h 20 (17:20 GMT) |
| 26/11 (2e pin) | makeup | `comparisons/best-foundation-for-dry-skin` | **P50** — un stick mat ne donne pas de glow · ✅ publié 26/11 à 23 h 03 (22:03 GMT) |
| 26/11 (3e pin) | skincare | `guides/how-to-choose-vitamin-c-serum` | **P51** — les 5 contrôles avant d'acheter · ✅ publié 27/11 à 2 h 06 (01:06 GMT) |
| 27/11 | cheveux | `product/revlon-one-step-dryer-volumizer` | **P52** — 1100 W est la vraie limite · ✅ publié 27/11 à 15 h 04 (14:04 GMT) |
| 27/11 (2e pin) | corps | `comparisons/shea-butter-vs-body-oil` | **P53** — reporté : image avec spatule refusée, puis générateur en quota (20 h et 2 h non publiés) |
| 28/11 | corps | `comparisons/shea-butter-vs-body-oil` | **P53** — les 3 cas où le karité est le mauvais choix · ✅ publié 28/11 à 13 h 38 (12:38 GMT) |
| 29/11 | corps | `guides/body-oil-before-or-after-lotion` | **P54** — lotion d'abord, huile ensuite · ✅ publié 29/11 à 2 h 02 (01:02 GMT) — programmé pour 20 h, sorti à 2 h |
| 28/11 | skincare | `product/micellar-makeup-remover-wipes` | **P55** — une lingette, le maquillage waterproof part · ✅ publié 28/11 à 17 h 01 (16:01 GMT) — programmé pour 2 h, sorti à 17 h |

### Semaine 30/11 → 06/12

| Date | Tableau | Destination | Angle |
|---|---|---|---|
| 30/11 | cheveux | `comparisons/one-step-brush-vs-powerful-dryer` | **P56** — garder un seul outil : brosse ou séchoir · ✅ publié 30/11 à 17 h 50 (16:50 GMT) |
| 30/11 (2e pin) | skincare | `product/medicube-pdrn-pink-collagen-toner-pads` | **P57** — « 99 % PDRN » n'est pas un dosage · ✅ publié 30/11 à 22 h 06 (21:06 GMT) |
| 01/12 | cheveux | `guides/hair-oil-vs-body-oil` | **P58** — une seule bouteille pour les cheveux et le corps ? · ✅ publié 01/12 à 17 h 22 (16:22 GMT) |
| 01/12 (2e pin) | makeup | `guides/lashes-fall-flat-by-noon` | **P59** — boucler d'abord, mascara ensuite · ✅ publié 01/12 à 22 h 04 (21:04 GMT) |
| 02/12 | corps | `comparisons/oil-body-wash-vs-body-wash` | **P60** — le test des 3 secondes sur la liste d'ingrédients · ✅ publié 02/12 à 17 h 27 (16:27 GMT) |
| 03/12 | makeup | `product/volume-length-mascara` | **P61** — volume lavable à l'eau, et la limite du transfert · ✅ publié 03/12 à 17 h 28 (16:28 GMT) |
| 04/12 | cheveux | `guides/alternatives-to-viral-heated-brush` | **P62** — 1100 W ne suffit pas sur cheveux très épais ou détrempés · ✅ publié 04/12 à 16 h 06 (15:06 GMT) |
| 05/12 | corps | `guides/fragrance-free-body-oil-sensitive-skin` | **P63** — sans parfum ≠ sans odeur : les trois labels · ✅ publié 05/12 à 18 h 02 (17:02 GMT) |
| 06/12 | skincare | `guides/beginner-glow-routine` | **P64** — sérum puis SPF : l'étape que les débutants sautent · ✅ publié 06/12 à 17 h 13 (16:13 GMT) |

### Semaine 07 → 13/12

| Date | Tableau | Destination | Angle |
|---|---|---|---|
| 07/12 | cheveux | `comparisons/best-hot-air-brush-2026` | **P65** — un passage, du volume : cheveux fins à normaux · ✅ publié 07/12 à 18 h 03 (17:03 GMT) |
| 08/12 | skincare | `product/truskin-vitamin-c-duo` | **P66** — sérum puis hydratant, vendus ensemble · ✅ publié 08/12 à 18 h 25 (17:25 GMT) |
| 09/12 | cheveux | `product/revlon-compact-hair-dryer-1875w` | **P67** — 1875 W qui tient dans un sac · ✅ publié 09/12 à 17 h 10 (16:10 GMT) |
| 10/12 | makeup | `product/age-rewind-eraser-concealer` | **P68** — un tube, trois gestes, teinte 110 · ✅ publié 10/12 à 18 h 34 (17:34 GMT) |
| 11/12 | cheveux | `comparisons/one-step-brush-vs-powerful-dryer` | **P69** — un passage ou six minutes : le temps réel par type de cheveux · ✅ publié 11/12 à 18 h 44 (17:44 GMT), tableau corrigé le 13/12 |
| 12/12 | makeup | `guides/party-makeup-dry-skin` | **P70** — crème d'abord, poudre en dernier : l'étape qui fait ressortir les squames à 21 h · ✅ publié 12/12 à 18 h 16 (17:16 GMT) |
| 13/12 | corps | `comparisons/shea-butter-vs-body-oil` | **P71** — ni l'huile ni le beurre n'ajoutent de l'eau : la séquence qui marche · ✅ publié 13/12 (pin 1115133557775489835) |
| 14/12 | makeup | `comparisons/concealer-vs-corrector-dry-skin` | **P72** — correcteur ou anticernes : l'ordre, et la texture qui ne marque pas à midi · ✅ publié 14/12 à 17 h 18 (16:18 GMT) |
| 15/12 | cheveux | `product/revlon-one-step-dryer-volumizer` | **P73** — sécher et lifter en un passage ; cheveux fins à normaux, pas au-delà · ✅ publié 15/12 (pin 1115133557775641482) |
| 16/12 | skincare | `guides/beginner-glow-routine` | **P74** — dix produits, zéro routine : quatre étapes suffisent · ✅ publié 16/12 à 17 h 21 (16:21 GMT) |
| 17/12 | corps | `comparisons/body-oil-vs-body-lotion` | **P75** — trois minutes, pas trente : le moment décide plus que le produit · ✅ publié 17/12 à 17 h 43 (16:43 GMT) |
| 18/12 | makeup | `comparisons/best-foundation-for-dry-skin` | **P76** — pourquoi le fond de teint fait plat sur peau sèche : le stick mat a besoin d'une crème dessous · à publier 18/12 |
| 19/12 | corps | `guides/body-glow-oil` | **P77** — le glow est une finition, pas un hydratant : deux pompes, peau déjà hydratée · ✅ publié 19/12 à 13 h 19 (12:19 GMT) |
| 20/12 | makeup | `guides/beginner-makeup-routine-5-steps` | **P78** — l'anticernes se met après la base, pas avant : l'ordre des cinq étapes · ✅ publié 20/12 à 17 h 40 (16:40 GMT), confirmé par le flux RSS du tableau makeup (description exacte) — titre/lien à vérifier avec le lien du pin |

### Semaine 21 → 27/12

| Date | Tableau | Destination | Angle |
|---|---|---|---|
| 21/12 | corps | `guides/essential-oils-for-body-care` | **P79** — 20 gouttes pour 50 ml, pas une de plus : la règle de dilution et cinq mélanges après-douche · ✅ publié 21/12 à 17 h 17 (16:17 GMT), confirmé par le flux RSS du tableau corps (description exacte, visuel conforme) — titre/lien/UTM/tag à vérifier avec le lien du pin |
| 22/12 | makeup | `guides/makeup-brush-set-how-many-brushes` | **P80** — ne jamais sécher une brosse debout : l'eau dans la virole, la colle se relâche, les poils tombent · ✅ publié 22/12 à 16 h 59 (15:59 GMT), confirmé par le flux RSS du tableau makeup (description exacte sans les hashtags, visuel conforme) — titre/lien/UTM à vérifier avec le lien du pin |
| 23/12 | skincare | `product/ceramide-moisturizing-cream` | **P81** - peau très sèche d'hiver : appliquer la crème sur peau humide ou superposer une deuxième couche — à publier (préparé le 23/12) - dernier pin P45 (24/11) |
| 24/12 | corps | `comparisons/oil-body-wash-vs-body-wash` | à préparer (proposé) — dernier pin P60 (02/12) |
| 25/12 | makeup | `guides/lashes-fall-flat-by-noon` | à préparer (proposé) — dernier pin P59 (01/12) |
| 26/12 | cheveux | `comparisons/best-hot-air-brush-2026` | à préparer (proposé) — dernier pin P65 (07/12) · **relevé n°5 le 26/12** |
| 27/12 | makeup | `guides/party-makeup-dry-skin` | à préparer (proposé) — dernier pin P70 (12/12), angle Nouvel An |

**Semaine 21 → 27/12 :** 3 makeup, 2 corps, 1 skincare, 1 cheveux. Aucune URL deux fois dans la semaine. Les destinations du 22 au 27 sont proposées selon l'ancienneté du dernier pin ; chaque fiche est écrite 48 h avant et le point est fait avec Farid.

**Rééquilibrage du 12/12 :** 3 makeup, 2 corps, 1 skincare, 1 cheveux par semaine. Le makeup est le
seul tableau qui convertit ; le corps garde sa place pour le reach. Aucune page ne reçoit deux pins
dans la même semaine.


**10/12 = relevé n°4.** Ce jour-là, publier quand même : le relevé se fait dans la journée.

---

## 4. Règles de production

1. **Visuel neuf à chaque pin.** Aucune réutilisation d'une image déjà publiée.
2. **Alternance des thèmes** : `creme` / `dark` d'un pin à l'autre, pour continuer à comparer
   (`scripts/make_pins_editorial.py`).
3. **Aucune impression à zéro.** Les 20, 21 et 22/10 sont les seuls jours à 0 impression du mois,
   et ils suivent un arrêt de publication. Un jour sans pin = un jour perdu.
4. **Vérifier le tableau avant de cliquer sur Publier.** Une erreur = une modification sur les
   deux autorisées en 24 h.
5. **Tag produit** : toujours l'appareil **visible sur l'image**, jamais le produit dont parle la
   page s'il n'est pas sur le visuel.
6. **Pas de « Review », pas de « Test »** dans le titre, la description ou l'image.

---

## 4 bis. Vérifier un pin publié (méthode fiable depuis le 14/12)

Le flux RSS d'un tableau est **incomplet et en retard** : P71 (13/12) n'y est jamais apparu alors qu'il était
en ligne. Ne jamais conclure « pin absent » depuis un flux.

La méthode qui marche : ouvrir la page du pin et lire ce qu'elle contient.

```powershell
# remplacer l'ID par celui du pin
$id = "1115133557775489835"
$h = (Invoke-WebRequest "https://www.pinterest.com/pin/$id/" -UseBasicParsing).Content
$h -match 'guide-beaute\.pages\.dev/comparisons/shea-butter-vs-body-oil'   # lien
$h -match 'body-care-dry-skin'                                            # tableau
[regex]::Match($h,'utm_campaign=P\d+').Value                              # campagne
```

Le titre se lit avec `https://www.pinterest.com/oembed.json?url=…/pin/<id>/`. Si Farid n'a pas l'ID,
il l'obtient par ··· → **Copier le lien** ; l'ID est le nombre de 19 chiffres dans l'URL.


---

## 5. Ce que ce plan ne fait pas

| Tentation | Pourquoi on s'en abstient |
|---|---|
| Corriger les UTM des 13 anciens pins | il faudrait changer l'URL → interdit |
| Rééditer les 6 pins dont l'image dit « Review » | le mot est **incrusté dans l'image** : seul un nouveau pin le retire. 324 impressions au total, mauvais rapport effort/gain |
| Republier vers `/guides/dry-body-oil-vs-body-lotion/` | 1 054 impressions sur ce seul pin : un second pin le concurrence |
| Viser 100 clics Amazon/mois en décembre | demanderait ~10 000 impressions/mois (×3,4) |

---

## 6. Suivi

- Relevé mensuel le **10/12** (`docs/suivi-trafic-mensuel.md`, relevé n°4).
- **Nouveau :** relever à la main les clics sortants des 10 premiers pins (Pinterest → vue par pin).
  L'export ne les donne pas, et sans ça on ne saura jamais si ce sont les guides ou les
  comparaisons qui convertissent.


---

## Tableau `Hair Oil` — créé le 23/11/2026

Cinquième tableau, décidé le 23/11 : les huiles cheveux étaient rangées dans
`Hot Air Brush and Hair Styling Ideas` (un tableau d'outils). Les huiles font une grande partie
des clics sortants du compte, leur place est dans un tableau qui porte la requête exacte.

- **Nom :** `Hair Oil` (rien de plus : c'est la requête tapée telle quelle).
- **Description :** non posée — le champ n'a pas été trouvé dans l'interface le 23/11.
  À retenter plus tard ; le nom du tableau suffit en attendant.
  Texte prévu : `Hair oils explained: argan oil, bonding oils and finishing oils — what they really contain, how many drops to use, and which hair type each one is marketed for. Honest notes, no miracle claims.`
- **Plafond :** cinq tableaux maximum. Pas de sixième avant que `Hair Oil` tourne.

Pins à y déplacer, un par jour, **sans toucher au titre, à la description, au lien ni à l'image** :

**⏸ Migration suspendue le 23/11/2026** — le chemin vers les tableaux n'a pas été trouvé dans
l'interface (menu Business, pas d'entrée « profil »). Aucune urgence : les pins restent où ils
sont, ils ne perdent rien. À reprendre un autre jour, calmement, ou jamais.

1. P38 OGX Argan Oil (21/11)
2. pin « huile capillaire vs huile corporelle » (17/11)
3. P42 Moroccanoil (23/11)
4. P44 Olaplex No.7 (24/11)

`Hot Air Brush and Hair Styling Ideas` garde les outils et les gestes (brosse chauffante, séchoir).
Jamais un même pin dans deux tableaux.

---

## Règle du 21/11/2026 — tag produit : OUI, via le filtre Amazon

**Correction le même jour.** La première version de cette règle disait « zéro tag produit ». C'était
faux : le tag produit est disponible sur ce compte, et depuis l'intégration Amazon Storefront,
Pinterest **applique automatiquement le lien d'affiliation du créateur** aux produits taggés,
avec sa propre mention d'affiliation. Un tag bien posé rapporte donc, en plus du lien vers le site.

Règles définitives :

1. Taguer **uniquement** par le filtre Amazon du créateur de pins, après avoir relié le compte
   Amazon Associates / Storefront dans les réglages Pinterest.
2. **Jamais** en collant une URL Amazon à la main dans le champ produit.
3. Vérifier une fois pour toutes que le tag porte bien `eclatia20-20`. Si un autre identifiant
   apparaît, on ne tague pas.
4. Un seul tag par pin, et seulement un produit réellement montré ou explicitement recommandé.
5. Le tag est un **chemin de vente en plus** du lien vers le site — il ne le remplace pas.

Ce qui reste inutile et coûte du temps : coller un lien `amz.to` dans Pinterest, ou taguer un
produit que le pin ne montre pas.

---

## Leçon de l'export du 25/11/2026 (21/10 → 20/11)

Détail complet : `docs/analytics-2026-11-25.md`. Les trois chiffres à retenir :

- **3 926 impressions · 40 pin clicks · 5 clics sortants** sur 31 jours.
- **72 % du reach vient du tableau corps**, et **48 % du compte tient sur deux pins** de comparaison
  « huile vs lotion ».
- Le tableau cheveux fait **464 impressions et 0 clic sortant** : ce n'est pas le moteur de trafic
  sur cette période, contrairement à ce qu'on croyait.

Conséquence sur le calendrier : une page de comparaison corps par semaine, deux pins cheveux par
semaine. Les cheveux restent la priorité **commission** (Luxury Beauty 10 %), pas la priorité reach.

---

## Règle du 26/11/2026 — une photo, un seul pin

Farid a repéré que le visuel de P50 était déjà celui de P47 (même série Pexels, cadrage voisin).
Interdit désormais : **deux pins ne peuvent pas utiliser la même photo, ni deux photos de la même
série**. Avant de construire un visuel, vérifier dans `docs/contenus-a-valider/visuels/sources/`
qu'aucun `pex-<id>.jpg` identique n'existe, et que l'ID Pexels n'est pas déjà utilisé.
Deux pins qui montrent la même image se lisent comme du remplissage, et Pinterest rapproche les pins
semblables — donc on se pénalise deux fois.

---

## Règle du 26/11/2026 — visuels : génération autorisée (demande de Farid)

La règle « Pexels uniquement, jamais de génération IA » est **levée sur demande de Farid** le 26/11.
Les visuels de pin peuvent désormais être **générés**, avec les mêmes exigences qu'avant :

- anatomie correcte, **mains crédibles** (compter les doigts avant de valider) ;
- **aucun logo, aucun texte, aucune marque** dans l'image ;
- peau avec une vraie texture (pores, ridules), pas de peau plastique ;
- le bandeau crème et le titre restent composés par ffmpeg, jamais par le modèle d'image —
  les polices et l'orthographe doivent rester exactes.

Si une image générée a des doigts faux, un visage déformé ou une texture de plastique, elle est
**refaite**, pas retouchée. Une image générée ne remplace pas une photo Pexels quand la photo existe
et convient : la génération sert quand on ne trouve pas la bonne image.

**Outil :** le générateur intégré a renvoyé « Invalid credential » le 26/11 et Pollinations a été retiré
le 27/11. On génère avec **FLUX.1-schnell via Hugging Face**, en appelant l'API du Space avec le jeton
`~/.config/opencode/secrets/hf-token` (sans jeton, l'API répond « event: error »).

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "D:\work-tmp\pins\gen.ps1" `
  -Prompt "<description en anglais>" -Out "D:\work-tmp\pins\genNN.jpg" -Seed 1234
```
Le script télécharge le `.webp` et le convertit en `.jpg`. Les sources sont archivées dans
`visuels/sources/gen-pXX.jpg`.

**Contrôles avant d'accepter une image générée :** forme du produit identique au listing (ronde vs
plate), aucun texte ni logo sur l'objet, doigts comptables, peau texturée. Un défaut = on refait.

---

## Banque de références — `visuels/banque/`

Les pins repérés pour plus tard sont classés **par catégorie de tableau**, pas par date :

```
docs/contenus-a-valider/visuels/banque/
  makeup/    4 références (teinte 110, swatches sur pierre)
  skincare/  1 référence (pipette vitamine C)
  cheveux/   vide
  corps/     vide
```

Le fichier `banque/README.md` dit, pour chaque image, **ce qui marche et ce qui est interdit de
copier** (avant/après, « unretouched », étiquettes lisibles, promesses de résultat). Une référence sert
de structure, jamais d'image à republier.

---

## Pistes écartées pour l'instant

Voir `docs/pistes-en-reserve.md` : la catégorie **Highlighters** (en hausse de 56 % sur les clics
sortants) est notée mais **reportée** — décision de Farid le 25/11. Condition d'ouverture écrite
dans le fichier (une page à 200 visites/mois, ou le jugement du 10/12).
