"use strict";
// Catalogue MIND : vidéos éducatives YouTube en français, triées et rangées par univers.
// Une ligne par vidéo, champs séparés par des tabulations :
// (j = vidéo visible dans MIND Junior, calculé d'après la chaîne, le thème et la liste adultVideos : voir plus bas)
// identifiant YouTube, univers (0 Histoire, 1 Philosophie, 2 Science, 3 Mystères, 4 Développement personnel, 5 Sciences de pointe, 6 Sujets qui marquent, 7 Psychologie), durée (s), vues,
// âge approximatif en jours (vide si inconnu), passages sponsorisés début-fin (SponsorBlock), chaîne, titre.
// Pour ajouter une vidéo : copier une ligne et la modifier. Les passages sponsorisés sont aussi mis à jour pendant la lecture.
window.CATALOGUE = (() => {
  const channels = ["Nota Bene", "C'est une autre histoire", "L'Histoire nous le dira", "Histony", "Confessions d'Histoire",
    "Monsieur Phi", "Le Précepteur", "Le Précepteur à l'essentiel", "Cyrus North", "Philoxime",
    "Hygiène Mentale", "La Tronche en Biais", "Politikon", "ScienceEtonnante", "e-penser",
    "DirtyBiology", "Le Réveilleur", "Micmaths", "Balade Mentale", "Scilabus",
    "Passe-Science", "AstronoGeek", "C'est pas sorcier", "Dr Nozman", "Jamy - Epicurieux",
    "Le dessous des images - ARTE", "Antoine vs Science", "Doc Seven", "Le Monde de Jamy", "Lumni",
    "1 jour, 1 question", "Maître Lucas", "BayaM", "Steve Masson - Cerveau et apprentissage", "Philax",
    "Philax et Ethan", "Ewan Franck", "Bigslaay", "L’ANTIHÉROS", "S'enrichir",
    "Chemin de Sagesse", "ASTRE", "FabienOlicard", "Fabien Olicard La deuxième chaîne", "Inoxtag",
    "Tibo InShape RAW", "David Laroche FR", "Maryam Gadery", "Les Lueurs", "ARTE",
    "Photons Jumeaux", "ScienceClic", "ScienceClic et Thomaths", "Science4All", "CEA",
    "Institut d'Optique", "Aurelien Barrau", "France Culture", "Université de Genève (UNIGE)", "Nota Bene et EHESS",
    "Le Monde", "Les Arènes du Savoir", "Le Dessous des Cartes - ARTE", "Ça commence aujourd'hui - France Télévisions", "Jean-Marc Jancovici",
    "Mémorial de la Shoah", "Nota Bonus", "Sprouts en Français", "La psychologie pour tous", "PsykoCouac",
    "Brut", "Fouloscopie", "Le PsyLab", "AVRE", "Le Monde De Jamy - France Télévisions",
    "Les Bons Profs", "Dans Ton Corps", "Franck Ramus", "EGO", "HugoDécrypte - Grands formats",
    "Mickaël Launay (Micmaths)", "Le Journal de l'Espace", "El Jj", "Mathador", "Le Vortex - ARTE",
    "Thomaths", "Veritasium en Français", "Les Revues du Monde", "Bolchegeek", "Science de comptoir",
    "Linguisticae", "Stupid Economics", "Heu?reka", "Max Bird", "Major Mouvement",
    "INA Histoire", "Gaspard G"];
  const themes = ["Histoire", "Philosophie", "Science", "Mystères", "Développement personnel", "Sciences de pointe", "Sujets qui marquent", "Psychologie"];
  const rows = `
TjtuqWwVHdU	3	1372	2504059		0-104	0	Ces 4 complots ont véritablement existé
0sUeP-NrCvo	0	1065	1979860		0-15,975-1041	0	5 trucs totalement absurdes de l'Histoire
Oj22JVi762E	0	1223	1860102		0-32	0	3 coutumes anciennes étonnantes
dDnfUOJiyeM	0	846	1140807			0	Les terrifiants chasseurs nazis : la brigade SS Dirlewanger
r9hbb0aFZ-E	0	1541	1028905		120-226,754-770	0	3 guerres totalement absurdes… en apparence
RC_6xvYPMG0	0	1131	953039		1036-1104	0	Comment pratiquait-on la magie dans l'Antiquité ?
-byUVOa992g	0	1277	889449			0	Lutte contre le tabac : 50 ans de mensonges d'une industrie
39eimLulyj4	0	1340	845973		119-160	0	Ce que nous dit vraiment l'Odyssée d'Homère
EcAq8bIC6vs	0	1296	824708			0	L'étonnant voyage de Marco Polo
WF2yctwaB6g	0	1016	798625			0	Pirates des Caraïbes VS la réalité historique
bO-L-gX0cVE	0	1054	791506			0	Les plus grands imposteurs de l'histoire
5w8jXkAriBU	0	829	772485			0	Ces six dieux sont totalement absurdes !
Jw4Y61cBCFw	0	1491	766727		84-224	0	Ce que vous savez sur Gengis Khan est faux
iYef-Fir09w	0	1481	753675		0-78	0	Hitler et la Chine : le pacte secret qui a armé les nazis
ctXGB_z-Cf4	0	969	719190		1-127	0	Le changement climatique est-il nouveau ?
mDXcTbqlz_Q	0	1447	637706	14	96-319,483-496,661-690,798-826,882-890,974-1028,1302-1332	0	La véritable histoire des sept merveilles du monde
PhTJkUv2AIo	0	887	567591			0	1907 : la plus grosse mutinerie de l'armée française
rCik3_7GASE	0	838	525914			0	Langue anglaise VS langue française : un combat du Moyen Âge
4GfdA-OKSgY	0	1706	523298		69-208	0	La vérité sur les sacrifices humains mayas
tyuAQN3uu_U	0	1569	522314		0-34	0	Le jour où De Gaulle a tiré sur la foule
rur44jAIPBc	0	1342	520440		0-33	0	Comment la science a déclaré la guerre à votre plaisir
ZdDBobwSO2M	3	1035	511522		31-103,1010-1030	0	Le comte de Saint-Germain : escroc ou immortel ?
8bzf2p8I72Y	3	692	483325			0	Le mystérieux naufrage du 1er sous-marin de guerre
MSBSrMkkIGo	0	1007	482123		0-66	0	Alexandre le Grand VS les éléphants du roi Poros : la bataille de l'Hydaspe
6vasbjzv34M	0	1664	744400		1577-1664	1	Jésus a-t-il vraiment existé ? Réponse de la science
ebQQEL6G7PE	0	472	680634		328-425	1	L'origine du patriarcat
nLGICa5nVhI	0	316	667398		32-40,195-223	1	Qui est Arsène Lupin ?
VcXw8TMk5IQ	3	1016	631323		989-1016	1	Ces monstres japonais sont vos pires angoisses
FWw7DWYp2ls	0	273	612913		204-224	1	L'histoire de la bière
kgi6LWjwUww	0	725	425191		15-95	1	Pourquoi on dessinait si mal autrefois ?
H2sa8p6r_8E	0	293	359575			1	Autrefois, on attaquait les animaux en justice
BP9-ylScVYg	0	930	321708		0-15,761-874,887-908	1	La guerre de Troie a-t-elle existé ?
quwdBrM6xWM	0	3042	309026	6	607-704	1	Ils ont toutes les clés de Paris depuis les années 80
CJu2--tl2rQ	0	2911	262734		136-147,2770-2888	1	Depuis quand les jeunes sont des « petits cons » ?
cn4x-E-ohpo	0	1038	219923		20-30,912-1001	1	Marie-Antoinette a-t-elle trompé le roi ?
Cbp3UgWz2B4	0	1181	214496			1	Les femmes préhistoriques chassaient-elles ? Le débat des scientifiques
Vp6i8bg45wU	0	1115	204389		64-95,803-1106,1108-1112	1	Ce que nous apprend l'histoire des préjugés
ByDD-NDm9_M	0	915	949890			2	L'absinthe, l'alcool qui a envoûté le XIXe siècle
xPQtTaFMHNY	0	1043	667850			2	Quand la Tamise empoisonnait tout Londres
hhrdTJCYcT8	0	1310	645582			2	Dormir : c'était compliqué à l'époque…
Dpezz90m7gc	0	3066	619891			2	1939 : la Seconde Guerre mondiale (tome 1)
fz0-5JVeiVs	0	947	378698		927-947	2	L'insomnie est une invention de l'être humain
S9bMwyRjHt8	0	481	314431			2	Pourquoi cette ville de 9000 ans n'avait aucune rue ? Çatal Höyük
junSw0vDP3E	0	2740	257257			2	USA vs URSS : la guerre froide (1945-1991)
OBgO1DKQmLw	0	1524	243527	21		2	Le colonel Sanders n'était pas le gentil grand-papa que vous pensez
hEc-3Q8nkgs	0	504	201630			2	Contes pour enfants : versions cachées et troublantes
5wkfaF_2EEs	0	2785	187045			2	La conquête espagnole vue par les Aztèques
T6Uxzg7tkh0	0	1254	182202			2	Elles avalaient du radium : l'histoire vraie des Radium Girls
CqU_h1xnAz4	0	866	162121			2	Jacques Cartier entre dans le Saint-Laurent
9SmIxeVcaMY	0	1357	159855			2	Le secret des pieds de Louis XIV
ewTVrdfpBww	0	742	153392			2	Un zoo humain au Canada : l'histoire des quintuplées Dionne
HAKSkRtEIQ8	0	1255	146318			2	Menteur, fourbe et agressif : César Borgia
3kDhljz-dUQ	0	1310	134250			2	Le vrai Game of Thrones a existé (et c'était pire)
dW115684Jlw	0	1437	129095			2	Leur travail les défigurait, personne n'a rien fait
vBBi5H1Vpck	0	1571	90538			2	Pourquoi l'Empire romain s'est écroulé ?
QExDfFlZAm8	0	2211	87785			2	Le règne fou d'Ivan le Terrible
Ol7NWYnAJMM	0	3970	90596			2	Octobre 1917 : la nuit où la Russie a basculé
cCJsswh2McE	0	3244	241662			3	La Terreur ? (juillet 1793 - juin 1794) - La Révolution française, épisode 6
ESw7tO6ZnQo	0	3064	197914			3	La chute de la monarchie (1791-1793) - La Révolution française, épisode 4
8VYOQET_yKE	0	2841	189629			3	L'œuvre de la Constituante (1789-1791) - La Révolution, épisode 3
LuOsYczMO1M	0	1066	160380			3	Pourquoi et comment parler de la Révolution ? - La Révolution, épisode 0
px0dXSD1250	0	2742	138022			3	Le général Boulanger : premier « ni de gauche, ni de droite » ?
mUC-l41UZTs	0	8089	136562			3	Causes de la Première Guerre mondiale : rouvrons le dossier !
-XKoel3M5lI	0	4245	135661			3	Pétain doit-il le pouvoir à la gauche ?
iXkTKSV7b2s	0	2285	122390			3	La France en 1814 - De 1814 à 1848, épisode 1
zaZZnJqP32o	0	6862	111809			3	L'élection présidentielle en France, des origines à nos jours
Ys4IprLCGLQ	0	405	101944			3	Robespierre, jugé à la tête du client
yAjDpwKMqPs	0	3860	82324			3	Archéologie sous-marine et business : l'épopée de l'épave du Titanic
pqjH8rR5CXA	0	2396	68418			3	1830, de la ferveur à la déception - De 1814 à 1848, épisode 6
tEKpV9QPsLc	0	1848	49577			3	Le baptême de Clovis a-t-il eu lieu ?
yQUKumg1Qzk	0	2888	33043			3	Un tournant libéral ? (1860-1870) - De 1848 à 1870, épisode 6
FJ5BY8Yd95o	0	910	1535801			4	La Première Croisade
YNCkYrI4CP4	0	1758	1390341			4	Aliénor d'Aquitaine et la deuxième croisade
q2Ovjosefdo	0	610	1382239			4	La guerre des Gaules : Vercingétorix et Jules César
6gRKZbslo0g	0	2168	1291384			4	D'Alexandrie à Actium : Cléopâtre, Jules César, Marc-Antoine
ij40yESX1qM	0	1989	1241617			4	Richard Cœur de Lion et la troisième croisade
4oajxnU2fFM	0	1700	638815			4	Alexandre le Grand, partie 1/4
75a1gpf1aD0	0	1680	309825			4	Alexandre le Grand, partie 2/4
nKIdN9MtxA4	0	2032	203924			4	Alexandre le Grand, partie 3/4
nrUBMWISAVU	0	2194	122052			4	Alexandre le Grand, partie 4/4
jSWFkGY6O-0	1	1775	1376350			5	Pourquoi les philosophes médiatiques disent n'importe quoi
dOF9vc5tLJ4	1	3661	614611		177-261,3596-3661	5	Enthoven vs. ChatGPT : qui est l'imposteur ?
iE08wLRGPcQ	1	2289	426051			5	Milliardaire et stoïcien : Sénèque
OH6sBelUfak	1	1759	394309			5	Socrate, l'homme qui en savait trop peu
4kRY6vp99iY	1	806	365943			5	Nietzsche : la morale des winners ? Généalogie de la morale (1/2)
2DOYvDWZWwo	1	772	341530			5	Comment démontrer n'importe quoi
FuqIY-Xf5Is	1	3204	337412		0-7	5	Les philosophes ne comprennent rien à la liberté
7jSG2LHCdwI	1	981	331437		23-102	5	Cette histoire va vous retourner le cerveau
AYPQIntoJeE	1	2398	321613		103-223	5	Pourquoi les mathématiciens s'inquiètent de l'avenir de leur discipline
4Rcs2gAzKbY	1	2298	306308			5	Faire des maths ou disséquer des poulpes : Platon vs. Aristote
Aj7PKDTrbjQ	1	920	299830		895-903	5	Deux notions de justice (et pourquoi aucune ne justifie l'héritage)
zmCl5i_sEiM	1	1232	275459		0-10	5	Pourquoi notre système de vote est nul
PUxgpy81Cnc	2	4871	254944		185-267	5	Généalogie des grands modèles de langage
LbaLhI2WgpY	1	1604	229641		0-165,1530-1545,1567-1587	5	Orwell avait-il tout prévu ?
3g7cN3Rsi-w	1	1065	222248		0-9,871-965	5	Ce paradoxe vous rendra fou
BT-ZsfT2Sn8	1	986	219073			5	« Un peuple qui sacrifie un peu de liberté pour un peu de sécurité… »
ixbZNpgHjig	1	631	218902			5	Descartes te met un gros doute - Esprit et matière (1/5)
Ffd55-hAaGE	1	780	212362			5	La religion nous empêche-t-elle d'être moraux ?
lo7iJnq_U9M	1	3611	198483		218-321,3590-3594	5	Pourquoi cette histoire de pilules nous rend fou
XAaPkiiUTeI	1	1020	196655			5	Nietzsche contre les méchants : Généalogie de la morale (2/2)
EZmvdkNjev8	1	770	187932			5	Identité personnelle : téléportation, trous de mémoire et responsabilité
j5EEHOokkaQ	1	846	187833			5	Le paradoxe de Lewis Carroll
_P7v2OJgYnU	1	3236	180458		0-8,176-280	5	Duel épique de philosophie médiévale
2qLstbRHzmk	1	834	171326			5	Stephen Hawking : « La philosophie est morte »
Ceany2XSZCs	1	2728	170968		311-406,2223-2726	5	Qui sont les vrais sceptiques ?
dvcsvd-wNfE	0	3486	159415		0-7,744-857	5	La vie extraordinaire de Giordano Bruno
kiDRr1Ud22I	1	2296	3458400			6	Le stoïcisme : vaincre nos émotions
9TpQuaN3yCE	1	2697	2331959			6	Le stoïcisme : se libérer du jugement
3bByU_IgvsY	1	1932	1376837			6	Nietzsche : la morale d'esclave
-x7oNIqZfuU	1	518	1148440			6	Être trop intelligent vous rend bête !
bAKGBamfaIo	1	1489	951851			6	L'épicurisme : la recette du bonheur
YPW7rDmnH6g	1	2198	855256			6	La Boétie : la servitude volontaire
EyYlfxl0cSk	1	2598	539939		0-15	6	Nietzsche : la médisance
52077nWSkPM	1	2661	495649			6	Hume : l'identité
4fhmo_C1VIA	1	2963	418988		0-15	6	Aristote : les principes de la logique
PBIRcLeaDCM	1	2880	361431		0-25	6	Platon : le problème de la démocratie
hsQOgpj3aa4	1	2702	345119		0-25	6	Bourdieu : langage et pouvoir
yK3Ei_FJ8hY	1	2328	343713		1044-1072	6	Zygmunt Bauman : pourquoi les couples modernes ne tiennent pas
iqaOQMXnfGU	1	2909	313191		0-25	6	Le stoïcisme : n'ayez aucune attente
vmxrTwPuWMc	1	2890	306403		0-55	6	Kant : penser par soi-même
fDsqlOc4_Uo	1	3055	285071			6	Sartre : nous jouons tous un rôle
_Dt4nhRtfJ4	1	3111	276161		9-88	6	Aldous Huxley : Le Meilleur des mondes
M6-L2M_7ysk	1	1859	247810			6	Bergson : les limites du langage
k2mVwk16ifQ	1	3378	226331		0-25	6	Ayn Rand : l'égoïsme est une vertu
VaXxW0M9aIY	1	2677	155950		0-15	6	Husserl : la phénoménologie
g7LyRp_KJ8c	1	2348	134127		1028-1065	6	Les lois de la stupidité
e5Hzfv0EfYs	1	3133	123353			6	Parménide vs Héraclite : l'être et le devenir
bSnRCXCzq8M	1	3641	110965	21	0-73	6	L'artiste fait-il ce qu'il veut ?
vFA8vTQgcsY	1	1049	55489			7	Bergson : les mots n'expriment pas la réalité
FK4WlrNLQ7w	1	664	50962			7	Hegel : travailler pour exister
qTe4uA7jHYg	1	1136	27619	28		7	Heidegger : les philosophes ont oublié l'essentiel
skZZee0YI7Y	1	524	20817			7	Le stoïcisme : la cause de notre souffrance, c'est nous-mêmes
jKU2-BIoW4I	1	728	20016			7	Les trois formes de l'intelligence
1MG99lXoYcU	1	2405	1665561		95-208,1065-1078,2227-2336,2387-2392	8	L'homme qui a défié l'absurde : Albert Camus
t2aL_3deuzw	1	912	896190		0-4,774-870	8	Le philosophe fou : l'incroyable destin de Nietzsche
aK8yTtEpVss	1	1378	721976		0-4,1224-1331	8	Le pessimiste le plus connu du monde : Arthur Schopenhauer
KQpBeBdThos	2	1500	657959		350-361,1377-1479	8	Darwin : l'homme qui changea notre vision du vivant
quvCC7ktuCA	1	892	654790		0-5,788-862	8	Faut-il croire à l'astrologie ?
KqE9lcNaEmo	3	1817	587951	10	122-232	8	La légende de Raspoutine
QCQCXxxPC3c	1	1459	547128		1349-1416	8	L'histoire de Sartre, « superstar » de la philosophie
ueiVvqsFZ3k	1	1829	539869		57-144	8	On a trouvé des traces de conscience dans une IA ?
gzkKXcA6cvw	1	1318	521029		0-5,1080-1182	8	L'histoire du vrai Bouddha (Siddhartha Gautama)
zCus0i6Upow	1	945	517358	14	116-216	8	La psychologie des gens bordéliques
i_iYtLa8GVY	1	700	515936		36-57	8	J'ai changé d'avis sur la peine de mort
2x3fLKXLITQ	1	1123	447567		0-5,462-471,931-1077	8	Pourquoi sommes-nous fascinés par les tueurs en série ?
w9lVWE6f3uQ	1	847	425348		0-4,348-447	8	Pourquoi ChatGPT ne doit pas être votre psy
zOFEBFeXOIA	1	925	414817		0-4,799-896	8	Tout ce que vous savez sur la volonté est faux
mQPNfz8xlgs	1	1345	285945		0-13,1163-1341	8	Kant, le philosophe qui n'est jamais sorti de sa ville
zr0Mm9QLdPE	0	1289	279461		0-4,1155-1287	8	Léonard de Vinci : le génie ultime
LAx3YzMkEF4	1	881	137114		0-3,49-68,714-873	8	Les 3 trucs les plus intéressants dans la vie de Hegel
XstOe73IdZY	2	1046	96218		247-362,1037-1040	8	L'impact invisible de la chaleur sur votre intelligence
HTAXqpMKm8M	1	566	96272			9	L'éthique et la morale, quelle différence ?
2w-AEMAU_EE	1	953	86045			9	Le libéralisme égalitaire de John Rawls
MVhankVI_Vo	1	1140	57658			9	Le libertarisme, c'est quoi ?
rv_HSxiW5xo	1	2211	47451	2	314-351	9	Et si les anarchistes avaient raison ?
XRk2VeL0icU	1	1117	46201			9	L'utilitarisme, c'est quoi ?
MVcjzY-ozsE	1	447	45650			9	« La vie est injuste ! » L'argument qui tue tout débat sur la justice
xXJBR6Cx7j4	1	2392	44539			9	Zoopolis : théorie politique des droits des animaux
m4A5mF-KPxo	1	860	41442			9	Le marxisme comme théorie de la justice ?
S9_ZahZo_eo	1	1568	39703			9	Désobéissance civile : légitime en démocratie ?
1zskDU0uDcI	1	976	33632			9	Pourquoi la liberté d'expression ? Justifications philosophiques
sbGkuZid3mg	1	2736	31757		95-114	9	L'État de droit, c'est quoi ?
mGhCROzGWxg	1	1534	31550			9	Laïcité et neutralité de l'État
Eq41Uw_W4NA	1	2333	30592		39-50	9	L'égalitarisme de la chance : méritocratie illusoire ou idée radicale ?
q5u71rcWfEU	1	847	28928			9	Débattez mieux : ne confondez pas concept et conceptions
g-T0vtxf6J4	1	1151	27474			9	Rawls, idiot utile du capitalisme ?
0wAy0Kptq3c	1	1694	888969			10	L'inexistence de Dieu : raisonnement par inférence
1c1jZQ9Bkq0	1	558	789774			10	Raisonner de façon correcte (testez votre logique)
09Fgix9yqbk	1	1341	729336			10	Athéisme, agnosticisme : croire ou ne pas croire ?
ZxSTXnmzbvU	1	762	669068			10	La désinformation : pourquoi autant de trucs faux sur Internet
wtJwVZGuiOY	1	552	592270			10	L'ouverture d'esprit et ses limites
2XPtzAQxMPw	1	1246	584576			10	L'autodéfense intellectuelle : des outils pour la recherche d'information
R9McgUw6kso	1	838	574968			10	Les arguments fallacieux
eLLIm-GpJh4	1	1381	525704			10	Les deux vitesses de la pensée, et le « bullshitomètre »
qrA5HgFIjJE	3	1516	481357			10	Un bébé médium avec 3 brins d'ADN est né en Angleterre (zététique appliquée)
uG2PcA3Ynt0	1	1008	439791			10	L'astrologie : les mauvaises critiques
_f6HzL0Nh2g	3	1204	419824			10	OVNI : l'origine des soucoupes volantes
x-2uVNze56s	1	1359	375161			10	La pensée bayésienne
ZLI7OXoMQ9c	1	1239	355259			10	Le sophisme du procureur
o6zk1WzTT-o	3	844	290526			10	Les fantômes de l'été (les marronniers du paranormal)
__DVwG9oiuU	1	1008	242451			10	Éducation aux médias et à l'information à l'école
_8ytSdUtxbo	2	571	241378			10	La science participative (jouons avec le micro-ondes)
wV4AIhDAz_I	1	714	228090			10	Le but du jeu est de comprendre les règles du jeu (Eleusis)
VnbhrwNXry0	1	1445	215065			10	Avoir raison pour de mauvaises raisons
IduaHsRywuw	1	322	196695			10	La dent d'or : assurons-nous du fait avant de nous inquiéter de la cause
VKsekCHBuHI	1	1798	173932			10	Le biais et le bruit
PRtwo1j0y2I	3	801	157484			10	La Lune n'a pas d'influence sur les naissances
-YHR9kAUDHM	1	779	155978			10	L'effet Dunning-Kruger n'existe peut-être pas
8xGsc72KkGc	1	1346	78294			10	Prédire l'avenir comme un renard
7xlNkeOQQQU	2	4849	305588			11	L'ostéopathie : pratique fiable ou douteuse ?
-38vSsNtTB8	1	3190	156144			11	Je débunke une vidéo de Fabien Olicard
S6-uckj4fuY	2	3307	118583			11	Jéhovah contre la théorie de l'évolution
SaTJljEN6QU	3	2860	109887			11	Dan Brown et la conscience hors du cerveau
Ly2VA0BDB-I	1	3387	90881			11	Comment reconnaître la pseudo-expertise
PXexm8sTjHA	3	757	83321			11	On a (encore) retrouvé l'Arche de Noé
84Dv42IwGw0	2	1084	70170			11	Faut-il en finir avec l'arbre du vivant ?
p2AwiYI2QaU	3	1111	59636	21		11	Les médiums contribuent-ils aux enquêtes criminelles ?
hzXT_cIFY9s	3	1055	51610	12		11	On communique avec les morts à l'université de Toulouse ?
rw4aZonBFoU	1	924	303360			12	L'anarchisme : 3 théoriciens (Proudhon, Bakounine, Kropotkine)
AhUedta9ioI	1	1906	174841			12	Marx : Le Capital, livre I
K3vf4DSL_GE	1	2119	150064			12	Comprendre Gramsci
u0kIfuqWCKg	1	858	88621			12	Le néolibéralisme
PDIyNoHnO7g	1	1269	78875			12	Tocqueville : De la démocratie en Amérique
yWrK0ebRRdc	1	774	77529			12	Qu'est-ce que la théorie critique ? (l'École de Francfort)
M61cT12H_1w	1	1410	71117			12	Fanon : Les Damnés de la Terre
eESK4r1fl6Y	1	2024	70513			12	Polanyi : La Grande Transformation
DFTThqcnYCs	1	904	52850			12	Faut-il abolir le travail ?
HUhfWlO5hzg	1	1109	50436			12	Comprendre Hegel (Principes de la philosophie du droit)
0yWuNy-383A	1	932	44095			12	Les idéologies sont-elles vraiment dépassées ?
cw-CiDXgp_g	1	919	39202			12	Y a-t-il une nature humaine ? Le débat Chomsky-Foucault
7FlAvKnBksg	1	1198	24831			12	Foucault : pouvoirs et résistances
r_YPNMzjoT0	1	1280	24263			12	Théoriser la cité (Aristote, Les Politiques)
tMkpjjjDRYI	3	1441	3381003			13	Sommes-nous seuls dans l'Univers ? Le paradoxe de Fermi
Rj3jTw2DxXQ	5	1163	3083027			13	La mécanique quantique en 7 idées
vs_Zzf_vL2I	2	846	2636409			13	Le paradoxe de Simpson
3MJJvXGuDag	2	1405	2106176			13	La gravité quantique à boucles
S-W0NX97DB0	2	1120	1885903			13	Le jeu de la vie
1YrbUBSo4Os	2	910	1691520			13	L'infini
5R6k2mEacZo	5	1145	1606535			13	L'intrication quantique
KaRd_eB2qOA	2	1239	1135185			13	La suprématie quantique de Google
mFilSnstW8U	2	2134	1032199			13	Le LHC : le plus grand accélérateur de particules du monde
g_nTfZ9OgJs	2	492	964155		469-482	13	Le théorème des 4 couleurs
jyQ_hUVI4Gk	2	1200	960399			13	L'énergie du vide quantique, -1/12 et l'effet Casimir
G7Yw6PPg7JU	2	1798	958686			13	La thermodynamique de la vie
FGwmAEMabm4	2	1489	902752			13	Comment mesurer l'Univers ?
MWUEh0xqtB4	2	955	900649			13	Plongée au cœur des étoiles
8BM9LPDjOw0	2	514	888544			13	Les codes secrets
qZRYGxF6D3w	2	528	859589			13	La fourmi de Langton
iM8cya6RcuU	3	1332	855951			13	Pourquoi dort-on ? Le mystère scientifique du sommeil
xuBzQ38DNhE	2	1291	854873			13	Une intelligence artificielle peut-elle être créative ?
uk2G8-vebm4	2	1104	848834			13	Un électron peut-il (vraiment) être à 2 endroits à la fois ?
mfhfSRjzlvc	2	1771	831563		1750-1762	13	Les photons existent-ils ?
1hVm_SyUcwE	5	1797	722737			13	Chats de Schrödinger et décohérence quantique
v3eSu9ac7Wk	5	1149	704176			13	Le plus gros problème de la mécanique quantique : la mesure
1WKWEbmaN30	2	1099	690609			13	Les ondes gravitationnelles
6JLgWX9iqgo	2	1712	2244265			14	La relativité générale
PMhqLQRpjhw	0	980	1784704			14	Fritz Haber : sauver l'humanité en cherchant à la détruire
dZyeKmytFeA	0	527	1769330			14	Ératosthène : un bâton et un chameau pour mesurer la Terre
7dpFeXV_hqs	0	789	1693272			14	Alan Turing : Enigma, ordinateur et pomme empoisonnée
nxHH-uq_0Sg	2	722	1434976			14	Max Planck : la catastrophe ultraviolette
hJe5MDMWOaU	2	1750	1413614			14	Les trous noirs (1/2)
mT2TBN_etBs	5	1196	1369526			14	Pourquoi la flèche du temps ?
HoZss4Sc1E0	2	1203	1360895			14	4 ou 5 choses que vous ignorez sur la respiration
Yut87qR_thM	2	465	1356326		424-435	14	Bohr, l'étudiant troll
kZTUhGhJfwk	2	1074	1317774			14	La dualité onde-corpuscule
GEKU3x8uB6o	2	510	1101819			14	Pourquoi un mètre mesure 1 m
jUdlNsgjJRY	2	593	1090626			14	Comment une pompe à essence s'arrête
O15hYimr1a0	2	978	926414			14	Le spin
Qg0nh2T0Iyo	2	599	904274			14	Seul sur Mars : la science du film
7ure01NtDBs	2	1855	753439			14	Le vaccin
TH-NgOeDbGs	2	1066	642241			14	La superposition quantique
gE9D2dtiGvI	2	2879	641925		0-112,391-396,512-516,918-930	14	La chloroquine, en fait… ça marche !!!
IDsLHRDDsqU	2	1904	622046		140-150,418-422,1733-1789	14	Le boson de Higgs
jMV9DAtFhJY	2	2143	607202		0-121,2003-2008	14	La matière noire est partout… ou nulle part
HARBhQRE_-Y	2	2547	553891		0-128	14	Notre cerveau ne visualisera jamais l'Univers
l9jsQ3vlEnY	0	3364	514161		0-139,3204-3224	14	Isaac Newton : le plus grand (tout simplement)
BWzy0HmtDUY	2	1148	512978		8-41,183-235,1083-1101	14	Pourquoi le réveil nous réveille-t-il ?
7zp6q9jN5bk	2	2156	510945		0-141	14	Pourquoi la science capitule face au rhume ?
q_AL1ROAJ6c	2	745	1606445			15	Le temps qu'il vous reste (à vivre)
Wdy4YBULvdo	2	1751	1429105			15	Le rose n'existe pas
1eo6EY81h50	2	2001	1255594			15	Sommes-nous seuls à savoir que l'on existe ?
qPcm7Q6e0ZM	3	1044	1031487			15	Les dinosaures ont-ils pu avoir des civilisations ?
jBWsi_ccz2E	2	1181	1026673		1121-1162	15	Vous ne savez pas à quoi ressemble le monde vivant
a9nawmMKrjE	3	1321	938937		199-212,1298-1315	15	L'iceberg des mystères inexpliqués du corps humain
8Y-ObRQk5TA	2	920	930725		2-25,803-904	15	Pourquoi l'évolution crée des crabes en boucle
_LxktNzm8ME	0	1268	895274			15	Pourquoi certaines civilisations du Pacifique ont disparu et pas d'autres ?
DgcLhmk1ij8	0	2919	809165		347-391	15	La consanguinité, une méthode pour dominer le monde
EfH0oscLFhk	2	870	734925		93-96,786-850	15	La vie est-elle un (gros) coup de chance ?
mCRELWY8-_Q	0	933	695471			15	La moisissure, l'alcool et l'origine des civilisations
zZHrO9SHb-A	2	1595	622956			15	La science des projets qui durent 1000 ans
9GQe5Bwl3EA	0	1486	613281		118-207	15	Ce que vous savez des premières civilisations est faux
UYp28P-1jVQ	0	2725	602820		513-534	15	Pourquoi la Chine n'a pas inventé la révolution industrielle en 1100
H5LpKMAzFL4	2	269	565642			15	Le superstimulus
uVj6a33eyXs	0	1316	545407		237-254,1164-1299	15	Le mythe des armes nucléaires utiles
rgrTqJ5RDjw	0	1057	427643		80-108	15	L'atome qui aurait ruiné Rome
kcVrPMcO2lk	0	1595	410483		154-169,1506-1579	15	La folie très rationnelle de la dissuasion nucléaire
_sqYx8K_m9c	2	3271	337905			16	Hydrogène : comment le produire ?
HgfcZeGP7BA	2	5209	294401		31-61	16	Taux de retour énergétique : Jancovici dans l'erreur ?
XbrcUz0pu80	2	3442	236413			16	Quelle électricité pour demain ?
hNMRSUFuHPg	2	2383	208416			16	Voiture à hydrogène : l'impasse ?
btyD2R4K0JU	2	4041	190723			16	Désinformation climatique : décryptage
AQlqQEhVi1M	2	3219	176593			16	La capture et séquestration du carbone
xbdUlfYCRwc	2	3178	172651			16	L'éolien en mer
utyT8Z4qEaA	2	3246	166815			16	Hiroshima, Tchernobyl, Fukushima… Les morts du nucléaire
cN_QaUxRsaw	2	1683	133308			16	Réchauffement climatique : le rôle de la vapeur d'eau
eruVCRrIkCY	2	1160	131617			16	L'énergie et nous
nERo6YzNoSM	2	3919	103418			16	Climatisation : un désastre écologique ?
640j5Lvgz4Q	2	1773	97404	21		16	On n'a pas assez de cuivre pour la transition… vraiment ?
cfqrxAUJ5bI	2	4065	97017			16	Pompe à chaleur : se chauffer sans détruire le climat
rXlEcth5Gxc	2	2073	94005			16	Les subtilités de l'effet de serre
5AjT1mC8_m8	2	886	73402			16	Garder sa voiture thermique, bon pour le climat… vraiment ?
uGp3FuQnQWU	2	1045	53887			16	L'eutrophisation : proliférations d'algues et catastrophes écologiques
hY6G9UXtBYE	2	2700	53287			16	Le bois : son véritable impact climatique
ln5iQtd7XZI	2	3931	51977			16	Faut-il vraiment culpabiliser en regardant YouTube en 4K ?
q9gYH1WiifQ	2	3644	49591			16	Climat : l'immense défi du fret maritime
-X49VQgi86E	2	728	5433450			17	La face cachée des tables de multiplication
xqTWRtNDO3U	2	1000	2804625			17	L'incroyable addition 1+2+3+4+… = -1/12
DxmFbdp7v9Q	2	771	1904381			17	Le nombre d'or
oqMYAVV-hsA	2	961	1515964			17	Des nombres grands, TRÈS grands
gz-MN3s-jcQ	2	1946	1484469			17	Une énigme de 50 ans résolue : le nœud de Conway
2Wq6H8GMVm0	2	914	943580			17	La puissance organisatrice du hasard
cGoWEBEEUQw	2	437	903633			17	Comment monter un escalier
ECToL9wvg9M	2	821	885399			17	La case maximum possible au 2048 : 131072
A6FWL6_Yp94	2	821	682843			17	Carnets de voyage du nombre pi
gnIGzkGVDQo	2	570	510017			17	Quand l'utile se cache dans l'inutile
spE5_QW2nh8	2	715	394932		670-689	17	12 curiosités topologiques
Kg3_gLO-reE	2	415	387370			17	Le flexaèdre
_dIhSQgq_vQ	2	436	361603			17	Une enquête de Sherlock Holmes
MySkCFFgiRQ	2	430	337246			17	Pourquoi vous avez moins d'amis que vos amis
N-DPQ7XOHnU	2	543	329571			17	Le dé ultime
HuCWezjtvHQ	2	1325	258557			17	La commutativité ou l'art de retourner la situation
794n6mEa01w	2	1226	209947			17	Le 18e problème de Hilbert
KcHJv4TlwMQ	2	989	153750		928-989	17	Comment ranger des chocolats dans une boîte (mathématiquement) ?
7T4neM660SM	0	1367	130227		1343-1365	17	Pandrosion et la duplication du cube
MuARMr63Yoc	2	1271	5353654			18	Plongée dans l'infiniment grand
-XFxtyTsHyY	0	1395	2382507			18	Le terrible destin des naufragés de l'île Tromelin
C8-PF2sgvj4	3	1245	2091359		0-5,1168-1233	18	Extraterrestres : pourquoi ce grand silence ?
yBNtJN9j2_I	2	598	2078681			18	Plongée dans l'infiniment petit
QDr1l_JBb0c	2	1233	1182641			18	Les trous noirs : puissance et discrétion
N2H5w5p04ms	2	1792	1149549		123-189	18	L'incroyable réalité quantique
3BnIGdA6hc8	3	2352	1131909			18	Les îles interdites aux humains
CbDqCSC8AYo	2	920	1027960		0-3,799-908	18	Quelle est la température maximale dans l'Univers ?
sarvxhdbclA	3	2286	1022718	13		18	L'île que les humains n'auraient jamais dû découvrir
-LEDrnZFxVA	2	1800	982146			18	Le Soleil comme vous ne l'avez jamais vu
9HBL0BzGa7Q	3	1077	886454		0-5,1001-1070	18	Où sont les extraterrestres ? Les plus étranges solutions au paradoxe de Fermi
HpmsGF6qkxA	2	980	813975		0-9,867-882,896-980	18	Pourquoi les multivers existent probablement
OugCJys6N9A	2	1576	811174		428-514	18	6371 km sous vos pieds : voyage jusqu'au centre de la Terre
TURR01TikRI	2	1091	794657		0-8,997-1056	18	Les trous blancs, l'autre côté des trous noirs ?
0DkJEwONJd8	2	1796	785369		63-135	18	La forme de l'Univers est hallucinante
dJ0RkIaAgMk	3	3003	743399			18	Le mystère de l'origine de la vie enfin percé ?
IeGZNuTEmzg	2	1458	732908		250-336	18	Le scénario le plus effrayant de la physique quantique
42290EO6ks0	2	1206	700688			18	Les planètes océans, ces mondes qui ne sont que de l'eau
UWtypTmVAno	2	936	689444		0-4,810-936	18	L'histoire du fleuve géant qui s'est transformé en mer
1FvmnoBLD70	2	1003	686880		98-165	18	La planète cachée à l'intérieur de la nôtre
Q6FEsLTsbGQ	2	1004	648280		0-5,898-1004	18	Pourquoi 1/137 est-il le nombre le plus important de l'Univers ?
KU8GsQ-BntI	3	1108	574183		1013-1086	18	Abysses : des millions d'épaves et de trésors encore à découvrir ?
-to0yrLjg7A	2	800	568716		0-7,713-800	18	Les plus grandes structures de l'Univers connu
H0z6Zx-BZqY	2	1099	534082		63-153,1060-1080	18	Combien d'êtres humains ont vécu au total ?
XCC75frWSfo	2	1132	1987087			19	Pourquoi le squat asiatique est-il si difficile ?
iQF3URPj9RU	2	502	732225			19	À quoi servent les motifs du papier toilette ?
yALijI1YBrw	2	791	730792			19	Les gestes anti-chaleur qu'on oublie tous
kRc45ySGUaE	2	1417	729787		1330-1358	19	Pourquoi « demain, j'arrête » ne marche pas ?
NLl-AErqAc8	2	459	583313			19	Pourquoi les chats ronronnent-ils ?
url1TFdHlSI	2	1395	563966			19	L'écriture inclusive a-t-elle un intérêt ? Quelles preuves ?
s28iXSYDlvs	2	2065	459557		0-3,490-560	19	La science dit-elle vraiment de marcher pieds nus ?
ci2InLkUaf0	2	1650	440152		280-369	19	Pourquoi l'évolution a raté nos genoux
1k8BuOLoixA	2	449	428384			19	Pourquoi y a-t-il autant d'air dans les sacs de chips ?
ShlBFJKPfNc	2	1102	409206		0-3,959-1068	19	Peut-on croire les données de sa montre de sport ?
kr9s9uSQIEo	2	893	375051		0-7	19	Vous ne bougez pas par choix, mais par instinct
rB-s51uPACc	2	1710	365853		29-144	19	Ce qu'on a appris à l'école et qui n'est plus vrai aujourd'hui
JiiZ2DJLge8	2	509	360818		0-3,395-487	19	Les cernes ne sont pas un signe de fatigue
fqk7agy4Tr8	2	1508	352336		0-3,214-270	19	Le jetlag social, ce décalage que vous vivez chaque week-end
-nAGXmUi6j0	2	485	312193			19	Pourquoi la forme de l'oreille est-elle si compliquée ?
eOlc9GXRmy0	2	892	275035		116-208	19	L'alcool s'évapore-t-il vraiment à la cuisson ?
j0H-RCfwFKs	2	702	208068		0-3,524-645	19	Pourquoi a-t-on le nez qui coule en hiver ?
KtaFpu2aJME	2	1112	229568			20	E=mc² : une démonstration de la célèbre équation d'Einstein
rHIPMHO_tNA	2	608	218159			20	L'entropie
jxEtFZr21k8	2	1656	190057			20	L'origine de la vie : que sait-on ? (abiogenèse)
kRdJMxGNf4s	5	1166	152470			20	Le spin (physique fondamentale)
kD5DHGbkYz0	2	1679	124964		1667-1679	20	La théorie de l'information de Claude Shannon
16GlrK-bxaI	2	1394	124030			20	Les groupes de Galois, révolution mathématique
TBXze1ZV6NE	2	1022	113997			20	Planck (physique fondamentale)
P66h8D5Lkwk	2	552	95235			20	La machine de Turing, une révolution des mathématiques et de l'informatique
33Nrg_AR4vQ	2	719	91235			20	La théorie de la lumière vue par Feynman
SBwupYwDgHg	5	762	91032			20	Le théorème d'incomplétude de Kurt Gödel
TLBWxkx59yc	2	1481	84529			20	La physique des nanomachines biologiques
VJ61CF9sxm4	2	1480	76564			20	Le démon de Maxwell et l'entropie
StMTcVjrD5I	2	1220	73222			20	De l'ADN au corps complet : la morphogenèse
MvFbxQ-d8hE	2	1120	55808			20	Le cerveau, comment ça marche ?
UFEGHzDPcnM	2	2111	49305			20	Les preuves de l'évolution
-rWi44RINFs	2	1392	3783862			21	Est-ce qu'on survivrait à un astéroïde géant ?
AmQlEcuJrFw	3	1946	3011631		7-22,1889-1941	21	Découvrir des extraterrestres serait une très mauvaise nouvelle
mTQ5lC6Mzn8	0	1295	1422978			21	Le Demon Core
009AGoQfVxA	3	1226	1312739			21	La vérité sur le projet HAARP
QpnHs9YRWDs	2	970	1305386			21	Le Soleil ne fera pas disparaître la vie sur Terre (c'est bien pire)
2Wt1boi-24o	2	1588	1203096			21	Hollywood vous ment !
SEvj4gVV-1k	2	1153	1028470			21	Peut-on voyager à la vitesse de la lumière ?
4uxcsv4dCaA	2	1502	1009626		0-16,1375-1477	21	Comment la planète Mars est morte
GbF62_yZl74	2	1548	1009614		1423-1548	21	La téléportation permet le voyage dans le temps et c'est un gros problème
gTUhSrHGl-U	0	1685	940948		0-9,1473-1680	21	La catastrophe de Minamata
VMNPZl1Q0cE	0	1217	923685			21	L'Oiseau d'argent, la navette spatiale nazie
C14d7VimHA8	2	1905	796639		0-11,1767-1885	21	Où est le bord de l'Univers ?
1I9OQmYdOoY	3	1241	790864			21	Le crash de la Longue Marche 3, une catastrophe dissimulée ?
leT1kouclOg	0	924	779857			21	Sergueï Krikalev, le cosmonaute oublié dans l'espace
pFwp9QPKOd8	3	1435	708420			21	Le mystère du col Dyatlov
w3KdHqm9fvQ	0	2120	629880		0-166	21	Le pire accident nucléaire d'Amérique du Sud : Goiânia
fyPAd_JuUKY	2	694	591570			21	Les magnétars
-pfcvGtVwOM	2	1561	4459801			22	Les secrets du chocolat
ihpsBF8nvFo	2	1561	4021362			22	Les crocodiles
qp7Wva3SeFI	2	1682	3104124			22	Les voitures de course
Q2IFCAsMTR0	2	1558	3079549			22	Les hérissons
HR7HojWY-kg	2	1580	3029755			22	Les méduses
c0UsOlqG_Xk	2	1612	1359154			22	Séismes : quand la Terre tremble
FkyIh0B45lA	2	1562	887657			22	Le laser
9icTNyD0sYs	2	1574	220980			22	Pourquoi les cachalots font peur aux plongeurs ?
v3eH01MWJS8	2	1561	182913			22	Quelle est la différence entre un chien et un loup ?
d3f8hkk64mE	2	1532	168083			22	Comment résiste-t-on à la chaleur dans le désert ?
loBpS1cVJBY	2	1598	145000			22	Les dauphins sont-ils aussi intelligents que nous ?
JhC6k9xbaWY	2	1549	124133	21		22	Comment notre corps résiste-t-il au froid ?
Gcm9MZ97aYM	2	1561	45125			22	Les araignées sont-elles dangereuses ?
tmnYgazfImI	2	1560	41078			22	Pourquoi l'eau n'éteint pas tous les feux ?
Al736x2JIXk	0	3128	28822	8		22	D'où vient notre monnaie ?
zyd3UUeP71E	2	1561	27098			22	Comment les chiens retrouvent-ils les personnes disparues ?
fSgN-FNHbHI	2	1681	25028	12		22	D'où viennent les étoiles filantes ?
9KVEGfSPdw8	0	1554	22703	4		22	Quelle est l'histoire de l'écriture ?
hzcQ9ZrgEwM	0	1575	0			22	Pourquoi Carcassonne est si légendaire ?
yk2l83y5qtI	2	695	2482150		56-96	23	L'étrange durée de vie des animaux
uC9PU0wVMro	0	638	2217661			23	L'histoire dangereuse de la codéine
HIVP5tqntrs	2	644	2185097			23	Les pires animaux retrouvés dans la Seine
PXdNkp5etoo	2	681	1847742		13-22	23	C'est quoi les pires douleurs ?
Snx21UqMF6Y	3	1205	1842920		80-135	23	Les monstres marins les plus effrayants
vlzg4zPu8RQ	3	1207	1770044			23	12 animaux effrayants qui ont disparu
hut-HRcCD54	2	528	1659146			23	9 trucs flippants de notre corps
XCu_ZJkIEkw	3	1057	1624238		88-152,1035-1041	23	Le secret du naufrage du Titanic
GRYoMNZDGNM	2	1545	1596144			23	Les effets terrifiants du manque de sommeil
ZYD_AQON6zE	2	625	1588937			23	Les cas étranges de la médecine
OHmZTdMFTEc	2	1294	1427840		121-157,191-231,391-414,603-632,798-815,847-859	23	J'élève un énorme blob
nSNMa5xRLPg	2	1224	1350104		34-122,1198-1206	23	Les 12 créatures les plus terrifiantes
swGbZOmHF4c	2	668	1085407			23	Ce trou noir va-t-il nous aspirer ?
kw2J74iLgEQ	3	1238	1019068		30-116	23	La zone secrète des essais nucléaires (le NNSS)
Hb1eWpG0ifU	0	541	945819		19-85,520-526	23	Les pires virus de l'histoire
eVPYn8KPlrs	0	653	3595281			24	L'incroyable évasion de la prison la plus sécurisée de France
uS_FdlQTzDY	3	658	3292784			24	3 monstres de légende : mythes ou histoires vraies ?
cIFdVCFlEII	0	894	2379137			24	La seule évasion de la prison d'Alcatraz
i4vPB3hJuSU	2	360	1865775			24	Pourquoi l'ortie pique ?
UHO7XdE7XXU	2	499	1629475			24	Les meilleures illusions d'optique
xxrSeuga5Ck	3	552	1519885			24	3 animaux qu'on pensait disparus (et qui ont réapparu)
6tbHySJJBYQ	3	586	1241947			24	La bête du Gévaudan : a-t-elle vraiment existé ?
lj461VlgMTQ	2	546	1178910			24	Les dinosaures ont-ils vraiment tous disparu ? (Non)
HarTn81wQNg	3	639	977460			24	Ganipote, petit homme rouge, Craqueuhhe : mythe ou réalité ?
Va6wS0XIEOk	0	713	930503			24	Le plus gros cambriolage de l'histoire
iXuTu2U9l9o	2	687	900747			24	Les requins sont-ils des tueurs en série ?
TaAM5MovXp0	0	598	856137			24	Les frites : françaises ou belges ?
MkVX3MIX5Zk	2	594	819405			24	Des virus préhistoriques refont surface
lAsYomVYJH4	3	510	772557			24	Y a-t-il un fantôme à l'Opéra de Paris ?
NeBKbJ-4TOA	2	569	769910			24	5 animaux avec des super-pouvoirs
jscGcHrbopc	2	1030	703473			24	Comment détecter l'IA ?
fR1ZmCzycQs	0	972	679731			24	Ils pensaient avoir commis le crime parfait
MkgEdDxPrJg	3	558	638362			24	Dracula a-t-il vraiment existé ?
RAYavfn0pJg	2	589	455389			24	Pourquoi le ciel est-il bleu ?
otatE_7qXIA	2	565	452430			24	Les pires parents du règne animal
E1S1_Wqqkhk	3	583	0			24	Triangle des Bermudes : mystère et disparitions
yB_qIysHS4E	3	1033	443554		76-165	26	Le mystère du kraken percé par les scientifiques
8_jllMZYqz4	3	649	310261			26	Le mystère du Loch Ness percé par les scientifiques
PigxeiOGI_k	3	791	262668			26	Le mystère de l'île de Pâques percé par les scientifiques
6dltNhU2ZZI	0	1745	251404		140-246	26	Marie Curie : l'histoire fascinante de la génie radioactive
myv79TOGQJo	3	1010	214914		99-181	26	Le mystère du triangle des Bermudes percé par les scientifiques
ir9KwNGtjTA	3	1181	204749		161-214	26	Le mystère des extraterrestres percé par les scientifiques
BrXnF0c3q2Q	2	1048	201218		636-719	26	Quel est l'impact de ChatGPT sur nos cerveaux ?
EfrF_P39HTk	0	1487	146442		68-164	26	Léonard de Vinci : celui qui avait 500 ans d'avance
IaqZ163VIME	2	1009	124719		122-206	26	Comment une invasion de fourmis a changé la savane
J9ztOoaKQss	3	901	77526			26	Le mystère de la conscience (presque) percé par les scientifiques
27KdDARTW10	3	737	73520		116-216	26	Le mystère de l'Atlantide percé par les scientifiques
5RTrRbDLH8c	3	1251	57151		228-317	26	Le mystère des cités d'or percé par les scientifiques
YEEBeuJmjzI	2	1328	46584		112-209	26	Le langage des baleines décrypté par le MIT
5l3mJRbbHgw	2	549	43406			26	Comment ce champignon réinitialise le cerveau
rtV6XNMbpJA	3	1488	26280		262-350,1467-1474	26	Le mystère de Tchernobyl en France
0mYm8vXewAY	2	1369	23030			26	L'incroyable vie de Jane Goodall, celle qui parlait aux chimpanzés
n2wpBN1YH8c	3	2039	1401894			27	77 endroits secrets oubliés de tous
yX4HH_3-iV8	3	523	1319315			27	L'anomalie géographique que personne ne peut expliquer
9IpRIlM1X58	0	2053	1205266			27	77 découvertes qui ont bouleversé le monde
w4_44h5Auow	3	2343	891087			27	77 lieux connus qui cachent un énorme secret
7Gt0bRwkX_A	3	874	631735			27	7 objets légendaires que tout le monde cherche encore
NjqfI-AWYkQ	3	3070	628312		32-41,159-289,3042-3064	27	Les lieux les plus paranormaux de France ?
Pt9uPIIhZxw	0	998	564577			27	7 expéditions légendaires incroyables
lebryKtVK2Y	3	760	522541			27	7 trésors sortis de la glace
UMzg46b7BNI	3	909	449982			27	7 cachettes et tunnels secrets insolites
DSao_NCPSlM	2	442	1094345			28	Avions : le scénario catastrophe
0e5LEse6oQ8	2	481	1058846			28	Montagne : le test spectaculaire des filets anti-éboulement
kpRG8W8Ej0k	2	754	708942			28	Édulcorants, jus de fruits, céréales : les pièges du sucre expliqués
CkYdfu-Z4NE	2	387	678506			28	Crash test : attachez vos ceintures !
KoQ6pLHJphw	2	1512	227153			28	Les bébés : comment ça marche ?
Q6_b5N_56Gk	0	1530	152704			28	Pourquoi les Bretons sont si uniques ?
c1RTDlvmhKc	0	958	146270			28	Pourquoi la citrouille est le symbole d'Halloween ?
Q9L-z2U59qs	0	567	130987	21		28	Le château de Chambord se fissure : enquête sur un monument en danger
wYJgfTpApvw	3	1519	106072			28	Fantômes, revenants, maisons hantées : que dit la science ?
z-t2dFiGlTY	2	1540	103105			28	Le monde fascinant des sous-marins militaires
4ej7Xtd7YFM	0	1534	98209			28	11 novembre : fin de la guerre, début des mémoires
KX4cdgWbr8w	2	1098	93918			28	Les Alpes s'effondrent sous nos yeux
6K93XOXaEYY	2	1998	43344			28	Les ours polaires du Svalbard
Z_dOelNJ44U	2	1038	38319			28	Pourquoi les feuilles changent de couleur en automne ?
JDXe4h9SUys	3	1027	36964	8		28	La Bretagne, les mystères de l'Ouest
90RYMBWnp2M	0	1528	31376			28	À la découverte de Jules Verne, maître de l'anticipation
Rf4VCuiOEYU	0	245	473807			29	Israël-Palestine : aux sources du conflit
u2tducMEM3M	0	302	222912			29	L'assassinat de John F. Kennedy
O_zOZPHcbdk	0	250	175996			29	De la fin de l'URSS à l'affirmation de la Russie
po7iuNe3S7I	0	257	103879			29	Mayotte, une île stratégique à l'histoire compliquée
NtF7NufSalM	0	263	64289			29	Le modèle de Clausewitz et la théorie de la guerre
NPLZt1kUIik	2	393	26170			29	Leibniz et Newton, le calcul infinitésimal
F-jkR2cz278	4	344	98694	730		31	Confiance en soi et affirmation de soi
y_UshMDcnV4	4	371	626622	730		31	Les émotions, c'est quoi ?
pyeXvjCVfy8	4	1575	1554237	4745		22	Joie, peur, tristesse, colère… que d'émotions !
xKFcHFP3tbQ	4	1575	183249	365		22	Comment maîtriser ses émotions ?
8eD30gemBbs	4	81	51556	3650		22	Comment prennent forme nos émotions ?
7RtMNSviRxk	4	76	17793	3650		22	Quels sont les effets du rire ?
DUGd4diH0Xo	4	102	51341	4015		30	Peut-on mesurer le bonheur ?
A9gFokK-4X8	4	180	164179	2920		32	C'est quoi, un ami ?
pLDZ7dD2sLc	4	111	432607	3650		30	C'est quoi vivre ensemble ?
urMz-iKUMe0	4	102	655845	2555		30	Pourquoi ce sont les parents qui décident ?
xZeS8Bwf_0w	4	821	14364	1095		29	Oral : gérer son stress
PdkUWNQZqHY	4	191	43382	1460		29	La santé mentale des jeunes
boQpWs9317Y	4	215	6372	365		29	Le Burn-Out scolaire
ARgdIANoddQ	4	189	7555	1460		29	L'écoanxiété : décryptage et solutions
RVB3PBPxMWg	4	1739	2582270	1095		13	Mieux apprendre et étudier : les vraies techniques scientifiques
058Spo5bBUg	4	413	171627	365		31	Apprendre à apprendre
wJ-ZRll0Thc	4	244	133440	1460		31	La mémoire : des méthodes pour apprendre ses leçons
tfXcUfP81w4	4	274	199255	1460		33	Aide ton cerveau à mieux apprendre !
a58osGe7MCI	4	540	1247336	1095		24	Trou de mémoire : Comment retrouver l'information perdue ?
jMfQq-DAZ-c	4	174	103372	1825		28	Comment préserver sa mémoire ?
Crh3MtpVZxM	4	1561	1436970	4015		22	Peut-on améliorer sa mémoire ?
8aq5xQsmxRk	4	102	160156	3650		30	À quoi sert le cerveau ?
_FPWZNj_qmg	4	102	572861	3650		30	À quoi ça sert l'école ?
yRCKUuVY3-g	4	718	285081	300		24	Tests de QI : Peut-on vraiment mesurer l'intelligence ?
4yggy1N3jQ8	4	102	2669573	4015		30	À quoi ça sert de dormir ?
ZtoAXkYw5eo	4	892	716681	365		24	Pourquoi on ronfle ? Pourquoi on dort ? Questions sur le sommeil
pnDczsX21-Q	4	1560	197607	730		22	Comment bien dormir ?
8e3FMC6Q3Lc	4	1538	130623	210		28	Pourquoi rêve-t-on et pourquoi oublions-nous nos rêves ?
JXyBwzw9nWw	4	102	284811	2920		30	Pourquoi passe-t-on de plus en plus de temps sur les écrans ?
OZjNmTWYNZ8	4	319	871428	1460		31	Le temps d'écran pour les enfants
vtQ2zI1-4Kk	4	102	611608	4015		30	Quels sont les dangers d'Internet ?
zeAjp6B_DNs	4	102	1935206	4015		30	C'est quoi le harcèlement à l'école ?
zUW3JyLtYsQ	4	102	578875	2920		30	C'est quoi le cyberharcèlement ?
zcqNNobJ6aE	4	926	298812	1825		24	Fake news contre cerveau
2y-gne5bBNY	4	102	1019942	4015		30	C'est quoi la puberté ?
dchDdYBKq2Q	4	102	1010868	3650		30	C'est quoi la dyslexie ?
lmW16ySRcPQ	4	102	866908	4015		30	C'est quoi l'autisme ?
cahMFlbRcfo	4	642	130757	60		34	5 trucs que j’aurais aimé savoir avant mon ADOLESCENCE (ne la gâche pas)
qyi5ZAvG2Ag	4	830	142042	365		34	3 trucs que j’aurais aimé savoir avant d'entrer au LYCÉE
8Ywo-vpzwT4	4	627	24548	365		34	Si T’as -20 Ans, Ces 5 Habitudes vont Changer ta Vie
M6U6jUZJQNc	4	571	68863	150		35	Si le Regard des Autres bride ton Potentiel, regarde cette vidéo (ft. Ethan Coll)
Z6UNcg7dqwU	4	620	73098	240		34	5 trucs que j'aurais aimé savoir pour avoir la ROUTINE DU SOIR PARFAITE
Tpcr_4ZoQKA	4	778	16470	365		34	Comment J’ai Transformé Mon Cerveau Grâce à la Lecture (tu peux me copier)
TATHMjMSGaw	4	727	156969	60		34	Si t’es sérieux pour 2027, commence ces 7 habitudes maintenant.
jGeAX8Gd9ug	4	189	129558	30		36	Les Habitudes du Matin Parfaites (Prouvées par la Science)
GpQA8JuYf4w	4	335	3235	0		36	Comment apprendre n'importe quoi plus vite
mKLniKtEFOs	4	262	13963	30		36	Comment PARLER à N'IMPORTE QUI (4 étapes)
InuWeW1I-Sk	4	361	3812	30		36	Comment Obliger ton Cerveau à être Toujours Motivé
GuAJ6sj5OFM	4	402	43476	30		36	Les 5 ERREURS que tu vas REGRETTER à 25 ans
PMNA3L9m9pM	4	289	6400	14		36	Les Habitudes Parfaites Qui Vont Te Rendre Méconnaissable
BAwbneK8s3Q	4	1728	39597	300		37	J’ai Testé les Habitudes les Plus Populaires Pendant 2 Ans (Tier List)
zcBeEkUwgEo	4	1073	64178	30		37	70 h de scroll : comment ça a détruit mon cerveau ?
xKq-TAzOrAc	4	842	83653	180		37	Comment votre chambre vous donne la flemme ?
P-jkYQSwOOw	4	968	170210	270		37	Comment rendre ta vie PLUS ADDICTIVE qu’un jeu vidéo ?
qvjbi3NkBCs	4	829	105852	90		37	Comment devenir OBSÉDÉ par son OBJECTIF ?
B3vkAx7aNeQ	4	1948	301077	30		38	Êtes-vous heureux ?
K96XVTJQ8xE	4	1644	138410	120		38	Voici la vraie histoire de Vice-Versa
Vg04HSjEbWI	4	1213	94250	30		38	Et si Raiponce parlait de vous ?
G69qF46fmHc	4	1098	197123	150		38	Le plus beau mensonge de Pixar
Tf7m1a2ly0A	4	1690	69269	60		38	Et si tu pouvais tout avoir, tout de suite ?
iarRi5ttZvU	4	717	389837	1095		39	Comment Être Plus DISCIPLINÉ - 6 Façons de Maîtriser l'Autodiscipline
B0vFSq3hBis	4	1107	1302694	1825		39	Les gagnants ont besoin de discipline, pas de motivation
aILwFj9-dwQ	4	1057	226842	1095		39	Miyamoto Musashi - Comment Construire votre Autodiscipline (4 clés importantes)
Wq08eXpOvq8	4	1362	16553	150		39	Arrête de te Forcer : on t'a Menti sur la Discipline
sDAfsfbUTr4	4	1949	59869	30		40	Quand tu arrêtes de t'inquiéter, tout commence à fonctionner
L5IzOPq2XJg	2	939	187014	5		41	Viens, on recrée la Terre de zéro
K8Ugw48gnNk	2	1505	586627	60		41	Comment Surveiller 8 Milliards d'Êtres Humains
U8q9R_CoBYo	1	2009	511605	120		41	Vous allez tuer un Homme (et je vais vous le prouver)
A8cdaKurEK0	1	1231	322056	270		41	L'Expérience de Pensée la Plus Terrifiante.
UUSmBMWk2sI	4	482	562169	1460		42	La méthode FEYNMAN - Masterclass #1
DC82uICmIKI	4	1296	1183232	365		43	Mes 5 Meilleurs Hacks de Cerveau pour la Rentrée
u6wu_iY4xd8	4	2340	346663	730		42	Le Palais Mental - Masterclass #2
wrFsapf0Enk	4	8798	50527175	730		44	KAIZEN: 1 an pour gravir l'Everest !
AV8IxzS7xU8	4	2077	5317178	730		44	1 an pour devenir meilleur (Kaizen Contenu Exclusif)
1Mnk9vBtmpw	4	214	269662	1825		45	Flemme de faire du sport ? regarde cette vidéo ! (motivation)
iHwYTzb8_SM	4	1940	462682	2555		6	Le développement personnel est-il une escroquerie ?
RkiZ88orTIo	4	2610	715637	730		6	Le stoïcisme : perdre sa colère
wi0AswO93I4	4	463	1652289	2920		46	Avoir confiance en soi en 5min - 6 faits scientifiques surprenants
vVJwq6C4ILM	4	905	319508	365		47	Le Secret Pour Avoir Confiance en Soi
WpsLBoUcl6c	4	4284	1808856	730		48	Et si j'avais (enfin) confiance en moi ? Avec Christophe André
2CVRBkwbsOc	4	1613	287107	330		49	Bonheur et confiance en soi
bayTbt_8aNc	5	960	1005067	3285		13	Les Ordinateurs Quantiques
82jOF4Q6gBU	5	1108	1813352	3650		13	Les théorèmes d'incomplétude de Gödel
r-RHHrrdbfM	5	1548	1266317	3285		13	La Conscience (avec Monsieur Phi)
gOQGkIVxv3w	5	1041	333978	1460		50	Intrication quantique (1/4) : le débat Bohr-Einstein
xduUcFflYX0	5	1041	174981	1460		50	Intrication quantique (2/4) : les inégalités de Bell
GznHE8sk9VM	5	1070	42077	730		20	La décohérence quantique, comment réconcilier quantique et classique
QQyEu_mEVI8	5	1601	42359	1825		20	L'indéterminisme quantique (contextualité, réalisme, superdéterminisme)
sg2BBldgKpo	5	389	302017	2555		51	Relativité Générale 1/8 - Ligne d'univers
WsPM-vdXmbY	5	953	488390	2190		51	La théorie Quantique des Champs
flz_aSIJS0A	5	758	261273	2190		51	Entropie et flèche du Temps
OSNBW41rFwY	5	828	326449	2190		51	Les Forces sont-elles des illusions ?
PmbNWJY6yQk	5	460	479399	3285		51	Le Vide
8WeT7PbW3S8	5	1289	78057	365		52	La physique quantique en images
vMnkmBCvGQc	5	1355	446639	3650		53	1+2+3+4+5+… = -1/12 ?
2CqApwhwcTc	5	1483	128094	3650		53	Les théorèmes d'incomplétude de Gödel
f13ZaZrfIUc	5	1172	545194	3650		53	Top 8 des monstres mathématiques
CeyQB9SDMVE	5	1114	376365	3650		54	Si la relativité générale m’était contée… (par Etienne Klein)
uqceIB-VHUk	5	4604	325318	2920		54	Introduction à la physique quantique, par Roland Lehoucq
JCfeEPTeSdA	5	5588	135574	3285		55	L'intrication quantique, par Alain Aspect
zjIC6jIQRKQ	5	6810	3519564	3285		56	L'Univers (1/11) : cours tout public d'Aurélien Barrau
ityDFGkw3dI	5	3994	808754	3285		56	L'Univers (2/11) : intro et mythes, Aurélien Barrau
6Oc-X4px5a4	5	840	945209	1825		57	Comprendre la physique quantique grâce au principe d'incertitude - Avec Étienne Klein
cJjmx3MEB3U	5	1774	1524837	730		49	La quantique change-t-elle notre réalité ?
Brj1LC42vLM	5	596	564735	1825		49	Le théorème de Gödel
hiLgnIx6e8Q	5	5246	153287	365		58	Physique quantique: à l'aube d'une nouvelle révolution
8FZca35-weA	6	1210	419421	270		59	Le génocide des Tutsis du Rwanda
XcgOjq2wqGQ	6	726	814024	2920		60	Génocide au Rwanda : quel rôle a joué la France ?
HJdNTQaGU5U	6	1087	2614260	365		60	Hiroshima, le choc nucléaire minute par minute
l8Fr6vOkjdE	6	1599	253212	365		49	6 août 1945 : Hiroshima
nNFKMte0mXQ	6	1619	517678	240		60	Tchernobyl, la catastrophe nucléaire minute par minute
a8XZA0nit7M	6	1595	928164	240		0	La catastrophe de Tchernobyl
jgu_xPmhN4Y	6	1277	532849	365		0	Hiroshima, la ville rasée par la bombe nucléaire
T9NyFT1Fz2g	6	1069	1533985	1825		0	Le calvaire des esclaves qui traversent l'Atlantique
tQtTz9ZLS_c	6	1556	786083	270		49	Est-il vrai que la morale a mis fin à l'esclavage ?
Gt_pLAxs-0U	6	1667	36115	730		49	L’esclavage a-t-il mené au racisme ?
7Vy1Cg5O5Pc	6	1650	420247	1460		13	L'expérience interdite : Milgram et la soumission à l'autorité
Dp_8O2FhoCY	6	1311	1426523	2555		0	Comment un pays sombre dans la dictature ? (Guerre d'Espagne)
ml0d7krNLAE	6	1654	1938767	2190		0	La Grande Famine irlandaise (1845-1851)
8BhT8m46dXQ	6	543	263688	1460		61	Le génocide des Arméniens (1915-1916)
5xAVxwcdkHM	6	902	595796	90		62	Ukraine : une nouvelle phase dans la guerre ?
StYBza8N_es	6	1678	774996	300		49	TDAH : dysfonctionnement cérébral ou social ?
rooFM4O_us8	6	3931	918748	2920		63	Gourou et secte : ils se sont fait endoctriner
2JH6TwaDYW4	6	8011	805304	3285		64	Jancovici : à quand la rupture énergétique ?
KrK9-mS3hFY	6	3157	85221	330		49	Faux et usage d'un faux antisémite
ghH6YWBU99k	6	8833	113921	730		65	Témoignage de Ginette Kolinka, déportée de France au camp d’Auschwitz-Birkenau
vE5JWMwteJg	6	1096	918343	1460		0	Les Protocoles des Sages de Sion : les Juifs veulent-ils dominer le monde ?
vvI0xTBRoh8	6	6611	246406	730		66	Comment le nazisme s'est normalisé en Allemagne ? - Entretien avec Christian Ingrao
qOYT1lbUbc8	6	1206	3155238	365		60	Attentats du 13-Novembre, le récit minute par minute
MVkvosRMRPA	7	463	217809	1095		67	La théorie de l'attachement : comment notre enfance affecte notre vie
4JOc7jC2Zas	7	1293	171569	1460		68	Guérir des blessures d'attachement: les 4 types d'attachement, avec Gwenaëlle Persiaux, psychologue
MTxjvhTL-RU	7	1816	71002	365		57	L'attachement : ce lien vital qui façonne l'avenir des enfants
ibyrS3q5lxY	7	1412	128592	1460		68	Guérir des blessures d'attachement : l'attachement désorganisé, avec Gwenaëlle Persiaux, psychologue
Hpaa0afI_tk	7	1108	172820	1460		68	Guérir des blessures d'attachement: l'attachement anxieux, avec Gwenaëlle Persiaux, psychologue
bEyj4ATWZyg	7	715	267701	3650		69	Attachement - PsyKonnaissance #5
mi6EZ1X_BE8	7	1163	227179	3650		69	L'attachement et ses problèmes - PsykoCouac #8
t8vBMfgxwCQ	7	509	1964657	2555		23	POURQUOI ON TOMBE AMOUREUX ?
rDAXN09xISg	7	307	666209	2190		70	Que se passe-t-il dans le cerveau quand on tombe amoureux ?
JRXXfTwQs4I	7	1823	79382	210		49	L’amour aujourd’hui : comment ça marche ? | Twist | ARTE
WAw3D8xtC6c	7	1575	348252	365		42	6 Expériences stylées sur le Cerveau à propos de l'Amour !
JnDuOMauXBk	7	492	9025	365		57	🧠 Dopamine, ocytocine : comment l’amour contrôle notre cerveau
yoKzkjwqP_U	7	505	405948	730		24	Pourquoi tombe-t-on amoureux ?
11O4oEteWOg	7	487	102969	730		57	Pourquoi tombe-t-on amoureux ?
di8MewR_nMs	7	1267	528787	365		71	Les BIAIS COGNITIFS, expliqués simplement
Clpws2LVcUU	7	696	441761	210		49	Déjouer ses biais cognitifs avec Albert Moukheiber | ARTE
JGsUQdGX_qM	7	279	298219	2190		70	Comment les biais cognitifs trompent notre cerveau
MdrBI9_7I6Q	7	7380	17382	365		11	Comment se débarrasser des biais cognitifs? [TenL 152]
NpLkntJv5Rw	7	2662	55374	3		69	Pourquoi y a des "épidémies/modes"? HPI, TSA, TDA...
nxjlKPe545I	7	692	183072	3650		69	Trouble de la personnalité - PsykoCouac #1
WWfOHtkjcD0	7	965	160108	90		69	Pourquoi t'es bloqué dans ta tête?
DvcjbX3v8zE	7	2800	90419	30		69	Comment se débloquer dans la vie?
fnswvV0PLvg	7	958	237102	2190		69	La bipolarité - PsykoCouac #20
YE41BLOAQk0	7	1140	152153	1825		69	Trouble de la personnalité antisociale - Psykocouac #26
ajpZlWBC0PQ	7	1519	483281	2190		69	TDAH (adulte, modèles et traitements) - PsykoCouac #7.2
RAaUlcKWJec	7	866	130360	2920		69	Stress post traumatique - PsykoCouac #14
ICSWs7PlN4g	7	830	990259	3285		69	Borderline (trouble de la personnalité) - PsykoCouac #1.1
4kiwNqFe1ck	7	2201	380038	2555		69	Borderline questions avancées Partie 1 - PsykoCouac #1.3
mex4n_uQ41c	7	982	218973	3650		69	TDAH - PsykoCouac #7
mA3EWEu98mM	7	679	62659	1460		69	Les troubles prémenstruels - PsykoCouac #31
rKCpxuliYdM	7	964	371058	3650		69	Trouble anxieux généralisé - PsykoCouac #3
fh5W7cZ9b4c	7	785	90609	2555		69	Jalousie/Syndrome d'othello - PsykoCouac #17
EO8HoWdY9Ms	7	627	153321	3285		69	Dépression et cerveau - Psykocouac #9.1
fbbM33WvcXs	7	996	609560	3285		69	La dépression - Psykocouac #9
OqbWsGAL0ZE	7	760	38162	2190		69	Phobie - PsykoCouac #22
GDgKwLgOY1M	7	914	240672	3285		69	Anxiété sociale - Psykocouac #10
4CAjKNNEo-A	7	1597	72671	60		69	Faut-il brûler les "faux" autistes?
Qfdb9Qh_KSM	7	746	96267	3285		69	Un régime, ça fait grossir - PsyKonnaissance #7
Qiqe7p8DWDI	7	923	91736	2555		69	L'anxiété chez les enfants - Psykonnaissance #18
UTytHX0bSpc	7	665	88383	1095		69	L'estime de soi? - Psykonnaissance #37.1
oFrrJ8UJQmk	7	669	81460	1095		69	Ça fait quoi de croire en soi? - Psykonnaissance #37.2
qknMmg7ThoI	7	908	63692	730		69	Découvrir ta personnalité - Psykonnaissance #42
0VluoJGmoUI	7	888	47745	1460		69	Ca sert à quoi les rêves? - Psykonnaissance #35
r9UwT149d7Q	7	389	55940	3650		69	Pourquoi on va mieux avec une thérapie de merde? - Psykonnaissance #4
X_tOcC84yiA	7	1286	167855	3650		69	Education et attachement - PsyKonnaissance #6
WLAKG2ccilU	7	881	124209	1095		69	Remonter son estime de soi - Psykonnaissance #37.3
Uc3kGU-_0QI	7	890	155132	2555		69	Procrastination - Psykonnaissance #16
z7JL8hu5tEo	7	749	143502	3285		69	Pourquoi un con reste con? Règles d'apprentissage - Psykonnaissance #8
POqXU9Uyrj4	7	571	140293	3650		69	Gestion des émotions pour les nuls (principe de base!!!)  - Psykonnaissance #3
-291z_DCKto	7	913	133806	730		69	Pourquoi tu es attirant? - Psykonnaissance #44
PglwJzJPvkA	7	861	22096	365		69	Pourquoi la pauvreté est lié à la criminalité  - Psykonnaissance #56
Tm9P54eW9cM	7	644	26998	1460		69	Pourquoi on pleure de joie? - Psykonnaissance #34
Pf7xyK-HFfY	7	827	21846	210		69	Pourquoi tu raisonnes mal? -  Psykonnaissance #61
nUPhiymt0zM	7	1591	49403	730		69	Les psys, ça sert à rien donc on fait quoi? - Psykonnaissance #49
80T7k5dgKsY	7	354	35271	365		69	L'amour de soi est pas essentiel - Psykonnaissance #57
1KUxzFLtvRA	7	973	68590	730		69	Deviens qui tu es - Psykonnaissance #43
iffBUsxl0QA	7	366	56197	4380		72	Qu'est-ce qu'une psychothérapie ? - PSYCHE #2
CymiMzUg8yc	7	556	31980	4380		72	Les différentes formes de psychothérapie - PSYCHE #3
lB-TNTYDzzU	7	504	65592	4015		72	5 questions sur les hallucinations (Pr JARDRI) - PSYCHE #9
tpT9ADfqj0Y	7	936	235191	4015		72	Psychopathe, sociopathe, et alors ? - PSYCHOPTIK #3
se4--W5qZsw	7	466	70839	4015		72	L'effet Placebo - PSYCHE #8
dAv2fP5x25Y	7	925	51780	3285		72	La psychothérapie sert-elle à quelque chose ? (Pr B. Falissard)
wtAUCfF5OjU	7	613	190087	4380		72	L'effet Lucifer - PSYCHE #5
lyTDDEgIjsI	7	692	63487	2920		72	DANS LA TÊTE D'UN COMPLOTISTE △
yAWbzUeoykw	7	936	50323	4380		72	Le traitement du PTSD - PSYCHOPTIK #1bis
KMNXqj3QmxU	7	1212	341376	3285		72	6 BULLSHITS sur la DÉPRESSION - PSYCHOPTIK #5
MhWR-dcL71w	7	1020	133167	4380		72	Le PTSD - PSYCHOPTIK #1
qzXMnAVDmGk	7	1246	358334	4015		72	Personne n'est schizophrène ! - PSYCHOPTIK #4
TNOZQazdEsM	7	1486	158365	3285		72	LE TROUBLE BIPOLAIRE (let's play) - PSYCHOPTIK #6
YC_WgxJQ1DE	7	481	102275	3285		72	Le syndrome de l'opossum - PSYCHE #14
CJWV5t44OfE	7	1993	37670	3285		72	Pascale, Trouble bipolaire & addictions
2I40kcAQOl0	7	456	37523	4015		72	Stanley de Bergerac et les Cyranoïdes - PSYCHE #7
9SoU0Eu7Joo	7	648	78142	4015		72	Freud VS Neurosciences ROUND 1 : la conversion hystérique - PSYCHE #6
AjS7sgxdsOg	7	1003	97892	3650		72	Inside Out - FOVEA #4
3cSVYR14xAg	7	853	80446	4380		72	I... comme Icare & l'expérience de MILGRAM - FOVEA #2
Qgve4bL6rPc	7	818	51822	4380		72	Valse avec Bachir - FOVEA #1
n7fKUhI4Qtg	7	698	79612	3650		72	We Need To Talk About Kevin - FOVEA #5
NCKwP4CCB60	7	242	21393	4015		72	PSYCHE HS - J'ai mal à l'être humain / Grand Corps Malade
nn91SvmL4EU	7	1432	44271	4380		72	La vibrothérapie - PSYSTORY #2
76NGwkOmdbE	7	572	126746	4380		72	Les fous dangereux, mythe ou réalité ? - PSYCHE #4
agPsi-i7L-s	7	852	26388	3285		72	DES ÉLECTRODES DANS LE CERVEAU ? (ft Dr F. CYPRIEN) - PSYCHE #15
wif7gcgGYsg	7	735	70719	3650		72	Le cannabis rend-il schizophrène ? (Pr Benyamina) - PSYCHE #12
3jstrH6isCs	7	658	1143019	1460		73	Un psychiatre analyse des scènes de films | Science vs Fiction
TII2BzHOic0	7	280	72161	365		70	La vérité sur... les psychologues
U_uR41-o7G8	7	847	1462662	730		73	Une paléontologue analyse des films | Science vs Fiction
imaFtqdc4Xg	7	1027	1432958	730		73	Un épidémiologiste analyse des films | Science vs Fiction
Ehi08DU_IFw	7	701	1298429	1095		73	Une historienne du Moyen Âge analyse des films | Science vs Fiction
OmNchphK8nA	7	763	1095744	1095		73	Un astrophysicien analyse des films sur l'espace | Science VS Fiction
lBLgJWv1MaQ	7	742	1353325	1095		73	Un spécialiste des pirates analyse des films | Science vs Fiction
x2Pwj5He7Pk	7	1259	888167	730		73	Une météorologue analyse des films catastrophe | Science vs Fiction
k8r0y3bQMWg	7	946	1959939	730		73	Un expert de la mafia analyse des films | Science vs Fiction
rG9D0JH0fjc	7	438	1986870	1460		73	Une chimiste analyse des films et séries (Fight Club, Breaking Bad...) | Science vs Fiction
Oc6s5RfyGxU	7	1073	1412479	730		73	Un égyptologue analyse des films | Science vs Fiction
IsGuWWxqohA	7	734	940583	1095		73	Un ex-négociateur du GIGN analyse des scènes de films 🎬 | Science vs Fiction
rp0Gx-UU-PU	7	377	430208	1460		73	Un spécialiste des requins analyse des scènes de films 🦈 | Science vs Fiction
xSHwDpIwKHU	7	384	1936376	1825		73	Un spécialiste du nucléaire analyse des scènes de films | Science vs Fiction
py3Q3KZ2T88	7	724	7761635	1095		73	Un ex-commando marine analyse des films | Science vs Fiction
B2TT8zjtJP0	7	1134	1719158	730		73	Une médecin légiste analyse des séries cultes | Science vs Fiction
wKN1wVydKVE	7	1163	2230775	730		73	Un expert en survie analyse des films | Science vs Fiction
qoHPpucANqk	7	806	863490	1095		73	Une spécialiste du Far West analyse des films | Science VS Fiction
2b-QHU7cxgk	7	954	1619862	1095		73	Un ex-espion de la DGSE analyse des films | Science vs Fiction
BwDhv2C8vH4	7	1697	545700	14		71	Comment notre cerveau mesure le temps qui passe ?
uoovOlxmNqc	7	1473	1091304	30		71	L'étrange science de la mode des prénoms
hmo2uQbpdbI	7	1151	757670	365		71	Les 3 lois de L'ATTRACTION SOCIALE
Eh7l4Gvx054	7	671	1361948	1825		71	10 niveaux de foule expliqués avec des tomates
7AktPjxLe8k	7	1274	787303	1460		71	Peut-on s'organiser SANS CHEF ?
EsrDF98FsUk	7	943	1743954	1825		71	4 tests psychologiques indispensables pour mieux vous connaître
mhLKT4D2YvI	7	1095	647760	1095		71	Les pires mouvements de foule expliqués par la science
EcYcIAaTeRA	7	1237	380663	1460		71	La foule peut-elle être CRÉATIVE ?
Y-1qLR2w60M	7	1381	719508	730		71	Combien faut-il de personnes pour lancer UNE RÉVOLUTION ? ✊✊✊
HHCiNPtR1NI	7	988	513906	2190		71	Peut-on prédire les futurs crimes ?
8J1opDS1otY	7	1509	431573	210		71	Expérience sociale : qui faut-il sauver ?
Jtmo3T98eQw	7	1056	1018621	730		71	Comment gérer 3 millions de pèlerins à La Mecque ?
YO2QqBLfmXM	7	1231	670089	1095		71	100 personnes testent une méthode d'INTELLIGENCE COLLECTIVE
ppSrAHoGwrI	7	972	494284	1825		71	Les musiques populaires sont-elles vraiment mieux que les autres ?
LegJZ1r8IAA	7	556	221476	2555		71	Ethologie, physique et psychologie des foules | EPISODE #3
za9-l0dSNOA	7	1459	26452	210		74	L’incroyable intelligence des animaux expliquée - C Jamy
lSxguYfM78Y	7	1695	1556233	1460		49	Les animaux ont-ils conscience d’eux-mêmes ? | 42, la réponse à presque tout | ARTE
RqSiVZ0TyHQ	7	1658	342434	730		49	Les animaux gouvernent-ils mieux que nous ? | 42 - La réponse à presque tout | ARTE
6nUlr8IfkRY	7	4449	8406	2920		57	A la recherche des émotions animales
DUCa2YeyHK0	7	1561	95753	730		22	Comment fonctionne notre cerveau ? - C'est pas sorcier
FV3yEe62a8s	7	3531	105653	730		54	Fondamental ! À la recherche du Futur | EP3 | Les recherches sur le cerveau
qWr8yA-ZhBI	7	1561	1648157	4745		22	C'est pas sorcier -CERVEAU 1 : LES SORCIERS SE PRENNENT LA TETE
MbASYRdSNlI	7	298	33934	1460		75	C'est quoi le cerveau ? - Les neurosciences - Les Bons Profs
bu4vQSR4ge4	7	1297	991763	1460		49	Suis-je mon cerveau ? | Albert Moukheiber,  docteur en neurosciences | Les idées larges | ARTE
iB2XT9SHBm4	7	367	13262	1460		75	Qu'est-ce que la mémoire ? - Les neurosciences - Les Bons Profs
B1wRCAJQAiY	7	3613	14068	1460		54	[Conférence] Cerveau et mémoire : une histoire hippocampique
p0wAVz_KQZ0	7	429	54551	365		57	Non, apprendre par cœur n'est pas très efficace 🧠🤷 (1/6) | Votre cerveau, saison 11
ahUcDG9jvqo	7	889	7281	365		57	Comment votre mémoire reconstruit le passé (🧩 6/6) | Votre cerveau, saison 11
Ve5qyxaLkvQ	7	287	20414	365		67	La théorie de l'apprentissage social selon Albert Bandura
s3J1hUKjhwA	7	1721	678034	730		57	Comprendre et déjouer les mécanismes de l'emprise
Yd514Hg5dZg	7	318	19981	365		67	Les 7 principes de la persuasion psychologique selon Cialdini
dfGJnQGrG5w	7	2924	1063087	3285		68	Pervers narcissiques : les démasquer et les fuir, avec Anne Clotilde Ziégler, psychologue
6lIxGzHbdjs	7	1216	332236	2920		69	Narcissisme (trouble de la personnalité) - PsykoCouac #27
HYjpXyDr2eQ	7	3506	558132	1095		63	L'enfer de la jalousie maladive ! - Ca commence aujourd'hui
x_U_Ot80BuA	7	2800	16218	1460		68	L'incapacité d'être seul : comment la reconnaitre et acquérir la capacité d'une solitude sereine
3j0U0pCHMXI	7	5358	731671	30		49	Solitude, le mal d’une génération | Documentaire | ARTE
zmSgp2iaVIQ	7	1586	107493	730		49	Comprendre la peur | Kids | ARTE
DWZsvNAUgjk	7	3496	149079	365		46	Se libérer de ses peurs grâce aux neurosciences et oser vivre la vie qui t'inspire (Conférence)
YmayXGMIUO0	7	278	222765	1095		70	Phobie sociale : un psychiatre explique comment la dépasser
YhRwnh7qdH4	7	1614	62373	210		49	Bonheur et peur | Unhappy | ARTE
Np1aGaLlKCY	7	802	181331	365		70	Comment surmonter la peur de l'échec - Brut Mental avec Patrick Mouratoglou
nqANSGKUrHw	7	3806	889359	90		48	Êtes-vous complice de vos propres angoisses ? Avec le Dr Philippe Presles
GfCGVEvpcLU	7	5775	10131	300		58	Le mystère des rêves. Entre neurosciences et psychiatrie
KkXaM240AKQ	7	613	39287	2920		69	Deuil prolongé - PsykoCouac #13
XQqeLO1ohgY	7	278	10710	730		67	Les effets du cannabis sur le cerveau des adolescents
zxuywo-dybM	7	3239	513765	1460		68	Transgénérationnel : quand les traumas de nos ancêtres vivent en nous, avec Bruno Clavier
3_XrYK9fTAo	7	1784	654072	730		49	Le stress nous fait-il du bien ? | 42, la réponse à presque tout | ARTE
v5YcH5X5Xgo	7	1576	2123815	365		49	Qu’est-ce qui nous rend dépressifs ? | 42 - La réponse à presque tout | ARTE
sJXwy2-8nLc	7	1637	365046	365		49	La dépression : prédisposition ou influence de l’environnement ? | Les questions qui fâchent | ARTE
6xacRIlONNY	7	2973	42321	1095		68	Dépression : symptômes, causes et moyens d'en guérir, avec Hugo Bottemanne, psychiatre et chercheur
U4lUeECqqds	7	498	139323	730		76	LA DÉPRESSION
lmBAtg6Gz-0	7	3860	23638	270		68	Anxiété & dépression : causes profondes, mécanismes & solutions : Gwenaëlle Persiaux & Yoanna Micoud
JP1s9v_o14E	7	639	73601	730		57	Comment la dépression transforme votre perception (1/6) | Votre cerveau, saison 8
6RKuSAA9cB8	7	328	24196	1095		67	Les 5 grands traits de personnalité
jLOIohWDMAE	7	286	33496	365		67	Vygotsky: La théorie du développement cognitif par les interactions sociales
OW9urGG_4X4	7	299	44936	1095		67	Les 8 étapes du développement psychosocial selon Erik Erikson
aL2jhZTVNtc	7	287	48152	1095		67	L'effet Pygmalion
-ltEGJ4dJxc	7	387	10211	365		67	Les 6 stades du développement moral selon Lawrence Kohlberg
TxARXAGn-_k	7	423	219998	1095		67	La théorie du développement cognitif de Piaget
PoLlQ_tzbkU	7	331	11232	730		67	Motivation extrinsèque et intrinsèque
5Zxz4X3iRqg	7	320	40130	730		67	Trouble de la personnalité borderline
UkNdeKTHajY	7	283	2824	180		67	Le cycle de l'abus : les 4 phases d'une relation toxique
giLUUjTopA4	7	253	15407	365		67	Le conditionnement opérant de Skinner : Récompenses et punitions
Hf-DhUDOMwY	7	394	1777	270		67	La science de l'enseignement
F2xB50TFOs4	7	314	69100	365		67	Les 5 lois de la stupidité humaine selon Cipolla
y_zYwmtpxbE	7	296	8436	240		67	Le conditionnement classique selon Ivan Pavlov
W3MsyoWrGlc	7	347	29408	1095		67	Négligence et traumatisme : La vie des enfants oubliés
roG41-EPQSA	7	370	23241	1095		67	La théorie de Carl Jung sur les introvertis, les extravertis et les ambivertis
6l11-u1K-kU	7	353	3395	120		67	Le schéma de Piaget : comment nous adaptons les informations à notre façon de penser.
qJhV6AUUcKw	7	386	21919	1095		67	Les personnalités de la TRIADE NOIRE : NARCISSISME, MACHIAVELISME ET PSYCHOPATHIE
Nl5ReQMx7a0	7	264	7140	730		67	La clôture de Chesterton : ne détruisez pas ce que vous ne comprenez pas !
zV90jA1s_60	7	365	6075	730		67	Troubles de l’attention et hyperactivité de l'enfance à l'âge adulte
ZeHy2Yrpiyk	7	342	4564	365		67	Les techniques de brainstorming : Comment innover en groupe ?
ai55kEcwL3Q	7	348	15625	730		67	Les troubles obsessionnels compulsifs (TOC), qu'est-ce que c'est ?
D3JYX_sRmTw	7	269	27727	1095		67	L'effet de halo : Le super pouvoir de la beauté
_aPESK1Gzcw	7	313	8592	365		67	Le choc culturel et les 4 étapes de l'adaptation
xYp_3d62inw	7	445	191351	1095		67	Les 5 styles de parentalité et leurs effets sur la vie
fdC07ES7Lq8	7	317	11571	1095		67	Mentalité évolutive vs mentalité fixe
l5jChb5Jnvk	7	263	33323	1095		67	La taxonomie de Bloom : Structurer le parcours d'apprentissage
OfSAsS5FAaw	7	437	53868	730		67	Faut-il sauver le garçon ? Les opinions différentes de 4 grands penseurs
JlEp2KL7F3s	7	253	6828	365		67	Pourquoi sommes-nous violents ? Les causes sociales de la violence selon Sapolsky
Mcwm8GredXg	7	355	41899	365		67	L'expérience de l'Univers 25
67Rq5I3jQyI	7	321	6705	730		67	Troubles du Déficit de l'Attention avec Hyperactivité (TDAH) : Signes, symptômes, solutions
1VGUi_D8YQE	7	471	3192	365		67	L’obésité : choix ou fatalité ? Quelles sont les vraies causes ?
eL7G0gIw7OU	7	533	24449	1095		67	La méthode scientifique : Étapes, exemples, astuces et exercices
a638l_FS-2M	7	283	2633	730		67	Rythmes circadiens : pourquoi les adolescents sont fatigués à l’école ?
OjDuZU1a-XA	7	375	10811	730		67	Les 5 étapes du développement de l'enfant selon Rousseau
pMcezlD5HuU	7	574	236222	365		67	Capitalisme ou socialisme : lequel fonctionne vraiment ?
jtgpBw3UPnA	7	499	53908	730		57	L’attention (1/6) | Votre cerveau, saison 6
X5Up2UUI7V0	7	4240	9303	14		68	Noël et loyautés familiales : Apprendre à s'écouter sans culpabiliser, avec Pauline Martin-Chave
SecDhM5a0Vc	7	3796	3109	21		68	"J'ai perdu mon bébé 6 jours après sa naissance" : Traverser le deuil, avec Charlotte Attry
TJYWRoQP7oc	7	4004	10832	30		68	Traumas en creux : ce qui nous a manqué dans l'enfance est-il forcément un traumatisme ?
Hy2HFYUwyB4	7	3959	12841	30		68	Dénouer les souffrances en soi pour se libérer et se transformer, Jeanne-Laure Proudhon
UMGgy7Aw0bs	7	4209	19365	60		68	Pourquoi nous adaptons-nous à une société qui nous fait souffrir? Dr Rougemont-Bücking, psychiatre
t3XCXos9vYk	7	4187	53702	90		68	Manques affectifs dans l'enfance : des traumas invisibles qui impactent toute la vie
plIG8tsF3bU	7	4209	27455	365		68	Émotions envahissantes, cauchemars, anxiété, dépression... identifier et guérir le psychotrauma
yKFQ-WchKYg	7	4573	541129	1460		68	Se libérer de la blessure d'abandon, apprendre à se donner soi-même ce qui a manqué,Valérie Beaufort
VFMh6oIk65M	7	2571	44616	730		68	Se libérer de son moi toxique pour guérir de son passé, avec Marie-Estelle Dupont (rediffusion)
kmfB4Zgen0E	7	4174	5624	270		68	Manque d'estime de soi, autosabotage..les déceler grâce aux symptômes du corps & retrouver confiance
o4fUUNCjt3Q	7	5214	70632	180		68	"Je passais du besoin d'amour au besoin de solitude": Guérir nos liens blessés, témoignage d'une psy
3_v2-_Gyq58	7	3806	64087	1095		68	Guérir le psychotrauma & (re)construire l'estime de soi, avec Yoanna Micoud, psychologue clinicienne
l3h6pTloaBQ	7	3491	30559	365		68	Je m'aime, je m'écoute et prends soin de moi, Saverio Tomasella, psychanalyste & psychothérapeute
AaVrgUdUutg	7	4242	100356	180		68	Traumas en creux : Chercher à l'extérieur ce qui manque en soi (suradaptation, reconnaissance...)
cKO8E-sUMZY	7	3613	464107	1460		68	"L'Anti-mère" ; Se libérer des liens familiaux toxiques pour se réaliser, avec Marie-Estelle Dupont
16chkz20bHs	7	3514	62406	90		68	Comprendre vraiment les HPI : Intelligence émotionnelle & intuitive, métacognition, hypersensibilité
AEzKgHqdU4w	7	3728	270037	21		48	Et si on restait en couple pour les mauvaises raisons ? Avec la psychologue Marie-Estelle Dupont
nW4wAls5LRY	7	2626	88786	365		48	Ce que personne ne dit sur la folie, avec la psychologue Sabrina Philippe
ETxV02hKKE4	7	3250	186110	30		48	Comment peut-on aimer son enfant et ne plus le supporter ? Avec la psychologue Caroline Goldman
M09YmUzDwO8	7	4127	461336	365		48	Que cache votre besoin de reconnaissance ? Avec le philosophe Charles Pépin
YqLRqSebI3s	7	3751	66660	3		48	Violette Dorange : comment se relever quand on a l’impression d’avoir déçu tout le monde ?
027OyziHB98	7	4216	170074	10		48	Et si le secret du bonheur était de ne plus rien espérer ? Avec André Comte-Sponville
hgiqiVnYXjc	7	4022	654010	180		48	À force de chercher un sens à votre vie, vous avez oublié de la vivre ! avec Albert Moukheiber
BcMYiKF-3Co	7	3127	50792	8		48	Hugo Clément : faut-il accepter d’être détesté pour défendre ses convictions ?
gGVwvYNt3Co	7	3111	362228	60		48	Suffit-il de comprendre pourquoi on va mal pour aller mieux ? Avec David Castello-Lopes
iV_LwoqVRjs	7	3007	161094	365		48	Sommes-nous vraiment libres ? Se libérer des injonctions avec la philosophe Julia de Funès
aBw33ck9h64	7	3789	404867	60		48	À force de scroller, votre cerveau va-t-il finir par exploser ? Avec le psychiatre Raphaël Gaillard
9rmyJlj7Io0	7	3623	470749	90		48	Êtes-vous dans une relation toxique sans le savoir ? Avec Christèle Albaret
PkWtJihTgDk	7	3547	64751	330		48	Les plus grandes erreurs qu'on fait en tant que parents, avec Félicité de Carayon
EnSCKoaQV68	7	3200	308100	270		48	Pourquoi je me gâche la vie sans le savoir ? avec Maud Ankaoua
FuOsZbJSPZQ	7	3528	483649	120		48	Que ressent-on vraiment quand on meurt ? Avec l'ingénieure Fabienne Raoul
0fZehPiUVAs	7	3070	101200	365		48	Addiction, obésité : quand le corps reflète notre mal-être intérieur - Anna Roy
uAYdZ9VF_RM	7	566	90686	1460		57	Votre cerveau perd les pédales : le facteur stress, avec Albert Moukheiber (6/6) | saison 1
q8Hi478uMww	7	529	6370	1460		77	Comportement 5: Modifier les comportements
HkfBXWT6WYo	7	1765	198389	365		57	Comment agir sur notre bonne humeur
9TCc8h4Dnrk	7	528	99922	365		57	Un piège invisible : comprendre ce qu'est le contrôle coercitif
-fdbfWWnLMw	7	2231	141392	365		57	Pourquoi la santé mentale explose aujourd’hui ?
iAt7OYKEJcs	7	1932	87276	1825		57	De quoi parlent nos rêves et que disent-ils de nous ?
-4IeaMK4Wto	7	1632	111755	1095		57	Réapprendre à (bien) se parler
xjaF4x-dfFI	7	2427	78369	1095		57	Comment lire Lacan aujourd'hui ?
f15aRSnnY3s	7	1720	205808	365		57	Origine, diagnostic, prises en charge : le point sur les troubles du spectre autistique
lQsNrwK9Esk	7	1958	1524926	150		78	Pourquoi est-ce qu'on s'attache à des pixels ?
GnmzcahoJ18	7	1005	1583465	270		78	1089 pixels pour comprendre que vous n'existez pas.
ZP7T6WAK3Ow	7	2299	6801438	730		78	L'horreur existentielle de l'usine à trombones.
bE4_0VfBPDQ	7	908	69869	365		69	Pourquoi ton amoureuse/eux se barre - Psykonnaissance #53
YGCrQXV6Mrs	7	2151	2348485	365		78	Le jour où un virus a tué 1.000.000 de joueurs.
FHG4fO4wxi4	7	2132	3350427	30		78	Les IA d’OpenAI ont piraté OpenAI. Voilà comment.
Gvz8WvKfVtY	7	3617	50566	730		68	Construire des liens d'attachement sécures & sortir des relations toxiques, G. Persiaux & Y. Micoud
zSk5uOXGMqo	7	1539	2026494	13		78	Les dimensions expliquées par un stickman (qui souffre (à peine (il s'y fera))).
9dE2KVWHw-0	7	475	80912	1825		49	Mesurer le bonheur | Data Science | ARTE
b_v6YfaC5gU	7	3202	1504284	2190		6	FREUD - L'inconscient
6WQ9sqIHBCA	7	660	843029	4015		13	Le libre-arbitre existe-t-il ?
ybHmEr_5Zc8	7	687	64746	4015		11	La Tronche de : Hygiène Mentale
tN0vWiHwQvM	7	1154	57043	180		76	EST CE QUE TIKTOK NOUS POURRIT LE CERVEAU ?
Yo5vRHJ5y0Y	5	3301	2765815	365		78	Le jour où l'Homme a battu la machine.
Ol4scIWw_V4	5	2567	1227563	21		79	Si vous parlez à une IA tous les jours, regardez cette vidéo (avec Bruno Patino)
j2JDvXvymBQ	5	2351	2040456	180		78	Comment comprendre le langage des aliens ?
m7TUewww3fo	5	1977	2210415	365		78	Serina : Le Grand Simulateur d'Évolution.
eMn43As24Bo	5	2042	4285668	730		78	Le Jeu de la Vie
cKkFzGMfWA8	5	1401	1978730	300		78	Le Jeu de la Vie 2.0
foabbu6v7ok	5	1403	2311500	90		78	Visite eͪẍt̶̜̯ṟ̑aͨ͟ord́̀i͕̾̄n͓̳͗ạͯi_̹r͕ė͊͗ d'une Bibliothèque-Univers.
LQFkUjYzOn8	5	467	741263	4015		80	La quatrième dimension #1 - Définition - Micmaths
BAvgZWWizlw	5	1223	112047	365		81	Cet OBJET dépasse les capacités de votre CERVEAU ! - On Se l'Demande #160 - Le JDE
IbV0UoXXcOY	5	1116	644010	4015		80	La quatrième dimension #2 - Représenter la 4D - Micmaths
sgMwD9fzk80	5	1097	333207	4015		80	La quatrième dimension #4 - L'hypercube - Micmaths
mYSMM3hw-yk	5	940	389908	4015		80	La quatrième dimension #3 - Les curiosités de la 4D - Micmaths
Ed-1-HigzTw	5	1397	157189	365		80	2025, la quatrième dimension et les 1000$ de Conway - Micmaths
kDZBO9eriOM	5	716	134098	730		80	Les identités remarquables en 4D - Micmaths
Ufx9x-JzZjQ	5	585	221474	1095		49	Alicia Boole au pays des polytopes | Voyages au pays des maths | ARTE
f0e-Soo1qFQ	5	961	1438525	1825		51	La théorie des Cordes
rXhzeKh8yBk	5	1208	2331640	4015		13	La Théorie des Cordes
UymE_JEO-lM	5	1774	1729574	365		49	Vivons-nous dans un multivers ? | 42, la réponse à presque tout | ARTE
37M2Cv5RZsM	5	1068	1055289	1460		18	Univers Parallèles et MULTIVERS, combien sont-ils ?
l6qcSTNbJuw	5	893	1762019	1825		51	Que verrait-on en tombant dans un Trou Noir ?
VxvrPOlaDR8	5	1053	229223	30		81	Le coeur des TROUS NOIRS est ABSURDE - On Se l'Demande #216 - Le JDE
EkE229ybABc	5	731	748343	1825		51	Où va le temps dans un Trou noir ?
fjFga88ivUU	5	680	476610	1095		18	Notre univers est-il à l’intérieur d’un trou noir ?
QpppDWL3z-w	5	990	535412	1825		51	Le Rayonnement de Hawking
fxU87uwJZvg	5	5231	586047	2555		54	[Conférence] L'énigme de la matière et de l'énergie noires
M5X_Ijxm2bw	5	837	2983220	3285		13	La Matière Noire
aKsxgnHNCfU	5	1203	461297	1095		18	Les mystères de la matière noire
UVk3_e7xSz4	5	1413	1659578	2555		21	🪐Qu'est-ce que la matière noire ?
RSTqgD8gFxo	5	1317	127874	2920		56	MATIÈRE NOIRE et ÉNERGIE NOIRE, Aurélien Barrau et V. Pouzard
-FaRaTHZfgU	5	1123	243152	120		81	On a TROUVÉ la MATIÈRE NOIRE ! - On Se l'Demande #207 - Le JDE
VE0dyCLTLcQ	5	269	187315	3650		51	L'Énergie sombre
130ryGKmf8o	5	1296	2016486	3285		56	Qu'y avait-il avant le Big Bang ? Par Aurélien Barrau.
4ARQCrlJwUM	5	4996	274735	2920		56	Avant le Big Bang et au-delà de l'horizon par Aurélien Barrau
EIineP-ZGas	5	1008	106146	3285		53	Certains ensembles sont ni finis, ni infinis ! Infini 23
xqSKawORrPo	5	1143	172300	3650		53	La diagonale dévastatrice de Cantor | Infini 16
9i8JbISAh-U	5	945	141250	3650		53	0,9999... = 1 ??? Infini 2
Ap10Gb2_wcc	5	914	231081	3650		53	1+2+4+8+16+... = -1 ??? Infini 4
WjaoT69T4js	5	1267	83615	3285		53	5 mathématiques alternatives | Infini 20
WG8H5zAfxow	5	1134	62761	3650		53	Les fractions sont partout et nulle part | Infini 12
TVJw_pTMxiI	5	801	220168	3650		53	Les nombres archi-méga-super géants | Infini 1
oKprCgIKWxo	5	1268	188713	3650		53	1+1=2 (en arithmétique de Peano) | Infini 13
MP8P6b1qyTc	5	838	104909	3650		53	La quête mathématique de l'infiniment petit | Infini 7
eOehH6H42Es	5	1078	160945	3650		53	L'analyse de Fourier | Infini 9
ba4E6EMagj0	5	1233	62546	3285		53	La théorie des types | Infini 24
6WF6IMN8m3A	5	1306	91706	3650		53	Le théorème de Goodstein | Infini 14
jZXWv0th4qA	5	1025	75081	3285		53	Les maths : invention ou découverte ? Infini 22
5VepnhwLfSw	5	1049	301763	3650		53	4 paradoxes de la logique mathématique | Infini 17
-4iFWhzU230	5	1963	62045	3285		53	Qu'est ce qu'un nombre dans ZF ? 🌶️ 🌶️
aYSAezs1xOQ	5	973	64288	3285		53	Les isomorphismes | Infini 21
02rHA_Ay13M	5	648	918041	1825		49	Cap sur l’hypothèse de Riemann | Voyages au pays des maths | ARTE
dNpdMYB8pZs	5	824	845427	3650		82	Deux (deux ?) minutes pour... l'hypothèse de Riemann
KvculWl-jhE	5	1019	1570150	2555		13	L'Hypothèse de Riemann
BPzke-129PM	5	1516	90348	365		83	L'HYPOTHÈSE DE RIEMANN : UNE ENIGME À 1 MILLION DE DOLLARS ! #CMH48
czY7sp5c_Xs	5	593	1042874	1825		49	La conjecture de Poincaré  | Voyages au pays des maths | ARTE
ev8zusJ7BCg	5	543	465184	1095		49	Les statistiques vues de biais | Voyages au pays des maths | ARTE
vGlx2pbRWoc	5	1565	905207	365		49	Pouvons-nous "sentir" le temps ? | 42 - La réponse à presque tout | ARTE
EedRLTlOp20	5	254	186578	3650		19	Le temps existe t-il ? - Scilabus 38
4lf9xFKoT8Y	5	4220	514711	4745		54	Le temps existe-t-il ?
rNUwjlXR8fg	5	779	502276	3285		51	La Relativité restreinte
M86YM6QA4-M	5	2155	3669048	3285		13	La Théorie de Relativité Restreinte d'Einstein
E5LvA8FHBxs	5	1879	2284114	2920		13	La Relativité Générale
efQNpe7GOAw	5	823	744549	2920		51	La Relativité générale
J3FYIgIvJuE	5	440	178324	2555		51	Relativité Générale 3/8 - Géodésiques
9fUwhR9ANfQ	5	439	216798	2555		51	Relativité Générale 2/8 - Vitesse spatiotemporelle
7hXdlNZJ_BY	5	693	626330	2190		51	Une nouvelle façon d'illustrer la Relativité Générale
cjMfVe8wScM	5	665	529385	1825		51	Visualiser la "dilatation" du temps
nOuDInZRVhY	5	670	300844	2920		51	Géodésiques et Relativité
UGVmRhzNUdQ	5	498	108077	2555		51	Relativité Générale 6/8 - Flux d'énergie
7zHoVF9m-xU	5	990	162958	2555		51	Relativité Générale 8/8 - Résumé et Applications
SGE8T1o0IKs	5	432	148288	2555		51	Relativité Générale 7/8 - L'équation d'Einstein
NVOEnu2X71s	5	859	170599	2555		51	Relativité Générale 4/8 - Métrique
_iZ9cl0CCA8	5	628	133896	2555		51	Relativité Générale 5/8 - Courbure
Tbe1PvySeus	5	937	500349	1095		51	Les Rotations de l'espace-temps
fDeqvjgQ46s	5	912	338616	1460		51	La Supersymétrie
Va-WLeObSSo	5	295	180153	3650		51	La Superposition quantique
21RiZ39Y1Vk	5	262	137634	3650		51	La Décohérence quantique
M2OxySiJh3g	5	1189	207970	730		51	Le Spin | ft. @Thomaths et @antoinebrgt
5QQHwyzwxyE	5	941	286113	1825		51	Électrodynamique quantique et Diagrammes de Feynman
2t6oGDIBZSE	5	1238	100173	1095		84	Peut-on RESSENTIR la PHYSIQUE QUANTIQUE ? Avec  @ScienceClic  et  @SarahCoponat  I ARTE
feu644HOgIY	5	604	309472	3285		51	Quarks et chromodynamique
YzQhjOLLuAs	5	1089	547357	2920		51	30 Questions scientifiques
_vt9P0nKCWo	5	360	296824	3650		51	La dualité Onde-Corpuscule
kEOwUAIYWXI	5	1386	50560	365		51	Vos questions sur le Spin #1 | ft. @Thomaths et @antoinebrgt
PqZyHgm6o-c	5	935	373225	1825		51	Les Symétries de l'univers
wh2dxoUh5P4	5	3008	332390	730		50	HEISENBERG  (1/3) : Naissance de la Mécanique Quantique
LGbuBkSODpk	5	882	4935	120		50	GALILEE : le savant qui a fait trembler l'Eglise
Tye0mDFoeuo	5	3117	152777	365		50	HEISENBERG  (2/3) : Le Principe d'Incertitude
ozedyOdwlK4	5	4140	69013	365		50	HEISENBERG  (3/3) : Le Programme Nucléaire d'Hitler
M1FwsQ00gC8	5	888	22817	365		50	MECANIQUE QUANTIQUE : le récap'
SIwN9T010Tg	5	1075	191706	1460		50	INTRICATION QUANTIQUE (3/4) : Les expériences d'Aspect
WWL7B3XP7bU	5	1121	115838	1095		50	INTRICATION QUANTIQUE (4/4) : La 2nde Révolution Quantique
rNdWOXQ8V4A	5	330	166058	2555		54	[Comment ça marche ?] Un ordinateur quantique
trWrEWfhTVg	5	1207	1681823	3650		13	Le deep learning
2kbAId70b_I	5	788	195633	365		51	La Physique de l'Intelligence artificielle
8qL2lSQd9L8	5	1436	109628	2920		53	Les réseaux de neurones | Intelligence artificielle 41
DrjkjPVf7Bw	5	836	209977	3285		53	Humains versus machines | Intelligence Artificielle 1
ACWEAdi7wAo	5	1545	87357	2920		53	La logique ne suffit pas | Intelligence Artificielle 6
zlPWnNxBUCY	5	1497	114741	3285		53	La machine de Turing | Intelligence Artificielle  4
Ee8gLwVCPxg	5	1132	80126	2920		53	Régression et classification linéaire | Intelligence Artificielle 9
eiIHO3b6zL8	5	985	27464	2920		53	L'IA sera assoiffée de pouvoir | Intelligence Artificielle 37
0NbyYOcIwAY	5	1207	49238	2920		53	Satanés facteurs de confusion !! Intelligence Artificielle 16
WtJl5ez0hfY	5	1374	41637	2920		53	Les explications ad hoc (dimension VC) | Intelligence Artificielle 14
Q9-vDFvDdfg	5	1000	53261	2920		53	La descente de gradient (stochastique) | Intelligence artificielle 42
rGaJDdeeahg	5	1017	35911	2920		53	Le théorème fondamental de l'apprentissage statistique | Intelligence Artificielle 15
6C-10uUqanI	5	1435	66519	2920		53	La singularité | Intelligence Artificielle 24
7Mq--HyVydA	5	1164	49844	2920		53	Hypersphères | Intelligence Artificielle 19 (ft. @ElJj)
lYXQvHhfKuM	5	2206	121474	1460		53	5 IA surpuissantes
x22oI81jyTQ	5	1401	26287	2920		53	Hacker l'IA | Intelligence Artificielle 39 (ft. El Mahdi El Mhamdi)
oh4PNaT5s3c	5	1243	30268	2920		53	Régularisation et robustesse | Intelligence Artificielle 18
u6Z8w9aNjTI	5	1431	75689	2920		53	L'émergence de l'intelligence | Intelligence Artificielle 5 (ft.@PasseScience)
ueNXjAdt018	5	12682	30735	21		53	CRYPTOCALYPSE - Les IA ont-elles cassé la cryptographie ?
Tbap_3ZjbK4	5	5737	152649	4015		54	Peut-on décoder la conscience ?
PzzHjh6GS2k	5	5905	104377	1095		58	Semaine du cerveau: La conscience dans tous ses états
8Cbh6L4N-do	5	557	959568	3650		21	🪐Sommes-nous seuls dans l'Univers ? - Le paradoxe de Fermi
ghe5VKi64dI	5	703	1070736	1460		18	Le paradoxe de Fermi: les superprédateurs extraterrestres
HR3fLfHu9U4	5	1492	349757	365		13	L'ARN aux Origines de la Vie sur Terre ? — Le Monde à ARN
YrOyRCD7M14	5	1458	2245164	2920		13	Effet Papillon et Théorie du Chaos
3Ho9WgeX-cA	5	607	368707	1095		49	La théorie du chaos - De l'ordre dans le désordre | Voyages au pays des maths | ARTE
BgO2_zn-CgA	5	1181	51748	0		81	SpaceX a TUÉ l’Europe - Le Journal de la Starbase #426 - Le JDE
sHYpuFzbgik	5	1153	130304	1		81	STARSHIP 16e vol : les PLUS belles images des 2 étages RÉCUPÉRÉS ! - Flash info JDS 16e vol - JDE
hKt1zzHU3I8	5	1353	69436	2		81	L’ordinateur APOLLO ne pouvait pas traiter autant de DONNÉES - On Se l'Demande #227 - Le JDE
cmehEH24WvM	5	1206	62832	4		81	1er booster en Floride ! Le HLS sur la Lune avec un JOYSTICK ? - Le Journal de la Starbase #425 -JDE
IG_BtFAPzpU	5	1018	79301	5		81	La SOUTE du vaisseau SECRET chinois PHOTOGRAPHIÉE depuis l'ESPACE - Le Journal de l'Espace #371
FfX2pogBIaE	5	1077	110366	7		81	SpaceX tente la première récupération INTÉGRALE - Le Journal de la Starbase #424 - Le JDE
7_D2xdB73Ng	5	1065	168310	9		81	Un MONDE PERDU découvert sous le DÉSERT - On Se l'Demande #230 - Le JDE
ab5W8bJGXfE	5	1044	62441	11		81	STARSHIP: la 1ʳᵉ traversée en mer du booster vers la FLORIDE, 1er tir ? - Le Journal de la Starbase
WIRflE4eGYE	5	1088	70104	12		81	CHINE : un SATELLITE tire un projectile sur un MISSILE ! - Le Journal de l'Espace #370 - Actus
XJOdkF96bIE	5	1092	277078	21		81	Ce laboratoire Japonais a révélé un UNIVERS INVISIBLE - On Se l'Demande #223 - Le JDE
cHG8BNTh_r0	5	1025	57445	120		81	Le STARSHIP est PRÊT pour son RATTRAPAGE ! - Le Journal de la Starbase #384 - Le JDE
7wbgGPKGTHU	5	1429	568672	240		81	Que deviennent les COBAYES de la CRYOGÉNISATION ? - On Se l'Demande #192 - Le JDE
iA-zFGrqY5Q	5	906	85197	120		81	SpaceX va TENTER ce que PERSONNE n'a jamais OSÉ ! - Le Journal de la Starbase #389 - Le JDE
lk_427h3E_8	5	1259	216766	365		81	BIENTÔT un nouvel ÂGE de GLACE ? - On Se l'Demande #170 - Le JDE
GzEV2xWY3Kw	5	1503	223279	150		81	On a les plans du MOTEUR à ANTIMATIÈRE ! - On Se l'Demande #204 - Le JDE
hO6TDp6WzXY	5	765	86233	14		81	STARSHIP : Starbase pleine à craquer mais SpaceX a tout PRÉVU ! - Le Journal de la Starbase #421
JS1a47xg83g	5	1116	72673	300		81	AIR FORCE ONE frappé par une arme mystérieuse ! - On Se l'Demande #183 - Le JDE
zPSDgTGZFjE	5	1081	77949	300		81	L'ARME spatiale qui TERRIFIE l'Amérique - On Se l'Demande #182 - Le JDE
4a-OLbLPBjs	5	854	71902	90		81	Le STARSHIP est prêt à voler, mais il lui manque une AUTORISATION - Le Journal de la Starbase #397
HTurlL7T4lg	5	1139	152112	14		81	HYPÉRION ne se laisse pas APPROCHER ! - On Se l'Demande #224 - Le JDE
GX6AdHXAfY4	5	1097	103350	30		81	La NASA dévoile la cabine du STARSHIP LUNAIRE ! - Le Journal de la Starbase #410 - Le JDE
qyk3yRiaIRE	5	1453	29772	365		20	La localité en physique fondamentale (Bell, intrication) - Passe-science #67
0tBScDTj0n0	5	734	216399	3650		82	Deux (deux ?) minutes pour... l'hydre de Kirby & Paris
rxPTXj-QgPQ	5	1079	157802	3650		82	À quoi ça sert les maths ? ft Internet
e6uLDvUUs8A	5	2640	315915	730		82	Le plus grand de tous les nombres ?! - Deux (deux ?) minutes pour...
dRS4eatZM9M	5	2719	314201	1825		82	Les mathématiques de Futurama - ChouxRom' Cine Club #06
v9Y8HOdGkJQ	5	1044	2105679	2555		82	Résoudre Navier-Stokes à 8 ans ? - Chouxrom' Ciné Club #05
343uIM0pqSE	5	762	288064	3285		82	Deux (deux?) minutes pour... le théorème de Jordan
9rUUs8SlaOE	5	1905	148783	365		82	De la (NP) difficulté de Zelda, et autres problèmes mathématiques dans les jeux Nintendo - CJVC #01
BP2G28694z8	5	919	389219	2190		82	La conjecture de Syracuse - Deux (deux ?) minutes pour...
VRAJNLPAiEY	5	646	230462	4015		82	Deux (deux ?) minutes pour... le IIIe problème de Hilbert
wNxyn6tVXbs	5	1136	94858	1825		82	Nuées d'oiseaux, chips paraboliques et feux de forêts : 31 trucs mathématiques un peu random
2MdIEpm0Xms	5	1641	152411	730		82	Elle démontre la conjecture de Goldbach ? - CCC #09
ku6bCLx9roY	5	1726	541421	1095		82	Aux origines du nombre d'or - Deux (deux ?) minutes pour...
VgNUGxBDxUA	5	1343	359825	2555		82	Deux (deux?) minutes pour la quadrature du cercle
etzcN6g-vNY	5	949	330774	3285		82	Deux (deux ?) minutes pour... les nombres de Catalan
L1vDkUziBpw	5	504	203148	4015		82	Deux (deux ?) minutes pour l'escargot de Gardner
fzyd02CXf-I	5	1168	330583	3650		82	Deux (deux ?) minutes pour... Le théorème de Banach-Tarski
NEVapv8c-SM	5	1440	250120	1095		82	La conjecture de Birch & Swinnerton-Dyer - Deux (deux ?) minutes pour...
-dDUta-Jrwc	5	1042	39948	730		85	Le Spin (avec ScienceClic et Scientia Egregia)
HuUyL6TqqsA	5	4022	208312	30		86	J’ai enfin vu la physique quantique de mes propres yeux… (C’est encore plus flippant que prévu)
wcjwXf1-8wY	5	2949	70517	60		86	L’incroyable ingénierie derrière la machine Enigma nazie
q1_HmZtPsbQ	5	2004	30663	30		86	La relativité est encore bien plus étrange qu’on ne le pensait...
y9ag2jbb7b0	5	2105	101127	60		86	La fibre optique, c’est encore plus cool que je ne le pensais
tTXC3bBrL1w	5	2123	7471	730		86	Quelque Chose De Bizarre Se Passe Quand Vous Suivez Les Mathématiques D’Einstein
kqatJ_5T3sI	5	3273	94231	240		86	Ce que nous avons de plus proche d’une technologie extraterrestre
cM0-O9ZiHTA	5	1757	36707	300		86	Que se passe-t-il si tu ralentis sans arrêt ?
RecM_YtVcDE	5	2052	196469	730		86	Pourquoi Il Était Presque Impossible De Créer La LED Bleue
ZNbrQM14do8	0	1281	283067	3		0	La technologie ne nous sauvera pas
Ndjm5CwS3PY	0	1774	684482	10		0	Il n'y a pas toujours eu des riches et des pauvres
8CgiJyFkNH0	0	1235	210220	14		0	Comment convertir tout un continent ?
nyhhl8b5wR4	0	1326	556765	14		0	On rétablit la vérité sur Pearl Harbor
kf5yHoK16DE	0	2016	353167	21		0	Le futur n’a pas toujours existé
9edr73CxBPs	0	1354	209189	21		0	La folle histoire du Moulin Rouge
4I0jGw-BcLc	0	1612	241527	30		0	La stratégie redoutable de Final Fantasy
NHWzUSDW71c	0	3229	493898	30		0	Qui a réellement coulé le Titanic ?
nwQ0u7B9Md0	0	1681	449070	30		0	Les plus grands vols de l’histoire
f0WA5pY6gdA	0	795	74648	2		66	L'Arcom va-t-elle forcer les youtubeurs à donner le micro à l'extrême droite ?
KirckCvdmHU	0	1070	308094	120		0	3 cobayes humains malgré eux
3GXzrwQB3Wc	0	1451	785228	60		0	Ce que vous n'avez pas vu dans Dune
HU924waw5Ac	0	1221	354558	180		0	Les faces cachées de la Révolution américaine
-XV9qCGRJX8	0	1243	321236	730		0	La drôle de vie des langues mortes
de6X9uwpKYM	0	937	592132	730		0	Poser un lapin, avoir un nom à coucher dehors, faire une nuit blanche…- Les expressions anciennes
Sox3dF7Rch4	0	1071	1381706	2555		0	LES EMPEREURS ROMAINS SONT-ILS TOUS FOUS ?
jeezS2hObuY	0	832	672811	1825		0	La mythique histoire des 3 royaumes - Histoire de la Chine
e9v70IlHF3o	0	2390	3944124	1825		0	La Commune de Paris - 1871
fdeJ6jAqjl0	0	1929	462599	365		0	La chute de l'Empire - Les Guerres Napoléoniennes (1808-1815)
J8dlkVR4sMg	0	871	1235268	4380		0	Les 3 rois et leurs drôles de passions - Nota Bene #8
t-gsikROUBg	0	1458	1040239	730		0	Toutes les morts des empereurs romains
jzSV0aNEyH0	0	1127	1013046	1825		0	L'Histoire du Mali : le royaume le plus riche du Moyen Age ?
67mH952iR6Q	0	1387	627211	730		0	Non, les Romains n'ont pas tout copié sur les Grecs ! - La fondation de Rome
cKd5GWK7yrc	0	798	686365	1095		0	Comment les Anglais ont-ils colonisé l'Inde ? (1757-1947)
ak1BjKjmhTk	0	1189	737463	1095		0	La mort d'Alexandre le Grand, et après ? - Les royaumes des Diadoques
9_TDS_Us5dw	0	1003	962886	365		0	Trouver un job au Moyen Âge et dans l'Antiquité ?
fSCyGf4XWy0	0	1152	624384	1460		0	Le coup d'État de Napoléon III - Comprendre la IIe République : partie 2
bNTNv72QF04	0	2674	1238517	2190		0	Combien de temps pour un Paris/Marseille dans l’Empire Romain ?
nrxSqQY49_c	0	1631	1175860	365		0	Bataille de Carrhes : une des pires défaites de l'armée romaine
WZ78khR3NuA	0	1896	1002559	2555		0	Trois véritables histoires d'Age of Empires II
FnnHosMMVuo	0	1265	535363	730		0	Napoléon et la Franc-maçonnerie
EPiq1UAsOAc	0	980	377058	365		0	Alfred le Grand, le cauchemar des vikings
Fho0ydjD4II	0	1133	677756	1825		0	La guerre de Cent Ans : 3 personnages, 3 guerres différentes
fbKCnLt1o-I	0	1236	3459938	2190		0	La grande peste noire du Moyen Âge
vpfblioVmZg	0	1351	1038385	1460		0	Comment voyage-t-on au Moyen Âge ? - Partie 1
5jh3zo6XTVM	0	2264	1464010	730		0	Quelle est la véritable place de l'Église au Moyen Âge ?
fuYIazCKPZE	0	1352	1484950	1825		0	Les mérovingiens : les premiers rois du Moyen Âge !
0Z8VR0x-3io	0	1297	638905	1095		0	Pourquoi on voyage au Moyen Âge ? - Partie 2
D9_HxoW_CYk	0	915	1632406	3285		0	RICHES VS PAUVRES - Les Loisirs au Moyen Âge - Nota Bene #25
s-atCUyPnas	0	1245	305381	365		0	5 abbés du Moyen Âge plus PUISSANTS que des rois !
rMMrViBuTso	0	990	317153	1460		0	L'art de la Baston au Moyen Âge - Les manuscrits d'armes
QtGhbfrhP2k	0	1064	3646198	2190		0	Comment on dormait au Moyen Âge ?
VTl_OyBfckc	0	1266	628738	1460		0	Les services secrets Vikings : espionnage au Moyen Âge !
wRwRfUWcBFM	0	2204	1752068	1825		0	Le dernier duel judiciaire du Moyen Âge
_U1v-5HAWT8	0	1519	252348	365		66	Une médecine douteuse mais efficace au Haut Moyen Âge ?
epA8V_YTdQs	0	1120	372956	1095		0	L'héritage inattendu de Guillaume le Conquérant
oICyXfno7uA	0	836	451375	1095		0	Les insultes drôles du Moyen Âge
6lL43BSnsI8	0	6793	99485	1095		66	À quoi ressemblait l'Angleterre à la fin du Moyen Âge ? - Entretien avec Aude Mairey
yLADpwx5NSo	0	1179	459119	270		0	Les chantiers de construction dans la Rome antique
40BjlLQ_NCY	0	1259	1146613	2190		0	Les invasions barbares, un mythe ?
oPc4z_wUKsM	0	1628	2188611	2190		0	5 idées reçues sur l'Egypte antique - Nota Bene
oK4Y3jmmL_Y	0	1240	1568472	1460		0	Comment on vivait dans l'Égypte ancienne ?
c4janJZygNk	0	1088	689386	730		0	Des dieux romains au christianisme, l'évolution de la religion romaine
oyOWWLvmdf0	0	992	938813	1825		0	La terrible chute de la capitale des Gaules - La bataille de Lugdunum (Lyon)
iHxS82ZNm6I	0	1099	201388	730		0	Cette machine antique est utilisée PARTOUT autour de nous !
5D0ZRnaQsVw	0	675	283279	1095		0	Le business très lucratif des gladiateurs
LMutn9qsVQ4	0	1339	1014823	1095		0	L'incroyable bataille d'Alésia - La guerre des Gaules
OXmZL5htLwA	0	1053	1120020	2920		0	Sparte VS Athènes - L'Odyssey du Péloponnèse
ck-ioV6RQFs	0	945	208177	330		0	Le bleu n’existait pas dans l’Antiquité
rVnJWGYXqqo	0	1252	518284	1095		0	5 inventions futuristes des Grecs anciens
X4zAk2qEgNg	0	4002	175913	1095		1	D'où viennent les drag queens et les drag kings ? ✨
tiHnYvrcwWA	0	5367	429867	300		1	L'enfer d'Instagram en voyage
gzxdZsT6Lpg	0	1847	341395	365		1	Pourquoi on n'a pas le droit de tromper ? Ça vient d'où ? (oui, y'a une explication)
NCeS16K3UKc	0	2892	117424	365		1	Le plus DANGEREUX de tous les BG - DERNIER RELOOKING MYTHOLOGIQUE EVER
IwPQCz96-3Y	0	896	41498	0		2	Pourquoi la Soirée canadienne est devenue virale ? | L'Histoire nous le dira # 356
O8hiOOOXXh4	0	822	30919	3		2	La Côte d’Azur est une invention (et ça a marché) | L'Histoire nous le dira # 355
790GBHtqyAo	0	987	63699	14		2	Quand le Canada enfermait des soldats nazis | L'Histoire nous le dira # 353
quwq_yrBwCo	0	2248	171919	21		2	Pourquoi les polyvalentes ont l'air de prisons au Québec ? | L'Histoire nous le dira # 352
d64bW12F1AQ	0	851	122862	21		2	Le Kraft Dinner est né dans la misère… et c'est pas le seul ! | L'Histoire nous le dira # 351
U3yf2hMLWU0	0	1049	68249	30		2	Le crime qui a inventé l’emballage sécurisé | L'Histoire nous le dira # 350
SAy-06U0gjk	0	1929	105346	10		2	Le plus grand aéroport du monde est devenu un fantôme | L'Histoire nous le dira # 354
qt9QtcQZKDU	0	2409	115013	365		2	Quand le Tsar tombe : La première révolution russe de 1917 | L'Histoire nous le dira # 294
k4rEfuefGWw	0	822	324611	730		2	Concours des pires conneries de l'humanité: Darwin Awards ! | L'Histoire nous le dira # 263
UtFcKkLJf6E	0	1126	1698193	1825		2	La mort atroce d’Élisabeth | L'Histoire nous le dira # 172
JPGm_iqeYsk	0	554	1241425	2190		2	L’hiver le plus meurtrier de l’histoire : 1709 | L'Histoire nous le dira # 123
cJaVCY_uPmQ	0	934	108672	210		2	Ce que personne ne dit sur Tim Hortons | L'Histoire nous le dira # 321
tDU8ICT7KTU	0	3385	94085	365		2	Révolutions industrielles : moteurs de progrès ou d’injustice ? | L'Histoire nous le dira # 276
U6hkLFGcnIw	0	2161	44358	180		2	Comment a commencé la Révolution américaine ? | L'Histoire nous le dira # 327
Um8qfwV6pD4	0	4399	41383	21		3	Un temps d'apprentissages - De 1848 à 1870, épisode 8
I16uGUj-L8I	0	10649	31193	12		3	Sarkozy, la Libye et les victimes du DC-10 - Entretien avec Constantin Maxudian
qhjdFTi3h1Y	0	2789	177980	3285		3	La Gironde, la Montagne... et les autres (janvier-juillet 1793) - La Révolution française, épisode 5
3-qFiENipe4	0	6797	98537	30		66	Mythes et légendes du Titanic - Entretien avec Antoine Resche
P1FcmFxDgmk	0	4239	71839	730		3	Espoirs et déceptions (février-avril 1848) – De 1848 à 1870, épisode 1
vLpLYVhIcOI	0	2528	195322	3650		3	Quand le PS est-il passé à droite ? - Veni Vidi Sensi #6
YjX1YRhWkYA	0	2454	68185	2190		3	Le Titanic nazi - Veni Vidi Sensi #16
KyOanrrSLhk	0	3050	73010	1460		3	1816-1820 : une Restauration « libérale » ? - De 1814 à 1848, épisode 4
nBzi4ueXs8U	0	3328	48923	365		3	Comment renaît l'Empire (1851-1852) - De 1848 à 1870, épisode 4
_UISsKzn4Qo	0	2302	521860	1		87	Le syndrome qui rend l'humanité folle
EknAF8VH-FQ	0	1955	435974	30		87	Pourquoi l'humanité a écrasé toutes les autres espèces ?
rSU-SbiNsdI	0	706	237469	30		87	toute l'histoire de charlemagne (en gros)
mO7sLLHKa0A	0	1884	355356	30		87	Prédire le futur... grâce à l'histoire
84q669o1cWE	0	2314	1420493	90		87	L'autre problème derrière LEGEND
TN4BkaziyXQ	0	1902	707543	90		87	L'objet le plus mal compris de l'archéologie
FC4ev4PKkGU	0	1745	400615	150		87	Des astronautes ont retrouvé l'Atlantide, par hasard
Gj9GmTUCi1Y	0	1673	391078	180		87	Voici ce qu’il faut faire pour sauver l’humanité
sAFpkK3g88M	0	1897	352617	180		87	Comment prouver que vous êtes bien vous
qrw2iuaZCnY	0	2370	306115	240		87	Les expériences secrètes pour reprogrammer un cerveau
fCE_f8OSMxw	0	2295	612289	365		87	Le mensonge involontaire qui a détruit notre vision du passé
Pf36fD8GdU8	0	2262	1124178	1095		87	Les gens du passé étaient-ils bêtes ?
kPZP0KAyD6U	0	2900	665269	365		87	Pourquoi vous ne vous trouvez pas assez joli(e)
yneX5yARKNc	0	2380	371112	365		87	Les expériences scientifiques les plus horribles de l’Histoire
24TtzD8oIZY	0	2235	2159725	365		87	Le trou temporel inexplicable de la préhistoire
-7cc542PREw	0	2196	662201	365		87	Ce qu'on a (vraiment) retrouvé sous les pyramides
TQdn2lon-jw	0	3090	869016	365		87	Comment HItler a presque trouvé l'Atlantide
EcKSCPA82z4	0	2300	529233	300		87	Die Glocke : l'arme nazie qui tuait ses scientifiques
xCiDWfgWcFs	0	1878	628510	365		87	Comment nos ancêtres ont pu survivre sans ces objets ?
Otcg29ZdKkY	0	2592	434753	365		87	L'Histoire se répète (et comment ça va finir)
UnBpONRv5VM	0	2361	1173093	365		87	Y a t-il eu une civilisation avancée AVANT nous ? L'hypothèse Silurienne
f0FNuLEEik4	0	2143	1231369	1095		87	L'armée d’hommes-singes de Staline, l'expérience folle du Dr Ivanov
jNSD9UaN0zM	0	3737	963869	730		87	Comment savoir si notre univers est une simulation
BCJjFS7bLZM	0	1854	773189	730		87	Pourquoi le corps humain est-il complètement cheaté ?
FEsSIF6bitg	0	1370	746506	1460		87	Que penseront les gens du futur de... nous ?
Au7DPVUpc6A	0	1102	1725612	1095		0	La Révolution Française de 1789 à 1792
D8fel30lK78	0	534	712080	1460		31	La Révolution française CM1 - CM2 - Histoire
3wdLZMkNTe4	0	1122	711230	1095		0	La Révolution Française de 1792 à 1799
ZnJfjjpWwfQ	0	587	69090	365		31	La Seconde Guerre mondiale CM2 - CM1 - Cycle 3 - Histoire
lKU7i3iY2Qs	0	527	571547	1825		61	Les grandes étapes de la Première Guerre mondiale
3LrPAz4cjh0	0	1702	11363971	4745		22	C'est pas sorcier - GUERRE DE 14-18
U0T4AjrYrq4	0	342	250661	1460		87	toute la première guerre mondiale en gros
iZU3OAcMEp0	0	1702	304066	365		22	Comment a débuté la Première Guerre mondiale ? - C'est pas sorcier
QLt0ITu64FQ	0	1579	1690552	1825		0	La cité interdite - Histoire de la Chine
UPNflAIpci0	0	7386	179451	1825		66	Comment est né l'Empire de Chine ? Entretien avec Arnaud Bertrand, archéologue et Sinologue
TppkZGWZFHw	0	662	2535521	1825		60	Comment Napoléon a conquis (et perdu) l’Europe
c8w_ogsIZEA	0	1166	489071	210		0	10 clichés sur les croisades qu'il faut absolument oublier
j8nz2jolI4U	0	1535	92548	180		74	Vikings : histoire d’une civilisation légendaire - C Jamy
3bqK2TboKDg	0	611	842631	1460		73	Un spécialiste analyse des films sur les vikings (avec Hycarius) | Science vs Fiction
wwGugVLaCxw	0	1046	701353	2190		0	Qui étaient vraiment les Vikings ?  - Assassin's Creed Valhalla
p9RcJUbUdwg	0	1757	948359	730		0	Olmèques, Mayas, Teotihuacan, Aztèques, c'est quoi la différence ?
W3MF7VoPIrc	0	1741	37912	365		22	Le peuple maya savait lire l’avenir ? - C'est pas sorcier
gGUnduAn80g	0	825	1242330	2920		0	POURQUOI LES MAYAS ONT DISPARU ?
3ye7BxnqAEc	0	1741	982787	4745		22	C'est pas sorcier -MAYAS
JBZgJBmifxE	0	7077	100166	730		66	Qui sont vraiment les Mayas ? - Entretien avec Johann Begel
8RwnrNSqa_A	1	868	104365	2555		5	Une affirmation extraordinaire requiert PLUS que des preuves extraordinaires | Hume - Dixit #3
D2NMITS1YO4	1	5414	145582	2555		5	Des raisons d'être heureux | Greg Egan
j2zv4jlo2Nw	1	2935	218226	730		5	IA consciente : ce que les sciences peuvent (ou non) nous en dire
5dS1D_X5xRg	1	1027	134917	2555		5	Le RÉALISME SCIENTIFIQUE et la montre d'Einstein | Grain de philo #24
HrdIuwChv64	1	645	80383	2555		5	Leibniz : meilleur avocat du meilleur des mondes | Grain de philo #28
LKJJpvdqkFA	1	3541	539326	1825		5	Cette histoire va vous retourner le cerveau. | "Où suis-je" de Daniel Dennett
FnIE9RPWceI	1	1446	77575	2190		5	LE PRÉSENT N'EXISTE PAS | Café Phi #4 avec Baptiste Le Bihan
eDpBeo5D7mA	1	2467	147469	5		6	HUBRIS - Le fantasme de toute-puissance
6O6fpILrYNw	1	1064	115595	14		6	LE SECTARISME, MALADIE INFANTILE DU MILITANTISME
hjf5i4ydx9w	1	6351	105525	60		6	HPI, TDAH, AUTISME... Quand les réseaux sociaux nous diagnostiquent
AeE0ET5T80A	1	684	6010	0		7	HUXLEY - Aimer ce qu'on est obligé de faire
5M6GeRD9kTI	1	845	33362	2		7	SARTRE - Nous aimons que l'autre puisse ne pas nous aimer
p6KgP4sSUQQ	1	2644	201728	365		6	SCHOPENHAUER - Les femmes
A7ke29MEYpY	1	3663	544830	1095		6	HEIDEGGER - Que veut dire "être" ?
u62DR4gjvHY	1	518	9163	21		7	SPINOZA - Le monde se crée lui-même
OD0I2YYAGPA	1	3625	289634	365		6	SARTRE - On a la vie qu'on mérite
hCgVEFjMEKk	1	710	20528	4		7	SUN TZU - Ne laissez pas vos émotions décider
NCMiQFfjBMQ	1	683	10112	7		7	CALLICLÈS - L'égalité est contre nature
7S3_sJ-dTi4	1	1089	19078	9		7	HEIDEGGER - On ne voit les choses que quand elles cassent
YHpxYkh0Ebo	1	687	10353	11		7	LE STOÏCISME - Le malheur est un choix
T3dTIAl94Dk	1	791	13180	14		7	AYN RAND - La vie est la valeur suprême
pMiP0yozocg	1	499	9388	14		7	LA STUPIDITÉ - L'intelligence à l'arrêt
70lsKGRRbzY	1	473	9958	14		7	KARL POPPER - Les idées intolérantes ne sont pas le problème
_tpU-ZsCuHc	1	708	9978	21		7	SAINT AUGUSTIN - Le désir de savoir est un désir charnel
wDzFncTz9xc	1	573	10195	180		7	LE STOÏCISME - Acceptez, ou agissez
Nh1aEa2O-Hs	1	1020	13863	365		7	LE STOÏCISME - Apprenez à accepter
DxR0J3xT_Wo	1	790	13258	180		7	SPINOZA - La vraie liberté, c'est ça
6bdXrrmblMY	1	751	10641	365		7	ROUSSEAU - Le paradoxe du désir
w-QePr7_s-E	1	539	15825	365		7	ECKHART TOLLE - La pensée compulsive
XQlTen-3crg	1	801	4987	330		7	SCHOPENHAUER - Pourquoi nous souffrons
WxjwTQht_6c	1	813	8419	330		7	NIETZSCHE - La morale est l'invention des faibles
tarEjZdPnzg	1	749	17230	30		7	CALLICLÈS - La vie est une jungle
67zr9SrGI1w	1	558	11468	60		7	ORWELL - La double pensée
xCaHbOTsoH0	1	973	8287	150		7	ECKHART TOLLE - La projection mentale
O79O4Zmhcss	1	879	14976	180		7	HEGEL - Se faire remarquer pour exister
BQB3tWE49IM	1	1600	65025	0		8	Elizabeth Holmes et le journaliste qui l'a fait tomber : John Carreyrou
O0gqihJXLXM	1	1808	324167	1095		8	Il fait passer son père pour un pervers (EVDM)
9tXRZuFuq7Y	1	1582	484363	1825		8	Est-ce que VOUS êtes des merdes ? #3
Jzsijp7FhHM	1	1075	176037	9		8	S'habitue-t-on à une fin du monde ?
QRAV0g9fVbk	1	6345	320615	150		8	J'ai réuni un négociateur, un avocat et une experte du langage corporel
Gek9uMG6gp8	1	5970	132506	330		8	Cybersécurité : Pourquoi il faut toujours demander le menu au restaurant ? (avec des experts)
EU7PHPSUkOE	1	1485	207358	730		8	La vie mouvementée de Michel Foucault
xQThTwAgdYM	1	2383	165291	730		8	Mon client de photoshoot est raciste (Méritez-vous votre cadeau ?)
hR6z42DJoiw	1	1777	542171	1825		8	Êtes-vous des MERDES ? #4
MEDRKcAQc8A	1	5682	719766	60		8	La routine minimale dont votre peau a vraiment besoin (avec 3 experts)
O1xOQ4yJUjQ	1	2132	399943	1095		8	Elle contamine délibérément son mec...
_EfwTlgf6-g	1	1118	204686	1095		8	L'argent rend-il heureux ? (Ce que disent les études)
NiIPMcPA_0s	1	848	405002	1460		8	Le destin surprenant de Diogène de Sinope
RAlVqE8PwqM	1	2115	372001	1095		8	Ses amies lui cachent qu'elle pue...
l-u1IFbSu38	1	1452	225668	730		8	Elle trahit le vote de sa procuration ! (EVDM)
ViecDESAMAI	1	825	6934	21		12	Foucault - La petite bibliothèque de la pensée politique (4 livres résumés)
_h1vp_f-J7c	1	786	15417	60		12	Marx - La petite bibliothèque de la pensée politique (4 livres résumés)
ECpMvZ3hccc	1	731	2978	300		12	Handicap et justice sociale : comprendre le validisme et le mouvement Crip
tEyUmKD_RbI	1	862	5737	210		12	Technofascisme et "Lumières sombres" - La néoréaction (Yarvin, Land, etc.)
w_w50_aIcJo	1	1089	30774	730		12	De Clausewitz à Trotsky - La pensée stratégique dans le marxisme
THNL7K8CqZA	1	1561	10319	180		12	La révolution est-elle impossible ? - Marcuse contre la société unidimensionnelle
V3Ix-DWZhSc	1	266	20093	3285		12	Trois Sens Du Mot Politique - Capsule #1
IBuOsWCPBX0	1	467	13961	90		12	Résister à ce qui vient (et autres recos de livres)
jQaaVCGRHEI	1	1834	29679	2		11	Grand Remplacement : une idée complotiste qui tue
-YtqHaLQ-xA	1	1272	26419	6		11	Peut-on étudier une IA comme on étudie un animal ?
P4MjAo2TY9Y	1	312	18590	7		11	Charlatans : faut-il des victimes pour que la justice agisse ?
2h0Ct_HbU8g	1	1773	34785	9		11	Thérapies de conversion : mille ans de démonologie !
QhoDXAPkAJ4	1	2990	216901	14		11	Scientologie : la secte chouchoutée par Guillaume Pley chez LEGEND
tkBjlQqAQUM	1	667	37300	14		11	La sophrologie au service de la maltraitance managériale
Fxc_QR49QUU	1	769	68740	14		11	La dangereuse critique de l'islam
9j2v1f-fO5w	1	2013	172516	14		11	Le Cirque de la République (Durif – Lalanne – Dieudonné)
ibHn9--UYeI	1	7755	35742	21		11	BROUTEURS : les coulisses de l'arnaque (TenL 166)
-AnPLe4z0y8	1	757	71591	30		11	Hitler était de gauche (selon Elon Musk)
NxtdZ-NBHKU	1	2085	89370	60		11	La France, le Pape et le grand cirque du sacré
bs2qGBJ57mo	1	1732	184639	30		11	Emma Haziza chez LEGEND : Imposture & pseudoscience
p-b3QCzXgGY	1	346	47922	21		11	Circoncision rituelle en France - c'est pire que vous ne pensez
jnXYyZEvXKU	1	9865	83136	90		11	Faut-il interdire le Coran ? | Feat Ali Babal
rZG8v1UQWhI	1	5085	56679	365		11	« Sors de ce corps ! » Fausses sciences de l'esprit sur Tocsin [TDF 12.1]
eE91H7LueRM	1	2185	122800	60		11	Écrivain artificiel - Le monde littéraire ridiculisé ?
C3_D_Fn_i1M	1	1329	205635	120		11	Pourquoi LEGEND, c'est de la merde
oXTWL9-WHMY	1	8270	45821	60		11	Intelligence Artificielle — les vraies menaces
dWxs5EsHrPk	1	511	126665	60		11	Après 1000 vidéos — Je ne suis pas celui que vous croyez
CClLS7CxX-A	1	551	75050	60		11	Mathilde Panot : le complotisme ne soigne pas le cancer
uWRONHKcbu8	1	2995	402024	1460		21	🪐Quel est le sens de la vie ?
DXpUGmRYOqo	1	1632	976741	2190		6	ÉPICURE - La mort n'est rien
Z1UwoMw9jZY	1	991	212190	2920		5	LA MORT | Grain de philo #18
lZS4WxwYlI8	1	672	5818	240		7	ÉPICURE - La mort est un problème de vivants
BFFa7fHv_1I	1	2815	367032	1095		6	DESCARTES - Sommes-nous vraiment libres ?
s-SVrbkJE5M	1	324	5729	730		67	Les deux concepts de liberté selon Isaiah Berlin
wRBWjwfiekc	1	2013	923402	1825		6	NIETZSCHE - Le nihilisme
VVQaObXE1Qs	1	12731	294522	120		6	3H30 DE NIETZSCHE - La critique de la morale
_x5jBKnw5hw	1	404	665355	4015		8	Le Coup de Phil' #17 - Le Surhomme de Nietzsche
yDScyIAIqJg	1	2658	218500	1460		6	NIETZSCHE - L'art
5Hsm_6GrqhA	1	2563	661923	1095		6	KANT - Les limites de notre connaissance
9Bjco5M9Q50	1	475	86621	1460		75	Kant, une philosophie morale - Philosophie - Terminale - Les Bons Profs
21tQZvWFNZ4	1	770	14293	365		7	KANT - Les fondements de la morale
eftYgf0iC7s	1	1883	535414	2190		6	KANT - L'impératif catégorique
H8Ad6FkGxns	1	329	528762	4015		8	Le Coup de Phil' #15 - L'impératif catégorique de Kant
N519gbEXbbw	1	2824	1928951	2190		6	PLATON - L'allégorie de la caverne
3hh02sOxqyc	1	1656	5494	240		7	PLATON - L'allégorie de la caverne (analyse complète)
r4cjmgElt9Y	1	343	661759	4745		8	Le Coup de Phil' #1 - L'Allégorie de la Caverne de Platon
kaSqOT5yUbU	1	708	24408	1460		75	Platon, l'allégorie de la caverne - Philosophie - Terminale - Les Bons Profs
QilVyHSYD3c	1	484	6090	365		7	SARTRE - Qu'est-ce que l'existentialisme ?
4ZFKqAJCyCc	1	547	7516	300		7	ALBERT CAMUS - L'existence est absurde
kAm_I8nwjnc	1	2401	1211742	1825		6	CAMUS - L'absurde
V3GtsMyZPp4	1	3238	52216	14		57	ANDRÉ COMTE-SPONVILLE : comment vivre mieux grâce à MONTAIGNE, DESCARTES et PASCAL
5KqVDbEzSus	1	3183	48478	12		57	André Comte-Sponville : AIMER LA VIE malgré le TRAGIQUE
dlc_VkLxJ9A	1	3074	203674	730		57	Comprendre le "Discours de la servitude volontaire", grand réquisitoire contre le pouvoir absolu
_xrOsY4IS1g	1	3214	20476	365		57	Rousseau : L'AMOUR COMME REFUGE face à la société
ucuRk6BjoZ4	1	2315	154086	365		57	Pourquoi il faut relire Spinoza aujourd'hui
M_-h8ZNFzcw	1	444	319263	60		57	Les STOÏCIENS vont vous aider à SURVIVRE dans un monde qui va MAL
9nEnrRqHk_c	1	1598	14417	730		57	Avons-nous besoin de morale pour vivre à notre époque ?
00aF36Onb50	1	3504	124246	3		88	La FIN des MONSTRES ?
vDRNCi5GMKo	1	6151	401794	30		88	L'échec de la GÉNÉRATION MTV
mrtpovFJkR0	1	4191	183764	150		88	Le problème avec CIVIL WAR
1ovhkuHlzlE	1	4818	195837	210		88	🤖 Pourquoi les ROBOTS HUMANOÏDES sont une IDÉE DE M****
2lFhDfdoD0M	1	4086	126150	365		88	DINOTOPIA : Le problème avec les UTOPIES
V6bQmCR7y84	1	3556	175823	365		88	SINNERS : Le film impossible
ff1Qeph4uAc	1	3961	182292	365		88	Pourquoi les FILMS D'HORREUR sont si CLICHÉS ?
RjJfw62hOqw	1	4293	267409	365		88	Ces DOCUMENTAIRES qui vous MENTENT
XXKnLJGq6sw	1	3193	865601	2190		88	John Wick et le Contrat Social
eMYTkOrdmtw	1	2471	567694	2190		88	Le sens du Seigneur des Anneaux
4ZySwDdGyM8	1	1869	127057	2555		88	Le problème avec Noël
rB7FnoCYfzg	1	4228	461114	1460		88	Autopsie de Squid Game
qHnYOPYt1d4	1	7091	389507	730		88	CHUTE LIBRE : Pourquoi on pète les plombs ?
1BcnhVVQhxA	1	2409	245380	1095		88	Qui a tué le CYBERPUNK ?
nz1szZUO9DE	1	4548	345187	1460		88	Le Problème du YouTube Ciné
IXdlXiiHUkU	1	3346	657652	1825		88	Le monde selon Jurassic World
rz8bM7VWnb8	1	3931	438674	1095		88	L'étrange phénomène AMERICAN NIGHTMARE
OkGcmomdycQ	1	1443	138374	2920		88	Alan Moore : Révolutionnaire du comic book
Y5nHfqw-4G4	1	2984	315016	1095		88	À quoi sert BATMAN ?
hB1kmGzpIrw	2	1160	671576	2190		13	Le mystère des gâteaux quantiques
gxtqGhhomQE	2	1388	604283	3285		13	Le Cancer
Br7tE3OtbQo	2	879	495386	1460		13	L' (autre) EXPÉRIENCE FONDATRICE DE LA MÉCANIQUE QUANTIQUE 🧲 ⚛️
8bUNGLlp048	2	786	576860	2190		13	La « température ressentie » : une arnaque ? ❄️🌡️🥶
PlzV4aJ7iMI	2	1329	669625	730		13	LENIA : Une nouvelle forme de vie mathématique !
MrsjMiL9W9o	2	1514	581080	1825		13	Krachs Boursiers & Tremblements De Terre
Q-g0I846cbs	2	700	321818	1460		13	LES SUPERPOSITIONS QUANTIQUES SONT-ELLES RÉELLES ?
7EDJWnGPxwQ	2	1616	629801	1460		13	LA COSMOLOGIE EN CRISE !? 🔥 Hubble sous tension
XncDE6IT6lY	2	807	372091	1825		13	La génétique de l'intolérance à l'alcool
tR2LgBekZKw	2	1417	524853	1460		13	L'INFLATION COSMIQUE
jYRU7BYKpaw	2	1116	696364	60		15	La fin de la vulgarisation.
AwCq4PwCnQE	2	2037	536458	1095		15	L'astrologie a parfois raison (pour les mauvaises raisons)
-pCJ-TgSpPI	2	1256	562972	30		15	Cette révolte n'est pas politique*
WJ0f5wXETyg	2	1047	1231783	2555		15	The day mankind will stop sex - DBY #62
cdpfCTne_Ls	2	795	228399	270		15	Le cycle de vie "impossible" des plantes d'intérieur
JY7ksjmTCGA	2	2059	1396142	1460		15	Ma réponse à Mediapart.
3j3CnSgd8VE	2	1273	229129	300		15	Une nouvelle théorie ƎꓕNⱯSꓤƎꓥNƎꓤ des individus
LbJ8V8y4ruk	2	1671	322956	730		15	Ce qui nous rend heureux : le résultat de 10.000 études scientifiques
5Acsnl1gEzI	2	941	831484	2555		15	Is cancer a living organism? - DBY #60
s7rW5lwdB_4	2	1243	382245	270		15	L'infiniment Petit Biologique
LIDBmyT3YfA	2	951	690337	2555		15	The microbiological war that we are losing - DBY #56
ynqv0JSl0dI	2	3216	45148	150		16	Le chauffage au bois est-il écologique ?
8nzRXxPnlPQ	2	926	1743852	1825		60	Comment le réchauffement climatique va bouleverser l’humanité (ft. Le Réveilleur)
jiIm5FPcGgE	2	2400	34014	365		16	CO₂ & Réchauffement Climatique : la meilleure approche pour comprendre
Hcbypkcjf5s	2	4658	79502	365		16	Retirer le CO2 de l’atmosphère pour sauver le climat ?
NkWZYDN-Op8	2	2596	78281	365		16	Des machines qui retirent directement le CO2 de l’atmosphère (DACCS)
GVJRZqI6h2k	2	839	867693	1460		60	Qui réchauffe le climat (et comment) ? Ft. Le Réveilleur
zL7eHC6WfyA	2	531	94443	730		80	Où faut-il construire ces palais ? - Micmaths
qEr9PEq-9MI	2	2021	140503	30		80	Un problème de 50 ans résolu... mais il manque trois trous - Micmaths
knyQyV4aXrA	2	349	127756	730		80	Un anti-problème de Hilbert résolu après 60 ans - Micmaths
kGZZTR5CMkM	2	1420	121296	365		80	La plus belle des transformations géométriques - Micmaths
atKDrGedg_w	2	519	1178037	3650		80	Top 5 des problèmes de maths simples mais non résolus - Micmaths
pEbAr8mbdks	2	681	584435	4015		80	Le cavalier et les 64 cases - Les extraordinaires (TF1) - Micmaths
OUZHs6xw_Ow	2	1787	186618	4		18	9 façons de tuer une planète
DubO-6okm-U	2	1354	215087	11		18	Quand la vie se retourne contre elle-même: l’humanité face à l'un de ses plus grands défis
pjU4G7jjxNc	2	1380	325087	14		18	Un voyage vertigineux aux frontières de la vitesse lumière
lHbbsFOeJ8o	2	1357	377779	30		18	On a découvert d’autres Humains
hCnZQlKCJC4	2	1387	234631	30		18	La plus étrange découverte au fond des océans : le souffle brûlant des abysses
0uOJhE6ls7Q	2	1835	377582	30		18	Elle a passé 8 mois dans l’espace, l’astronaute Sophie Adenot nous raconte le vertige de l'infini
5OtA24Zsf8s	2	1319	418724	30		18	L’étrangeté du vide quantique va vous remplir le cerveau
dNSJo8YxR-c	2	1701	332543	60		18	La machine la plus étrange de l’Univers connu
66HgM5z0MBc	2	971	3969919	1825		18	L'UNIVERS est-il infini  ?
g-ZsoBaE9f8	2	849	443737	1825		18	à quoi PENSENT LES ANIMAUX ?
J8SqIziOzBc	2	1471	360397	730		18	L'ÉTRANGETÉ MAXIMALE des extraterrestres
vbTaaparHek	2	1307	315115	365		18	Les étoiles qui pourraient nous griller: Les sphères de mort des Supernovae
Uo9vimXhoPk	2	1495	708393	240		18	La taille démentielle de l’Univers va vous retourner le cerveau
HOQvZgoFMjY	2	465	381086	2920		18	Les plus vieilles choses vivantes sur Terre. Des milliers de fois plus vieux que ta Grand mère.
cmCCDMcGzKs	2	899	288739	1095		18	Comment la fusion de trous noirs peux déformer l'univers ? Le mystère des ondes gravitationnelles
1aZvWNgpBow	2	861	161776	730		18	L'INFINIMENT PETIT sous la surface des océans
VVbsCuC0CMg	2	1749	369407	150		18	Quelque chose cloche avec l’intelligence artificielle
fzmOd6taqJU	2	1550	479881	120		18	Pi : Le nombre le plus mystérieux de l’univers
hJ8-AnDEJlo	2	2115	116419	300		18	Des guerres pour une plante, l’histoire terrible de la conquête des épices
WS8I2yGluJw	2	1281	337930	150		19	Ce que personne ne comprend sur l'obésité
RGmRbjOExH8	2	6000	121632	21		19	Les réflexes anti-manipulation qu'on oublie tous
WDsu7_YwgQY	2	1277	194328	120		19	La vérité derrière la surmortalité présentée dans les médias
mj27OU__BRs	2	659	202551	1460		19	Le côté obscur de la patate
BgPWCQ1EBpA	2	1497	248882	210		19	Votre dentiste veut que vous gardiez le dentifrice dans la bouche
sd1f4xRgieM	2	773	290995	1460		19	Comment le design d’un biscuit change la façon dont on le consomme ?
8JpCI1-U5yo	2	587	435318	2555		19	Notre corps est fait pour supporter des chaleurs extrêmes, voici comment
y-5E_pitedE	2	1190	40609	365		20	L'émergence (physique, automates cellulaires et mathématiques) - Passe-science #63
fCEMYGPVk70	2	894	22920	2555		20	Lorsque la relativité permet de repenser le reste de la physique - Passe-science #25
QQcS4wKwX3k	2	1189	12870	210		20	Le paradoxe de Newcomb et variations - Passe-science #69
Bl84k414Rc0	2	936	41037	2555		20	La mitose cérébrale, une expérience de pensée troublante (avec Monsieur Phi) - Passe-science #26
TY253JSe1Wg	2	1807	27939	120		20	7+ théories de la conscience - Passe-science #70
ZCwKzEsXoos	2	1612	89334	1825		20	Les symétries de Jauge (physique quantique) - Passe-science #38
deohaPWuH68	2	864	62969	730		20	Enthalpie libre de Gibbs, le moteur des réactions chimiques - Passe-science #59
ChcYySk_jro	2	1022	29389	2920		20	Vers la conscience artificielle - Passe-science #24
LoygnvWg3zY	2	1626	23521	270		20	Les paramètres de l'univers, exploration du paysage théorique - Passe-science #68
lkdnOuzHdFE	2	769	63352	3285		20	Les Automates Cellulaires réversibles - Passe-science #23
4a07c9hSaZ8	2	6333	436393	5		21	🪐Mon chien a été mutilé.
wyQkoLDvvDA	2	1778	564134	12		21	🪐La planète qui ne devrait pas exister...
GE__vEeGFIY	2	1826	222107	14		21	🪐Comment a été attrapée la pire espionne de l'Histoire (c'était facile) - Mata Hari 2/2
wDBgEwBuBWw	2	1235	250428	21		21	🪐Mata Hari, figure du féminisme ? (1/2)
VtTJ3nP9qNE	2	1185	478658	30		21	🪐L'histoire pathétique des espions allemands durant la guerre
qR3IulYA1i4	2	3676	527326	30		21	🪐Elle manque de tuer tout l'hôpital.
BQXcbMmaO54	2	1725	1093925	60		21	🪐Joseph a trouvé comment refroidir la Terre...
euMqCVmNGyE	2	815	407251	60		21	🪐Largué seul sur une île déserte...
w9NshvTO6l8	2	1890	533187	90		21	🪐Ce petit rien a détruit Londres en quelques jours.
cunr9X40nzg	2	929	468159	2920		21	🪐Crash de Soyouz : l'histoire mouvementée d'un vaisseau spatial
qbst1m3F06M	2	1467	904443	2555		21	🪐Cette technologie va rendre le voyage spatial très facile !
A3Lxvl4sa7M	2	1887	1082460	1095		21	🪐On a évité de peu une guerre nucléaire... plusieurs fois !
4a0kKK42D2c	2	1480	379979	730		21	🪐Le voyage en mer qui vire au cauchemar...
n2jqRqFg1lM	2	937	468494	1095		21	🪐Pourquoi les fusées sont peintes en damier ?
SkETkLm1w4g	2	1413	398320	300		21	🪐La catastrophe de Ghislenghien
jaDCc-xATV8	2	2349	439979	730		21	🪐Le dernier voyage du Hindenburg...
02Q_fqj8FSo	2	1450	856874	1095		21	🪐La pire catastrophe industrielle de l'histoire...
IG2lgLgS7Bs	2	1126	240153	730		21	🪐Un avion espion se pose sur la place rouge !
0Mlsn6_07rU	2	1102	821465	1460		21	🪐La Terre est-elle creuse ?
x5MmrrGX7VE	2	1245	593693	2190		21	🚀Les choses étranges que l'on a découvertes autour de Saturne - HERMES#12
7rTKxHoU_Rc	2	1449	1397861	1825		21	🪐Un ado a fabriqué un réacteur nucléaire chez lui... et le FBI n'a rien vu
qSvd3rYKauM	2	1204	622608	2190		21	🚀A quel point une étoile peut être petite ? - HERMES#6
sJCwpFwFxoY	2	1240	355008	5		23	Jouer à GTA 6 rendrait violent ?
Q9X55wFUklo	2	600	1233568	1460		23	Les plus dangereuses plantes du monde !
8FfQTF9LazM	2	526	350923	1095		23	Les plus étranges appareils ! (très bizarre...)
QUCnyeT_0a4	2	354	3329522	3285		23	VOICI 5 OBJETS ÉTONNANTS !
1FQpETZklZk	2	524	2215632	1825		23	10 expériences impressionnantes ! (que vous pouvez refaire)
O2z8pWLATdo	2	525	1645872	1825		23	Les animaux les plus agressifs (ne le croise jamais !)
zpitDcS8clA	2	712	525257	2190		23	Les inventions les plus bizarres !
zrJxoXycDdk	2	981	769917	240		23	Les pires pratiques esthétiques ! (c'est chaud...)
AApAOepNuDY	2	1067	612928	730		23	Je teste 8 objets étranges du Japon (ça va trop loin)
692sRoZM3Es	2	558	4530591	3285		23	5 OBJETS ETONNANTS DU JAPON !
Pwac6reqd2Y	2	1224	785239	60		23	J'ouvre des squishies pour comprendre leurs secrets !
KJLGifYzAQs	2	1094	965949	365		23	Les animaux les plus c*ns !
UPVea6lAtqw	2	802	881881	730		23	Le danger des champignons hallucinogènes !
v2utyy_GspE	2	774	3894419	1825		23	Des horribles expériences scientifiques sur les humains !
AjpL4mGByPg	2	890	375089	180		23	Cette drogue n’aurait jamais dû voir le jour !
H57VdENVagk	2	709	512377	730		23	Le piège invisible de l'addiction aux jeux !
lGcbFhaYJCM	2	1012	76391	730		89	😱 UN TROU éNORME!!!!!!💥☄ ft. @StopScience
PxtlALqZFz4	2	828	74048	365		89	🔺 Comment devient-on COMPLOTISTE ? 👽
geFXqVmiajo	2	978	78682	730		89	LE PLUS GROS TROU CREUSé à MAINS NUES 💥💎
a6g4nLLkBdk	2	1370	300645	1825		84	Une femme sans pudeur est comme un plat sans sel | Science de comptoir | Le Vortex #38
DmWVqpj0uPI	2	951	223684	2190		89	Les FAILS des VULGARISATEURS et aussi le zircon
w8wUHz9H53U	2	2665	59943	150		89	L’homme qui avait raison 50 ans trop tôt | RockTrip 🚗🏔️
Y4yeTTOTfO8	2	1176	268487	1460		89	🌱La SOLUTION pour SAUVER LE CLIMAT🔥 (personne n'y avait pensé)
NyHtP1eXPRs	2	907	57995	365		89	🌛 MA LUNE, CE GROS MYSTèRE 🤫
gw9Q53-YpBc	2	1071	101540	1460		89	ON A GOûTé L4EAU SUR MARS (ça croustille) 💦 ft @LePointGenius @12Parsecs
veNMtTKdnpM	2	1031	205121	1825		84	Quelle est la meilleure des sciences ? (Déso les pédologues) | Science de comptoir | Le Vortex #46
vzLVLtn1eZ4	2	796	147458	1825		84	Ne pas tomber dans l'oubli en mourant correctement | Science de Comptoir | Le Vortex #36
evZKtX_RVKA	2	1412	47887	210		89	💪 MA TRANSFORMATION PHYSIQUE INCROYABLE EN 300 Ma (je suis un caillou) | RockTrip 🚐🏖️
4o1E4rmBHV8	2	901	178440	2190		89	Pourquoi RAOUL Est TOUJOURS Un HéROS 🏝️
dsTY8dUIf8U	2	521	101842	2555		89	Ta Grosse Concierge Folle d'Amour
qvjJDXg1Cpc	2	1046	107854	2190		89	🔴 Les CAILLOUX PENSENT-ils ??§§ ft. @MonsieurPhi et @EvoSapiensFR
aBG0P9P0vxM	2	1205	250378	2190		84	À quoi sert le rire ? | Science de comptoir | Le Vortex#25
RiiM_AmzHgo	2	1770	108302	730		89	🧨 Mine de LITHIUM 🇫🇷 : MANNE ou B0MBE ENVIRONNEMENTALE ? 🌳🔥🦺⛔️  ft. @monsieurbidouille
U-tX8he3IpM	2	836	116655	4		90	Le combat sans fin
-QcQf29_Xic	2	1619	207377	21		90	Les mots fantômes de la langue française
iCu6pLJu15M	2	1490	337948	90		90	Les « mots intraduisibles » n’existent pas (arrêtez avec ça par pitié)
dUuhN6r88v8	2	955	117821	120		90	L'Académie Française a encore frappé
RiGHRYGAVGU	2	1166	77762	150		90	Comment une seule langue a conquis un continent
JxuUjKFOrqw	2	4535	389503	365		90	Le DICTIONNAIRE de l'ACADÉMIE est une HONTE
j0qj8c84vnQ	2	1862	168029	210		90	L'Afrikaans : la fausse langue des Blancs
iGmxcWoWFZI	2	1016	238019	1095		90	Le PROBLÈME de l'origine du ROUMAIN
uHIn4fz38BY	2	734	134326	1095		90	Peut-on vraiment être BILINGUE ?
4F7rLVkwuIs	2	1755	421355	2190		90	La langue la plus ÉTRANGE au MONDE - MLTP#39
oYHGpfPJpXc	2	787	163821	730		90	Faut vraiment qu'on parle des «TICS DE LANGAGE»
LVTbGf6nVQk	2	616	170266	1825		90	Ces langues complètement surréalistes
UU9ozwaXHdc	2	1702	114616	730		90	LES FILMS DUNE : La langue Fremen, le livre et les incohérences
YGACr1fey0Y	2	2794	569811	2190		90	CASSOS, RICHOU, BEAUF ? ce que VOTRE PRÉNOM dit de VOUS !
_fnefjXDUS0	2	2218	107188	240		90	C’est quoi, un CRÉOLE ?
mhVHA6DvPNM	2	1298	122027	730		90	Comment le grec a changé la face du monde
p3HC-h3m4GM	2	2524	213630	270		90	CNEWS & RMC VEULENT NOTRE PEAU (et c’est grave)
bbECg70iZ4U	2	851	90954	365		90	Le VOUVOIEMENT serait-il en train de disparaitre ?
fttEFZaExG0	2	1416	146688	365		90	J'ai trouvé PIRE que LE FIGARO
iPAYPrkIgX4	2	1125	450719	2920		90	Mais quelle fut la première langue parlée sur terre ?! - MLTP#34
d3rWcej83WQ	2	995	107901	300		90	Le choc linguistique qui nous attend
bGN4bJtZJcI	2	1000	224228	2920		90	Les langues celtiques - DRDL#4
fi_U7iDm5c4	2	1732	151633	730		90	La lecture s'effondre chez les jeunes ? Le Figaro, Macron et Attal réagissent !
AScZmmgmoaY	2	464	82238	4015		91	Should we laugh at economists?
pSzXWm9hMqE	2	1425	172772	730		91	2050 : Où vivrons-nous ?
9ti6uPcnfu4	2	1481	89545	365		91	LA FIN DU LIBERALISME ?!  [feat. Arnaud Orain]
tZ4XjIMtMVo	2	556	143487	1460		91	Le vrai prix du Big Mac
y8iiHrN3mhU	2	2706	435246	365		91	The HIDDEN SIDE of the WAR on DRUGS 💉
4SIjD0S7gEE	2	1774	275051	30		92	Pourquoi la France emprunte-t-elle aussi cher ?
7kYXEBHePJc	2	2108	848564	3285		92	Finance & économie : on récapitule TOUT ! - Heu?reka #22
r_NiQoD1g5Y	2	3884	128747	300		92	Quand l'Etat contrôlait les financiers (le circuit du trésor)
lZ6CmwquKKQ	2	679	306256	3650		92	Qui crée l'argent? Et comment? - Heu?reka #6
qoazqJEBGsc	2	5435	821275	1825		92	Peut-on annuler la dette publique ?
P3j4eK6Zlvw	2	2498	294265	180		92	C'est quoi le capitalisme ? Ca vient d'où ? Il y avait quoi avant ?
KsfjIFE4ce4	2	1142	215895	2920		92	L'inflation pour les nuls (Part - 1) - Heu?reka #25-1
Vx7S4nWzFHk	2	3499	190749	730		92	II - L'Étalon-or c'est vraiment nul : démonstration
6gbONovAl8A	2	2330	376891	1825		92	Pourquoi les entreprises rachètent-elles leurs actions ?
NhH010TlitE	2	998	391535	3650		92	Comprendre les actions et les dividendes - Heu?reka #16
7hn5-2Ynj-I	2	1501	118841	3650		92	Le LBO géant de RJR Nabisco (2/2) - Wall Street Stories #1 - Heu?reka
zRPiNFhkb0w	2	4333	318613	2190		92	Les marchés financiers sont-ils efficients ? - Heu?reka
Wxp__MZgwAI	2	1982	359417	1095		92	Ce que le gouvernement ne dit pas
NKYBz-E_g9U	2	774	237642	3650		92	Le double visage de l'argent - Heu?reka #7
nN0dAUdL0I4	2	885	229521	3650		92	La France pour les nuls - Heu?reka #14
Em4nNnnC8og	2	987	71676	2555		92	L'idéologie derrière la construction européenne - Heu?reka
X7RJzWT_OX0	2	953	1043650	13		93	IDÉE REÇUE : Vous SAVEZ vous brosser les dents (non)
6UE5oE3_rzo	2	832	1548121	30		93	Les 8 plus grands mystères NON RÉSOLUS de la science
VVw5P_oANE0	2	426	1263593	3650		93	IDÉE REÇUE #18 : La vérité sur les Piverts ! (feat. Studio Vrac)
TUza64uAsw0	2	554	902523	2190		93	IDÉE REÇUE #48 : Les chiens et les chats
GzkNuagTV1g	2	379	713966	2555		93	IDÉE REÇUE #37 : Les oiseaux ont-ils un "appétit d'oiseau" ?
woRAvnkmdZg	2	447	806931	2190		93	IDÉE REÇUE #44 : Les insectes et les araignées
kJJ0yTiG89k	2	254	1404664	3650		93	IDÉE REÇUE #9 : On ne peut pas marcher sur l'eau ? (feat. Monsieur G)
afh-9EpkS2g	2	359	799806	2190		93	IDÉE REÇUE #42 : La violence des jeux vidéo est contagieuse
qcejX_11UUk	2	472	2062266	3285		93	IDÉE REÇUE #23 : Les dinosaures ont disparu ? (feat. JAMY)
PTQsfmrKeYQ	2	343	1226141	2920		93	IDÉE REÇUE #30 : L'hydrocution ! (feat. Ivan Bede)
RWynjWz99bo	2	337	1374904	3650		93	IDÉE REÇUE #14 : La couleur des caméléons
MM1GCOpoWog	2	523	566297	2190		93	IDÉE REÇUE #53 : Les pingouins ne peuvent pas voler
CrgdCNSwzIA	2	418	1220875	2920		93	IDÉE REÇUE #28 : Les gladiateurs (feat. Nota Bene)
0GP17ZGR-D8	2	1576	76769	730		22	La théorie de l'Évolution, c'est quoi ? - C'est pas sorcier
ZNFN4t6iT9o	2	1576	1959134	4745		22	C'est pas sorcier -THEORIE DE L'EVOLUTION : de Darwin à la génétique
ibuLXGBI4Kg	2	392	1102107	4015		75	L'ADN et les informations génétiques - SVT Seconde - Les Bons Profs
ewc8FBtEKPs	2	1997	758434	1095		13	SATURATION de l'EFFET DE SERRE : Le réchauffement a-t-il atteint sa limite ?
I7cajVnzm8k	2	1581	13464910	4745		22	C'est pas sorcier -Le système solaire
NDeyeTQ-ZAM	2	1968	610925	365		18	La folle Histoire de notre système solaire
LmuND87f1jQ	3	777	479865	3		27	7 CHOSES INCROYABLES DÉCOUVERTES CETTE ANNÉE !
FQA5dIQnUQ8	3	841	378583	10		27	OÙ VIT LA CRÉATURE LA PLUS REDOUTÉE AU MONDE ? - Maps
Z6tHJObLXy4	3	600	222635	14		27	LE PLUS GROS SCAM DE L'HISTOIRE ! - Maps
3_M9rrb_Cl4	3	2865	741194	21		27	77 ANOMALIES CARTOGRAPHIQUES QUI ONT TROMPÉ LE MONDE !
4ud8e7PkcUA	3	668	238932	30		27	À QUI APPARTIENT VRAIMENT L'OCÉAN ? - Maps
lfp4BkP1s2w	3	760	666278	30		27	7 PROJETS TITANESQUES RÉALISÉS PAR UNE SEULE PERSONNE !
SBx3BWN0GbM	3	643	296149	30		27	QUAND DES ENDROITS SE RETROUVENT AU MAUVAIS ENDROIT ! - Maps
pbyc_H7p0Us	3	600	340759	30		27	CES NOMS DE RUES CACHENT DES HISTOIRES IMPROBABLES ! - Maps
fp6iDk0bKaE	3	827	454247	60		27	7 PERSONNES AUX PARTICULARITÉS UNIQUES AU MONDE !
H3vDKpmGMnQ	3	2272	758526	365		27	77 MORTS LES PLUS BIZARRES DE L'HISTOIRE !
baCjlHzdQqQ	3	754	290803	60		27	7 SYNDROMES MÉDICAUX COMPLÈTEMENTS ABSURDES (mais réels) !
qoHLw8I0SHE	3	2559	490610	120		27	77 FAITS QUI EXPLIQUENT (VRAIMENT) L'EUROPE !
AI-hJpGkp_k	3	1733	2726408	2190		27	77 FAITS INSOLITES HISTORIQUES
pXOIMptL9VY	3	865	555079	60		27	7 ANOMALIES GÉOGRAPHIQUES CRÉÉES PAR UNE SIMPLE RÈGLE
8BTSGLqQ_aM	3	740	410464	730		27	7 Créations MYSTÉRIEUSES de l'Humanité !
QQdPb1JveEU	3	1781	473436	330		27	77 FAITS SURPRENANTS DANS LE MONDE !
VF1sjnM0zQk	3	4340	1181798	730		27	197 EXPLOITS HALLUCINANTS dans le MONDE !
DUvNIJf9tcQ	3	1880	394058	1095		27	66+11 FAITS PRESQUE SURPRENANTS (ou pas)
1ayI1vr5IvA	3	1182	3971	365		26	Jane Goodall : son message pour l'humanité
rykURkH_mxI	3	1138	21410	120		26	100 ans d'écologie des plantes en 18 minutes
q2cEpSVc5bw	3	1681	13399	330		26	L’histoire de la première militante écologiste
ADgLfe9-_Do	3	1169	14901	21		26	Peut-on contrôler nos rêves ?
mRw9EAZ5WnQ	3	1119	28999	240		26	Les règles de la Nature ont changé en 2012 (et personne n'en parle)
qtixQMYTRVI	3	3684	176587	365		26	Il Tue Accidentellement 25’000’000 de Personnes ! J’enquête avec @LesRevuesduMonde
wVJPLNpu2-0	3	2888	65086	365		26	J'ai 48 heures pour découvrir 24 nouvelles espèces !
KIw_KsEbl3g	3	893	666861	2555		21	🪐Les mystères de Lagrange.
SmBCZgcGlKk	3	1609	2403685	2920		21	🪐Le plus gros secret des Russes... 1/2
SgKl2ktRQpI	3	1031	447879	365		21	🪐A-t-on percé le mystère du Bloop ?
Gn40M8EaoMo	3	1416	1291850	2920		21	🪐Le plus gros secret des Russes... 2/2
kr88pOwSJ1M	3	2659	469891	365		21	🪐Le mystère de l’avion désintégré en plein vol
CXGKwLfdJI4	3	1045	527432	1825		21	🪐De l'ADN Extra-Terrestre découvert chez un poulpe
FyvhIrAN6bs	3	937	1277503	1825		21	❔Le secret du triangle des Bermudes découvert... par un assureur ❕
TSKJDjqCYpI	3	1815	1740697	2555		21	🪐Les Extra-terrestres ont-il pu apparaître ? Feat. Castor Mother
2MNvijZ497E	3	1405	654075	1460		21	🪐Profession : chasseur de vaisseaux fantômes
LwGz1Wx8vH4	3	1305	607237	1095		21	🪐On a trouvé le monstre du Loch Ness !
mL23PXWsFas	3	2013	906376	1095		21	🪐A-t-on enfin une vraie preuve d'une visite extra-terrestre ?
vgcQeqI0roI	3	1156	361937	1460		21	🪐Le jour où Neil Armstrong a failli y rester...
FewEB0dDxLY	3	853	682725	1825		18	Les MYSTÈRES des ABYSSES, les derniers continents à explorer
rIkdMMl-awM	3	1919	623286	730		18	Comment survivre sous l’écrasante pression des Abysses ?
2KQYrXJ_0N4	3	1794	627448	330		18	Le froid maximal - Voyage en direction de l'étrange zéro absolu
4jNkhRO7Kac	3	1388	232706	365		18	Les EXTRATERRESTRES comprendront-ils nos messages ?
vxpv4tGKJ2I	3	1067	325714	365		18	L'incroyable histoire des ANNEAUX PERDUS de la Terre
xuHLS5aSykI	3	3181	663822	365		49	Mort par crucifixion | Anatomie d’une découverte | ARTE
xv1RprCKyQU	4	698	29574	3		34	Vis comme si tu étais en train de mourir. (car c'est le cas)
PI6DOMOhHb0	4	703	34731	14		34	Si t’as aucun style vestimentaire, construis-en un maintenant.
_OK2nzREWGc	4	880	323067	21		34	Si t’as un peu d’argent, achète ces 7 trucs maintenant.
qsaVHMXx__M	4	945	102688	30		34	Si tu veux réellement glow up avant 2027, regarde cette vidéo.
ZEzV1mQASvw	4	683	117103	30		34	Si t’as jamais été en couple, regarde cette vidéo.
_Ka3YaWOB0g	4	846	192794	30		34	Si t'as entre 13 et 18 ans, développe ces 7 compétences maintenant.
ycWHmA3MxYE	4	569	172840	60		34	5 raisons dégoûtantes qui m’ont fait arrêter le sucre définitivement.
XirZhW59zaQ	4	694	542908	365		34	Comment J’ai Volontairement Grandi Jusqu’à 1m90 (tu peux me copier)
EDTlLcEGks0	4	547	36124	90		34	5 points vitaux que j'aurais aimé connaître AVANT mon AGRESSION
DuqSXyBiKcc	4	639	37614	365		34	Tu n’as AUCUNE DISCIPLINE (on va changer ça)
lDlC8914mFM	4	554	241704	210		34	5 trucs que j'aurais aimé savoir pour avoir les DENTS BLANCHES avant l’été
xp967QONvhI	4	700	73337	365		34	3 trucs que j’aurais aimé savoir avant de créer ma MORNING ROUTINE RÉALISTE
td9OwyG0MiM	4	729	32355	365		34	Après TikTok, Instagram a ba*sé le cerveau de notre génération.
FWtomQ9u5Zs	4	869	19637	730		34	Pourquoi tu ne dois pas te mettre en couple avec elle.
eWGNStOI8vQ	4	696	28987	730		34	COMMENT faire pour QU’ELLE T’AIME
VGbxj34z8Lk	4	834	15631	365		34	Ton Manque de Sommeil Détruit ta Vie
OgBXZN-NUN4	4	555	152390	365		34	3 trucs que j’aurais aimé savoir pour RÉELLEMENT GLOW UP
Ck3VGEqHdSY	4	496	17360	1		36	Si t’as un peu d’argent, achète ces 7 trucs maintenant.
BWNAOdg7a3U	4	282	2907	4		36	Comment être si productif que ça paraît ILLÉGAL (sans motivation)
YmIPiwVTGwo	4	510	47212	5		36	Si tu prends 2027 au sérieux, commence ces 7 habitudes maintenant
SV0I9-0hsoA	4	422	2894	21		36	Comment devenir accro à la vie sans téléphone
gWVnnILX0dM	4	247	29126	14		36	Comment Devenir Attirant (même si tu es MOCHE)
bK6oxva8UT4	4	242	1416	14		36	Savoir si tu es TDAH en 4 min
GRI27Uqstl0	4	258	3677	14		36	10 façons de transformer ta vie en 2027
J0HiYmQMUV8	4	352	28829	12		36	Comment DÉGONFLER ton visage rapidement (en 7 jours)
XJ_NZ9LUpGk	4	426	120686	150		36	Comment VAINCRE ta TIMIDITÉ (5 étapes)
WQatccxXRfw	4	398	445641	30		36	Si tu as entre 13 et 18 ans, regarde ça avant qu'il soit TROP TARD
xjdhU8gpVyk	4	240	4343	28		36	Change ta vie en 30 jours (sans motivation)
P8CcAAuC4DQ	4	254	5182	30		36	Tu vas GÂCHER 2027 si tu fais pas ça (4 étapes)
oC7CRcpQliM	4	263	5798	90		36	Arrête d’avoir un MENTAL FAIBLE en 5 étapes
D2sUOW1W5Bw	4	1491	39414	1		38	Pourquoi le bonheur ne dure jamais ?
M8NyvmP5vo0	4	1129	84494	180		38	Ce film ne parle pas de dragons
dC5-9Il67WE	4	1034	18123	365		38	Harry Potter : le film qui a transformé Noël
_r1HQie9d6k	4	1289	27449	30		38	Pourquoi le meurtre nous fascine ?
jILKJ7Fr6FA	4	1843	50565	365		38	Toy Story : la saga que Pixar n'a jamais voulu créer
aiG1LAUZyqw	4	934	122519	120		38	Moins de 5 minutes à l’écran et pourtant elle contrôle tout
b4gJTb7auzs	4	1070	255069	90		38	Tu n'as pas compris Ratatouille
LH0E1-9M5aw	4	950	158105	210		38	Ce héros t'a menti
lOD5-p5LOWM	4	704	32292	240		38	Le jour où un Spider-Man a refusé de sauver quelqu'un
vHsO7o9y7jI	4	628	43688	240		38	Et si Thanos avait raison ?
JW1lZC9xhzY	4	1331	76553	180		38	Quel choix auriez-vous fait
7D64pDM_TYQ	4	836	96235	330		38	Taï Lung : le vrai héros de Kung Fu Panda
FR2bzVopvVY	4	1061	132496	180		38	Là-haut s'arrête après 10 minutes
ZZWJh7Tw_bE	4	631	124728	270		38	Comment 5 minutes à l'écran ont créé un antagoniste légendaire
ovLGjBtnVzw	4	3119	107633	60		38	Êtes-vous un monstre ?
iBlJo6ctzUo	4	1859	277776	2		42	Il s'est fait passer pour l'État… et l'État a payé les factures...
0DspXWBaaxg	4	1546	441053	12		42	Wilhelm Voigt, le Jour où un cordonnier a arnaqué une Armée Entière - Old Thread
V27fte6lKNg	4	1932	447145	14		42	Timothy Dexter, on le prenait pour un idiot… jusqu’à ce qu’il devienne millionnaire - Old Thread
XKSAxnhKUeQ	4	1996	860099	60		42	Amiral Kurita, le demi-tour le plus mystérieux de l’Histoire  - Old Thread
lQziTFwMjvE	4	2207	502846	60		42	Le trio Mimran Mouly Souied, ils ont volé 1,6 milliard à l'État… en vendant de l'air - Old Thread
Z-1hXNWAyr4	4	1760	293528	120		42	Victor Lustig, l'homme qui n'a JAMAIS vendu la Tour Eiffel - Old Thread
nsI4gKT4qUc	4	1183	447269	120		42	Wilkomirski, le faux Rescapé d'Auschwitz (qui a trompé le Monde entier) - Old Thread
ibpJwNOB1Ks	4	1481	335611	150		42	Apollo Robbins, le pickpocket qui prévient ses victimes… et qui les vole quand même - Old Thread
akSFq6awq-4	4	1536	429382	150		42	Garbo, l’Homme qui a fait croire n’importe quoi aux Nazis - Old Thread
JOctAXmusKA	4	1312	532182	150		42	Joseph Merrick, l'Histoire du Monstre qui n'en était Pas un (alors que nous oui) - Old Thread
Xqf8G-W7gH4	4	2143	1820707	730		42	ANALYSE DU GOUROU RAËL (Mensonge, Manipulation et Stratégie)
n0xGiTxNIv4	4	928	785714	1095		42	La plus Grande Menteuse de France...  - Old Thread
hxj7Y60kXuU	4	1363	377204	300		42	50 Techniques de Mentaliste pour CHANGER votre vie (rien que ça)
DYgfztU-7ZE	4	809	392602	1095		42	Il se Vole lui même à Cause d'une Arnaque  - Old Thread
T1bOdQR10kE	4	659	528776	730		42	Le Crime Parfait (la justice ne peut pas condamner l'assassin) - Old Thread
UEdBmhd7eM8	4	1749	385998	240		42	Isaac Newton, Cette Personne n'aurait pas du le Défier - Old Thread
kuUg_7o_L50	4	2282	474832	365		42	La Légende Cauchemardesque de Jean-Claude (DOCUMENTAIRE)
1-sbCnLxt5A	4	3775	158660	730		48	Gagnez la guerre de l'attention avec Fabien Olicard
JfHTdKiE_5M	4	1542	486780	730		42	P.T Barnum, l'histoire d'un bonimenteur hors norme - Old Thread
tOEzS-wzzhE	4	1610	383204	365		43	Mes 5 Meilleurs Hacks de Cerveau pour 2026 (et Qui Fonctionnent Vraiment)
t4t72AY4KEM	4	1382	62809	365		37	Et si le succès ne dépendait pas du travail ?
IR6MCIrdFrA	4	1161	14853	365		37	L'Animé qui donne accès au Paradis !
AIIKOjwJAI0	4	903	34674	21		37	Comment ton QUARTIER te détruit (même si tu deviens riche)
952UMvRQBmI	4	689	26711	365		37	Et si Dieu n’était qu’une option ?
67_4sWuaKvQ	4	876	42643	90		37	Léna Situations a eu beaucoup plus de CHANCE que vous ne pensez !
4XhBeARv33s	4	666	19231	150		37	J’ai voulu arrêter la viande… Voici ce qui s’est passé
6pX8ikkod54	4	924	62244	60		37	LOANN A COMPLÈTEMENT DÉRAILLÉ ! (je le détruit)
PW-Lsh-yNmE	4	620	30540	210		37	Ce qui DÉTRUIT SECRÈTEMENT la valeur de VOTRE VIE
rstQ4mBx44Y	4	1802	1976628	365		49	Que pouvons-nous encore manger ? | 42 - La réponse à presque tout | ARTE
RX3uQsBVyzA	4	3451	468684	1825		68	Oser s'aimer, développer la confiance en soi, avec le psychothérapeute Saverio Tomasella
EzH9KAnVSrM	4	3384	259313	365		94	Les MEILLEURS CONSEILS pour ARRÊTER de procrastiner . Fabien olicard
SK7-no8nAxc	4	3438	314713	1095		94	Comment arrêter de PROCRASTINER ? 50 min pour reprogrammer ton cerveau 🧠
KZS1OdXjjRg	4	1037	56745	730		47	Comment arrêter de procrastiner et réussir tout ce que t’entreprends | EP94
TdjH9iviNCk	4	1315	356902	1460		46	ARRÊTER de PROCRASTINER en 5 MINUTES !
mRlTpjcyXUo	4	3852	19149	0		94	La meilleure version de vous-même n’existe pas
btsqCaHeZvM	4	2243	93542	6		94	Choqué par le physique de cette dame de 69 ans !
MsHybJHvBMA	4	1216	465979	13		94	J’étais le KINÉ des 25 heures qui courent (je vous emmène dans les coulisses)
8c4pWlz3bZs	4	2803	128101	14		94	J’ai défié 7 inconnus de courir 21 km. Voici le résultat
Z1PiyjxVZMw	4	345	46103	21		94	J'ai dormi 5h par nuit VS J'ai dormi 10h par nuit
mt5rWzXWhKQ	4	633	689091	60		94	Comment j’ai « rajeuni » de 10 ans en 2 mois ? 4 conseils quand tu touche le fond
yiT6yhHAirA	4	2461	284549	30		94	Jancovici : « Les politiques ne VOIENT pas le problème »
sB_zRkqnfd0	4	2114	946646	365		94	"La plupart des gens ont honte… pour de mauvaises raisons"(et ça détruit leur vie intime) SEXOLOGUE
eTnQotA6gnk	4	705	595226	60		94	ARRÊTE d’étirer ton piriforme ! (Sciatique, syndrome du piriforme, sacro-iliaque)
lrALqQXnODM	4	3171	69323	30		94	Le secret pour vivre sans peur ni anxiété
G69rh2ZeVik	4	738	173328	120		94	Liberation émotionnelle grâce au diaphragme
qg4BIQa8bo8	4	822	576165	365		94	SCIATIQUE : LA meilleure méthode NATURELLE  pour s'en débarasser : Le neurodynamique ( kiné )
e9p7ilG92SY	4	622	173317	30		94	La plus grosse erreur quand tu fais des pompes
hTw2mloTp_s	4	593	522774	1095		94	VENTRE PLAT : 5 vérités qui vont vraiment t'aider ! ( spécial débutant )
T442sKzRMsM	4	500	77104	120		94	RÉPARE TON DOS en seulement 3 exercices
qKqgFdiFI68	4	4722	301665	730		94	Les étirements sont-ils INUTILES ? Aurelien Broussal explique TOUT
KHQh6zgtj5w	4	1667	1177117	1095		94	DÉBLOCAGE ÉMOTIONNEL : DENITSA part en fou RIRE !😭
D2yrz57x4l8	4	325	472721	1095		94	Déblocage cervical de @TiboInShape
YRB6xyGK9_8	4	524	133801	330		94	LES PIRES MORNING ROUTINES VS LA MEILLEURE
hkO4D_Mqf0Q	4	1184	159079	120		94	Le moyen le plus SIMPLE d'arrêter de scroller
okFyPNhHfn8	4	4076	219926	60		94	Ce que toutes les femmes devraient savoir avant 30, 40, 50 et 60 ans
3tbIXKFnVtI	4	2023	92784	150		94	J'ai analysé la foulée de 11 débutants (et j'ai dû EN ÉLIMINER 5) - Les Nouveaux Finishers Ep 2
l_2nMv41hIQ	0	1599	300023	11		49	Paris, flâner à travers la Belle Époque | ARTE
z0xZeuJOzk8	0	1616	101275	14		49	Est-il vrai que Jésus est né à Noël ? | ARTE
FvVvYVyTpl8	0	1534	32382	180		49	Les messages cryptés ont-ils modifié l’histoire ? | Est-il vrai que...? | ARTE
L7-Xa016jWk	0	2589	155540	30		49	L'Afrique d'aujourd'hui | La valse des continents | ARTE
XZoJ1h5pbWM	6	3168	509012	365		49	Épaves de guerre en mer du Nord | ARTE
MR2wK85W6Wc	0	1577	208891	365		49	1er juin 1310 - Marguerite Porete au bûcher | Quand l'histoire fait dates | ARTE
45OWwjfLe-A	0	1597	365553	365		49	Un jour de 79 : la destruction de Pompéi | Quand l'histoire fait dates | ARTE
jfxkr0XgD5A	0	1584	221998	365		49	20 juin 1789, le serment du Jeu de paume | Quand l'histoire fait dates | ARTE
h9aRgFQhylU	6	928	2062616	365		60	13-Novembre : la “chasse à l’homme géante” après les attentats, minute par minute
V1ROmzW4IcA	6	830	2384999	365		60	Attentat contre Charlie Hebdo : le récit minute par minute des attaques de janvier 2015
65GCQ_4ILp0	6	751	789993	150		60	Attentat de Nice : le récit minute par minute de l'attaque du 14-Juillet 2016
oy9lO1CBoeY	6	383	1544049	3285		60	Comprendre la colonisation israélienne en six minutes
aEpsjw0nwiI	6	264	77848	30		60	Attentat raciste de Trappes : le récit minute par minute
tVA7jBXcQzU	0	344	77085	60		60	5 minutes pour comprendre les revendications des lycéens
PDO4H0KS47U	0	316	212620	3285		60	D'où vient la minute de silence ?
w9nUVEZ-f7A	6	1005	539976	365		60	Attentats du 13-Novembre : le détail des trois minutes d’assaut au Bataclan
dkUICXZTg5s	6	936	112833	12		62	Guerre des puces : au-delà de la rivalité États-Unis - Chine ? | Une leçon de géopolitique | ARTE
qgFqg2EDivg	0	744	277995	14		62	Pakistan : une puissance montante | Le dessous des cartes - ARTE
ucYcnBc3sqE	0	5262	35347	14		62	Révisez l'actualité avec nous ! | L'Académie du Dessous des cartes | ARTE
dAKJAPjM6Mg	6	718	451677	1095		62	Roumanie : entre Est et Ouest, aux portes de la guerre - Le dessous des cartes | ARTE
1yhnffxQKWE	0	762	179355	21		62	Extrême droite : une tendance européenne | Le Dessous des cartes  - ARTE
1Dmh3K6CS0M	0	758	114533	30		62	États baltes : se tenir prêts - Lettonie (2/3) | Le dessous des cartes - ARTE
K4jeFzv7dwM	6	12113	54939	730		65	Témoignage de Frania Haverland, déportée du ghetto de Tarnow (Pologne) au camp de Plaszow
q7lOaWuTPVs	6	10918	77402	730		65	Témoignage d'Isabelle Choko, déportée du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
zBo7bT07m0g	6	12339	104624	730		65	Témoignage de Sarah Montard, déportée de France au camp d’Auschwitz-Birkenau
9UsPp5CNnYg	6	4251	64126	730		65	Témoignage de Léon Zyguel, déporté de France au camp d’Auschwitz-Birkenau
Uxp7gS1NapU	6	5961	52152	2555		65	Rencontre : L’arrivée des Juifs de Hongrie à Auschwitz - 02/06/2019
9VGZoWMsAUM	6	9407	36920	730		65	Témoignage de Jacques Goldstein, déporté de France au camp d’Auschwitz-Birkenau
FQAIzMuAHE0	6	4752	83187	730		65	Témoignage de Raoul Swiecznik, déporté de France au camp d’Auschwitz-Birkenau
PtMoNZuFv5Y	6	13081	25554	730		65	Témoignage d'Isaac Celnikier, déporté de Lomza (Pologne) au camp de Stutthof
bDSwtorSOBA	6	852	13814	3650		65	Présentation du Mémorial de la Shoah - VF
26WPRO1XmAo	6	8872	52162	730		65	Témoignage de Charles Baron, déporté de France au camp d’Auschwitz-Birkenau
pNLLJZnlIno	6	5492	1488	14		65	70e anniversaire du Mémorial du Martyr juif inconnu devenu Mémorial de la Shoah
PaGgLxWYszk	6	5659	14293	1095		65	Été 1941. Au commencement de la Shoah en Europe de l’Est
F9fO1bY9n7w	6	11630	137797	730		65	Témoignage de Marceline Loridan-Ivens, déportée de France au camp d’Auschwitz-Birkenau
0TYDrjttvNo	6	4996	10460	365		65	Conférence inaugurale  "Comment les nazis ont photographié leurs crimes. Auschwitz 1944"
XoJW9iVd6Eg	6	8398	36268	730		65	Témoignage de Joseph Wajsblat, déporté du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
ORAXGOUfiMk	0	1105	21562	6		66	De Frankenstein au Petit Prince, voyage dans l'art fantastique de MinaLima
-afmn1wWBR8	0	1152	25010	13		66	Comment le mythe du samouraï a nourri les kamikazes - Entretien avec Adrian Pinnington
-Kuv7LK1lnI	0	739	150066	14		66	Pourquoi la police ne peut pas rentrer dans les universités ?
58WWBgQpiWM	0	3480	37213	14		66	Quand la France des Lumières espionnait la Chine - Entretien avec Sébastien Pautet
GILyXGFOdJQ	0	756	16793	21		66	Quand les samouraïs devenaient fonctionnaires - Entretien avec Monsieur Totsuka
c9hMHUkdgBo	0	4772	78391	30		66	L'Histoire est-elle menacée ? J'en discute avec l'Historien Patrick Boucheron
ifBzYHwQwCY	0	1114	29758	30		66	Le Bushido a-t-il vraiment existé ? - Entretien avec Adrian Pinnington
gLp7aayTL9w	0	6640	113818	180		66	Que sait-on vraiment des constructions égyptiennes ? - Entretien avec Franck Monnier
fOx8TwMhAgY	0	7209	195426	730		66	La fin des Samouraïs - Entretien avec Olivier Ansart
3NEBzIJ5mCg	0	6586	37324	365		66	On fait le point sur les suaires médiévaux ! - Entretien avec Nicolas Sarzeaud
dus1h85vBik	0	6800	50043	30		66	La chevalerie dans le monde musulman : la furûsiyya - Entretien avec Agnès Carayon
CLdDVMQh3Sk	0	6337	245198	1460		66	Qui étaient vraiment les barbares qui ont détruit Rome ? Entretien avec l'Historien Bruno Dumézil
dswPH9Wb9ZY	6	6445	661665	1825		66	Le nazisme a t-il disparu avec la fin de la Seconde Guerre mondiale ? - Avec Christian Ingrao
9iMlvSGSuiA	0	6943	130887	1095		66	À quoi ressemblent la Nubie et l'Éthiopie au Moyen Âge ? - Entretien avec François-Xavier Fauvelle
Qse4HyTq-BI	0	6628	63573	210		66	Templiers, Hospitaliers… Les ordres religieux-militaires c’est quoi ? - Avec Philippe Josserand
TcurmAC9-qE	0	6960	61266	240		66	Quand s'est VRAIMENT arrêtée la chevalerie ? -  Entretien avec Benjamin Deruelle
VuK683OlmCE	0	7015	435528	1825		66	Qui étaient vraiment les Gaulois ? - Entretien avec Dominique Garcia
rk2xm_AWnik	0	6977	260575	1460		66	Quelle créature est donc Néandertal ? - Entretien avec Ludovic Slimak
FANxcs28LxQ	0	1817	163030	60		66	Le point sur ma santé mentale
vnBnRf6Ge8c	0	546	316584	1095		66	Le secret caché de Churchill
hecxjMABVIc	0	1236	387019	365		0	Est-ce qu'on croyait aux extra-terrestres il y a 2000 ans ?
bicZBXoWDrY	6	1219	1952341	2190		0	Les guerres les plus ABSURDES de l'Histoire - Nota Bene
N01db5Y-3B8	6	1553	2671027	2190		0	La guerre de Sept Ans, le 1er conflit mondial !
a6jyG_cz48k	6	1092	884692	4015		0	5 batailles Première Guerre Mondiale -  Nota Bene #17
8f8Jqz4S-lA	6	818	2311898	1825		0	La face sombre de la résistance française : l'épuration
KCZ2hbm1ZEE	6	1289	2344190	1825		0	L'art de la guerre par Sun Tzu - Histoire de la Chine
UYS4MQtC138	6	1000	689298	1825		0	1914-1918 : Pourquoi cette guerre est totale ?
v5632g8qCgM	0	509	514956	2190		0	Leclerc et la 2ème division blindée :  le plus téméraire des généraux français ?
jK_uuDzsOD8	0	1029	690223	1825		0	Les chars français de 1940 étaient-ils moins bons que les autres ?
fkAJmxi7Zgg	0	1108	481549	730		0	6 juin 1944 : du Débarquement à la bataille de Caen
y34Vff6ZF4o	0	1292	435050	180		0	Le Bismarck, l’arme absolue des Allemands
g0M-QP8EK8g	6	574	446511	2555		0	L'incroyable assaut de la résistance - Bataille de Mont Gargan (1944)
6Xl4XxZfMqA	6	1137	640540	2190		0	Transformer un paquebot en arme de guerre ?
hdsncd8rb2s	0	930	714333	3285		0	Face au Dragon - Le Chemin des Dames
ftUMXHIj7t0	0	443	596891	2555		0	Survivre au milieu du désert - La bataille de Bir Hakeim
RLhW4KSQFAE	6	1761	808598	365		0	Comment Napoléon a conquis l'Europe ? - Les Guerres Napoléoniennes (1800-1807)
BR9H3ZyhhIM	0	2124	191685	730		95	Iran : comprendre la révolution islamique de 1979 | INA Histoire
utNmrevAphA	6	278	575641	730		95	1944 : les femmes tondues à la Libération | INA Histoire
MzpZNcKQTL0	0	3758	125740	2555		95	Alain Decaux raconte : La bande à Bonnot | Archive INA
mIaBMRAW9eM	0	4360	268509	2190		95	"Leclerc, sans peur et sans reproche" par Alain Decaux | Archive INA
8sG1UdfCpik	0	3004	18881	180		95	1940 : la France vit son pire cauchemar | INA Histoire
5E0r-ssYI94	6	1015	2314820	1095		95	1958 : Entretien avec Oppenheimer, le père de la bombe atomique | Archive INA
G-o4NKQuivc	6	421	618320	365		95	Procès du maréchal Pétain : les images interdites | INA Histoire
1o8AuCKEckA	6	4134	186368	2555		95	Alain Decaux : 20 jours après Hitler | Archive INA
mq--lPsME-I	0	4497	127483	2555		95	Alain Decaux "Complots pour de Gaulle" | Archive INA
2GPDSa_n2gA	6	743	298194	730		95	2 décembre 1959 : La catastrophe du barrage de Malpasset | INA Histoire
hLNZGox60cg	6	1423	213149	1825		95	1906 : La catastrophe des mines de Courrières | Archive INA
C_bOm474nbQ	0	4426	216444	2190		95	"Brasillach, la mort en face" raconté par Alain Decaux | Archive INA
OD9xwY65MIU	6	5074	180952	730		95	Rescapés de la Shoah : ils racontent 25 ans après | Archive INA
4VOlieNi7oQ	0	3668	221826	2555		95	Alain Decaux raconte "L'homme Au Masque De Fer" | Archive INA
Q5vhN_oplQA	6	2646	21946	180		95	1941 : Hitler attaque l'URSS, Vichy choisit la collaboration | INA Histoire
ca4K1-wwaXc	6	415	182904	730		95	L’histoire des zoos humains, du début du XIXe à l’entre-deux-guerres |  INA Histoire
ldPBXC7OFJc	6	955	348678	180		70	"12 000 demandes d'amis en 5 mois !" : Monsieur Fox piège les pédocriminels avec son équipe
6b9G8nJyl_M	6	590	2746684	2190		70	Brut a rencontré les habitants de la colline du crack
RnqZrpaBwik	6	1241	113123	180		70	Ta vie est déjà en vente sur le dark web
z5iq7l3hCkA	6	948	941530	1095		70	La naissance du mouvement – Skinhead, épisode 1
e92PGmTvjpk	6	990	734176	2190		70	Laurie, la vie après la colline du crack
ZSvt0NoOlDY	6	4265	800656	300		79	Le scénario catastrophe qui arrive avec l'IA. (feat. Yoshua Bengio, l'un des "parrains" de l'IA)
5DQ6r9jPbWE	6	885	981452	300		79	L’interview de Gisèle Pelicot, par HugoDécrypte
_PwH4NJ3L-Q	6	2277	567871	5		96	La traque du plus grand lanceur d’alerte
8rQHQxxp7AQ	6	1312	1538641	1095		96	La véritable histoire de l'affaire #MeToo
36vUJDTXqEY	6	1483	1769264	1095		96	La véritable histoire de Kim Jong-un
Ok8C39o2k7w	6	2198	1772201	365		96	La véritable histoire de Bachar al-Assad
I2B6RunT8zE	6	3558	774743	1825		63	De l'esclavage à la liberté - Ça commence aujourd'hui
ADqb-Osjbfc	6	693	2977528	1460		60	Pourquoi la guerre d'Algérie a éclaté
A2yW_J6kwgM	6	3133	2367423	365		79	France et Algérie : la réelle histoire
6TWeh1ZhyHU	6	1187	853405	365		0	Pourquoi la France a colonisé l’Algérie ?
TCMC6hIHckU	6	1462	246737	365		0	La décolonisation de l'Algérie
6UMYZGEXhsk	6	1964	1832154	730		96	La véritable histoire de Nelson Mandela
1ZlXSdf3dOU	0	735	162483	1460		62	Afrique du Sud : les démons du passé - Le dessous des cartes | ARTE
r7x0qRzCcog	6	973	335494	1825		95	1991 : La fin de l'Apartheid en Afrique du Sud | Archive INA
iJ3zSu3XTLY	0	867	439348	1825		60	Pourquoi l'Afrique du Sud est le pays le plus inégalitaire du monde (Mappemonde Ep. 6)
cO-r373NdB8	6	764	38678	365		57	Cambodge, 1975 : comprendre le génocide des Khmers rouges
2BJ4LWp4q4c	6	1220	221303	2555		95	1979 : La fin du régime des Khmers rouges | Archive INA
AGINmVnr734	6	1665	4262455	1460		0	L'effroyable réalité du Goulag
ntb7fOO6XIo	6	3833	1297	300		65	Antisémitisme : généalogie d’un concept | Conférence
`;
  // Chaînes adaptées aux moins de 16 ans : leurs vidéos sont visibles dans MIND Junior.
  // Toutes les autres vidéos sont réservées à l'espace 16 ans et plus.
  const junior = new Set(["C'est pas sorcier", "Jamy - Epicurieux", "Le Monde de Jamy", "Lumni", "Maître Lucas",
    "1 jour, 1 question", "BayaM", "Steve Masson - Cerveau et apprentissage", "Micmaths", "Scilabus", "e-penser",
    "Dr Nozman", "FabienOlicard", "Fabien Olicard La deuxième chaîne", "Inoxtag", "Tibo InShape RAW"]);
  // Thèmes réservés à l'espace 16+, quelle que soit la chaîne.
  const adultOnly = new Set(["Sciences de pointe", "Sujets qui marquent", "Psychologie"]);
  // Vidéos réservées à l'espace 16+, même si leur chaîne est visible dans MIND Junior.
  // Pour retirer une vidéo de MIND Junior : ajouter son identifiant YouTube ici.
  const adultVideos = new Set([
    // Crimes, escroqueries graves, sectes
    "T1bOdQR10kE", "fR1ZmCzycQs", "lQziTFwMjvE", "n0xGiTxNIv4", "Xqf8G-W7gH4", "kuUg_7o_L50",
    // Guerre, Shoah, armes, suicide
    "nsI4gKT4qUc", "PMhqLQRpjhw", "7dpFeXV_hqs", "kw2J74iLgEQ",
    // Drogues, addictions
    "uC9PU0wVMro", "UPVea6lAtqw", "AjpL4mGByPg", "H57VdENVagk", "kRc45ySGUaE",
    // Peur, corps et images choquantes
    "Snx21UqMF6Y", "vlzg4zPu8RQ", "nSNMa5xRLPg", "6tbHySJJBYQ", "MkgEdDxPrJg", "PXdNkp5etoo",
    "hut-HRcCD54", "GRYoMNZDGNM", "ZYD_AQON6zE", "v2utyy_GspE", "zrJxoXycDdk",
    // Langage, jeu interdit aux mineurs, santé controversée
    "KJLGifYzAQs", "AApAOepNuDY", "sJCwpFwFxoY", "gE9D2dtiGvI", "WDsu7_YwgQY",
  ]);
  return rows.trim().split("\n").map((line) => {
    const [id, th, d, v, a, s, c, t] = line.split("\t");
    return {
      id, t, c: channels[Number(c)] ?? "", th: themes[Number(th)], j: junior.has(channels[Number(c)]) && !adultOnly.has(themes[Number(th)]) && !adultVideos.has(id),
      d: Number(d), v: Number(v), a: a === "" ? null : Number(a),
      s: s ? s.split(",").map((seg) => seg.split("-").map(Number)) : [],
    };
  }).filter((video) => video.id && video.t && video.th);
})();
