"use strict";
// Catalogue MIND : vidéos éducatives YouTube en français, triées et rangées par univers.
// Une ligne par vidéo, champs séparés par des tabulations :
// (j = vidéo visible dans MIND Junior, calculé d'après la chaîne : voir la liste junior plus bas)
// identifiant YouTube, univers (0 Histoire, 1 Philosophie, 2 Science, 3 Mystères, 4 Développement personnel, 5 Sciences de pointe, 6 Sujets qui marquent), durée (s), vues,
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
    "Mémorial de la Shoah", "Nota Bonus"];
  const themes = ["Histoire", "Philosophie", "Science", "Mystères", "Développement personnel", "Sciences de pointe", "Sujets qui marquent"];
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
`;
  // Chaînes adaptées aux moins de 14 ans : leurs vidéos sont visibles dans MIND Junior.
  // Toutes les autres vidéos sont réservées à l'espace 14 ans et plus.
  const junior = new Set(["C'est pas sorcier", "Jamy - Epicurieux", "Le Monde de Jamy", "Lumni", "Maître Lucas",
    "1 jour, 1 question", "BayaM", "Steve Masson - Cerveau et apprentissage", "Micmaths", "Scilabus", "e-penser",
    "Dr Nozman", "FabienOlicard", "Fabien Olicard La deuxième chaîne", "Inoxtag", "Tibo InShape RAW"]);
  // Thèmes réservés à l'espace 14+, quelle que soit la chaîne.
  const adultOnly = new Set(["Sciences de pointe", "Sujets qui marquent"]);
  return rows.trim().split("\n").map((line) => {
    const [id, th, d, v, a, s, c, t] = line.split("\t");
    return {
      id, t, c: channels[Number(c)] ?? "", th: themes[Number(th)], j: junior.has(channels[Number(c)]) && !adultOnly.has(themes[Number(th)]),
      d: Number(d), v: Number(v), a: a === "" ? null : Number(a),
      s: s ? s.split(",").map((seg) => seg.split("-").map(Number)) : [],
    };
  }).filter((video) => video.id && video.t && video.th);
})();
