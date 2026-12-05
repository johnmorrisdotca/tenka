# Tenka's words, in English and French

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}`, `{name}` and the other braces are filled in when
shown. ␠ marks a space at the start or end of a string.

| Name | English | French |
| --- | --- | --- |
| `embedError` | The table could not be shown. Check its settings. | La table n'a pas pu être affichée. Vérifiez ses réglages. |
| `you` | You | Vous |
| `player` | Player {n} | Joueur {n} |
| `mapLabel` | Map of the world | Carte du monde |
| `mapKeys` | Arrow keys move between territories; Enter or Space taps one. | Les touches fléchées permettent de passer d'un territoire à l'autre; Entrée ou la barre d'espace en sélectionne un. |
| `landSay` | {land}, {owner}, armies {n} | {land}, {owner}, armées : {n} |
| `neutral` | Neutral | Neutre |
| `lookAt` | Look at | Voir |
| `world` | World | Monde |
| `europe` | Europe | Europe |
| `armiesLabel` | Armies | Armées |
| `newGame` | New game | Nouvelle partie |
| `trade` | Trade cards | Échanger des cartes |
| `tradeMust` | Trade cards (you must) | Échanger des cartes (obligatoire) |
| `allOn` | All {n} on {land} | Toutes les {n} sur {land} |
| `attackWithOne` | Attack with 1 die | Attaquer avec 1 dé |
| `attackWith` | Attack with {n} dice | Attaquer avec {n} dés |
| `blitz` | Blitz | Attaque éclair |
| `stopAttacking` | Stop attacking | Arrêter d'attaquer |
| `moveIn` | Move {n} in | Avancer {n} |
| `moveTo` | Move {n} to {land} | Déplacer {n} vers {land} |
| `endTurn` | End turn | Terminer le tour |
| `wins` | {name} takes the world. | Le monde est conquis : {name}. |
| `tie` | A tie between {names}. | Égalité : {names}. |
| `and` | ␠and␠ | ␠et␠ |
| `listComma` | ,␠ | ,␠ |
| `sentenceGap` | ␠ | ␠ |
| `round` | Round {n} of {of}. | Tour {n} sur {of}. |
| `thinking` | {name} is playing… | À jouer : {name}… |
| `setUpSay` | {name}: place an army on one of your territories ({n} left). | {name} : placez une armée sur un de vos territoires (encore {n}). |
| `mustTradeSay` | {name}: five cards or more, so trade a set first. | {name} : cinq cartes ou plus, échangez d'abord une série. |
| `placeOne` | {name}: place 1 army on your territories. | {name} : placez 1 armée sur vos territoires. |
| `placeSay` | {name}: place {n} armies on your territories. | {name} : placez {n} armées sur vos territoires. |
| `attackFrom` | {name}: tap a territory of yours with two armies or more to attack from, or stop attacking. | {name} : touchez un de vos territoires qui a au moins deux armées pour attaquer, ou arrêtez d'attaquer. |
| `attackTo` | {name}: attacking from {land}. Tap a neighbour to attack. | {name} : attaque depuis {land}. Touchez un territoire voisin pour l'attaquer. |
| `attackReady` | {name}: {from} attacks {to}. | {name} : attaque {to} depuis {from}. |
| `occupySay` | {name}: {land} is taken. How many move in? | {name} : {land}, territoire conquis. Combien d'armées y avancent? |
| `fortifyFrom` | {name}: move armies once between two of your joined territories, or end your turn. | {name} : déplacez des armées une seule fois entre deux de vos territoires reliés, ou terminez votre tour. |
| `fortifyTo` | {name}: moving from {land}. Tap where to. | {name} : déplacement depuis {land}. Touchez la destination. |
| `fortifyReady` | {name}: from {from} to {to}. | {name} : depuis {from} vers {to}. |
| `against` | against | contre |
| `rollThrows` | , {n} throws | , {n} lancers |
| `rollLost` | : attacker lost {a}, defender lost {d} |  : pertes de l'attaquant {a}, du défenseur {d} |
| `rollTook` | , taken | , territoire conquis |
| `dieAttack` | Attacker's die: {n} | Dé de l'attaquant : {n} |
| `dieDefend` | Defender's die: {n} | Dé du défenseur : {n} |
| `counts` | {lands}, {armies}, {cards} | {lands}, {armies}, {cards} |
| `countLands` | {n} lands | Territoires : {n} |
| `countLandsOne` | {n} land | Territoires : {n} |
| `countArmies` | {n} armies | Armées : {n} |
| `countArmiesOne` | {n} army | Armées : {n} |
| `countCards` | {n} cards | Cartes : {n} |
| `countCardsOne` | {n} card | Cartes : {n} |
| `noCards` | No cards in hand ({name}). | Aucune carte en main ({name}). |
| `cardsInHand` | Cards in hand ({name}) | Cartes en main ({name}) |
| `wild` | Wild | Joker |
| `kindLand` | Land | Terre |
| `kindSea` | Sea | Mer |
| `kindAir` | Air | Air |
| `card` | {kind}: {land} | {kind} : {land} |
| `deckLeft` | Deck: {n} | Pioche : {n} |
| `record` | Record of the game | Déroulement de la partie |
| `recordEmpty` | No moves yet. | Aucun coup pour l'instant. |
| `saveJson` | Save as JSON | Enregistrer en JSON |
| `saveText` | Save as text | Enregistrer en texte |
| `saveCsv` | Save as CSV | Enregistrer en CSV |
| `load` | Load a game | Ouvrir une partie |
| `loaded` | Game loaded: {n} moves. | Partie ouverte : {n} coups. |
| `loadedOne` | Game loaded: {n} move. | Partie ouverte : {n} coup. |
| `loadBad` | That file is not a game of Tenka these rules can replay. | Ce fichier n'est pas une partie de Tenka que ces règles peuvent rejouer. |
| `logTitle` | Tenka: {players}; {rounds} rounds; seed {seed} | Tenka : {players}; tours : {rounds}; graine : {seed} |
| `logRound` | Round {n} | Tour {n} |
| `logPlace` | {name} places {n} on {land}. | {name} : {n} sur {land}. |
| `logTrade` | {name} trades three cards for {n} armies. | {name} : trois cartes échangées contre {n} armées. |
| `logTradeBonus` | Two more on {land}. | Deux de plus sur {land}. |
| `logAttack` | {name}: {from} attacks {to}, [{a}] against [{d}]: attacker lost {al}, defender lost {dl}. | {name} : attaque {to} depuis {from}, [{a}] contre [{d}] : pertes de l'attaquant {al}, du défenseur {dl}. |
| `logBlitz` | {name}: {from} attacks {to} until it is decided, {n} throws: attacker lost {al}, defender lost {dl}. | {name} : attaque {to} depuis {from} jusqu'à l'issue, {n} lancers : pertes de l'attaquant {al}, du défenseur {dl}. |
| `logTook` | {land} is taken. | {land}, territoire conquis. |
| `logOut` | {name} is out. | Élimination : {name}. |
| `logOccupy` | {name} moves {n} in. | {name} : avance {n}. |
| `logEndAttack` | {name} stops attacking. | {name} : fin des attaques. |
| `logFortify` | {name} moves {n} from {from} to {to}. | {name} : {n} depuis {from} vers {to}. |
| `logEndTurn` | {name} ends the turn. | {name} : fin du tour. |
| `logCard` | {name} draws a card. | {name} : une carte piochée. |
| `logCounted` | The game is counted after round {n}. Winner: {names}. | Décompte de la partie après le tour {n}. Victoire : {names}. |
| `cNorthAmerica` | North America | Amérique du Nord |
| `cSouthAmerica` | South America | Amérique du Sud |
| `cEurope` | Europe | Europe |
| `cAfrica` | Africa | Afrique |
| `cAsia` | Asia | Asie |
| `cAustralia` | Australia | Australie |
| `tAlaska` | Alaska | Alaska |
| `tNorthwestTerritory` | Northwest Territory | Territoire du Nord-Ouest |
| `tGreenland` | Greenland | Groenland |
| `tAlberta` | Alberta | Alberta |
| `tOntario` | Ontario | Ontario |
| `tQuebec` | Quebec | Québec |
| `tWesternUnitedStates` | Western United States | Ouest des États-Unis |
| `tEasternUnitedStates` | Eastern United States | Est des États-Unis |
| `tCentralAmerica` | Central America | Amérique centrale |
| `tVenezuela` | Venezuela | Venezuela |
| `tPeru` | Peru | Pérou |
| `tBrazil` | Brazil | Brésil |
| `tArgentina` | Argentina | Argentine |
| `tIceland` | Iceland | Islande |
| `tScandinavia` | Scandinavia | Scandinavie |
| `tGreatBritain` | Great Britain | Grande-Bretagne |
| `tNorthernEurope` | Northern Europe | Europe du Nord |
| `tWesternEurope` | Western Europe | Europe de l'Ouest |
| `tSouthernEurope` | Southern Europe | Europe du Sud |
| `tUkraine` | Ukraine | Ukraine |
| `tNorthAfrica` | North Africa | Afrique du Nord |
| `tEgypt` | Egypt | Égypte |
| `tEastAfrica` | East Africa | Afrique de l'Est |
| `tCongo` | Congo | Congo |
| `tSouthAfrica` | South Africa | Afrique du Sud |
| `tMadagascar` | Madagascar | Madagascar |
| `tUral` | Ural | Oural |
| `tSiberia` | Siberia | Sibérie |
| `tYakutsk` | Yakutsk | Iakoutsk |
| `tKamchatka` | Kamchatka | Kamtchatka |
| `tIrkutsk` | Irkutsk | Irkoutsk |
| `tMongolia` | Mongolia | Mongolie |
| `tJapan` | Japan | Japon |
| `tAfghanistan` | Afghanistan | Afghanistan |
| `tChina` | China | Chine |
| `tMiddleEast` | Middle East | Moyen-Orient |
| `tIndia` | India | Inde |
| `tSiam` | Siam | Siam |
| `tIndonesia` | Indonesia | Indonésie |
| `tNewGuinea` | New Guinea | Nouvelle-Guinée |
| `tWesternAustralia` | Western Australia | Australie de l'Ouest |
| `tEasternAustralia` | Eastern Australia | Australie de l'Est |
| `tWesternRussia` | Western Russia | Russie de l'Ouest |
| `cBritishIsles` | Britain and Ireland | Grande-Bretagne et Irlande |
| `cScandinavia` | The Nordic Countries | Pays nordiques |
| `cIberia` | Iberia | Péninsule ibérique |
| `cMaghreb` | The Maghreb | Maghreb |
| `cFrance` | France | France |
| `cGermany` | Germany and the Low Countries | Allemagne et Pays-Bas |
| `cCentralEurope` | Central Europe | Europe centrale |
| `cItaly` | Italy | Italie |
| `cBalkans` | The Balkans and Turkey | Balkans et Turquie |
| `cBaltic` | Poland and the Baltic | Pologne et pays baltes |
| `cEasternEurope` | Eastern Europe | Europe de l'Est |
| `tScotland` | Scotland | Écosse |
| `tEngland` | England | Angleterre |
| `tWales` | Wales | Pays de Galles |
| `tIreland` | Ireland | Irlande |
| `tNorway` | Norway | Norvège |
| `tSweden` | Sweden | Suède |
| `tFinland` | Finland | Finlande |
| `tDenmark` | Denmark | Danemark |
| `tPortugal` | Portugal | Portugal |
| `tLeonCastile` | León-Castile | León-Castille |
| `tNavarre` | Navarre | Navarre |
| `tBarcelona` | Barcelona | Barcelone |
| `tValencia` | Valencia | Valence |
| `tGranada` | Granada | Grenade |
| `tMorocco` | Morocco | Maroc |
| `tAlgeria` | Algeria | Algérie |
| `tTunisia` | Tunisia | Tunisie |
| `tNormandy` | Normandy | Normandie |
| `tBrittany` | Brittany | Bretagne |
| `tFrance` | France | France |
| `tBurgundy` | Burgundy | Bourgogne |
| `tFriesland` | Friesland | Frise |
| `tSaxony` | Saxony | Saxe |
| `tLorraine` | Lorraine | Lorraine |
| `tFranconia` | Franconia | Franconie |
| `tSwabia` | Swabia | Souabe |
| `tBavaria` | Bavaria | Bavière |
| `tBohemia` | Bohemia | Bohême |
| `tHighlands` | Highlands | Hautes-Terres |
| `tHungary` | Hungary | Hongrie |
| `tLombardy` | Lombardy | Lombardie |
| `tRome` | Rome | Rome |
| `tKingdomOfSicily` | Kingdom of Sicily | Royaume de Sicile |
| `tSardinia` | Sardinia | Sardaigne |
| `tVenice` | Venice | Venise |
| `tSerbia` | Serbia | Serbie |
| `tGreece` | Greece | Grèce |
| `tBulgaria` | Bulgaria | Bulgarie |
| `tTurkey` | Turkey | Turquie |
| `tPomerania` | Pomerania | Poméranie |
| `tPrussia` | Prussia | Prusse |
| `tPoland` | Poland | Pologne |
| `tLithuania` | Lithuania | Lituanie |
| `tEstonia` | Estonia | Estonie |
| `tNovgorod` | Republic of Novgorod | République de Novgorod |
| `tSmolensk` | Smolensk | Smolensk |
| `tPolotsk` | Polotsk | Polotsk |
| `tRusland` | Rusland | Rus' |
| `tGalicia` | Galicia | Galicie |
