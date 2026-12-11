/* Catalogue de départ : nom, emoji, rayon. Les habitudes de la famille passent ensuite devant. */
var RAYONS=[
 ['jambon','Jambon & charcuterie','🍖','#FF6B8B'],
 ['legumes','Légumes','🥦','#2BD96B'],
 ['fruits','Fruits','🍎','#FF5A4E'],
 ['poissons','Poissons','🐟','#3DC8FF'],
 ['viandes','Viandes','🥩','#FF3D7F'],
 ['laitiers','Produits laitiers','🧀','#FFD43B'],
 ['laits','Laits','🥛','#F4F2FF'],
 ['eaux','Eaux','💧','#4DA3FF'],
 ['conserves','Conserves','🥫','#FF8A3D'],
 ['gouters','Goûters','🍪','#B86BFF'],
 ['pates','Pâtes / riz','🍝','#FFB020'],
 ['epicerie','Épicerie & épices','🧂','#E0A96D'],
 ['boulangerie','Boulangerie','🥖','#D9A441'],
 ['surgeles','Surgelés','🧊','#7FE7FF'],
 ['boissons','Boissons','🧃','#00C2B8'],
 ['hygiene','Hygiène','🧴','#7C8CFF'],
 ['menager','Produits ménagers','🧽','#4DFFD2'],
 ['divers','Divers','🛒','#A8A3C7']
];
var CAT_RAW={
jambon:'🍖 jambon;🍖 jambon cru;🍖 jambon blanc;🍗 blanc de poulet tranché;🦃 blanc de dinde;🍕 chorizo;🍖 saucisson;🍖 pâté;🥓 lardons;🥓 bacon;🌭 knacks;🍖 rillettes;🍖 rosette',
legumes:'🍅 tomates;🍅 tomates cerises;🥒 concombre;🥕 carottes;🥔 pommes de terre;🧅 oignons;🧅 oignons rouges;🧄 ail;🧅 échalotes;🥬 salade;🥬 laitue;🥬 mâche;🥬 roquette;🥬 épinards;🥦 brocoli;🥦 chou-fleur;🥬 chou;🥒 courgettes;🍆 aubergines;🫑 poivrons;🌶️ piment;🍄 champignons;🥑 avocats;🌽 maïs;🫛 haricots verts;🥕 navets;🥬 poireaux;🥬 céleri;🍠 patates douces;🎃 potiron;🎃 butternut;🥬 endives;🥕 radis;🥕 betteraves;🌿 persil;🌿 coriandre;🌿 basilic;🌿 ciboulette;🌿 menthe;🫚 gingembre;🥗 salade en sachet;🥬 fenouil;🌱 asperges',
fruits:'🍎 pommes;🍐 poires;🍌 bananes;🍊 oranges;🍊 clémentines;🍊 mandarines;🍋 citrons;🍋‍🟩 citrons verts;🍇 raisin;🍓 fraises;🫐 myrtilles;🍒 cerises;🍑 pêches;🍑 nectarines;🍑 abricots;🍍 ananas;🥭 mangue;🥝 kiwis;🍉 pastèque;🍈 melon;🥥 noix de coco;🍏 pommes vertes;🍓 framboises;🍑 prunes;🍊 pamplemousse',
poissons:'🐟 saumon;🐟 cabillaud;🐟 thon frais;🐟 poisson;🐟 colin;🐟 truite;🦐 crevettes;🦪 moules;🍣 saumon fumé;🦀 surimi',
viandes:'🍗 poulet;🍗 blancs de poulet;🍗 cuisses de poulet;🥩 steak haché;🥩 bœuf;🥩 entrecôte;🥩 rôti de bœuf;🥩 bœuf haché;🥩 viande hachée;🌭 saucisses;🌭 merguez;🍖 côtes de porc;🍖 rôti de porc;🍖 filet mignon;🍖 agneau;🦃 dinde;🦃 escalopes de dinde;🍖 veau;🍖 cordon bleu',
laitiers:'🥚 œufs;🧈 beurre;🧀 fromage;🧀 emmental râpé;🧀 gruyère;🧀 comté;🧀 mozzarella;🧀 parmesan;🧀 feta;🧀 chèvre;🧀 camembert;🧀 raclette;🧀 munster;🧀 fromage frais;🥛 yaourts;🥛 yaourts nature;🥛 yaourts aux fruits;🥛 skyr;🥛 fromage blanc;🍮 crème dessert;🥛 crème fraîche;🥛 crème liquide;🍮 petits suisses;🥟 pâte feuilletée;🥟 pâte brisée;🍕 pâte à pizza',
laits:'🥛 lait;🥛 lait demi-écrémé;🥛 lait entier;🥛 lait d\'amande;🥛 lait d\'avoine;🥛 lait chocolaté;🥛 lait de soja',
eaux:'💧 eau;💧 eau gazeuse;💧 eau plate;💧 pack d\'eau;💧 petites bouteilles d\'eau',
conserves:'🥫 sauce tomate;🥫 concentré de tomate;🥫 tomates pelées;🥫 thon en boîte;🐟 sardines;🥫 maïs en boîte;🥫 soupe;🥫 cornichons;🫒 olives;🥫 lait de coco;🫘 pois chiches;🫘 haricots rouges;🥫 petits pois carottes;🥫 raviolis en boîte;🥫 champignons en boîte',
gouters:'🍪 biscuits;🍪 gâteaux;🍫 chocolat;🍫 chocolat noir;🍫 chocolat au lait;🍫 Nutella;🍯 confiture;🍯 miel;🥣 céréales;🥣 muesli;🥣 flocons d\'avoine;🍬 bonbons;🍰 madeleines;🍪 cookies;🍫 barres chocolatées;🧇 gaufres;🥞 crêpes;🍫 pâte à tartiner;🍪 pain d\'épices;🍎 compotes en gourde;🍎 gourdes compote;🍎 compote;🍰 brownies;🥜 beurre de cacahuète;⚡ barres de céréales;⚡ barres énergétiques;💪 barres protéinées;🥜 fruits secs;🥜 amandes;🍇 raisins secs;🍬 pâtes de fruits',
pates:'🍝 pâtes;🍝 spaghetti;🍝 coquillettes;🍝 penne;🍝 tagliatelles;🍝 lasagnes;🍚 riz;🍚 riz basmati;🍚 riz rond;🌾 semoule;🌾 quinoa;🫘 lentilles;🍜 nouilles;🥣 purée en flocons;🥟 gnocchis',
epicerie:'🫒 huile d\'olive;🌻 huile de tournesol;🍶 vinaigre;🍶 vinaigre balsamique;🧂 sel;🧂 poivre;🌿 herbes de Provence;🌶️ paprika;🟡 curry;🟤 cumin;🟡 curcuma;🟤 cannelle;🌰 muscade;🍃 laurier;🌿 thym;🧄 ail en poudre;🍲 bouillon cube;🟡 moutarde;🥫 mayonnaise;🍅 ketchup;🍶 sauce soja;🍶 pesto;🍿 chips;🥜 cacahuètes;🍿 pop-corn;🌾 farine;🌾 chapelure;🌾 fécule de maïs;🌮 kit fajitas;🍬 sucre;🍬 sucre glace;🍬 sucre vanillé;🧁 levure chimique;🍫 chocolat pâtissier;🍫 cacao en poudre;🍪 biscuits apéro',
boulangerie:'🥖 baguette;🍞 pain;🍞 pain de mie;🍞 pain complet;🥐 croissants;🥐 pains au chocolat;🫓 tortillas;🫓 wraps;🍔 pains burger;🌭 pains hot-dog;🥨 bretzels;🍞 brioche;🍞 biscottes',
surgeles:'🧊 glaçons;🍦 glaces;🍕 pizza surgelée;🍟 frites;🥦 légumes surgelés;🐟 poisson pané;🍗 nuggets;🫛 petits pois;🍤 crevettes surgelées;🥧 tarte surgelée;🍓 fruits rouges surgelés;🥬 épinards surgelés',
boissons:'🧃 jus d\'orange;🧃 jus de pomme;🧃 jus de fruits;🥤 sirop;🥤 coca;🥤 limonade;🥤 Ice Tea;☕ café;☕ capsules café;🍵 thé;🍵 tisane;🍫 chocolat en poudre;🍷 vin rouge;🍷 vin blanc;🍾 champagne;🍺 bière;🥂 crémant;⚡ boisson d\'effort;💧 électrolytes;🥛 boisson de récupération;💪 protéines en poudre',
hygiene:'🧻 papier toilette;🧴 gel douche;🧴 shampoing;🧴 après-shampoing;🪥 dentifrice;🪥 brosses à dents;🧼 savon;🧴 déodorant;🧴 crème hydratante;🧴 crème solaire;🪒 rasoirs;🩹 pansements;🧻 mouchoirs;🧻 cotons;🧴 démaquillant;🌸 serviettes hygiéniques;🧴 gel hydroalcoolique;🦷 fil dentaire;🧴 lingettes',
menager:'🧽 éponges;🧴 liquide vaisselle;🧴 tablettes lave-vaisselle;🧂 sel lave-vaisselle;✨ liquide de rinçage;🧺 lessive;🧺 adoucissant;🧴 nettoyant multi-usage;🧴 javel;🧴 vinaigre ménager;🪟 nettoyant vitres;🚽 gel WC;🗑️ sacs poubelle;🧻 essuie-tout;🧻 papier aluminium;🧻 film étirable;🧻 papier cuisson;🧤 gants ménage;🧹 lingettes sol;🔋 piles;💡 ampoules;🛍️ sacs congélation'
};
var CAT=[];
(function(){for(var r in CAT_RAW){CAT_RAW[r].split(';').forEach(function(s){var i=s.indexOf(' ');CAT.push({e:s.slice(0,i),n:s.slice(i+1),r:r})})}})();
var EMOJIS='🍎🍐🍌🍊🍋🍇🍓🫐🍒🍑🍍🥭🥝🍉🍅🥒🥕🥔🧅🧄🥬🥦🍆🫑🌶️🍄🥑🌽🌿🥖🍞🥐🥩🍗🥓🌭🐟🦐🍖🥚🥛🧀🧈🍝🍚🫘🥫🫒🧂🍯🍫🍪🍬🥣🧊🍦🍕🍟💧🧃🥤☕🍵🍷🍺⚡💪🥜🧻🧴🪥🧼🩹🧽🧺🗑️🔋💡🎂🎁🐶🐱👶🛒'.match(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic})*/gu);
