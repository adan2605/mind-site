"use strict";
// Catalogue MIND : vidéos éducatives YouTube en français, triées et rangées par univers.
// Une ligne par vidéo, champs séparés par des tabulations :
// (j = vidéo visible dans MIND Junior, calculé d'après la chaîne, le thème et la liste adultVideos : voir plus bas)
// identifiant YouTube, univers (0 Histoire, 1 Philosophie, 2 Science, 3 Mystères, 4 Développement personnel, 5 Sujets qui marquent, 6 Psychologie), durée (s), vues,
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
    "INA Histoire", "Gaspard G", "L'Histoire par les cartes", "Champs de Bataille - La Série", "Sur le champ",
    "La Folle Histoire", "Herodot'com", "HerodoteVideos", "HÉRODOC La Chaîne Histoire", "Secrets d'Histoire - France Télévisions",
    "Toute l'Histoire", "Questions d'Histoire", "César - Culture G", "Coursitout", "Nat Geo France",
    "L'Encyclope", "Quelle Histoire", "Toutan-Égypte", "imineo Documentaires", "Axiome",
    "Le décodeur philosophique", "SERIAL THINKER", "Apprendre la philosophie", "Culture Philo", "Parole de philosophe",
    "Lettres, langage, philosophie - Collège de France", "Parle Moi de Philo", "Dialogues par Fabrice Midal", "Rien ne veut rien dire", "Kosmos",
    "Chaire de Philosophie à l'Hôpital", "SocioPhilosophy", "Philo Chouette", "PHILOSOPHIE AU LYCEE ELIE FAURE - M. BOYER", "Stardust - La Chaîne Air & Espace",
    "CNRS", "Institut d'astrophysique de Paris", "Hugo Lisoir", "Restons Curieux — TED-Ed", "Espace des sciences",
    "Mamytwink", "Histoire et Mythologie en BD", "Arcana les Mystères du Monde", "La Minute d'Histoire et Mythologie", "Trash",
    "Christophe André", "InPower Podcast", "Gabe Bult en Français", "Sebastien Martinez", "Une Vie Simple et Zen",
    "En Développement", "Nicolas Mel | Art oratoire", "Un Peu Mieux", "Petit BamBou : Méditation, Respiration & Sommeil", "Céline De Luca | Memory Athlete",
    "L'Antiseche", "La Brève du Manager - Clément Bergon", "Des livres pour réussir", "Mat Kaiz", "Christèle Albaret",
    "Sur le front avec Hugo Clément -France Télévisions", "INA Société", "INA Reportages", "Didier Havé psychologue", "Cerveau & Psycho",
    "Pascal Couderc", "Psych2Go - Français", "Tout sur les pervers narcissiques", "Julien Besse", "Psycho'tips",
    "L'Atelier Psy", "Maad Digital", "Institut du Cerveau - Paris Brain Institute", "CN2R Officiel", "Fondation FondaMental",
    "L'Aparté Psy - Aurore Bévalot", "Psycho Pratique"];
  const themes = ["Histoire", "Philosophie", "Science", "Mystères", "Développement personnel", "Sujets qui marquent", "Psychologie"];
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
Rj3jTw2DxXQ	2	1163	3083027			13	La mécanique quantique en 7 idées
vs_Zzf_vL2I	2	846	2636409			13	Le paradoxe de Simpson
3MJJvXGuDag	2	1405	2106176			13	La gravité quantique à boucles
S-W0NX97DB0	2	1120	1885903			13	Le jeu de la vie
1YrbUBSo4Os	2	910	1691520			13	L'infini
5R6k2mEacZo	2	1145	1606535			13	L'intrication quantique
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
1hVm_SyUcwE	2	1797	722737			13	Chats de Schrödinger et décohérence quantique
v3eSu9ac7Wk	2	1149	704176			13	Le plus gros problème de la mécanique quantique : la mesure
1WKWEbmaN30	2	1099	690609			13	Les ondes gravitationnelles
6JLgWX9iqgo	2	1712	2244265			14	La relativité générale
PMhqLQRpjhw	0	980	1784704			14	Fritz Haber : sauver l'humanité en cherchant à la détruire
dZyeKmytFeA	0	527	1769330			14	Ératosthène : un bâton et un chameau pour mesurer la Terre
7dpFeXV_hqs	0	789	1693272			14	Alan Turing : Enigma, ordinateur et pomme empoisonnée
nxHH-uq_0Sg	2	722	1434976			14	Max Planck : la catastrophe ultraviolette
hJe5MDMWOaU	2	1750	1413614			14	Les trous noirs (1/2)
mT2TBN_etBs	2	1196	1369526			14	Pourquoi la flèche du temps ?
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
kRdJMxGNf4s	2	1166	152470			20	Le spin (physique fondamentale)
kD5DHGbkYz0	2	1679	124964		1667-1679	20	La théorie de l'information de Claude Shannon
16GlrK-bxaI	2	1394	124030			20	Les groupes de Galois, révolution mathématique
TBXze1ZV6NE	2	1022	113997			20	Planck (physique fondamentale)
P66h8D5Lkwk	2	552	95235			20	La machine de Turing, une révolution des mathématiques et de l'informatique
33Nrg_AR4vQ	2	719	91235			20	La théorie de la lumière vue par Feynman
SBwupYwDgHg	2	762	91032			20	Le théorème d'incomplétude de Kurt Gödel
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
bayTbt_8aNc	2	960	1005067	3285		13	Les Ordinateurs Quantiques
82jOF4Q6gBU	2	1108	1813352	3650		13	Les théorèmes d'incomplétude de Gödel
r-RHHrrdbfM	2	1548	1266317	3285		13	La Conscience (avec Monsieur Phi)
gOQGkIVxv3w	2	1041	333978	1460		50	Intrication quantique (1/4) : le débat Bohr-Einstein
xduUcFflYX0	2	1041	174981	1460		50	Intrication quantique (2/4) : les inégalités de Bell
GznHE8sk9VM	2	1070	42077	730		20	La décohérence quantique, comment réconcilier quantique et classique
QQyEu_mEVI8	2	1601	42359	1825		20	L'indéterminisme quantique (contextualité, réalisme, superdéterminisme)
sg2BBldgKpo	2	389	302017	2555		51	Relativité Générale 1/8 - Ligne d'univers
WsPM-vdXmbY	2	953	488390	2190		51	La théorie Quantique des Champs
flz_aSIJS0A	2	758	261273	2190		51	Entropie et flèche du Temps
OSNBW41rFwY	2	828	326449	2190		51	Les Forces sont-elles des illusions ?
PmbNWJY6yQk	2	460	479399	3285		51	Le Vide
8WeT7PbW3S8	2	1289	78057	365		52	La physique quantique en images
vMnkmBCvGQc	2	1355	446639	3650		53	1+2+3+4+5+… = -1/12 ?
2CqApwhwcTc	2	1483	128094	3650		53	Les théorèmes d'incomplétude de Gödel
f13ZaZrfIUc	2	1172	545194	3650		53	Top 8 des monstres mathématiques
CeyQB9SDMVE	2	1114	376365	3650		54	Si la relativité générale m’était contée… (par Etienne Klein)
uqceIB-VHUk	2	4604	325318	2920		54	Introduction à la physique quantique, par Roland Lehoucq
JCfeEPTeSdA	2	5588	135574	3285		55	L'intrication quantique, par Alain Aspect
zjIC6jIQRKQ	2	6810	3519564	3285		56	L'Univers (1/11) : cours tout public d'Aurélien Barrau
ityDFGkw3dI	2	3994	808754	3285		56	L'Univers (2/11) : intro et mythes, Aurélien Barrau
6Oc-X4px5a4	2	840	945209	1825		57	Comprendre la physique quantique grâce au principe d'incertitude - Avec Étienne Klein
cJjmx3MEB3U	2	1774	1524837	730		49	La quantique change-t-elle notre réalité ?
Brj1LC42vLM	2	596	564735	1825		49	Le théorème de Gödel
hiLgnIx6e8Q	2	5246	153287	365		58	Physique quantique: à l'aube d'une nouvelle révolution
8FZca35-weA	5	1210	419421	270		59	Le génocide des Tutsis du Rwanda
XcgOjq2wqGQ	5	726	814024	2920		60	Génocide au Rwanda : quel rôle a joué la France ?
HJdNTQaGU5U	5	1087	2614260	365		60	Hiroshima, le choc nucléaire minute par minute
l8Fr6vOkjdE	5	1599	253212	365		49	6 août 1945 : Hiroshima
nNFKMte0mXQ	5	1619	517678	240		60	Tchernobyl, la catastrophe nucléaire minute par minute
a8XZA0nit7M	5	1595	928164	240		0	La catastrophe de Tchernobyl
jgu_xPmhN4Y	5	1277	532849	365		0	Hiroshima, la ville rasée par la bombe nucléaire
T9NyFT1Fz2g	5	1069	1533985	1825		0	Le calvaire des esclaves qui traversent l'Atlantique
tQtTz9ZLS_c	5	1556	786083	270		49	Est-il vrai que la morale a mis fin à l'esclavage ?
Gt_pLAxs-0U	5	1667	36115	730		49	L’esclavage a-t-il mené au racisme ?
7Vy1Cg5O5Pc	5	1650	420247	1460		13	L'expérience interdite : Milgram et la soumission à l'autorité
Dp_8O2FhoCY	5	1311	1426523	2555		0	Comment un pays sombre dans la dictature ? (Guerre d'Espagne)
ml0d7krNLAE	5	1654	1938767	2190		0	La Grande Famine irlandaise (1845-1851)
8BhT8m46dXQ	5	543	263688	1460		61	Le génocide des Arméniens (1915-1916)
StYBza8N_es	5	1678	774996	300		49	TDAH : dysfonctionnement cérébral ou social ?
rooFM4O_us8	5	3931	918748	2920		63	Gourou et secte : ils se sont fait endoctriner
2JH6TwaDYW4	5	8011	805304	3285		64	Jancovici : à quand la rupture énergétique ?
KrK9-mS3hFY	5	3157	85221	330		49	Faux et usage d'un faux antisémite
ghH6YWBU99k	5	8833	113921	730		65	Témoignage de Ginette Kolinka, déportée de France au camp d’Auschwitz-Birkenau
vE5JWMwteJg	5	1096	918343	1460		0	Les Protocoles des Sages de Sion : les Juifs veulent-ils dominer le monde ?
vvI0xTBRoh8	5	6611	246406	730		66	Comment le nazisme s'est normalisé en Allemagne ? - Entretien avec Christian Ingrao
qOYT1lbUbc8	5	1206	3155238	365		60	Attentats du 13-Novembre, le récit minute par minute
MVkvosRMRPA	6	463	217809	1095		67	La théorie de l'attachement : comment notre enfance affecte notre vie
4JOc7jC2Zas	6	1293	171569	1460		68	Guérir des blessures d'attachement: les 4 types d'attachement, avec Gwenaëlle Persiaux, psychologue
MTxjvhTL-RU	6	1816	71002	365		57	L'attachement : ce lien vital qui façonne l'avenir des enfants
ibyrS3q5lxY	6	1412	128592	1460		68	Guérir des blessures d'attachement : l'attachement désorganisé, avec Gwenaëlle Persiaux, psychologue
Hpaa0afI_tk	6	1108	172820	1460		68	Guérir des blessures d'attachement: l'attachement anxieux, avec Gwenaëlle Persiaux, psychologue
bEyj4ATWZyg	6	715	267701	3650		69	Attachement - PsyKonnaissance #5
mi6EZ1X_BE8	6	1163	227179	3650		69	L'attachement et ses problèmes - PsykoCouac #8
t8vBMfgxwCQ	6	509	1964657	2555		23	POURQUOI ON TOMBE AMOUREUX ?
rDAXN09xISg	6	307	666209	2190		70	Que se passe-t-il dans le cerveau quand on tombe amoureux ?
JRXXfTwQs4I	6	1823	79382	210		49	L’amour aujourd’hui : comment ça marche ? | Twist | ARTE
WAw3D8xtC6c	6	1575	348252	365		42	6 Expériences stylées sur le Cerveau à propos de l'Amour !
JnDuOMauXBk	6	492	9025	365		57	🧠 Dopamine, ocytocine : comment l’amour contrôle notre cerveau
yoKzkjwqP_U	6	505	405948	730		24	Pourquoi tombe-t-on amoureux ?
11O4oEteWOg	6	487	102969	730		57	Pourquoi tombe-t-on amoureux ?
di8MewR_nMs	6	1267	528787	365		71	Les BIAIS COGNITIFS, expliqués simplement
Clpws2LVcUU	6	696	441761	210		49	Déjouer ses biais cognitifs avec Albert Moukheiber | ARTE
JGsUQdGX_qM	6	279	298219	2190		70	Comment les biais cognitifs trompent notre cerveau
MdrBI9_7I6Q	6	7380	17382	365		11	Comment se débarrasser des biais cognitifs? [TenL 152]
NpLkntJv5Rw	6	2662	55374	3		69	Pourquoi y a des "épidémies/modes"? HPI, TSA, TDA...
nxjlKPe545I	6	692	183072	3650		69	Trouble de la personnalité - PsykoCouac #1
WWfOHtkjcD0	6	965	160108	90		69	Pourquoi t'es bloqué dans ta tête?
DvcjbX3v8zE	6	2800	90419	30		69	Comment se débloquer dans la vie?
fnswvV0PLvg	6	958	237102	2190		69	La bipolarité - PsykoCouac #20
YE41BLOAQk0	6	1140	152153	1825		69	Trouble de la personnalité antisociale - Psykocouac #26
ajpZlWBC0PQ	6	1519	483281	2190		69	TDAH (adulte, modèles et traitements) - PsykoCouac #7.2
RAaUlcKWJec	6	866	130360	2920		69	Stress post traumatique - PsykoCouac #14
ICSWs7PlN4g	6	830	990259	3285		69	Borderline (trouble de la personnalité) - PsykoCouac #1.1
4kiwNqFe1ck	6	2201	380038	2555		69	Borderline questions avancées Partie 1 - PsykoCouac #1.3
mex4n_uQ41c	6	982	218973	3650		69	TDAH - PsykoCouac #7
mA3EWEu98mM	6	679	62659	1460		69	Les troubles prémenstruels - PsykoCouac #31
rKCpxuliYdM	6	964	371058	3650		69	Trouble anxieux généralisé - PsykoCouac #3
fh5W7cZ9b4c	6	785	90609	2555		69	Jalousie/Syndrome d'othello - PsykoCouac #17
EO8HoWdY9Ms	6	627	153321	3285		69	Dépression et cerveau - Psykocouac #9.1
fbbM33WvcXs	6	996	609560	3285		69	La dépression - Psykocouac #9
OqbWsGAL0ZE	6	760	38162	2190		69	Phobie - PsykoCouac #22
GDgKwLgOY1M	6	914	240672	3285		69	Anxiété sociale - Psykocouac #10
4CAjKNNEo-A	6	1597	72671	60		69	Faut-il brûler les "faux" autistes?
Qfdb9Qh_KSM	6	746	96267	3285		69	Un régime, ça fait grossir - PsyKonnaissance #7
Qiqe7p8DWDI	6	923	91736	2555		69	L'anxiété chez les enfants - Psykonnaissance #18
UTytHX0bSpc	6	665	88383	1095		69	L'estime de soi? - Psykonnaissance #37.1
oFrrJ8UJQmk	6	669	81460	1095		69	Ça fait quoi de croire en soi? - Psykonnaissance #37.2
qknMmg7ThoI	6	908	63692	730		69	Découvrir ta personnalité - Psykonnaissance #42
0VluoJGmoUI	6	888	47745	1460		69	Ca sert à quoi les rêves? - Psykonnaissance #35
r9UwT149d7Q	6	389	55940	3650		69	Pourquoi on va mieux avec une thérapie de merde? - Psykonnaissance #4
X_tOcC84yiA	6	1286	167855	3650		69	Education et attachement - PsyKonnaissance #6
WLAKG2ccilU	6	881	124209	1095		69	Remonter son estime de soi - Psykonnaissance #37.3
Uc3kGU-_0QI	6	890	155132	2555		69	Procrastination - Psykonnaissance #16
z7JL8hu5tEo	6	749	143502	3285		69	Pourquoi un con reste con? Règles d'apprentissage - Psykonnaissance #8
POqXU9Uyrj4	6	571	140293	3650		69	Gestion des émotions pour les nuls (principe de base!!!)  - Psykonnaissance #3
-291z_DCKto	6	913	133806	730		69	Pourquoi tu es attirant? - Psykonnaissance #44
PglwJzJPvkA	6	861	22096	365		69	Pourquoi la pauvreté est lié à la criminalité  - Psykonnaissance #56
Tm9P54eW9cM	6	644	26998	1460		69	Pourquoi on pleure de joie? - Psykonnaissance #34
Pf7xyK-HFfY	6	827	21846	210		69	Pourquoi tu raisonnes mal? -  Psykonnaissance #61
nUPhiymt0zM	6	1591	49403	730		69	Les psys, ça sert à rien donc on fait quoi? - Psykonnaissance #49
80T7k5dgKsY	6	354	35271	365		69	L'amour de soi est pas essentiel - Psykonnaissance #57
1KUxzFLtvRA	6	973	68590	730		69	Deviens qui tu es - Psykonnaissance #43
iffBUsxl0QA	6	366	56197	4380		72	Qu'est-ce qu'une psychothérapie ? - PSYCHE #2
CymiMzUg8yc	6	556	31980	4380		72	Les différentes formes de psychothérapie - PSYCHE #3
lB-TNTYDzzU	6	504	65592	4015		72	5 questions sur les hallucinations (Pr JARDRI) - PSYCHE #9
tpT9ADfqj0Y	6	936	235191	4015		72	Psychopathe, sociopathe, et alors ? - PSYCHOPTIK #3
se4--W5qZsw	6	466	70839	4015		72	L'effet Placebo - PSYCHE #8
dAv2fP5x25Y	6	925	51780	3285		72	La psychothérapie sert-elle à quelque chose ? (Pr B. Falissard)
wtAUCfF5OjU	6	613	190087	4380		72	L'effet Lucifer - PSYCHE #5
lyTDDEgIjsI	6	692	63487	2920		72	DANS LA TÊTE D'UN COMPLOTISTE △
yAWbzUeoykw	6	936	50323	4380		72	Le traitement du PTSD - PSYCHOPTIK #1bis
KMNXqj3QmxU	6	1212	341376	3285		72	6 BULLSHITS sur la DÉPRESSION - PSYCHOPTIK #5
MhWR-dcL71w	6	1020	133167	4380		72	Le PTSD - PSYCHOPTIK #1
qzXMnAVDmGk	6	1246	358334	4015		72	Personne n'est schizophrène ! - PSYCHOPTIK #4
TNOZQazdEsM	6	1486	158365	3285		72	LE TROUBLE BIPOLAIRE (let's play) - PSYCHOPTIK #6
YC_WgxJQ1DE	6	481	102275	3285		72	Le syndrome de l'opossum - PSYCHE #14
CJWV5t44OfE	6	1993	37670	3285		72	Pascale, Trouble bipolaire & addictions
2I40kcAQOl0	6	456	37523	4015		72	Stanley de Bergerac et les Cyranoïdes - PSYCHE #7
9SoU0Eu7Joo	6	648	78142	4015		72	Freud VS Neurosciences ROUND 1 : la conversion hystérique - PSYCHE #6
AjS7sgxdsOg	6	1003	97892	3650		72	Inside Out - FOVEA #4
3cSVYR14xAg	6	853	80446	4380		72	I... comme Icare & l'expérience de MILGRAM - FOVEA #2
Qgve4bL6rPc	6	818	51822	4380		72	Valse avec Bachir - FOVEA #1
n7fKUhI4Qtg	6	698	79612	3650		72	We Need To Talk About Kevin - FOVEA #5
NCKwP4CCB60	6	242	21393	4015		72	PSYCHE HS - J'ai mal à l'être humain / Grand Corps Malade
nn91SvmL4EU	6	1432	44271	4380		72	La vibrothérapie - PSYSTORY #2
76NGwkOmdbE	6	572	126746	4380		72	Les fous dangereux, mythe ou réalité ? - PSYCHE #4
agPsi-i7L-s	6	852	26388	3285		72	DES ÉLECTRODES DANS LE CERVEAU ? (ft Dr F. CYPRIEN) - PSYCHE #15
wif7gcgGYsg	6	735	70719	3650		72	Le cannabis rend-il schizophrène ? (Pr Benyamina) - PSYCHE #12
3jstrH6isCs	6	658	1143019	1460		73	Un psychiatre analyse des scènes de films | Science vs Fiction
TII2BzHOic0	6	280	72161	365		70	La vérité sur... les psychologues
U_uR41-o7G8	6	847	1462662	730		73	Une paléontologue analyse des films | Science vs Fiction
imaFtqdc4Xg	6	1027	1432958	730		73	Un épidémiologiste analyse des films | Science vs Fiction
Ehi08DU_IFw	6	701	1298429	1095		73	Une historienne du Moyen Âge analyse des films | Science vs Fiction
OmNchphK8nA	6	763	1095744	1095		73	Un astrophysicien analyse des films sur l'espace | Science VS Fiction
lBLgJWv1MaQ	6	742	1353325	1095		73	Un spécialiste des pirates analyse des films | Science vs Fiction
x2Pwj5He7Pk	6	1259	888167	730		73	Une météorologue analyse des films catastrophe | Science vs Fiction
k8r0y3bQMWg	6	946	1959939	730		73	Un expert de la mafia analyse des films | Science vs Fiction
rG9D0JH0fjc	6	438	1986870	1460		73	Une chimiste analyse des films et séries (Fight Club, Breaking Bad...) | Science vs Fiction
Oc6s5RfyGxU	6	1073	1412479	730		73	Un égyptologue analyse des films | Science vs Fiction
IsGuWWxqohA	6	734	940583	1095		73	Un ex-négociateur du GIGN analyse des scènes de films 🎬 | Science vs Fiction
rp0Gx-UU-PU	6	377	430208	1460		73	Un spécialiste des requins analyse des scènes de films 🦈 | Science vs Fiction
xSHwDpIwKHU	6	384	1936376	1825		73	Un spécialiste du nucléaire analyse des scènes de films | Science vs Fiction
py3Q3KZ2T88	6	724	7761635	1095		73	Un ex-commando marine analyse des films | Science vs Fiction
B2TT8zjtJP0	6	1134	1719158	730		73	Une médecin légiste analyse des séries cultes | Science vs Fiction
wKN1wVydKVE	6	1163	2230775	730		73	Un expert en survie analyse des films | Science vs Fiction
qoHPpucANqk	6	806	863490	1095		73	Une spécialiste du Far West analyse des films | Science VS Fiction
2b-QHU7cxgk	6	954	1619862	1095		73	Un ex-espion de la DGSE analyse des films | Science vs Fiction
BwDhv2C8vH4	6	1697	545700	14		71	Comment notre cerveau mesure le temps qui passe ?
uoovOlxmNqc	6	1473	1091304	30		71	L'étrange science de la mode des prénoms
hmo2uQbpdbI	6	1151	757670	365		71	Les 3 lois de L'ATTRACTION SOCIALE
Eh7l4Gvx054	6	671	1361948	1825		71	10 niveaux de foule expliqués avec des tomates
7AktPjxLe8k	6	1274	787303	1460		71	Peut-on s'organiser SANS CHEF ?
EsrDF98FsUk	6	943	1743954	1825		71	4 tests psychologiques indispensables pour mieux vous connaître
mhLKT4D2YvI	6	1095	647760	1095		71	Les pires mouvements de foule expliqués par la science
EcYcIAaTeRA	6	1237	380663	1460		71	La foule peut-elle être CRÉATIVE ?
Y-1qLR2w60M	6	1381	719508	730		71	Combien faut-il de personnes pour lancer UNE RÉVOLUTION ? ✊✊✊
HHCiNPtR1NI	6	988	513906	2190		71	Peut-on prédire les futurs crimes ?
8J1opDS1otY	6	1509	431573	210		71	Expérience sociale : qui faut-il sauver ?
Jtmo3T98eQw	6	1056	1018621	730		71	Comment gérer 3 millions de pèlerins à La Mecque ?
YO2QqBLfmXM	6	1231	670089	1095		71	100 personnes testent une méthode d'INTELLIGENCE COLLECTIVE
ppSrAHoGwrI	6	972	494284	1825		71	Les musiques populaires sont-elles vraiment mieux que les autres ?
LegJZ1r8IAA	6	556	221476	2555		71	Ethologie, physique et psychologie des foules | EPISODE #3
za9-l0dSNOA	6	1459	26452	210		74	L’incroyable intelligence des animaux expliquée - C Jamy
lSxguYfM78Y	6	1695	1556233	1460		49	Les animaux ont-ils conscience d’eux-mêmes ? | 42, la réponse à presque tout | ARTE
RqSiVZ0TyHQ	6	1658	342434	730		49	Les animaux gouvernent-ils mieux que nous ? | 42 - La réponse à presque tout | ARTE
6nUlr8IfkRY	6	4449	8406	2920		57	A la recherche des émotions animales
DUCa2YeyHK0	6	1561	95753	730		22	Comment fonctionne notre cerveau ? - C'est pas sorcier
FV3yEe62a8s	6	3531	105653	730		54	Fondamental ! À la recherche du Futur | EP3 | Les recherches sur le cerveau
qWr8yA-ZhBI	6	1561	1648157	4745		22	C'est pas sorcier -CERVEAU 1 : LES SORCIERS SE PRENNENT LA TETE
MbASYRdSNlI	6	298	33934	1460		75	C'est quoi le cerveau ? - Les neurosciences - Les Bons Profs
bu4vQSR4ge4	6	1297	991763	1460		49	Suis-je mon cerveau ? | Albert Moukheiber,  docteur en neurosciences | Les idées larges | ARTE
iB2XT9SHBm4	6	367	13262	1460		75	Qu'est-ce que la mémoire ? - Les neurosciences - Les Bons Profs
B1wRCAJQAiY	6	3613	14068	1460		54	[Conférence] Cerveau et mémoire : une histoire hippocampique
p0wAVz_KQZ0	6	429	54551	365		57	Non, apprendre par cœur n'est pas très efficace 🧠🤷 (1/6) | Votre cerveau, saison 11
ahUcDG9jvqo	6	889	7281	365		57	Comment votre mémoire reconstruit le passé (🧩 6/6) | Votre cerveau, saison 11
Ve5qyxaLkvQ	6	287	20414	365		67	La théorie de l'apprentissage social selon Albert Bandura
s3J1hUKjhwA	6	1721	678034	730		57	Comprendre et déjouer les mécanismes de l'emprise
Yd514Hg5dZg	6	318	19981	365		67	Les 7 principes de la persuasion psychologique selon Cialdini
dfGJnQGrG5w	6	2924	1063087	3285		68	Pervers narcissiques : les démasquer et les fuir, avec Anne Clotilde Ziégler, psychologue
6lIxGzHbdjs	6	1216	332236	2920		69	Narcissisme (trouble de la personnalité) - PsykoCouac #27
HYjpXyDr2eQ	6	3506	558132	1095		63	L'enfer de la jalousie maladive ! - Ca commence aujourd'hui
x_U_Ot80BuA	6	2800	16218	1460		68	L'incapacité d'être seul : comment la reconnaitre et acquérir la capacité d'une solitude sereine
3j0U0pCHMXI	6	5358	731671	30		49	Solitude, le mal d’une génération | Documentaire | ARTE
zmSgp2iaVIQ	6	1586	107493	730		49	Comprendre la peur | Kids | ARTE
DWZsvNAUgjk	6	3496	149079	365		46	Se libérer de ses peurs grâce aux neurosciences et oser vivre la vie qui t'inspire (Conférence)
YmayXGMIUO0	6	278	222765	1095		70	Phobie sociale : un psychiatre explique comment la dépasser
YhRwnh7qdH4	6	1614	62373	210		49	Bonheur et peur | Unhappy | ARTE
Np1aGaLlKCY	6	802	181331	365		70	Comment surmonter la peur de l'échec - Brut Mental avec Patrick Mouratoglou
nqANSGKUrHw	6	3806	889359	90		48	Êtes-vous complice de vos propres angoisses ? Avec le Dr Philippe Presles
GfCGVEvpcLU	6	5775	10131	300		58	Le mystère des rêves. Entre neurosciences et psychiatrie
KkXaM240AKQ	6	613	39287	2920		69	Deuil prolongé - PsykoCouac #13
XQqeLO1ohgY	6	278	10710	730		67	Les effets du cannabis sur le cerveau des adolescents
zxuywo-dybM	6	3239	513765	1460		68	Transgénérationnel : quand les traumas de nos ancêtres vivent en nous, avec Bruno Clavier
3_XrYK9fTAo	6	1784	654072	730		49	Le stress nous fait-il du bien ? | 42, la réponse à presque tout | ARTE
v5YcH5X5Xgo	6	1576	2123815	365		49	Qu’est-ce qui nous rend dépressifs ? | 42 - La réponse à presque tout | ARTE
sJXwy2-8nLc	6	1637	365046	365		49	La dépression : prédisposition ou influence de l’environnement ? | Les questions qui fâchent | ARTE
6xacRIlONNY	6	2973	42321	1095		68	Dépression : symptômes, causes et moyens d'en guérir, avec Hugo Bottemanne, psychiatre et chercheur
U4lUeECqqds	6	498	139323	730		76	LA DÉPRESSION
lmBAtg6Gz-0	6	3860	23638	270		68	Anxiété & dépression : causes profondes, mécanismes & solutions : Gwenaëlle Persiaux & Yoanna Micoud
JP1s9v_o14E	6	639	73601	730		57	Comment la dépression transforme votre perception (1/6) | Votre cerveau, saison 8
6RKuSAA9cB8	6	328	24196	1095		67	Les 5 grands traits de personnalité
jLOIohWDMAE	6	286	33496	365		67	Vygotsky: La théorie du développement cognitif par les interactions sociales
OW9urGG_4X4	6	299	44936	1095		67	Les 8 étapes du développement psychosocial selon Erik Erikson
aL2jhZTVNtc	6	287	48152	1095		67	L'effet Pygmalion
-ltEGJ4dJxc	6	387	10211	365		67	Les 6 stades du développement moral selon Lawrence Kohlberg
TxARXAGn-_k	6	423	219998	1095		67	La théorie du développement cognitif de Piaget
PoLlQ_tzbkU	6	331	11232	730		67	Motivation extrinsèque et intrinsèque
5Zxz4X3iRqg	6	320	40130	730		67	Trouble de la personnalité borderline
UkNdeKTHajY	6	283	2824	180		67	Le cycle de l'abus : les 4 phases d'une relation toxique
giLUUjTopA4	6	253	15407	365		67	Le conditionnement opérant de Skinner : Récompenses et punitions
Hf-DhUDOMwY	6	394	1777	270		67	La science de l'enseignement
F2xB50TFOs4	6	314	69100	365		67	Les 5 lois de la stupidité humaine selon Cipolla
y_zYwmtpxbE	6	296	8436	240		67	Le conditionnement classique selon Ivan Pavlov
W3MsyoWrGlc	6	347	29408	1095		67	Négligence et traumatisme : La vie des enfants oubliés
roG41-EPQSA	6	370	23241	1095		67	La théorie de Carl Jung sur les introvertis, les extravertis et les ambivertis
6l11-u1K-kU	6	353	3395	120		67	Le schéma de Piaget : comment nous adaptons les informations à notre façon de penser.
qJhV6AUUcKw	6	386	21919	1095		67	Les personnalités de la TRIADE NOIRE : NARCISSISME, MACHIAVELISME ET PSYCHOPATHIE
Nl5ReQMx7a0	6	264	7140	730		67	La clôture de Chesterton : ne détruisez pas ce que vous ne comprenez pas !
zV90jA1s_60	6	365	6075	730		67	Troubles de l’attention et hyperactivité de l'enfance à l'âge adulte
ZeHy2Yrpiyk	6	342	4564	365		67	Les techniques de brainstorming : Comment innover en groupe ?
ai55kEcwL3Q	6	348	15625	730		67	Les troubles obsessionnels compulsifs (TOC), qu'est-ce que c'est ?
D3JYX_sRmTw	6	269	27727	1095		67	L'effet de halo : Le super pouvoir de la beauté
_aPESK1Gzcw	6	313	8592	365		67	Le choc culturel et les 4 étapes de l'adaptation
xYp_3d62inw	6	445	191351	1095		67	Les 5 styles de parentalité et leurs effets sur la vie
fdC07ES7Lq8	6	317	11571	1095		67	Mentalité évolutive vs mentalité fixe
l5jChb5Jnvk	6	263	33323	1095		67	La taxonomie de Bloom : Structurer le parcours d'apprentissage
OfSAsS5FAaw	6	437	53868	730		67	Faut-il sauver le garçon ? Les opinions différentes de 4 grands penseurs
JlEp2KL7F3s	6	253	6828	365		67	Pourquoi sommes-nous violents ? Les causes sociales de la violence selon Sapolsky
Mcwm8GredXg	6	355	41899	365		67	L'expérience de l'Univers 25
67Rq5I3jQyI	6	321	6705	730		67	Troubles du Déficit de l'Attention avec Hyperactivité (TDAH) : Signes, symptômes, solutions
1VGUi_D8YQE	6	471	3192	365		67	L’obésité : choix ou fatalité ? Quelles sont les vraies causes ?
eL7G0gIw7OU	6	533	24449	1095		67	La méthode scientifique : Étapes, exemples, astuces et exercices
a638l_FS-2M	6	283	2633	730		67	Rythmes circadiens : pourquoi les adolescents sont fatigués à l’école ?
OjDuZU1a-XA	6	375	10811	730		67	Les 5 étapes du développement de l'enfant selon Rousseau
pMcezlD5HuU	6	574	236222	365		67	Capitalisme ou socialisme : lequel fonctionne vraiment ?
jtgpBw3UPnA	6	499	53908	730		57	L’attention (1/6) | Votre cerveau, saison 6
X5Up2UUI7V0	6	4240	9303	14		68	Noël et loyautés familiales : Apprendre à s'écouter sans culpabiliser, avec Pauline Martin-Chave
SecDhM5a0Vc	6	3796	3109	21		68	"J'ai perdu mon bébé 6 jours après sa naissance" : Traverser le deuil, avec Charlotte Attry
TJYWRoQP7oc	6	4004	10832	30		68	Traumas en creux : ce qui nous a manqué dans l'enfance est-il forcément un traumatisme ?
Hy2HFYUwyB4	6	3959	12841	30		68	Dénouer les souffrances en soi pour se libérer et se transformer, Jeanne-Laure Proudhon
UMGgy7Aw0bs	6	4209	19365	60		68	Pourquoi nous adaptons-nous à une société qui nous fait souffrir? Dr Rougemont-Bücking, psychiatre
t3XCXos9vYk	6	4187	53702	90		68	Manques affectifs dans l'enfance : des traumas invisibles qui impactent toute la vie
plIG8tsF3bU	6	4209	27455	365		68	Émotions envahissantes, cauchemars, anxiété, dépression... identifier et guérir le psychotrauma
yKFQ-WchKYg	6	4573	541129	1460		68	Se libérer de la blessure d'abandon, apprendre à se donner soi-même ce qui a manqué,Valérie Beaufort
VFMh6oIk65M	6	2571	44616	730		68	Se libérer de son moi toxique pour guérir de son passé, avec Marie-Estelle Dupont (rediffusion)
kmfB4Zgen0E	6	4174	5624	270		68	Manque d'estime de soi, autosabotage..les déceler grâce aux symptômes du corps & retrouver confiance
o4fUUNCjt3Q	6	5214	70632	180		68	"Je passais du besoin d'amour au besoin de solitude": Guérir nos liens blessés, témoignage d'une psy
3_v2-_Gyq58	6	3806	64087	1095		68	Guérir le psychotrauma & (re)construire l'estime de soi, avec Yoanna Micoud, psychologue clinicienne
l3h6pTloaBQ	6	3491	30559	365		68	Je m'aime, je m'écoute et prends soin de moi, Saverio Tomasella, psychanalyste & psychothérapeute
AaVrgUdUutg	6	4242	100356	180		68	Traumas en creux : Chercher à l'extérieur ce qui manque en soi (suradaptation, reconnaissance...)
cKO8E-sUMZY	6	3613	464107	1460		68	"L'Anti-mère" ; Se libérer des liens familiaux toxiques pour se réaliser, avec Marie-Estelle Dupont
16chkz20bHs	6	3514	62406	90		68	Comprendre vraiment les HPI : Intelligence émotionnelle & intuitive, métacognition, hypersensibilité
AEzKgHqdU4w	6	3728	270037	21		48	Et si on restait en couple pour les mauvaises raisons ? Avec la psychologue Marie-Estelle Dupont
nW4wAls5LRY	6	2626	88786	365		48	Ce que personne ne dit sur la folie, avec la psychologue Sabrina Philippe
ETxV02hKKE4	6	3250	186110	30		48	Comment peut-on aimer son enfant et ne plus le supporter ? Avec la psychologue Caroline Goldman
M09YmUzDwO8	6	4127	461336	365		48	Que cache votre besoin de reconnaissance ? Avec le philosophe Charles Pépin
YqLRqSebI3s	6	3751	66660	3		48	Violette Dorange : comment se relever quand on a l’impression d’avoir déçu tout le monde ?
027OyziHB98	6	4216	170074	10		48	Et si le secret du bonheur était de ne plus rien espérer ? Avec André Comte-Sponville
hgiqiVnYXjc	6	4022	654010	180		48	À force de chercher un sens à votre vie, vous avez oublié de la vivre ! avec Albert Moukheiber
BcMYiKF-3Co	6	3127	50792	8		48	Hugo Clément : faut-il accepter d’être détesté pour défendre ses convictions ?
gGVwvYNt3Co	6	3111	362228	60		48	Suffit-il de comprendre pourquoi on va mal pour aller mieux ? Avec David Castello-Lopes
iV_LwoqVRjs	6	3007	161094	365		48	Sommes-nous vraiment libres ? Se libérer des injonctions avec la philosophe Julia de Funès
aBw33ck9h64	6	3789	404867	60		48	À force de scroller, votre cerveau va-t-il finir par exploser ? Avec le psychiatre Raphaël Gaillard
9rmyJlj7Io0	6	3623	470749	90		48	Êtes-vous dans une relation toxique sans le savoir ? Avec Christèle Albaret
PkWtJihTgDk	6	3547	64751	330		48	Les plus grandes erreurs qu'on fait en tant que parents, avec Félicité de Carayon
EnSCKoaQV68	6	3200	308100	270		48	Pourquoi je me gâche la vie sans le savoir ? avec Maud Ankaoua
FuOsZbJSPZQ	6	3528	483649	120		48	Que ressent-on vraiment quand on meurt ? Avec l'ingénieure Fabienne Raoul
0fZehPiUVAs	6	3070	101200	365		48	Addiction, obésité : quand le corps reflète notre mal-être intérieur - Anna Roy
uAYdZ9VF_RM	6	566	90686	1460		57	Votre cerveau perd les pédales : le facteur stress, avec Albert Moukheiber (6/6) | saison 1
q8Hi478uMww	6	529	6370	1460		77	Comportement 5: Modifier les comportements
HkfBXWT6WYo	6	1765	198389	365		57	Comment agir sur notre bonne humeur
9TCc8h4Dnrk	6	528	99922	365		57	Un piège invisible : comprendre ce qu'est le contrôle coercitif
-fdbfWWnLMw	6	2231	141392	365		57	Pourquoi la santé mentale explose aujourd’hui ?
iAt7OYKEJcs	6	1932	87276	1825		57	De quoi parlent nos rêves et que disent-ils de nous ?
-4IeaMK4Wto	6	1632	111755	1095		57	Réapprendre à (bien) se parler
xjaF4x-dfFI	6	2427	78369	1095		57	Comment lire Lacan aujourd'hui ?
f15aRSnnY3s	6	1720	205808	365		57	Origine, diagnostic, prises en charge : le point sur les troubles du spectre autistique
lQsNrwK9Esk	6	1958	1524926	150		78	Pourquoi est-ce qu'on s'attache à des pixels ?
GnmzcahoJ18	6	1005	1583465	270		78	1089 pixels pour comprendre que vous n'existez pas.
ZP7T6WAK3Ow	6	2299	6801438	730		78	L'horreur existentielle de l'usine à trombones.
bE4_0VfBPDQ	6	908	69869	365		69	Pourquoi ton amoureuse/eux se barre - Psykonnaissance #53
YGCrQXV6Mrs	6	2151	2348485	365		78	Le jour où un virus a tué 1.000.000 de joueurs.
FHG4fO4wxi4	6	2132	3350427	30		78	Les IA d’OpenAI ont piraté OpenAI. Voilà comment.
Gvz8WvKfVtY	6	3617	50566	730		68	Construire des liens d'attachement sécures & sortir des relations toxiques, G. Persiaux & Y. Micoud
zSk5uOXGMqo	6	1539	2026494	13		78	Les dimensions expliquées par un stickman (qui souffre (à peine (il s'y fera))).
9dE2KVWHw-0	6	475	80912	1825		49	Mesurer le bonheur | Data Science | ARTE
b_v6YfaC5gU	6	3202	1504284	2190		6	FREUD - L'inconscient
6WQ9sqIHBCA	6	660	843029	4015		13	Le libre-arbitre existe-t-il ?
ybHmEr_5Zc8	6	687	64746	4015		11	La Tronche de : Hygiène Mentale
tN0vWiHwQvM	6	1154	57043	180		76	EST CE QUE TIKTOK NOUS POURRIT LE CERVEAU ?
Yo5vRHJ5y0Y	2	3301	2765815	365		78	Le jour où l'Homme a battu la machine.
Ol4scIWw_V4	2	2567	1227563	21		79	Si vous parlez à une IA tous les jours, regardez cette vidéo (avec Bruno Patino)
j2JDvXvymBQ	2	2351	2040456	180		78	Comment comprendre le langage des aliens ?
m7TUewww3fo	2	1977	2210415	365		78	Serina : Le Grand Simulateur d'Évolution.
eMn43As24Bo	2	2042	4285668	730		78	Le Jeu de la Vie
cKkFzGMfWA8	2	1401	1978730	300		78	Le Jeu de la Vie 2.0
foabbu6v7ok	2	1403	2311500	90		78	Visite eͪẍt̶̜̯ṟ̑aͨ͟ord́̀i͕̾̄n͓̳͗ạͯi_̹r͕ė͊͗ d'une Bibliothèque-Univers.
LQFkUjYzOn8	2	467	741263	4015		80	La quatrième dimension #1 - Définition - Micmaths
BAvgZWWizlw	2	1223	112047	365		81	Cet OBJET dépasse les capacités de votre CERVEAU ! - On Se l'Demande #160 - Le JDE
IbV0UoXXcOY	2	1116	644010	4015		80	La quatrième dimension #2 - Représenter la 4D - Micmaths
sgMwD9fzk80	2	1097	333207	4015		80	La quatrième dimension #4 - L'hypercube - Micmaths
mYSMM3hw-yk	2	940	389908	4015		80	La quatrième dimension #3 - Les curiosités de la 4D - Micmaths
Ed-1-HigzTw	2	1397	157189	365		80	2025, la quatrième dimension et les 1000$ de Conway - Micmaths
kDZBO9eriOM	2	716	134098	730		80	Les identités remarquables en 4D - Micmaths
Ufx9x-JzZjQ	2	585	221474	1095		49	Alicia Boole au pays des polytopes | Voyages au pays des maths | ARTE
f0e-Soo1qFQ	2	961	1438525	1825		51	La théorie des Cordes
rXhzeKh8yBk	2	1208	2331640	4015		13	La Théorie des Cordes
UymE_JEO-lM	2	1774	1729574	365		49	Vivons-nous dans un multivers ? | 42, la réponse à presque tout | ARTE
37M2Cv5RZsM	2	1068	1055289	1460		18	Univers Parallèles et MULTIVERS, combien sont-ils ?
l6qcSTNbJuw	2	893	1762019	1825		51	Que verrait-on en tombant dans un Trou Noir ?
VxvrPOlaDR8	2	1053	229223	30		81	Le coeur des TROUS NOIRS est ABSURDE - On Se l'Demande #216 - Le JDE
EkE229ybABc	2	731	748343	1825		51	Où va le temps dans un Trou noir ?
fjFga88ivUU	2	680	476610	1095		18	Notre univers est-il à l’intérieur d’un trou noir ?
QpppDWL3z-w	2	990	535412	1825		51	Le Rayonnement de Hawking
fxU87uwJZvg	2	5231	586047	2555		54	[Conférence] L'énigme de la matière et de l'énergie noires
M5X_Ijxm2bw	2	837	2983220	3285		13	La Matière Noire
aKsxgnHNCfU	2	1203	461297	1095		18	Les mystères de la matière noire
UVk3_e7xSz4	2	1413	1659578	2555		21	🪐Qu'est-ce que la matière noire ?
RSTqgD8gFxo	2	1317	127874	2920		56	MATIÈRE NOIRE et ÉNERGIE NOIRE, Aurélien Barrau et V. Pouzard
-FaRaTHZfgU	2	1123	243152	120		81	On a TROUVÉ la MATIÈRE NOIRE ! - On Se l'Demande #207 - Le JDE
VE0dyCLTLcQ	2	269	187315	3650		51	L'Énergie sombre
130ryGKmf8o	2	1296	2016486	3285		56	Qu'y avait-il avant le Big Bang ? Par Aurélien Barrau.
4ARQCrlJwUM	2	4996	274735	2920		56	Avant le Big Bang et au-delà de l'horizon par Aurélien Barrau
EIineP-ZGas	2	1008	106146	3285		53	Certains ensembles sont ni finis, ni infinis ! Infini 23
xqSKawORrPo	2	1143	172300	3650		53	La diagonale dévastatrice de Cantor | Infini 16
9i8JbISAh-U	2	945	141250	3650		53	0,9999... = 1 ??? Infini 2
Ap10Gb2_wcc	2	914	231081	3650		53	1+2+4+8+16+... = -1 ??? Infini 4
WjaoT69T4js	2	1267	83615	3285		53	5 mathématiques alternatives | Infini 20
WG8H5zAfxow	2	1134	62761	3650		53	Les fractions sont partout et nulle part | Infini 12
TVJw_pTMxiI	2	801	220168	3650		53	Les nombres archi-méga-super géants | Infini 1
oKprCgIKWxo	2	1268	188713	3650		53	1+1=2 (en arithmétique de Peano) | Infini 13
MP8P6b1qyTc	2	838	104909	3650		53	La quête mathématique de l'infiniment petit | Infini 7
eOehH6H42Es	2	1078	160945	3650		53	L'analyse de Fourier | Infini 9
ba4E6EMagj0	2	1233	62546	3285		53	La théorie des types | Infini 24
6WF6IMN8m3A	2	1306	91706	3650		53	Le théorème de Goodstein | Infini 14
jZXWv0th4qA	2	1025	75081	3285		53	Les maths : invention ou découverte ? Infini 22
5VepnhwLfSw	2	1049	301763	3650		53	4 paradoxes de la logique mathématique | Infini 17
-4iFWhzU230	2	1963	62045	3285		53	Qu'est ce qu'un nombre dans ZF ? 🌶️ 🌶️
aYSAezs1xOQ	2	973	64288	3285		53	Les isomorphismes | Infini 21
02rHA_Ay13M	2	648	918041	1825		49	Cap sur l’hypothèse de Riemann | Voyages au pays des maths | ARTE
dNpdMYB8pZs	2	824	845427	3650		82	Deux (deux ?) minutes pour... l'hypothèse de Riemann
KvculWl-jhE	2	1019	1570150	2555		13	L'Hypothèse de Riemann
BPzke-129PM	2	1516	90348	365		83	L'HYPOTHÈSE DE RIEMANN : UNE ENIGME À 1 MILLION DE DOLLARS ! #CMH48
czY7sp5c_Xs	2	593	1042874	1825		49	La conjecture de Poincaré  | Voyages au pays des maths | ARTE
ev8zusJ7BCg	2	543	465184	1095		49	Les statistiques vues de biais | Voyages au pays des maths | ARTE
vGlx2pbRWoc	2	1565	905207	365		49	Pouvons-nous "sentir" le temps ? | 42 - La réponse à presque tout | ARTE
EedRLTlOp20	2	254	186578	3650		19	Le temps existe t-il ? - Scilabus 38
4lf9xFKoT8Y	2	4220	514711	4745		54	Le temps existe-t-il ?
rNUwjlXR8fg	2	779	502276	3285		51	La Relativité restreinte
M86YM6QA4-M	2	2155	3669048	3285		13	La Théorie de Relativité Restreinte d'Einstein
E5LvA8FHBxs	2	1879	2284114	2920		13	La Relativité Générale
efQNpe7GOAw	2	823	744549	2920		51	La Relativité générale
J3FYIgIvJuE	2	440	178324	2555		51	Relativité Générale 3/8 - Géodésiques
9fUwhR9ANfQ	2	439	216798	2555		51	Relativité Générale 2/8 - Vitesse spatiotemporelle
7hXdlNZJ_BY	2	693	626330	2190		51	Une nouvelle façon d'illustrer la Relativité Générale
cjMfVe8wScM	2	665	529385	1825		51	Visualiser la "dilatation" du temps
nOuDInZRVhY	2	670	300844	2920		51	Géodésiques et Relativité
UGVmRhzNUdQ	2	498	108077	2555		51	Relativité Générale 6/8 - Flux d'énergie
7zHoVF9m-xU	2	990	162958	2555		51	Relativité Générale 8/8 - Résumé et Applications
SGE8T1o0IKs	2	432	148288	2555		51	Relativité Générale 7/8 - L'équation d'Einstein
NVOEnu2X71s	2	859	170599	2555		51	Relativité Générale 4/8 - Métrique
_iZ9cl0CCA8	2	628	133896	2555		51	Relativité Générale 5/8 - Courbure
Tbe1PvySeus	2	937	500349	1095		51	Les Rotations de l'espace-temps
fDeqvjgQ46s	2	912	338616	1460		51	La Supersymétrie
Va-WLeObSSo	2	295	180153	3650		51	La Superposition quantique
21RiZ39Y1Vk	2	262	137634	3650		51	La Décohérence quantique
M2OxySiJh3g	2	1189	207970	730		51	Le Spin | ft. @Thomaths et @antoinebrgt
5QQHwyzwxyE	2	941	286113	1825		51	Électrodynamique quantique et Diagrammes de Feynman
2t6oGDIBZSE	2	1238	100173	1095		84	Peut-on RESSENTIR la PHYSIQUE QUANTIQUE ? Avec  @ScienceClic  et  @SarahCoponat  I ARTE
feu644HOgIY	2	604	309472	3285		51	Quarks et chromodynamique
YzQhjOLLuAs	2	1089	547357	2920		51	30 Questions scientifiques
_vt9P0nKCWo	2	360	296824	3650		51	La dualité Onde-Corpuscule
kEOwUAIYWXI	2	1386	50560	365		51	Vos questions sur le Spin #1 | ft. @Thomaths et @antoinebrgt
PqZyHgm6o-c	2	935	373225	1825		51	Les Symétries de l'univers
wh2dxoUh5P4	2	3008	332390	730		50	HEISENBERG  (1/3) : Naissance de la Mécanique Quantique
LGbuBkSODpk	2	882	4935	120		50	GALILEE : le savant qui a fait trembler l'Eglise
Tye0mDFoeuo	2	3117	152777	365		50	HEISENBERG  (2/3) : Le Principe d'Incertitude
ozedyOdwlK4	2	4140	69013	365		50	HEISENBERG  (3/3) : Le Programme Nucléaire d'Hitler
M1FwsQ00gC8	2	888	22817	365		50	MECANIQUE QUANTIQUE : le récap'
SIwN9T010Tg	2	1075	191706	1460		50	INTRICATION QUANTIQUE (3/4) : Les expériences d'Aspect
WWL7B3XP7bU	2	1121	115838	1095		50	INTRICATION QUANTIQUE (4/4) : La 2nde Révolution Quantique
rNdWOXQ8V4A	2	330	166058	2555		54	[Comment ça marche ?] Un ordinateur quantique
trWrEWfhTVg	2	1207	1681823	3650		13	Le deep learning
2kbAId70b_I	2	788	195633	365		51	La Physique de l'Intelligence artificielle
8qL2lSQd9L8	2	1436	109628	2920		53	Les réseaux de neurones | Intelligence artificielle 41
DrjkjPVf7Bw	2	836	209977	3285		53	Humains versus machines | Intelligence Artificielle 1
ACWEAdi7wAo	2	1545	87357	2920		53	La logique ne suffit pas | Intelligence Artificielle 6
zlPWnNxBUCY	2	1497	114741	3285		53	La machine de Turing | Intelligence Artificielle  4
Ee8gLwVCPxg	2	1132	80126	2920		53	Régression et classification linéaire | Intelligence Artificielle 9
eiIHO3b6zL8	2	985	27464	2920		53	L'IA sera assoiffée de pouvoir | Intelligence Artificielle 37
0NbyYOcIwAY	2	1207	49238	2920		53	Satanés facteurs de confusion !! Intelligence Artificielle 16
WtJl5ez0hfY	2	1374	41637	2920		53	Les explications ad hoc (dimension VC) | Intelligence Artificielle 14
Q9-vDFvDdfg	2	1000	53261	2920		53	La descente de gradient (stochastique) | Intelligence artificielle 42
rGaJDdeeahg	2	1017	35911	2920		53	Le théorème fondamental de l'apprentissage statistique | Intelligence Artificielle 15
6C-10uUqanI	2	1435	66519	2920		53	La singularité | Intelligence Artificielle 24
7Mq--HyVydA	2	1164	49844	2920		53	Hypersphères | Intelligence Artificielle 19 (ft. @ElJj)
lYXQvHhfKuM	2	2206	121474	1460		53	5 IA surpuissantes
x22oI81jyTQ	2	1401	26287	2920		53	Hacker l'IA | Intelligence Artificielle 39 (ft. El Mahdi El Mhamdi)
oh4PNaT5s3c	2	1243	30268	2920		53	Régularisation et robustesse | Intelligence Artificielle 18
u6Z8w9aNjTI	2	1431	75689	2920		53	L'émergence de l'intelligence | Intelligence Artificielle 5 (ft.@PasseScience)
ueNXjAdt018	2	12682	30735	21		53	CRYPTOCALYPSE - Les IA ont-elles cassé la cryptographie ?
Tbap_3ZjbK4	2	5737	152649	4015		54	Peut-on décoder la conscience ?
PzzHjh6GS2k	2	5905	104377	1095		58	Semaine du cerveau: La conscience dans tous ses états
8Cbh6L4N-do	2	557	959568	3650		21	🪐Sommes-nous seuls dans l'Univers ? - Le paradoxe de Fermi
ghe5VKi64dI	2	703	1070736	1460		18	Le paradoxe de Fermi: les superprédateurs extraterrestres
HR3fLfHu9U4	2	1492	349757	365		13	L'ARN aux Origines de la Vie sur Terre ? — Le Monde à ARN
YrOyRCD7M14	2	1458	2245164	2920		13	Effet Papillon et Théorie du Chaos
3Ho9WgeX-cA	2	607	368707	1095		49	La théorie du chaos - De l'ordre dans le désordre | Voyages au pays des maths | ARTE
BgO2_zn-CgA	2	1181	51748	0		81	SpaceX a TUÉ l’Europe - Le Journal de la Starbase #426 - Le JDE
sHYpuFzbgik	2	1153	130304	1		81	STARSHIP 16e vol : les PLUS belles images des 2 étages RÉCUPÉRÉS ! - Flash info JDS 16e vol - JDE
hKt1zzHU3I8	2	1353	69436	2		81	L’ordinateur APOLLO ne pouvait pas traiter autant de DONNÉES - On Se l'Demande #227 - Le JDE
cmehEH24WvM	2	1206	62832	4		81	1er booster en Floride ! Le HLS sur la Lune avec un JOYSTICK ? - Le Journal de la Starbase #425 -JDE
IG_BtFAPzpU	2	1018	79301	5		81	La SOUTE du vaisseau SECRET chinois PHOTOGRAPHIÉE depuis l'ESPACE - Le Journal de l'Espace #371
FfX2pogBIaE	2	1077	110366	7		81	SpaceX tente la première récupération INTÉGRALE - Le Journal de la Starbase #424 - Le JDE
7_D2xdB73Ng	2	1065	168310	9		81	Un MONDE PERDU découvert sous le DÉSERT - On Se l'Demande #230 - Le JDE
ab5W8bJGXfE	2	1044	62441	11		81	STARSHIP: la 1ʳᵉ traversée en mer du booster vers la FLORIDE, 1er tir ? - Le Journal de la Starbase
WIRflE4eGYE	2	1088	70104	12		81	CHINE : un SATELLITE tire un projectile sur un MISSILE ! - Le Journal de l'Espace #370 - Actus
XJOdkF96bIE	2	1092	277078	21		81	Ce laboratoire Japonais a révélé un UNIVERS INVISIBLE - On Se l'Demande #223 - Le JDE
cHG8BNTh_r0	2	1025	57445	120		81	Le STARSHIP est PRÊT pour son RATTRAPAGE ! - Le Journal de la Starbase #384 - Le JDE
7wbgGPKGTHU	2	1429	568672	240		81	Que deviennent les COBAYES de la CRYOGÉNISATION ? - On Se l'Demande #192 - Le JDE
iA-zFGrqY5Q	2	906	85197	120		81	SpaceX va TENTER ce que PERSONNE n'a jamais OSÉ ! - Le Journal de la Starbase #389 - Le JDE
lk_427h3E_8	2	1259	216766	365		81	BIENTÔT un nouvel ÂGE de GLACE ? - On Se l'Demande #170 - Le JDE
GzEV2xWY3Kw	2	1503	223279	150		81	On a les plans du MOTEUR à ANTIMATIÈRE ! - On Se l'Demande #204 - Le JDE
hO6TDp6WzXY	2	765	86233	14		81	STARSHIP : Starbase pleine à craquer mais SpaceX a tout PRÉVU ! - Le Journal de la Starbase #421
JS1a47xg83g	2	1116	72673	300		81	AIR FORCE ONE frappé par une arme mystérieuse ! - On Se l'Demande #183 - Le JDE
zPSDgTGZFjE	2	1081	77949	300		81	L'ARME spatiale qui TERRIFIE l'Amérique - On Se l'Demande #182 - Le JDE
4a-OLbLPBjs	2	854	71902	90		81	Le STARSHIP est prêt à voler, mais il lui manque une AUTORISATION - Le Journal de la Starbase #397
HTurlL7T4lg	2	1139	152112	14		81	HYPÉRION ne se laisse pas APPROCHER ! - On Se l'Demande #224 - Le JDE
GX6AdHXAfY4	2	1097	103350	30		81	La NASA dévoile la cabine du STARSHIP LUNAIRE ! - Le Journal de la Starbase #410 - Le JDE
qyk3yRiaIRE	2	1453	29772	365		20	La localité en physique fondamentale (Bell, intrication) - Passe-science #67
0tBScDTj0n0	2	734	216399	3650		82	Deux (deux ?) minutes pour... l'hydre de Kirby & Paris
rxPTXj-QgPQ	2	1079	157802	3650		82	À quoi ça sert les maths ? ft Internet
e6uLDvUUs8A	2	2640	315915	730		82	Le plus grand de tous les nombres ?! - Deux (deux ?) minutes pour...
dRS4eatZM9M	2	2719	314201	1825		82	Les mathématiques de Futurama - ChouxRom' Cine Club #06
v9Y8HOdGkJQ	2	1044	2105679	2555		82	Résoudre Navier-Stokes à 8 ans ? - Chouxrom' Ciné Club #05
343uIM0pqSE	2	762	288064	3285		82	Deux (deux?) minutes pour... le théorème de Jordan
9rUUs8SlaOE	2	1905	148783	365		82	De la (NP) difficulté de Zelda, et autres problèmes mathématiques dans les jeux Nintendo - CJVC #01
BP2G28694z8	2	919	389219	2190		82	La conjecture de Syracuse - Deux (deux ?) minutes pour...
VRAJNLPAiEY	2	646	230462	4015		82	Deux (deux ?) minutes pour... le IIIe problème de Hilbert
wNxyn6tVXbs	2	1136	94858	1825		82	Nuées d'oiseaux, chips paraboliques et feux de forêts : 31 trucs mathématiques un peu random
2MdIEpm0Xms	2	1641	152411	730		82	Elle démontre la conjecture de Goldbach ? - CCC #09
ku6bCLx9roY	2	1726	541421	1095		82	Aux origines du nombre d'or - Deux (deux ?) minutes pour...
VgNUGxBDxUA	2	1343	359825	2555		82	Deux (deux?) minutes pour la quadrature du cercle
etzcN6g-vNY	2	949	330774	3285		82	Deux (deux ?) minutes pour... les nombres de Catalan
L1vDkUziBpw	2	504	203148	4015		82	Deux (deux ?) minutes pour l'escargot de Gardner
fzyd02CXf-I	2	1168	330583	3650		82	Deux (deux ?) minutes pour... Le théorème de Banach-Tarski
NEVapv8c-SM	2	1440	250120	1095		82	La conjecture de Birch & Swinnerton-Dyer - Deux (deux ?) minutes pour...
-dDUta-Jrwc	2	1042	39948	730		85	Le Spin (avec ScienceClic et Scientia Egregia)
HuUyL6TqqsA	2	4022	208312	30		86	J’ai enfin vu la physique quantique de mes propres yeux… (C’est encore plus flippant que prévu)
wcjwXf1-8wY	2	2949	70517	60		86	L’incroyable ingénierie derrière la machine Enigma nazie
q1_HmZtPsbQ	2	2004	30663	30		86	La relativité est encore bien plus étrange qu’on ne le pensait...
y9ag2jbb7b0	2	2105	101127	60		86	La fibre optique, c’est encore plus cool que je ne le pensais
tTXC3bBrL1w	2	2123	7471	730		86	Quelque Chose De Bizarre Se Passe Quand Vous Suivez Les Mathématiques D’Einstein
kqatJ_5T3sI	2	3273	94231	240		86	Ce que nous avons de plus proche d’une technologie extraterrestre
cM0-O9ZiHTA	2	1757	36707	300		86	Que se passe-t-il si tu ralentis sans arrêt ?
RecM_YtVcDE	2	2052	196469	730		86	Pourquoi Il Était Presque Impossible De Créer La LED Bleue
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
XZoJ1h5pbWM	5	3168	509012	365		49	Épaves de guerre en mer du Nord | ARTE
MR2wK85W6Wc	0	1577	208891	365		49	1er juin 1310 - Marguerite Porete au bûcher | Quand l'histoire fait dates | ARTE
45OWwjfLe-A	0	1597	365553	365		49	Un jour de 79 : la destruction de Pompéi | Quand l'histoire fait dates | ARTE
jfxkr0XgD5A	0	1584	221998	365		49	20 juin 1789, le serment du Jeu de paume | Quand l'histoire fait dates | ARTE
h9aRgFQhylU	5	928	2062616	365		60	13-Novembre : la “chasse à l’homme géante” après les attentats, minute par minute
V1ROmzW4IcA	5	830	2384999	365		60	Attentat contre Charlie Hebdo : le récit minute par minute des attaques de janvier 2015
65GCQ_4ILp0	5	751	789993	150		60	Attentat de Nice : le récit minute par minute de l'attaque du 14-Juillet 2016
oy9lO1CBoeY	5	383	1544049	3285		60	Comprendre la colonisation israélienne en six minutes
aEpsjw0nwiI	5	264	77848	30		60	Attentat raciste de Trappes : le récit minute par minute
tVA7jBXcQzU	0	344	77085	60		60	5 minutes pour comprendre les revendications des lycéens
PDO4H0KS47U	0	316	212620	3285		60	D'où vient la minute de silence ?
w9nUVEZ-f7A	5	1005	539976	365		60	Attentats du 13-Novembre : le détail des trois minutes d’assaut au Bataclan
dkUICXZTg5s	5	936	112833	12		62	Guerre des puces : au-delà de la rivalité États-Unis - Chine ? | Une leçon de géopolitique | ARTE
qgFqg2EDivg	0	744	277995	14		62	Pakistan : une puissance montante | Le dessous des cartes - ARTE
ucYcnBc3sqE	0	5262	35347	14		62	Révisez l'actualité avec nous ! | L'Académie du Dessous des cartes | ARTE
dAKJAPjM6Mg	5	718	451677	1095		62	Roumanie : entre Est et Ouest, aux portes de la guerre - Le dessous des cartes | ARTE
1yhnffxQKWE	0	762	179355	21		62	Extrême droite : une tendance européenne | Le Dessous des cartes  - ARTE
1Dmh3K6CS0M	0	758	114533	30		62	États baltes : se tenir prêts - Lettonie (2/3) | Le dessous des cartes - ARTE
K4jeFzv7dwM	5	12113	54939	730		65	Témoignage de Frania Haverland, déportée du ghetto de Tarnow (Pologne) au camp de Plaszow
q7lOaWuTPVs	5	10918	77402	730		65	Témoignage d'Isabelle Choko, déportée du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
zBo7bT07m0g	5	12339	104624	730		65	Témoignage de Sarah Montard, déportée de France au camp d’Auschwitz-Birkenau
9UsPp5CNnYg	5	4251	64126	730		65	Témoignage de Léon Zyguel, déporté de France au camp d’Auschwitz-Birkenau
Uxp7gS1NapU	5	5961	52152	2555		65	Rencontre : L’arrivée des Juifs de Hongrie à Auschwitz - 02/06/2019
9VGZoWMsAUM	5	9407	36920	730		65	Témoignage de Jacques Goldstein, déporté de France au camp d’Auschwitz-Birkenau
FQAIzMuAHE0	5	4752	83187	730		65	Témoignage de Raoul Swiecznik, déporté de France au camp d’Auschwitz-Birkenau
PtMoNZuFv5Y	5	13081	25554	730		65	Témoignage d'Isaac Celnikier, déporté de Lomza (Pologne) au camp de Stutthof
bDSwtorSOBA	5	852	13814	3650		65	Présentation du Mémorial de la Shoah - VF
26WPRO1XmAo	5	8872	52162	730		65	Témoignage de Charles Baron, déporté de France au camp d’Auschwitz-Birkenau
pNLLJZnlIno	5	5492	1488	14		65	70e anniversaire du Mémorial du Martyr juif inconnu devenu Mémorial de la Shoah
PaGgLxWYszk	5	5659	14293	1095		65	Été 1941. Au commencement de la Shoah en Europe de l’Est
F9fO1bY9n7w	5	11630	137797	730		65	Témoignage de Marceline Loridan-Ivens, déportée de France au camp d’Auschwitz-Birkenau
0TYDrjttvNo	5	4996	10460	365		65	Conférence inaugurale  "Comment les nazis ont photographié leurs crimes. Auschwitz 1944"
XoJW9iVd6Eg	5	8398	36268	730		65	Témoignage de Joseph Wajsblat, déporté du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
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
dswPH9Wb9ZY	5	6445	661665	1825		66	Le nazisme a t-il disparu avec la fin de la Seconde Guerre mondiale ? - Avec Christian Ingrao
9iMlvSGSuiA	0	6943	130887	1095		66	À quoi ressemblent la Nubie et l'Éthiopie au Moyen Âge ? - Entretien avec François-Xavier Fauvelle
Qse4HyTq-BI	0	6628	63573	210		66	Templiers, Hospitaliers… Les ordres religieux-militaires c’est quoi ? - Avec Philippe Josserand
TcurmAC9-qE	0	6960	61266	240		66	Quand s'est VRAIMENT arrêtée la chevalerie ? -  Entretien avec Benjamin Deruelle
VuK683OlmCE	0	7015	435528	1825		66	Qui étaient vraiment les Gaulois ? - Entretien avec Dominique Garcia
rk2xm_AWnik	0	6977	260575	1460		66	Quelle créature est donc Néandertal ? - Entretien avec Ludovic Slimak
FANxcs28LxQ	0	1817	163030	60		66	Le point sur ma santé mentale
vnBnRf6Ge8c	0	546	316584	1095		66	Le secret caché de Churchill
hecxjMABVIc	0	1236	387019	365		0	Est-ce qu'on croyait aux extra-terrestres il y a 2000 ans ?
bicZBXoWDrY	5	1219	1952341	2190		0	Les guerres les plus ABSURDES de l'Histoire - Nota Bene
N01db5Y-3B8	5	1553	2671027	2190		0	La guerre de Sept Ans, le 1er conflit mondial !
a6jyG_cz48k	5	1092	884692	4015		0	5 batailles Première Guerre Mondiale -  Nota Bene #17
8f8Jqz4S-lA	5	818	2311898	1825		0	La face sombre de la résistance française : l'épuration
KCZ2hbm1ZEE	5	1289	2344190	1825		0	L'art de la guerre par Sun Tzu - Histoire de la Chine
UYS4MQtC138	5	1000	689298	1825		0	1914-1918 : Pourquoi cette guerre est totale ?
v5632g8qCgM	0	509	514956	2190		0	Leclerc et la 2ème division blindée :  le plus téméraire des généraux français ?
jK_uuDzsOD8	0	1029	690223	1825		0	Les chars français de 1940 étaient-ils moins bons que les autres ?
fkAJmxi7Zgg	0	1108	481549	730		0	6 juin 1944 : du Débarquement à la bataille de Caen
y34Vff6ZF4o	0	1292	435050	180		0	Le Bismarck, l’arme absolue des Allemands
g0M-QP8EK8g	5	574	446511	2555		0	L'incroyable assaut de la résistance - Bataille de Mont Gargan (1944)
6Xl4XxZfMqA	5	1137	640540	2190		0	Transformer un paquebot en arme de guerre ?
hdsncd8rb2s	0	930	714333	3285		0	Face au Dragon - Le Chemin des Dames
ftUMXHIj7t0	0	443	596891	2555		0	Survivre au milieu du désert - La bataille de Bir Hakeim
RLhW4KSQFAE	5	1761	808598	365		0	Comment Napoléon a conquis l'Europe ? - Les Guerres Napoléoniennes (1800-1807)
BR9H3ZyhhIM	0	2124	191685	730		95	Iran : comprendre la révolution islamique de 1979 | INA Histoire
utNmrevAphA	5	278	575641	730		95	1944 : les femmes tondues à la Libération | INA Histoire
MzpZNcKQTL0	0	3758	125740	2555		95	Alain Decaux raconte : La bande à Bonnot | Archive INA
mIaBMRAW9eM	0	4360	268509	2190		95	"Leclerc, sans peur et sans reproche" par Alain Decaux | Archive INA
8sG1UdfCpik	0	3004	18881	180		95	1940 : la France vit son pire cauchemar | INA Histoire
5E0r-ssYI94	5	1015	2314820	1095		95	1958 : Entretien avec Oppenheimer, le père de la bombe atomique | Archive INA
G-o4NKQuivc	5	421	618320	365		95	Procès du maréchal Pétain : les images interdites | INA Histoire
1o8AuCKEckA	5	4134	186368	2555		95	Alain Decaux : 20 jours après Hitler | Archive INA
mq--lPsME-I	0	4497	127483	2555		95	Alain Decaux "Complots pour de Gaulle" | Archive INA
2GPDSa_n2gA	5	743	298194	730		95	2 décembre 1959 : La catastrophe du barrage de Malpasset | INA Histoire
hLNZGox60cg	5	1423	213149	1825		95	1906 : La catastrophe des mines de Courrières | Archive INA
C_bOm474nbQ	0	4426	216444	2190		95	"Brasillach, la mort en face" raconté par Alain Decaux | Archive INA
OD9xwY65MIU	5	5074	180952	730		95	Rescapés de la Shoah : ils racontent 25 ans après | Archive INA
4VOlieNi7oQ	0	3668	221826	2555		95	Alain Decaux raconte "L'homme Au Masque De Fer" | Archive INA
Q5vhN_oplQA	5	2646	21946	180		95	1941 : Hitler attaque l'URSS, Vichy choisit la collaboration | INA Histoire
ca4K1-wwaXc	5	415	182904	730		95	L’histoire des zoos humains, du début du XIXe à l’entre-deux-guerres |  INA Histoire
ldPBXC7OFJc	5	955	348678	180		70	"12 000 demandes d'amis en 5 mois !" : Monsieur Fox piège les pédocriminels avec son équipe
6b9G8nJyl_M	5	590	2746684	2190		70	Brut a rencontré les habitants de la colline du crack
RnqZrpaBwik	5	1241	113123	180		70	Ta vie est déjà en vente sur le dark web
z5iq7l3hCkA	5	948	941530	1095		70	La naissance du mouvement – Skinhead, épisode 1
e92PGmTvjpk	5	990	734176	2190		70	Laurie, la vie après la colline du crack
ZSvt0NoOlDY	5	4265	800656	300		79	Le scénario catastrophe qui arrive avec l'IA. (feat. Yoshua Bengio, l'un des "parrains" de l'IA)
5DQ6r9jPbWE	5	885	981452	300		79	L’interview de Gisèle Pelicot, par HugoDécrypte
_PwH4NJ3L-Q	5	2277	567871	5		96	La traque du plus grand lanceur d’alerte
8rQHQxxp7AQ	5	1312	1538641	1095		96	La véritable histoire de l'affaire #MeToo
36vUJDTXqEY	5	1483	1769264	1095		96	La véritable histoire de Kim Jong-un
Ok8C39o2k7w	5	2198	1772201	365		96	La véritable histoire de Bachar al-Assad
I2B6RunT8zE	5	3558	774743	1825		63	De l'esclavage à la liberté - Ça commence aujourd'hui
ADqb-Osjbfc	5	693	2977528	1460		60	Pourquoi la guerre d'Algérie a éclaté
A2yW_J6kwgM	5	3133	2367423	365		79	France et Algérie : la réelle histoire
6TWeh1ZhyHU	5	1187	853405	365		0	Pourquoi la France a colonisé l’Algérie ?
TCMC6hIHckU	5	1462	246737	365		0	La décolonisation de l'Algérie
6UMYZGEXhsk	5	1964	1832154	730		96	La véritable histoire de Nelson Mandela
1ZlXSdf3dOU	0	735	162483	1460		62	Afrique du Sud : les démons du passé - Le dessous des cartes | ARTE
r7x0qRzCcog	5	973	335494	1825		95	1991 : La fin de l'Apartheid en Afrique du Sud | Archive INA
iJ3zSu3XTLY	0	867	439348	1825		60	Pourquoi l'Afrique du Sud est le pays le plus inégalitaire du monde (Mappemonde Ep. 6)
cO-r373NdB8	5	764	38678	365		57	Cambodge, 1975 : comprendre le génocide des Khmers rouges
2BJ4LWp4q4c	5	1220	221303	2555		95	1979 : La fin du régime des Khmers rouges | Archive INA
AGINmVnr734	5	1665	4262455	1460		0	L'effroyable réalité du Goulag
ntb7fOO6XIo	5	3833	1297	300		65	Antisémitisme : généalogie d’un concept | Conférence
e6Rnm3z2-20	0	636	1600000	3650		97	L'âge des Vikings (avec Nota Bene)
Y0ZqYwf1aj4	0	581	1200000	3650		97	Origine, expansion et déclin de l'Empire romain (cartes animées)
E3QLVgLplB0	0	481	1200000	3285		97	La fin de l'Empire ottoman
FJQbOZcqomQ	0	610	1000000	2920		97	La naissance des royaumes francs et la fin de l'Empire romain d'occident
BUt7THYbYow	0	384	1000000	3285		97	L'unification de l'Italie (1815-1870)
Km6NHq6K_ps	0	333	811000	4380		97	L’unification de l’Allemagne (1850-1871) (Carte animée)
DIOQ0KCeFgg	0	481	508000	2920		97	L'Empire du Japon
A_kr0rvrf4E	0	1570	8500000	2190		0	La vérité sur 6 sociétés secrètes
LQLlcl76mdg	0	1835	5400000	2555		0	Les morts EPIQUES de l'Histoire - Nota Bene #35
p2TxboD-EPI	0	1654	4099999	2190		0	5 complots historiques qui ont réussi… ou pas !
i1zOsn9p8Z8	0	1856	3000000	2555		0	Les conflits les plus meurtriers de l'Histoire
1INohZeo-mk	0	1075	2400000	2555		0	LES PIRES JOBS DE L'HISTOIRE - Nota Bene #34
ZTcbIklj0UA	0	1034	2300000	4380		0	Les 4 villes en avance sur leur temps - Nota Bene #7
XWduF6kJaDY	0	900	2300000	3650		0	5 papes totalement déjantés - Nota Bene #21
PFaYsgaB7eM	0	1570	2300000	2555		0	Les morts insolites de l’Histoire IV
WiiRKayYSfs	0	753	2200000	2555		0	9 FRANÇAIS VS 3000 ITALIENS, QUI GAGNE ? - Bataille de Pont-Saint-Louis
QplrN0Wj0Bs	0	1503	2200000	1825		0	Hercule/Héraclès : ses douze travaux et sa mort peu enviable
amm88hlyppo	0	907	2100000	4015		0	Les 4 fails militaires - Nota Bene #11
zIMugbHku3Q	0	1694	2000000	1825		0	L'obésité du Moyen Âge à nos jours
dPwu36fV1uM	0	1695	2000000	2190		0	La véritable histoire du Roi Arthur - Nota Bene
OZPmCOluhGg	0	1661	2000000	1825		0	Les origines de la Grande Muraille de Chine
83E4gDRgPqE	0	955	2000000	4015		0	Les 3 incroyables impostures - Nota Bene #13
myE6vVN1rao	0	6658	1900000	2190		0	Pourquoi l'Histoire de l'Afrique est-elle méconnue ? Entretien avec François-Xavier Fauvelle
Wt7Qa5uivwQ	0	1122	1900000	3285		0	La conquête de l'Ouest - Nota Bene #23
SkBPrFgWBE4	0	2076	1900000	1825		0	Pourquoi il y a toujours des travaux sur les lignes de train ?
A3HT4Ai8E7o	0	1276	1900000	2190		0	Robespierre était-il méchant ?
zJZgSY7anO0	0	1161	1800000	2920		0	3 morts totalement absurdes de rois - Nota Bene #32
kgqymYy-H_s	0	807	1800000	2555		0	Qui est vraiment Jack l’Eventreur ?
BTgQ5t4-7SQ	0	1724	1800000	3285		0	Les inspirations d'Harry Potter - Motion VS History #8
ukAdEciKNA0	0	874	1700000	3285		0	Les nazis tous pourris ?
aTihc08eC1M	0	1701	1700000	2190		0	Éruption volcanique : 6 façons de mourir à Pompéi
mBo_Q71lPkE	0	1245	1600000	2190		0	Les increvables chevaliers teutoniques !
jrvihfN1PGE	0	267	1600000	3650		0	Le mensonge du Moyen Âge - Question Histoire Adulte #5
iK_aphLDEUs	0	1083	1600000	3650		0	La vérité sur le dernier samouraï - Motion VS History #7
e5SyYUAaXSI	0	1086	1600000	2555		0	L'âge d'or de la piraterie
zbe9cciLOsA	0	728	1500000	2920		0	Comment choper un ver solitaire ? - UPH#12
jVyldreQgr4	0	1585	1500000	1095		0	Les Comanches qui ont fait trembler l'Amérique
FbjL5OMOB58	0	760	1500000	1095		0	À quoi ressemblait l'Arabie avant l'arrivée de l'Islam ?
6UQ-oWLsf4E	0	1582	1500000	1825		0	La véritable histoire des nains
uGKNnPE8ZNw	0	903	1400000	4015		0	Les 5 morts insolites des rois - partie 2 - Nota Bene #12
ZRm7FDGz7kA	0	1316	1400000	730		0	Léonard de Vinci est-il vraiment un génie ?
P8VhTFR6B2I	0	1001	1400000	1825		0	Les archives secrètes du Vatican
lLzJhDFvrtk	0	1165	1300000	2190		0	8 inventions chinoises en avance sur leur temps
fH14oI_PJAQ	0	1376	1300000	1825		0	5 fraudes archéologiques - Nota Bene
S1kzCY5LyWY	0	1204	1300000	1095		0	Tout comprendre sur l'affaire Dreyfus
NvvPQARXxNA	0	1219	1300000	2190		0	Staline VS Tito : Histoire de la Yougoslavie
MSKye2KvyFg	0	1462	1300000	730		0	Comment fonctionne une tranchée de la Première Guerre mondiale ?
MAqlECcfzHY	0	1407	1300000	2555		0	La révolution coupable de génocide ? - Guerre de Vendée
EVv-rBCZ3YY	0	1210	1300000	2190		0	Le Berserkr : le guerrier-ours des Vikings !
7ekcIDiAnWA	0	1939	1300000	1825		0	Voler des cadavres, un business qui rapporte gros
7_-ZqWmp-9U	0	919	1300000	2555		0	Le Mythe des Ninjas
4XPTCPWTJAk	0	914	1300000	4015		0	Game Of Thrones - L'histoire derrière la fiction - Motion VS History #1
0kS49rhRKQU	0	1069	1300000	1095		0	Le rappeur GIMS raconte n’importe quoi sur les pyramides !
y3K5JjzwRyo	0	835	1200000	1460		0	Les pires jobs de l'Histoire - 2ème fournée
qD5zdI9ForY	0	1491	1200000	1460		0	4 clichés sur l'Égypte ancienne
kWiVfaZpK0g	0	1084	1200000	2920		0	Le jugement dernier de Guillaume le Conquérant - Nota Bene #27
ewVfzO5CHS0	0	2276	1200000	1460		0	Simon Bolivar, le héros des indépendances de l'Amérique espagnole
TNPa_Cl4P4k	0	7160	1200000	2190		0	Le Moyen Âge et la pop culture - Entretien avec William Blanc
64nIA_MxJDw	0	1316	1200000	1825		0	Pourquoi le Sphinx a perdu son nez ?
4iLlAjKdUeo	0	1839	1200000	1095		0	Pourquoi la Cléopâtre noire de Netflix fait scandale ?
0JAIom9NSoo	0	1227	1200000	4015		0	Les 4 grandes expéditions maritimes - Nota Bene #14
-ukcTqCYneQ	0	1163	1200000	2920		0	Lâchez les tanks ! - Bataille de la somme 1918
y9vEl898pxg	0	885	1100000	1460		0	4 découvertes archéologiques glauques
xGn0FHmPwxA	0	1072	1100000	2190		0	Les mensonges de l'US Army sur Little BigHorn !
xAchFe8DYA4	0	812	1100000	3650		0	Les Pires Batailles : Mongol VS Japon
wqOy31A7Rjw	0	917	1100000	4015		0	L'esclavage et les grandes traites Partie 1 - UPH#7
lzqtJzy9LoE	0	908	1100000	3650		0	4 redoutables dynasties - Nota Bene #20
gB0eTVVWJT8	0	957	1100000	4015		0	Les grands sièges de Paris - Nota Bene #16
dQUO_yaDsls	0	1099	1100000	1095		0	Pourquoi Napoléon de Ridley Scott pose problème ?
d3v49PlO1ys	0	967	1100000	2555		0	COMMENT PLANQUER UN CADAVRE ?
WGaBzyQbZyc	0	964	1100000	4015		0	Les 5 règnes de tous les records - Nota Bene #10
L55iII1lBEY	0	250	1100000	3650		0	Pourquoi la croix gammée - Question Histoire Adulte #4
J8zAULniiRA	0	1214	1100000	4015		0	25 erreurs historiques dans Braveheart - Motion VS History #4
F_DHb3YsIHI	0	1092	1100000	730		0	Combien de temps on reste en vie après la guillotine ?
1quJnsMWgaY	0	1096	1100000	2920		0	La folle histoire du Château d'Anne de Bretagne
ySyol2ZATXA	0	1455	1000000	1460		0	La sombre histoire des kamikazes
gj3vAYrnxCo	0	1410	1000000	1460		0	La vie quotidienne d'un bourreau : Nicolas Roch, l'homme aux 300 têtes
dCaoiFEI7-8	0	980	1000000	1825		0	140 tonnes, 12 hommes d'équipages, 4 tourelles...ces tanks sont énormes !
bQnOPr4GhdU	0	1040	1000000	1460		0	Comment Napoléon est devenu Napoléon ?
XOiaWBDk0vg	0	982	1000000	1095		0	Mais pourquoi on dit ça ? - Les expressions anciennes
S3xUNr-p22Y	0	708	1000000	1825		0	Le scandale du Watergate : La chute d'un président américain
RHz48eRcplQ	0	1391	1000000	1460		0	Un décolleté absolument historique !
LE1nDfPeN0s	0	1291	1000000	2190		0	Le Graal ne ressemble peut-être pas à ce que vous pensez...
Jp3MJHsprMk	0	858	1000000	2555		0	Le sombre procès des Templiers
I7xMSKpBAPQ	0	1019	1000000	3650		0	Des Vikings au Canada (Feat. Il était une fois) - Nota Bene #18
Gp4L3DhpmvA	0	829	1000000	4015		0	Les 5 animaux de guerre - Nota Bene #15
NhjnXpqrkyA	0	1202	991000	2190		0	8 conseils pour devenir un bon dictateur !
zdASdqJmmF8	0	973	989000	365		0	5 inventeurs qui sont morts de leurs inventions
6Tf6ho65HpM	0	922	963000	1095		0	Les morts insolites de l'Histoire - Partie 5
5k5IiYmLNIs	0	1212	953000	1460		0	Ce pays est un enfer créé par le Japon - Le Mandchoukouo
xBxZgZoCTYE	0	806	952000	1460		0	Pourquoi on fait un doigt d'honneur ? - 4 habitudes étranges
6d6NU-az8vU	0	589	950000	2190		0	L'origine des 7 péchés capitaux
Z6V73lW2tsI	0	1697	932000	330		0	USA et Venezuela : comprendre la doctrine Monroe
VFsvYX7Jz5A	0	1993	929000	2190		0	L' Histoire du cinéma, une vraie guerre ! (France, USA, Allemagne, Inde...)
hKnWeXovrpY	0	1013	925000	2555		0	The King : STOP au Frenchbashing ?!
0vKVudYRipw	0	1230	921000	1095		0	La véritable origine de l'Atlantide
zGz_8sQGswU	0	925	920000	3285		0	Morts sur les toilettes - Nota Bene #24
nx4QFcbnNX0	0	787	1800000	2190		2	Est-ce que 536 est la pire année de tous les temps ?! | L'Histoire nous le dira # 124
CQ46BbbLRrk	0	1743	1400000	1095		2	Accent québécois : origine et mode d’emploi | L'Histoire nous le dira # 230
DU7k1j5LejA	0	2412	1100000	365		2	Toute l'histoire du Québec en 40 minutes | L'Histoire nous le dira # 297
Xp5Y_0IYOBU	0	3981	908000	1460		2	Guerre de Sécession (1861-1865): tome 1- Les origines | L'Histoire nous le dira - Série # 4
2VBllz37Ivc	0	417	784000	2920		2	Ils ne se lavent jamais, mais restent propres ! | L'Histoire nous le dira #5
gv_FYGWV1K8	0	1847	713000	1825		2	La guerre de l’opium : quand la Chine s’incline | L'Histoire nous le dira # 171
pLLUR4546qs	0	773	643000	1825		2	Croyances erronées sur Hells Angels | L'Histoire nous le dira # 131
5bHBIpvJln0	0	357	558000	2555		2	Les hommes forçaient l'épilation au Moyen Âge | HNLD et Actuel Moyen Âge # 8
ZZNvUKrShwA	0	4442	535000	1825		2	1945 - Seconde guerre mondiale (tome 7) série#3 | L'Histoire nous le dira
8YU5gNNSEQ0	0	396	535000	2190		2	Homosexualité : les vérités médiévales | HNLD Actuel Moyen Âge #16
FtJZtU9JyGY	0	1830	451000	730		2	Japon: toute son histoire en 30 minutes et 30 secondes | L'Histoire nous le dira # 242
Tf-VEcvLWPU	0	1303	407000	1825		2	Vie privée et publique de la Reine Victoria | L'Histoire nous le dira # 140
2mHkEhZuXyw	0	654	403000	1825		2	La tempête du siècle (1971) | L'Histoire nous le dira # 133
bFFeiDoKtzU	0	1181	378000	2190		2	Racisme, ses origines, son histoire | L'Histoire nous le dira #90
46-po8JXL7c	0	585	373000	1460		2	Un poison à portée de main : la ricine | L'Histoire nous le dira # 205
Xjx4L5fnr54	0	591	368000	2190		2	Papier de toilette: crise et histoire | L'Histoire nous le dira # 83
AqANmtLzbzk	0	1662	366000	2190		2	L'année 1914 - Première guerre mondiale (tome 1) Série #2 | L'Histoire nous le dira
UbZHfEhfHlM	0	1200	360000	2190		2	Versailles de Louis XIV: grandeur et décadence | L'Histoire nous le dira # 89
oCgLVMDkkxM	0	1021	358000	1825		2	La vérité sur l'assassinat de Raspoutine | L'Histoire nous le dira # 168
kglnQ3IbJHc	0	587	351000	2190		2	Hugo Boss, couturier des Nazis | L'Histoire nous le dira # 84
qKaQ10PqXjI	0	3175	350000	1460		2	Guerre de Sécession (1861-1865): tome 2- Les batailles | L'Histoire nous le dira - Série # 4
RLGqP5Bgcuk	0	1514	350000	1825		2	Comment Pierre le Grand a traumatisé la Russie | L'Histoire nous le dira # 147
O8IAtVwsJ5I	0	1229	336000	120		2	Le chantier le plus corrompu de l'histoire du Québec ? | L'Histoire nous le dira # 336
T1AZKeD-vCY	0	455	332000	1460		2	Diable = 666 ! Mais pourquoi ? | L'Histoire nous le dira # 203
vN_zcWVrb7Y	0	866	322000	730		2	La contraception féminine à travers les âges | L'Histoire nous le dira # 240
U9qIwF5YcjA	0	1151	314000	1825		2	Depuis quand est-on poli ?!? | L'Histoire nous le dira # 160
X9qO4hmtyMY	0	1006	312000	1825		2	Beurre d’arachides : l’origine cachée d’un aliment culte | L'Histoire nous le dira # 177
pJzuOhLEm5o	0	842	308000	2920		2	Histoire du caca | L'Histoire nous le dira #1
cAzY8jdCT-I	0	718	304000	730		2	SPAM : dégueulasse ou délicieux ? | L'Histoire nous le dira # 253
yg6CnoxXlic	0	1308	302000	1460		2	Les sacres québécois décryptés : significations et origines | L'Histoire nous le dira # 222
KuTf-u2uQKU	0	1848	293000	1095		2	Poison Chic: les robes qui brillaient… de toxicité ! | L'Histoire nous le dira # 225
4H1mOqIabl4	0	781	293000	2555		2	Grandeur et décadence des gladiateurs à Rome | L'Histoire nous le dira #56
Lhn609Mu3PQ	0	673	291000	1460		2	D'où ça vient les enseignes de barbiers ? | L'Histoire nous le dira # 188
HgnrtQ8aX8w	0	2114	289000	365		2	Plaines d’Abraham 1759 ce qui s’est vraiment passé | L'Histoire nous le dira # 293
REqenVnaHWY	0	3333	286000	1825		2	1940 - Seconde guerre mondiale (tome 2) Série#3 | L'Histoire nous le dira
XobFW7pD8qU	0	1098	281000	1825		2	ENFER ! comment on l'a inventé | L'Histoire nous le dira # 166
jPSC5pX4kqM	0	3559	280000	1825		2	1941 - Seconde guerre mondiale (tome 3) Série#3 | L'Histoire nous le dira
y1_XsuxVsBQ	0	958	270000	90		2	Nuggets : pire bouffe industrielle ? | L'Histoire nous le dira # 340
ShziFIuoeqs	0	3994	267000	1825		2	1944 - Seconde guerre mondiale (tome 6) série #3 | L'Histoire nous le dira
XYM1wEBBjF0	0	1005	260000	2190		2	Les ravages de la peste à Londres en 1665 | L'Histoire nous le dira # 87
nVDsGtMQj4Y	0	799	257000	2190		2	Vrai ou faux ? La vérité cachée des têtes réduites | L'Histoire nous le dira # 115
K1eUjrFfyBs	0	2403	257000	730		2	D’où vient la crise du milieu de vie ? L’Histoire derrière le mythe | L'Histoire nous le dira # 243
dAfjF0l5VEs	0	1333	247000	1825		2	La gauche, pourquoi c'est la mauvaise main ? | L'Histoire nous le dira # 169
NBZTxL6yjOU	0	791	239000	1825		2	Orgies dans la Rome Antique | L'Histoire nous le dira # 156
wFTrP8CKE1Q	0	1243	229000	730		2	La face cachée de la Maison Columbia | L'Histoire nous le dira # 267 et Pierre-Yves McSween
B_T4aoS201A	0	3640	227000	1825		2	1943 - Seconde guerre mondiale (tome 5) Série#3 | L'Histoire nous le dira
FpzkwAAy8YU	0	739	226000	2190		2	Grippe espagnole au Québec (1918-1920) | L'Histoire nous le dira #81
fLBeDzSmPUk	0	3456	223000	1825		2	1942 - Seconde guerre mondiale (tome 4) Série#3 | L'Histoire nous le dira
BxS1eC8oczA	0	1501	218000	1460		2	Sourire, c'est vulgaire ! Pourquoi ? | L'Histoire nous le dira # 181
YfVcDlUNDbw	0	1029	213000	2190		2	1755 : la déportation des Acadiens - L'Histoire nous le dira #73
Mju3OMarhJ4	0	475	211000	2190		2	Des prêtres catholiques mariés | HNLD Actuel Moyen Âge # 17
ee5RhDRZOWE	0	1398	209000	2190		2	Ce que nos peurs disent de nous | L'Histoire nous le dira #113
37c8wCCjxBw	0	1466	209000	365		2	Pourquoi les Québécois ont choisi Pepsi ? | L'Histoire nous le dira # 304
aPeIvNXUYrQ	0	2339	204000	730		2	Faire des enfants : les pires croyances de l’histoire ! | L'Histoire nous le dira # 239
8biGlw4B6Cc	0	1446	201000	1460		2	Opium: la seconde guerre | L'Histoire nous le dira # 190
wcOGAijYVFo	0	2781	196000	2190		2	L'année 1918 - Première guerre mondiale (tome 5) Série #2 | L'Histoire nous le dira
17ohVllOdb0	0	514	192000	2555		2	Décapiter sa femme à la Renaissance | HNLD et Actuel Moyen Âge #10
0wWHDefylsU	0	986	191000	365		2	Quand 800 femmes changent la Nouvelle France | L'Histoire nous le dira # 298
ETTeuWtI4sA	0	635	189000	1825		2	Beauté empoisonnée : les COSMÉTIQUES mortels | L'Histoire nous le dira # 175 (avec @Cynthia Dulude)
tkZOh7BJkz0	0	1235	179000	2190		2	Body snatching 💀 de Burke et Hare | L'Histoire nous le dira # 117
zaCe7pQ7J28	0	1141	177000	300		2	Du commerce des fourrures à l’observation des baleines: la Côte-Nord | L'Histoire nous le dira # 311
-wSql8IL_tA	0	1952	177000	2190		2	L'année 1915 - Première guerre mondiale (tome 2) Série #2 | L'Histoire nous le dira
hSlM66sJd6Y	0	2619	175000	730		2	Le premier tueur en série des U.S.A ? H.H. Holmes ? | L'Histoire nous le dira # 246
LQxsTfKXMkw	0	1055	175000	60		2	Putainville: un village de squatteurs détruit ! | L'Histoire nous le dira # 343
FV5qdF_OieE	0	528	174000	1095		2	Satan et la Bible : ce que vous devez savoir | L'Histoire nous le dira # 228
8IXjbBRQCHs	0	1202	174000	2190		2	Pourquoi les nazis aimaient tant le vin français ? | L'Histoire nous le dira # 118
lVmAzyP67oE	0	1953	173000	730		2	Ce détail oublié explique pourquoi le casse-croûte est si québécois | L'Histoire nous le dira # 264
tby8PRV01Vs	0	1423	167000	2555		2	Bains et thermes dans la Rome antique | L'Histoire nous le dira #58
5bmMKDlGKgg	0	1779	166000	1095		2	« Home poison home » : quand votre maison vous tuait à petit feu | L'Histoire nous le dira # 226
WJ0jkNcBQJ8	0	555	164000	2555		2	Vrai ou faux: la terre plate médiévale ? | L'Histoire nous le dira #65 🌎🌍🌏
Q-B2T3zM6Gk	0	1285	164000	1825		2	Pourquoi on a commencé à voyager ? | L'Histoire nous le dira # 152
r4pzunvBkLw	0	1026	161000	1460		2	Sherlock Holmes était-il un junkie ? | L'Histoire nous le dira # 191 (avec @Nota Bene)
W9es8n-uFUo	0	1302	161000	730		2	Comment les anciens voyaient-ils les aînés ? | L'Histoire nous le dira # 244
GwDPIE9CG1Q	0	2351	160000	2190		2	L'année 1916 - Première guerre mondiale (tome 3) Série #2 | L'Histoire nous le dira
FFCIRqlhQS0	0	961	158000	730		2	La femme qui a fait trembler Tupperware… et qui a été trahie |L'Histoire nous le dira # 256
0LcS6KVt9E8	0	1870	158000	730		2	Comment le homard est devenu un symbole de LUXE! | L'Histoire nous le dira #257 avec Robin-Joël Cool
M9KAhueYxUs	0	2403	157000	2190		2	L'année 1917 - Première guerre mondiale (tome 4) Série #2 | L'Histoire nous le dira
uRXrf6k7P1w	0	650	151000	2920		2	Homosexualité à la Renaissance | L'Histoire nous le dira # 48 @Nota Bene ​
PWrxD41ftMg	0	665	150000	2920		2	Les origines | HNLD Révolution française (tome 1) Série#1
FCEQ18hqQDM	0	681	150000	1825		2	Coca-cola, IBM, Ford: collabos des Nazis | L'Histoire nous le dira #125
s-aPdPUCC9M	0	1399	149000	90		2	Vous souvenez-vous de ces objets ? | L'Histoire nous le dira # 339
Dd2LNq_UGms	0	734	149000	1825		2	Le pâté chinois, un plat québécois ? | L'Histoire nous le dira # 150
CI6EkD-5LZI	0	773	149000	2190		2	Rébellions des Patriotes au Québec (1837-1838) | L'Histoire nous le dira j. #2
okpqRSYiN3k	0	714	148000	730		2	Les expressions québécoises les plus... imagées ! | L'Histoire nous le dira # 259
sjl6qb2dB6U	0	1178	147000	2190		2	Les pires élections de l'Histoire aux U.S.A. | L'Histoire nous le dira #111
gO4nBYgf43g	0	599	147000	365		2	Pourquoi ça ⚕️c'est devenu l’emblème de la médecine ? | L'Histoire nous le dira # 296
_hCLSiUp-bU	0	782	147000	2555		2	Coureurs de bois au Canada : une histoire | L'Histoire nous le dira # 69
CPUsOngnHKI	0	1331	147000	2190		2	Comment cacher 100 milliards pendant la guerre | L'Histoire nous le dira #94
qWTq9Ls-NrU	0	1406	146000	1095		2	Samouraïs : Qui étaient vraiment ces guerriers ? | L'Histoire nous le dira # 224
B-UCMJYRgr8	0	1344	146000	1460		2	Depuis quand le monde est américain ? | L'Histoire nous le dira # 193
nfuCoK0WIoE	0	296	2000000	2190		1	La fessée - Ft. M. Poulpe et Laura Felpin
CMivtdxPFa4	0	231	1500000	2555		1	Une drogue qui rendait les nazis invincibles ? - Ft. Babor et Camille Fievez
TGiFFlMw6Mo	0	221	1300000	2555		1	Comment devient-on cannibale ? Ft. Nota Bene, Les Topovaures
miI37egsxw4	0	223	948000	2190		1	La conquête du clito - Ft. Aude GG, Lucien Maine, Nicolas Berno
O86rV084mAE	0	261	875000	2190		1	Il tue son père et couche avec sa mère - Ft. Dédo, Juliette Tresanini, Superflame
p-CqeDFtyC4	0	282	737000	1825		1	Les fins du monde auxquelles nous avons échappé (ou pas) - Ft. Cyprien et Maghla
Ui5QlPhpohc	0	377	705000	2190		1	La révolte des Kevin - Ft. Copain du Web et Pierre Lapin
xoLa02dHnHM	0	213	700000	2190		1	Histoires vraies d'enfants sauvages - Ft. Yacine Belhousse
yryJYkSKUJY	0	336	667000	1825		1	Le tribunal de l'érecti0n - ft. Charlie Danger et Léopold Lemarchand
d8yldHzyuIs	0	203	638000	2190		1	Conserver votre tatouage après votre mort ? Ft. SML, Scinéma, Alby forever
vR2JBt2LHpc	0	210	569000	1825		1	Le pire couple - Ft. Eléonore Costes, Roxane Bret, Gaël Mectoob
9h3ZzaUlgC0	0	264	500000	2920		1	Toi aussi, deviens la nouvelle Marianne ! Ft. Colas Bim
XiHho7DUYDs	0	205	487000	1825		1	Est-ce qu'on faisait caca par terre à Versailles ? - Ft. Julien Josselin et Valentin Vincent
ijLzCjE0x9s	0	2779	485000	2190		1	Artémis - Le relooking mythologique
rS7AvYdtA7E	0	196	473000	2555		1	Le caca, vrai trésor des archéologues - ft. Julien Ménielle, Passé sauvage, Pierre Kerner
plk4ps45lXM	0	253	451000	2190		1	Quand on a volé le cercueil de Charlot - Ft. Adrien Ménielle et Florent Bernard
o1Xnvb7QKo4	0	1150	412000	1825		1	Pourquoi c'est MAL VU de GLANDER ? - Ft. L'Histoire nous le dira
fnMAx6e6VSg	0	1182	394000	1095		1	FILMS ER0TIQUES NAZ! : Comment on en est arrivé là ?!
uyLtatXVvQQ	0	1425	387000	2190		1	Les erreurs sexistes de l'archéologie
mD2HX_U6L6E	0	1831	377000	1825		1	Les secrets d'anciennes espionnes
iBFo7QDwkZc	0	3203	377000	1825		1	Episodes animés - saison 1
n3rgcFUB-Ko	0	789	375000	4015		1	8 détails insolites de Paris - Paris au détail
SJ77o2Knqf4	0	834	374000	1825		1	La nudité vous choque ? Voici pourquoi
8MGUz0E0hCU	0	232	372000	1825		1	Il construit SEUL un palais pendant 33 ans - Ft. Boulet
B60qyneXiwY	0	1146	366000	3650		1	Persée et Méduse - FEAT LES COPAINS - Le relooking mythologique #4
U-st-6r8KIg	0	1618	363000	2190		1	Pourquoi on aime bronzer ? (alors qu'avant on détestait) Ft. UN CRÉATIF
AufD7TCMYGw	0	1560	355000	2920		1	Héroïsme et Bromance - Achille, le relooking mythologique FT. LE FOSSOYEUR DE FILMS NEXUS VI PILOTE
gnzc9rB-IQw	0	283	352000	1825		1	Sauver les trésors engloutis - Ft Marinette
PmAXVcvkuQs	0	333	352000	1460		1	Coucher avec un fantôme - Ft. Lucas Pastor et Bastien Picot
cMBkTE_JtXw	0	240	341000	1460		1	La sorcière tueuse de Bretagne : mythe et réalité - Ft. Thomas Hercouët
ffQ3sGM-zN8	0	1851	323000	1460		1	L'histoire de la virilité est complètement WTF
fBYC8qv3gjg	0	313	321000	1825		1	IL S'EST FAIT PASSER POUR NAPOLEON PENDANT 1 MOIS - Ft. Maxime Musqua et Davy Mourier
nEQiRsFjnPw	0	1198	294000	1095		1	Vous êtes victime de la mode même si vous pensez que non.
2FeLKpQf9zM	0	613	294000	1460		1	Connaissez-vous la mythologie thaïlandaise ?
QUhiYA6V6nk	0	2307	259000	3285		3	La France à la veille de la Révolution (1787-1789) - La Révolution, épisode 1
09_1dSDfe1c	0	1259	248000	4015		3	Henri Guillemin est-il fiable ? - Veni Vidi Sensi #4
BNTbVHnl7cY	0	2592	208000	3285		3	1789 : le tournant ? - La Révolution, épisode 2
_B9UlVT9NTk	0	3000	158000	2920		3	Thermidor et la fin de la Montagne (juin 1794-mai 1795) - La Révolution française, épisode 7
jH1Zy9eNXr8	0	2392	148000	2920		3	Les débuts du Directoire (mai 1795-septembre 1797) - La Révolution française, épisode 8
xf_mqxXhlPE	0	1642	140000	3650		3	1848 : une révolution ratée ? - Veni Vidi Sensi #7
cyZAPLN978w	0	5771	135000	2190		3	Ce que le Titanic m'a appris sur l'histoire - Veni Vidi Sensi
SbbEGLhNGZs	0	1443	129000	4015		3	Stéphane, roi de l'audimat - Veni Vidi Sensi #3
35G_-Di9sYU	0	1761	128000	4015		3	Première Guerre mondiale, à qui la faute ? - Veni Vidi Sensi #5
SwXqHWGg1aQ	0	2864	103000	2555		3	Quand commence l'histoire de France ? - Veni Vidi Sensi #14
lbq4gTNrW-0	0	5433	99000	1460		3	Henri Guillemin est il fiable ? La suite ! - Veni Vidi Sensi
SJrehVWjVaU	0	3076	94000	2555		3	La séparation des Églises et de l'État - Veni Vidi Sensi #12
yoCjTfIUFEg	0	1719	90000	2920		3	Le Directoire face à l’adversité (septembre 1797-début 1799) - La Révolution française, épisode 9
CFkGfdo1mN0	0	2068	87000	1825		3	L’éphémère premier retour des Bourbons (1814-1815) - De 1814 à 1848, épisode 2
G4FfUlcbA5g	0	1844	84000	3650		3	D'où vient le Sénat ? - Veni Vidi Sensi #8
lXqdVOU7OKk	0	1266	83000	1825		3	Pourquoi s'attarder sur le début du XIXe siècle ? - De 1814 à 1848, épisode 0
sjHWLsSD0Ls	0	1289	81000	3650		3	Charles Martel et la bataille de Poitiers (William Blanc, Christophe Naudin) - Biblio-VVS #2
HZ8nqoTG190	0	5375	73000	730		3	L'autisme et moi
rTM-2BLxlqQ	0	2090	72000	1460		3	Plus royalistes que le roi ? (1815-1816) - De 1814 à 1848, épisode 3
wy67asIpoHM	0	3109	71000	1460		3	Le retour des aristocrates ? (1820-1829) - De 1814 à 1848, épisode 5
NPzjdXWVqZw	0	1645	69000	3285		3	Nos ancêtres les... Troyens - Veni Vidi Sensi #11
sPNeeKaDb1c	0	1635	63000	3285		3	Existe-t-il une "Histoire officielle" ? - VVS, la suite #3
CdM1mPXL7-o	0	345	175000	2920		4	Le Tuto Beauté d'Agnès Sorel
ccO0SACODsk	0	647	3000000	3285		87	La Pire Condamnation de l'Histoire - RDM #24
UXBkrgubM7E	0	1083	1500000	1825		87	TΘrturer des enfants (pour la science)
3usmGQJFU4U	0	842	1500000	2920		87	Les règles dans l'Histoire - RDM #28
zk6gdRh5aKk	0	1041	1300000	1825		87	Et si 300 ans d'Histoire avaient été inventés ?
vdroRyspQlU	0	1344	1100000	1460		87	Pourquoi toutes les civilisations finissent par s'effondrer ?
oR5z7DXlWXs	0	732	1100000	4015		87	La mort d'Anastasia Romanov - TDM #2
gngpHxJRgoc	0	5188	1100000	365		87	J’ai infiltré l'algorithme de PørnHub
bjlI8QYf8gE	0	617	1100000	1825		87	Ces maladies complètement oubliées qui ont failli tous nous tuer
RTL4kg1bI8c	0	1206	841000	2555		87	P*te, le plus vieux métier du monde ? - RDM #33
EakwdPrTy5Y	0	2138	814000	1095		87	Le temps n'a pas toujours existé
GNxyOhgWZUA	0	1949	813000	365		87	Ces chercheurs ont prédit la fin de l’Histoire (et elle s'accélère)
ChZCwdml-rU	0	581	780000	1825		87	4 idées complètement fausses sur notre passé
Yf88zWvD8xU	0	2448	726000	730		87	Qui a créé notre univers (et pourquoi ?) - L'hypothèse du simulateur
nzs4rB1Pp2k	0	1271	691000	1825		87	Les statues n'étaient pas blanches. Et c'était GIGA moche. Ft- Manon Bril
eVqcUJF1EnM	0	421	668000	4015		87	La véritable histoire des Crânes de Cristal - RDM #7
cQNuefwUSsc	0	1452	663000	1460		87	La secte d'assassins qui a måssacré au nom d'une déesse (l'histoire des Thugs)
kJDP7eZMXk0	0	461	661000	4015		87	La Théorie des Anciens Astronautes - TDM #1
kJmPBUIpNgA	0	1323	656000	1460		87	3 expériences scientifiques très controversées - La fin justifie-t-elle les moyens ?
gpq_P40iNUs	0	714	641000	3650		87	La terre est-elle creuse ? - TDM #3
KrYzN10q6WM	0	1110	638000	1825		87	L'enfer de la première traversée de l'Arctique - ft. FELDUP
3i5-o_eAUuc	0	2180	637000	330		87	La carte de la prochaine guerre mondiale
ltnm9qa_3rg	0	505	627000	3650		87	L'île Interdite - RDM #17
cb9N7QW2nls	0	995	603000	1825		87	La plus grosse Conspiration de l’Égypte Ancienne
aP8SN2Fwk3o	0	1635	588000	730		87	Cette ampoule remet en question TOUTE l'Histoire
pwFLC4XLWQ4	0	1002	586000	3650		87	Pour l'assassinat d'Hitler - RDM #18
BYHsnRvk8d8	0	1201	564000	2555		87	Comment ne pas se faire bolosser par une armée - RDM #32
z2sz3P0WLZA	0	1072	494000	2555		87	La Pire Expédition de l'Histoire - RDM #31
2SCfy03ASRw	0	1734	492000	730		87	Le problème Tiffany, quand l'Histoire ne COLLE PAS
j74E40n1LSk	0	1149	1300000	365		95	1999 : l'enfer de la guerre civile sierra-léonaise | INA Histoire x CAPA
6ma9FQvIAAQ	0	510	866000	2190		95	1945 : Le procès du maréchal Pétain | Archive INA
NCxLYNEgEAQ	0	361	750000	1095		95	À quoi ressemblait l'Iran avant la révolution de 1979 ? | INA Histoire
rbnghV77VTc	0	292	702000	180		95	Les images censurées de la collaboration à Paris en 1944 | INA Histoire
aq5l_3Wik_E	0	3871	489000	1825		95	Ils racontent la Guerre d'Algérie | Archive INA
faIWhXoam7Y	0	228	451000	3650		95	Brexit : De Gaulle "La Grande Bretagne et l'Europe" | Archive INA
mXN5TkHC5jg	0	319	430000	5110		95	L'histoire de la peine de mort en France | Archive INA
GYS9AMzLhyI	0	1584	324000	1825		95	1964 : Les bourreaux et les victimes de la Shoah | Archive INA
oWrVZy7mCH0	0	197	255000	2190		95	6 août 1945 à Hiroshima | Archive INA
lmRnwdWWO6Y	0	906	213000	3285		95	Le Commandant Massoud (1953 - 2001) | Archive INA
BzPkI_LEjdA	0	858	211000	1825		95	1952 : La princesse Élizabeth devient reine d'Angleterre | Archive INA
d5bLvDkQDT4	0	435	206000	3285		95	La rafle du Vel d'Hiv, le 16 juillet 1942 | Archive INA
2yDM11-cPTQ	0	1695	161000	3650		95	17 octobre 1961: massacre d'Algériens à Paris | Archive INA
nsaFelVmMMM	0	561	158000	3285		95	Un autre regard sur la propagande de la Seconde Guerre Mondiale | Archive INA | NOTA BENE
QeokjaYTaFY	0	4271	145000	2190		95	Alain Decaux raconte "L’attentat contre le général De Gaulle" | Archive INA
IMKoUh3bvXo	0	2859	141000	2555		95	Alain Decaux raconte : L'armoire de fer de Louis XVI | Archive INA
PBU3Sqautzg	0	580	136000	3285		95	Un autre regard sur la propagande de la Guerre d'Algérie | Archive INA | NOTA BENE
qU7TU1VKRDc	0	525	133000	1460		95	1953 : Le couronnement d'Elizabeth II | Archive INA
FxJjThpYxmQ	0	281	131000	2190		95	1960 : La bombe Atomique française est "sans danger" pour le Sahara | Archive INA
463r4I2Nt_8	0	1448	130000	365		95	2001 : New York, après la catastrophe | INA Histoire x CAPA
KKC_OZ8QIRM	0	479	129000	5110		95	Déclaration du Général de Gaulle sur les accords d'Evian - Archive vidéo INA
bZ01MBR9PnU	0	3600	128000	2190		95	1940 : Mers el-Kébir ou la fatalité | Archive INA
eY0MoFF_zNw	0	1446	119000	365		95	Palestine – Israël : 3 000 ans d’histoire | INA Histoire
PpFOg7Z6lH8	0	4131	118000	1825		95	Alain Decaux raconte "Les émeutes du 6 février 1934" | Archive INA
TqCgekmCqvM	0	4364	99000	5110		95	Défilé militaire du 14 juillet 1958 sur les Champs Elysées | Archive INA
B1fcGNlr_Lw	0	4106	94000	2190		95	Alain Decaux raconte Vincent Moulia (1917) | Archive INA
gg2cXh5qdEM	0	884	93000	2190		95	1960 : L'arrestation d'Adolf Eichmann | Archive INA
8xgMpxCdRn4	0	2929	79000	1825		95	Alain Decaux raconte "L'homme qui a failli tuer Hitler" | Archive INA
VukC1czFnKU	0	300	73000	5110		95	Deux poilus de la guerre 14-18 racontent l'armistice du 11 novembre 1918 - Archive INA
U-YCs7iHHJk	0	175	72000	1460		95	1961 : De Gaulle prône la manière forte face aux soviétiques | Archive INA
DZDwjqIthCE	0	416	71000	180		95	Les images censurées des femmes tondues de Voiron à la libération | INA Histoire
iZN1CDM2cDs	0	487	70000	730		95	Université de Vincennes : l'histoire d'une fac trop révolutionnaire |INA Histoire
nBP8rabM8h8	0	849	68000	3285		95	L'Algérie vue par les autorités françaises en 1958 | Archive INA
taBD27fgLKc	0	279	66000	5110		95	Raoul Salan et L'Empire français
GV6lZH-t8u8	0	2276	62000	1825		95	"L'homme qui devait tuer Napoléon" raconté par Alain Decaux | Archive INA
sODxRIYYKtA	0	1014	60000	365		95	Saddam Hussein, 7 mois de traque en Irak | INA Histoire x CAPA
prQJQNDK0_M	0	180	60000	5110		95	Paul AUSSARESSES "Je n'ai pas respecté les lois de la guerre " - Archive vidéo INA
C-kbtby6kwg	0	251	59000	2555		95	1968 : Les dernières images du sous-marin "La Minerve" | Archive INA
wRT8insyjNs	0	2136	56000	60		95	Octobre 1966 : ce qu’il s’est passé en France et dans le monde | INA Histoire
q-CE8DDKIVk	0	1617	56000	365		95	La découverte des orphelinats cachés de Roumanie | INA Histoire x CAPA
woJoVkcirw8	0	395	50000	180		95	Les images censurées de Mai 1968 | INA Histoire
FGvZ_jxbBcw	0	1146	50000	730		95	1991 : les colonies israéliennes en territoires occupés | INA Histoire
sPE6HmQ8YAo	0	182	49000	5110		95	DE GAULLE A MOSCOU
fylqaTQ25z8	0	484	49000	1825		95	1957 : L'indépendance du Maroc vue par la France | Archive INA
yqLM0xKqw7g	0	931	48000	2555		95	1961 : La vie coupée par le Mur de Berlin | Archive INA
qUtay6swrDM	0	1066	46000	2555		95	Algérie Maroc (5 Colonnes à la une) | Archive INA
VBRkv0d5ZfE	0	2904	44000	180		95	1942 : l’année où Hitler commence à perdre la guerre | INA Histoire
D0wcL4Dzd9M	0	589	44000	2555		95	1960 : Vivre en RDA | Archive INA
kIVuz9NGQXY	0	5031	43000	730		95	Le discours de Robert Badinter à l'Assemblée pour l'abolition de la peine de mort | INA Histoire
Eo2lOtq7Hvs	0	788	41000	365		95	Joaquín Balaguer, le dictateur aveugle de 84 ans | INA Histoire x CAPA
uf5xQOVwqvQ	0	1912	40000	365		95	Août 1965 que s'est-il passé en France et dans le monde ? | INA Histoire
7OgT3jg27Mk	0	173	40000	1460		95	1945 : Le procès de Charles Maurras pour haute trahison | Archive INA
JQ2BnfScdsk	0	1901	38000	5110		95	Le débarquement raconté par les survivants - Archive INA
-HswHD9vcic	0	253	37000	2920		95	L'histoire de l'Arc de Triomphe | Archive INA
_VV_n2lhPLc	0	3470	36000	2190		95	Les enfants de la République 1900-1914 | Archive INA
Y7svszKyC34	0	577	36000	3285		95	Débarquement en Normandie | Archive INA
d9cTdp7cfpk	0	2211	35000	365		95	Décembre 1965 : que s’est-il passé en France et dans le monde ? | INA Histoire
icvHP2noOdc	0	810	34000	2920		95	Grèce 1967 : Vivre sous la dictature de colonels | Archive INA
jiwoSyjNDAI	0	2238	32000	2555		95	Alain Decaux sur les trace de Napoléon en Corse | Archive INA
klhbxw6xBVw	0	574	27000	60		95	Mai 68 : Quand la jeunesse révoltée descendait dans les rues pour manifester 🇫🇷💥✊🏻 | INA Histoire
aKf64soHblo	0	312	27000	1095		95	1960 : Tremblement de terre au Maroc | Archive INA
HW4OFoxdyks	0	466	27000	5110		95	Gérard Depardieu, Guillaume Depardieu et Carole Bouquet "L'Histoire du soldat" | Archive INA
H_0EI7NJRo8	0	201	26000	5110		95	Témoignages sur la rafle du 17 octobre 1961 à Paris | Archive INA
-HFbWtentaE	0	698	26000	365		95	Apartheid : un "bantoustan blanc" en Afrique du Sud | INA Histoire x CAPA
p2Vp4cPwk5o	0	869	25000	2555		95	Alain Decaux Raconte : La 1ère émission 10/07/1969 | Archive INA
2umifAIP3Jg	0	2065	25000	150		95	Juillet 1966 : que s’est-il passé en France et dans le monde ? | INA Histoire
tNRUnNeZI6g	0	211	24000	5110		95	L'histoire des 24 heures du Mans | Archive INA
gC5Vqi5FDUM	0	365	24000	5110		95	DE GAULLE AU QUEBEC
KFj-9XByn0A	0	576	24000	3285		95	L'Afrique Noire Française en 1944 | Archive INA
DVZGRtkkLnw	0	518	24000	365		95	Forêts en flammes, diplomatie et émeutes : Les Actualités Françaises du 18/08/1965 | INA Histoire
zJP_bjJONG0	0	526	22000	365		95	30 avril 1975 : la chute de Saïgon | INA Histoire
1v0GCAl74Os	0	217	22000	5110		95	La leçon d'histoire de Fernand Braudel à Châteauvallon
xUkF217LSB4	0	446	21000	365		95	Échos de la Shoah : Les enfants de bourreaux nazis (3/3) | INA Histoire
mcbLe9UwqHM	0	176	21000	1825		95	1944 : Le docteur Petiot, un serial killer sous l'Occupation | Archive INA
Hbfl-afsfLs	0	550	635000	6570		98	Bugle Calls
W4KVCDoPgJM	0	4632	562000	730		98	1941, l'attaque de Pearl Harbor
9kp5iNHyhKE	0	3923	558000	730		98	1916, l'Enfer de Verdun
1n_1oOJlC30	0	3245	439000	730		98	1944, La bataille des Ardennes
wcQkTRSAG3o	0	4104	416000	365		98	1917, Le chemin des Dames
PfAU9KzLdl8	0	3937	391000	730		98	1944, Dompaire, choc des titans
cG0HT1Ai8ik	0	1896	388000	365		98	OKINAWA, l'ultime bataille
e4SrvzRsqFs	0	1721	363000	330		98	Stalingrad - Partie II - L'enfer blanc
v2pBFhSPH1Q	0	2021	338000	365		98	IWO JIMA, L’île sanglante (1945)
2qrmeuIRhzU	0	3116	294000	365		98	1944, Les bunkers oubliés d'Hitler
R6zXYFHqskY	0	1531	277000	300		98	Voir Moscou & mourir - Partie II - Le dernier Blitz...
S9A9ah9scvU	0	1646	262000	365		98	Stalingrad - Partie 1 - L'indomptable
9mXJTnXL6DI	0	3233	251000	365		98	1918, La deuxième Bataille de la Marne
jvRQyfBoRSo	0	3221	247000	365		98	1918, A l'assaut de la ligne Hindenburg
MralJmvPhYw	0	3571	247000	730		98	1940, La bataille de France
Qnt3WxypiAk	0	1665	246000	365		98	TARAWA, 76 heures en enfer
jvPtt0zYRaA	0	3006	245000	365		98	1915, La Bataille du Vieil Armand
UQGIaau5tN0	0	3108	243000	365		98	1943, La libération de la Corse
pPhHLeC59Kg	0	3379	242000	730		98	1916, La bataille de la Somme
qThmsp_VrRs	0	3299	235000	365		98	1944, la libération de la Provence
SjrQY9ifDbQ	0	3608	230000	730		98	1944, L'Enfer des Haies avec Serge Tignères
dweW7utMmQM	0	2487	217000	365		98	SAIPAN, un pont vers Tokyo I La bataille oubliée du Pacifique
fb1XJ1hziHM	0	3307	205000	365		98	1944, Le Maquis de Saint-Marcel
qF2tu1ZKTbU	0	3488	202000	365		98	1944, Le Maquis Du Vercors
pUCBSJY7Yi0	0	3995	202000	730		98	1944, Omaha Beach
DugDhdu6y08	0	5782	200000	365		98	Chars d'Assaut, un siècle de technologie
rdWE5zEc_os	0	3698	197000	365		98	1918, Belleau, bois de l'enfer
hwCUQ1emLRk	0	3358	190000	730		98	Les 177 Français du Jour J
o3WoxThOQRU	0	3100	184000	365		98	Stonne, Verdun de 1940
I49H0yakcl8	0	3539	181000	730		98	1944, A l'assaut de la forteresse Cherbourg
zsj-ZSR09Qo	0	2302	322000	2190		99	Observer, théoriser, évoluer : De 1870 à 1914 - Sur le Champ
VerlSW1iPJ8	0	4162	311000	240		99	L'Expérience Hoplitique : De la déroute en Grèce antique
tOO5qBoz5cs	0	819	298000	3285		99	La Guerre de Trente Ans : La 1ère der des ders ? (1618-1648)
yeC27ZZ3eLU	0	1235	281000	2190		99	La Létalité du feu : La Bataille de Sedan (1870)
tnsVSjDQ-oo	0	1652	272000	1825		99	Relation Artillerie-Infanterie : La Bataille de Lorraine (1914)
ZSsMkIUcjok	0	1699	264000	1825		99	La Fin de la bataille : La Bataille(s) de la Marne (1914)
scglG4u935s	0	2163	259000	2555		99	La Bataille, Napoléon et le Cinéma
JQJqv1D2l58	0	795	255000	2920		99	L'Échelon Corps d'Armée : La Campagne de Prusse 1806
BpqsVTsG89c	0	964	255000	2190		99	La Fin de la masse : La Bataille de Fredericksburg (1862)
J6aTXRPuqkg	0	2415	253000	2190		99	La Bataille et son récit : La Bataille des trois rois (1578)
sPBIk4E73ms	0	2118	241000	1095		99	Empire arabe contre Empire chinois ? La Bataille de Talas (751)
aGoIsx30wjA	0	1580	234000	1825		99	Angoisses d'une guerre attendue : Plan XVII et Plan Schlieffen (1914)
yj75Uz7y2Q4	0	1149	233000	2190		99	L’Apparition du Soldat : La Bataille de Solférino (1859)
1Qn5M1JunPk	0	826	233000	2920		99	La Guerre de Sept Ans (1) : Un nouvel équilibre européen (1756-1763)
JoZV4m0226Y	0	1584	227000	1825		99	Artillerie lourde et friction de la guerre : Le Siège de Liège (1914)
eXi62bz7Ny4	0	1832	224000	1825		99	Mise en place des tranchées : La (non) Course à la mer (1914)
jjvxP7igUpk	0	2760	220000	1095		99	Doctrine d'emploi : Les Chars à la Malmaison (1917)
HIAvQxxD9ZU	0	2334	219000	1095		99	Artillerie et opérabilité : La Seconde bataille de Champagne (1915)
0Ov_hwgnne4	0	1475	217000	2190		99	Accélération logistique : La Bataille de Sadowa (1866)
tsjaU5vfZ5s	0	1360	212000	1825		99	Ligne logistique et Géographie : La Bataille de la trouée de Charmes (1914)
6PRXrRrqQGA	0	1501	203000	1825		99	Dépasser le choc : Les Batailles du Cateau et de Guise (1914)
5rB2GfEjN4c	0	2287	196000	1095		99	Spécialisation et motorisation : La Bataille du Matz (1918)
5yxkFtGr5DY	0	609	192000	2920		99	Le Triplex Acies : la Bataille de Bibracte (58 AEC)
leAyQcsl1Rw	0	583	190000	2920		99	La Manœuvre sur les arrières : La Campagne d'Ulm (1805)
qGugAlzLouQ	0	1960	185000	1095		99	La Légion a-t-elle vaincu la Phalange ?
jKQuvhQNyj8	0	317	183000	3650		99	Le marteau et l'enclume : La bataille d'Issos (333 AEC)
1i8MAr9exW0	0	1933	183000	1460		99	Le Mirage de la bataille décisive napoléonienne
hD21Dp4QaIQ	0	2209	182000	1095		99	Système d'arme : Au ciel de Verdun (1916)
KPTUgUAd7J0	0	426	181000	3285		99	L'Art de la Retraite : La Bataille de Malplaquet (1709)
By0CSqkQbqo	0	1249	181000	1825		99	Articulation du Front : Les Batailles de Charleroi et Mons (1914)
3wkbasJNh-U	0	2321	181000	1095		99	Le Combat interarmes : La Bataille d'Amiens (1918)
tDdTfnSU4LE	0	579	179000	3285		99	L'Échelon Division : La Campagne de Montenotte (1796)
xSPZzBJBfK4	0	360	178000	3650		99	Stratégie et Tactique : La bataille d'Hattin (1187)
0b0xEyI89rQ	0	771	173000	2920		99	La Production standardisée : La Bataille de Lépante (1571)
-RvizIt7gEM	0	363	172000	3650		99	Le Déploiement : La bataille de Crécy (1346)
vdiFymFZvjw	0	910	170000	2920		99	La Guerre américano-mexicaine : D'États-Unien à Américain (1846-1848)
wD7mU9gbyN8	0	2616	169000	730		99	De cavalier à Chevalier : La Bataille d'Hastings (1066)
M-HK8bX0BYw	0	423	162000	3285		99	L'ordre oblique : La Bataille de Leuthen (1757)
YPMCa4kLcVI	0	1569	161000	1460		99	La Phalange macédonienne et ses origines : La Bataille en Lyncestide (358 AEC)
AB60tnbXnGY	0	489	161000	3285		99	Harcèlement et Engagement : La Bataille de Legnica (1241)
K-7azcGac5o	0	1458	160000	1825		99	Réalités du combat hoplitique : La Première bataille de Mantinée (418 AEC)
6lMFGCnwewc	0	1268	160000	1825		99	Stratégie et tactique viking : La Campagne de la Grande Armée (865-878)
-LwFAVIFmTI	0	721	159000	2920		99	Planification et Coordination : La Bataille de Malakoff (1855)
v_UCOeqTHE8	0	3228	156000	1460		99	Terrain, Levées et Camps : La Guerre du Roussillon 1793
9iGMHM9OI_s	0	1418	3400000	1095		100	Pourquoi les États-Unis ont-ils perdu la Guerre du Vietnam ?
_0-bhP_FQUk	0	917	2200000	2190		100	Le Gangster le plus craint et dangereux de l'histoire des Etats-Unis (Al Capone)
aXYIDiZDXuo	0	757	2100000	2190		100	L’Homme le plus RICHE de l’Histoire (Mansa Moussa)
w4R0sTQKHvA	0	2140	2000000	300		100	La Chute du dictateur le plus corrompu d'Afrique : Mobutu
ibykWpUNOYY	0	2540	1900000	1095		100	Les papes: 2000 ans de crises et de scandales
_XuDhPZ1X90	0	1363	1900000	1825		100	Pourquoi le Japon a-t-il utilisé des KAMIKAZES ? (2nde Guerre mondiale)
9szWnXB05Pw	0	1394	1900000	1460		100	Pourquoi autant de NAZIS ont fui en Argentine ?
hFHKDPwkHcc	0	1475	1800000	730		100	Pourquoi l’Éthiopie n’a jamais été colonisée ?
B03rmq71vYs	0	1929	1800000	1095		100	Les États-Unis ont-ils commis un génocide contre les Amérindiens ?
MRdNK-zv0-g	0	1821	1700000	1460		100	Pourquoi le Japon a-t-il attaqué PEARL HARBOR ?
pSp_K6iAa0w	0	2023	1600000	1095		100	Comment la Chine est devenue communiste ?
WCLYZL6CYQU	0	1457	1600000	1825		100	4 idées reçues sur la Seconde Guerre mondiale
QMXeitXRhEo	0	2534	1500000	90		100	Comment la France a obtenu la Bombe Atomique ?
-bkiqjkrNRU	0	1977	1500000	120		100	La Chute du dictateur le plus sanguinaire d'Asie : Pol Pot
Cx4h8NhvvYA	0	390	1400000	2555		100	Qui était Ragnar Lodbrok ? (Vikings)
9vgV2OuqmII	0	2194	1400000	240		100	Comment les Européens ont réussi à dominer le Monde ? (Et pas la Chine, l'Inde...)
MVO5FUGMmJg	0	792	1300000	2190		100	La véritable histoire de Leonidas de Sparte (et des 300 spartiates)
MLVeGVzGZWg	0	1563	1300000	1095		100	Comment les européens se sont partagé l'Afrique ?
44tUsO22Tgk	0	1793	1300000	1095		100	Comment le Projet Manhattan a-t-il changé le cours de l'Histoire ?
rczZ6jP8-Gk	0	2648	1200000	150		100	Pourquoi la Chine et les États-Unis se détestent aujourd'hui ?
VNYT3YXcSn4	0	1187	1200000	2190		100	Le Narcotrafiquant le plus craint et dangereux de tous les temps (Pablo Escobar)
SSD9WkDo0Vo	0	1744	1200000	1095		100	Comment Mussolini a-t-il pris le pouvoir ?
E7jwTPf5jVs	0	1980	1200000	1095		100	Comment la défaite soviétique en Afghanistan a changé le monde
oylEWhwDvrw	0	2142	1100000	730		100	Comment la France a t-elle perdu la Guerre d'Indochine ?
bEbaoiI3MSM	0	2407	1100000	1095		100	Pourquoi l'URSS n'a pas envoyé d'homme sur la Lune ?
XTS_elhHpI4	0	1633	1100000	730		100	La Seconde Guerre mondiale était-elle inévitable ?
HRBeeJjOQYI	0	941	1100000	2190		100	La véritable histoire de Ivar le Désossé et des Ragnarsson
ExH9aEATxZo	0	987	1100000	2190		100	Le NAZI qui a sauvé 1 200 juifs des camps de la mort (Oskar Schindler)
rHX3UTX5iaQ	0	2624	1000000	60		100	La Chute du dernier dirigeant de l'URSS : Mikhaïl Gorbatchev
m-guF3HMGuk	0	1521	1000000	1095		100	Pourquoi les scientifiques nazis ont été récupérés par les Alliés après la guerre ?
dduefsX9DQY	0	2310	1000000	730		100	Pourquoi le Mur de Berlin est-il tombé ?
YfJS4EleAsY	0	1851	1000000	270		100	Comment l’AK-47 est devenu l’arme la plus meurtrière de l’Histoire
RPzxrJuHoeg	0	1183	1000000	1825		100	La plus puissante bombe nucléaire de l'Histoire (Tsar Bomba)
bjBdc9qialc	0	299	937000	2555		100	Qui étaient vraiment les PEAKY BLINDERS ? (leur véritable histoire...)
KFflFSJm9c8	0	2165	929000	365		100	Qu'est-il vraiment arrivé aux 118 marins du Koursk ?
SIZR-r6oM7o	0	794	927000	2190		100	L'Empereur romain le plus FOU et DANGEREUX (Caligula)
RtVERf0O_Gk	0	922	922000	2190		100	Attila le Hun, qui était le Barbare qui a fait trembler l'Empire romain ?
MpoO1s9lInI	0	2299	909000	730		100	Comment l'Espagne est devenue une dictature
jb0WW7zim1s	0	2233	906000	30		100	Comment Israël a secrètement fabriqué des armes nucléaires
v1Zr0xFbA9Y	0	2020	889000	210		100	L’Échec du "Führer" belge : Léon Degrelle
W30DIqv7YnA	0	1897	872000	365		100	L’Échec du "Führer" anglais : Oswald Mosley
ngeHoWxJS1c	0	741	867000	2190		100	L'abominable médecin NAZI Josef Mengele
WGRUVc6l2UE	0	1620	843000	365		100	Pourquoi Hirohito n'a pas été jugé ? Le Japon après 1945
7hXA2W1uPx0	0	781	840000	2190		100	Gengis Khan : l'essor de l'Empire Mongol
c8vLA-1VIJ4	0	874	815000	2190		100	Le Couple de Meurtriers le plus Célèbre des Etats-Unis (Bonnie & Clyde)
5e3-j5uPWvU	0	943	815000	1460		100	L'armée française de 1940 était-elle si nulle ?
myrrb718f6w	0	625	774000	2190		100	LE PIRATE LE PLUS TERRIFIANT (Barbe Noire)
1WdYe5Rw-Ig	0	1672	750000	365		100	Comment Hitler a-t-il obtenu le pouvoir ? - Partie 1/2
ZQMYsk9u5Fw	0	1826	747000	365		100	La Chute du dernier dictateur communiste d'Europe : Nicolae Ceaușescu
PprZYXZea-w	0	1660	747000	365		100	Combattre par -40°C : La Guerre d'Hiver (URSS vs Finlande)
ncDb3I73b0Q	0	1392	746000	1095		100	Comment les Anglais ont créé le plus Grand Empire de l’Histoire ?
2ur-Bo8FM1w	0	1142	739000	1460		100	Qui est le vrai responsable de la 1ère Guerre mondiale ?
Z715f1Z2Exc	0	920	736000	1460		100	Suisse : pays neutre ou allié des nazis ? (2nde Guerre mondiale)
h6izU__0GmE	0	1991	715000	730		100	Comment Pétain est devenu (malgré lui) le héros de Verdun ?
D6mPNQ8ITPA	0	1277	704000	730		100	Namibie 1904: Le génocide qui a inspiré les Nazis
9qJAUPcbat8	0	1642	700000	365		100	Comment expliquer le fiasco de la Crise de Suez ? (1956)
pqbFm_2rRKM	0	1087	663000	1825		100	L'athlète qui a humilié Hitler aux Jeux Olympiques de Berlin
cOEu5g8Pp80	0	1220	659000	2190		100	CHARLES DE GAULLE : Qui était-il ?
mL_-dVerzDk	0	906	650000	2190		100	Vassili Zaitsev : Sniper le plus meurtrier de la Bataille de Stalingrad ?
fdnDwNmMspU	0	1101	637000	1825		100	Néron, le pire empereur romain ?
jPyaVpq4zuI	0	2228	614000	365		100	Débarquement de Provence : une opération inutile ?
cjZBWbpKICE	0	722	613000	2190		100	La Vengeance la plus macabre de l'Histoire (Olga de Kiev)
y54TVu7ptI4	0	1067	591000	1460		100	La Tragique histoire des Gueules Cassées
U-JJQSxmMr8	0	801	590000	1460		100	Être BOURREAU au Moyen Âge, c'était comment ?
k3JNFmxkWKk	0	696	583000	2190		100	QUI ÉTAIT LE SAMOURAÏ NOIR ? (Yasuke)
pxK0_Ewu5Ds	0	1807	580000	730		100	La sombre histoire des camps de concentration américains
6CaXUp2ICxE	0	1444	578000	1095		100	Comment Jules César a-t-il fait trembler la République Romaine ?
_n9obfaDqao	0	702	574000	2190		100	LA VÉRITABLE HISTOIRE DE SPARTACUS (et de sa révolte contre Rome)
uFkTs8d6D2A	0	958	547000	2190		100	Le Chevalier le plus BADASS de la Guerre de Cent Ans (Du Guesclin)
o0vl1vTzTLE	0	1233	544000	1460		100	Pourquoi les vikings ont-ils échoué à coloniser l'Amérique ? (Vinland)
UpzKEb5nJ-s	0	935	541000	2190		100	Le pilote allemand le plus redoutable de la 1ère Guerre mondiale (Baron Rouge)
Y05csH_4Cpc	0	975	535000	1460		100	Pourquoi les américains ont-ils brûlé Tokyo en 1945 ?
_SCl8DeWIsw	0	626	529000	2190		100	VLAD L'EMPALEUR : LE VÉRITABLE DRACULA
Fymywi3hOcM	0	1651	519000	1825		100	Le naufrage le plus meurtrier de la 1ère Guerre mondiale (Lusitania)
QnHv7AU7mQs	0	1361	477000	1825		100	Mehmed II, le Conquérant Ottoman qui a conquis Constantinople
h82jK6Jaivs	0	752	473000	2190		100	LA VÉRITABLE HISTOIRE DE CHARLEMAGNE
u-M21RvKo1c	0	737	471000	2190		100	L’ÉPIDÉMIE LA PLUS MORTELLE DE L'HISTOIRE (Grippe Espagnole)
kWTqJegG74c	0	785	466000	2190		100	LE FLIC LE PLUS REDOUTABLE DE L'HISTOIRE (Vidocq)
RW3wVqvlJTw	0	1036	449000	1095		100	La fin brutale de Jules César : de la Guerre Civile à son assassinat
POZawwdO-HM	0	782	438000	1460		100	La véritable histoire de XERXÈS, le Roi de Perse qui a fait trembler la Grèce
gRMQqy6FgVQ	0	2279	434000	365		100	Hitler au pouvoir : qui sont les vrais responsables ? - Partie 2/2
f-VAKug1xvQ	0	397	429000	3285		100	ON A TROUVÉ L’IDENTITÉ DU MASQUE DE FER ?!
JE0w8J2J2hs	0	821	427000	1825		100	L’esclave qui a défié Napoléon (Toussaint Louverture)
PlcpzMcvHME	0	798	423000	2190		100	La Tueuse en Série qui a terrorisé Paris (l'Affaire des Poisons)
P-TLMFEzzbY	0	1117	406000	1460		100	650 victimes, la pire tueuse en série de l'Histoire ? - l'affaire Elizabeth Bathory
NbxbkoOqBBo	0	1229	406000	1095		100	Jules César VS Vercingétorix : la Guerre des Gaules
fKyPToNCRYM	0	3750	508000	2555		101	Le Sultanat Mamluk : Les Chevaliers de l'Islam (1250-1517)
xQOCO5vrDj0	0	2638	373000	2920		101	La Prise de Constantinople (1453) - ft Jordi Savall, Hesperion XXI & Alia Vox
Mm9E-IpIl4w	0	4500	347000	2190		101	Godefroy, le Désavoué de Jerusalem (1099-1100)
9UDmGubOEC0	0	3023	290000	2190		101	Moviztorique : Kingdom Of Heaven
AYOyjIGMRUE	0	4380	261000	2190		101	Bohémond de Tarente : Chevalier d'Aventure, Soldat de Dieu et Normand Roué et Habile
Ar-RqlHGfWU	0	1868	254000	2555		101	La Prise de Jerusalem... et ses conséquences (1099)
Rt-0wr4U8cI	0	2073	253000	2555		101	Mehmet II, le Conquérant (1451-1481)
4gSnWNUna2k	0	3935	245000	2190		101	Raymond IV de Saint-Gilles, Héros Inavoué de la Première Croisade ?
KZN-ZYoYsHc	0	2364	212000	2190		101	Histoire ou Légende - Ungern, Baron Fou et Dieu de la Guerre 1/2
BhrVLZU6l2Q	0	778	199000	3650		101	L'Empire Seljukide
Ud3XXXZ50dk	0	2725	190000	2190		101	Les Croisades de Secours (1100-1101)
McMCaxzzx2A	0	834	190000	3285		101	Agonie Byzantine (1261-1453)
uTwtCiiumG4	0	3380	188000	1825		101	Tancrède de Hauteville : Chevalier Parfait & Aventurier Malchanceux
KNAxv2aENUQ	0	4020	176000	2190		101	Herodothèque - Peter Frankopan : Première Croisade, Byzance... et Historiographie
J9avsz-H7PY	0	3090	174000	2190		101	Herodothèque - "Captif des Tatars" : Johannes Schiltberger, Voyageur... Malgré Lui
GpWiwfNlUeg	0	997	174000	3285		101	Essor Ottoman (1299-1453)
TkYLcczGQ08	0	3405	173000	1825		101	De l'Origine de l'Eglise d'Orient jusqu'à son Âge d'Or Médiéval
tPn7fXXd480	0	1587	172000	4015		101	François Ier le Franchouillard 1/2 (1494-1526)
m3eJqSwJKcA	0	826	172000	3650		101	La Croisade de Pierre l'Ermite
67KsdBumkvM	0	733	172000	3650		101	Contexte et "Précroisades"
O07jvJRHviQ	0	765	168000	3285		101	La Première Croisade à travers l'Anatolie
CSurd-876KA	0	2220	157000	2190		101	Histoire ou Légende - Ungern, Baron Fou et Dieu de la Guerre 2/2
FoNxufR96I4	0	678	156000	2920		101	Siège d'Antioche I (1097-1098) : la Menace Franque
SfPBza-_Yho	0	765	155000	3285		101	Les Chefs de la Croisade et Alexis Ier
ISoX1E1s8dI	0	833	155000	3650		101	Les Croisades contre les Juifs (1096)
dAfTANP-Jlw	0	1971	148000	1460		101	Contexte de la Steppe Mongole au XIIè siècle
q3ILhY6n1l8	0	877	146000	3285		101	Baudouin de Boulogne et le Comté d'Edesse (1098)
m3VqCjYKnBw	0	3525	146000	1825		101	La Fascination de l'Occident Médiéval Pour l'Orient
X8mPlQMBNDE	0	1740	143000	2555		101	Herodothèque - "Voyage dans l'Empire Mongol" : l'incroyable récit de Guillaume de Rubrouck
1v7E6Q4yPWQ	0	2600	140000	1825		101	La Bataille de Harran (1104) : Méconnue, mais aux incroyables conséquences
pUDtXEBQ8GQ	0	2740	139000	1825		101	Baudouin II d'Edesse, Arméniens & Seljûkides
A-HXj3ktA-Q	0	825	132000	2920		101	Siège d'Antioche IV (1097-1098) : Un Nouvel Espoir
-xtFKsYcs_Q	0	506	128000	2920		101	Siège d'Antioche II (1097-1098) : l'Attaque des Croisés
Jjtcb_HJ5bk	0	854	127000	2920		101	Siège d'Antioche V (1097-1098) : Le Normand Contre-Attaque
B-LzLZdEC40	0	724	127000	2920		101	Histoire ou Légende - Le Tafur, un Croisé Cannibale ?
ahbct9ubvIQ	0	758	126000	3650		101	Késséssé croisade ?
Fi514_vslrw	0	686	126000	2920		101	Siège d'Antioche III (1097-1098) : la Revanche des Chiites
2aPTUQOO624	0	966	1700000	1825		102	Le haut Moyen Âge (476-962) en mode chronométré : 13 secondes par décennie
ull8OEY9f-s	0	293	1200000	3285		102	La bataille d'Austerlitz en animation vidéo
jDnZqYmS4JY	0	842	1100000	1460		102	Histoire génétique de la France
Mpiw4dy_kus	0	847	544000	1460		102	L'identité européenne: une histoire de gènes?
66mguI4vc0Y	0	738	543000	730		102	Les Maghrébins sont-ils arabes ou berbères? Synthèse des apports historiques
W-eGGEXydZU	0	613	505000	1460		102	Arabes, Berbères, Éthiopiens: tous cousins!
T--268qZCY8	0	197	406000	2555		102	Christophe Colomb et le Nouveau Monde (Herodote.net)
sBscZ_DcvDg	0	326	331000	1825		102	La naissance d'Israël (de 1040 à 587 av. J.-C.)
CReM2F3gPy8	0	443	303000	1825		102	La Préhistoire dans le monde, de 2,2 millions d'années à 3300 av. J.-C. environ
BZber3Af9XQ	0	880	302000	1460		102	La Grèce antique en cartes animées, de 2000 av. J.-C. à 31 av. J.-C.
VW1D95dmeQs	0	1099	291000	2190		102	Les invasions barbares et la chute de Rome (370-476)
RlrSbEnP3yo	0	1028	262000	1095		102	Les grandes aires génétiques dans le Monde et leur origine
Y9GSbly_uWA	0	502	257000	730		102	Histoire des peuples du Monde: les Français, un peuple-nation construit sur le temps long
v1mGhOT5fMo	0	1114	255000	730		102	L'Histoire de la Bretagne en cartes animées, du VIe siècle à nos jours
LUB9YJU4Lmk	0	912	251000	1095		102	La grande histoire génétique de l'Humanité: genèse et migration des haplogroupes Y
RcB6UahVjwU	0	635	250000	1460		102	Histoire génétique et linguistique de la péninsule ibérique
lL5LrtDKAcE	0	732	241000	1460		102	Histoire linguistique et génétique de l'Afrique subsaharienne
8TCM6HfCnGk	0	531	240000	730		102	L'origine des grandes villes de France : le classement chronologique
f44lFi5Wl_4	0	3073	237000	4745		102	Mémoires de civils : l'Occupation racontée par nos grands-parents
6In60-BnVE4	0	441	208000	2190		102	La bataille de Waterloo, 18 juin 1815
wgcu7pmYFiY	0	1393	184000	90		102	La grande Histoire de la Bourgogne: Celtes, Burgondes et Bourguignons (de 750 av JC à aujourd'hui)
B7lehmvz0QA	0	397	182000	1095		102	L'Histoire du Maghreb des Almoravides aux Mérinides (de 1040 à 1450)
7PApU6cvplM	0	359	181000	1825		102	Mésopotamie - les premières cités-états (de 6000 à 2340 av. J.-C.)
NNDCswYeT-w	0	755	165000	30		102	[UCHRONIE] A quoi ressemblerait l'Europe sans le désastre de Teutobourg?
T871pU4ugsk	0	610	164000	1460		102	L'évolution de l'espérance de vie depuis l'Antiquité
AjfX7G8ef0Q	0	511	163000	365		102	Histoire de la frontière français-germanique (Alsace-Lorraine, Belgique, Suisse)
PZHHHlqZJ18	0	520	161000	730		102	Histoire de France: le siècle de Louis XIV (1598 - 1715)
vaQ-lS-pNjE	0	229	157000	2190		102	Etat des lieux à l'aube du Moyen Âge (493)
dgKU77hoOwI	0	494	151000	730		102	L'expansion de l'empire russe de 1582 à 1796
WhTx8GMn5NA	0	610	146000	1825		102	L'Histoire de la Mésopotamie en mode chronométré - 15 secondes par siècle!
VoEIKNSVj0E	0	649	141000	1825		102	L'Histoire de l’Égypte antique en mode chronométré - 15 secondes par siècle!
FcMqNFlMoJU	0	1395	140000	365		102	Histoire de la Normandie, de l'Antiquité à nos jours, en cartes animées
2BC3t3wg5yE	0	914	135000	1460		102	L'Histoire de l'empire byzantin en mode chronométré: 6 secondes par décennie! (476 - 1453)
xums_KHP5mk	0	402	134000	2190		102	Les Arméniens des origines à nos jours, une carte animée de Vincent Boqueho
PKGEbK5dh3k	0	514	132000	1460		102	La naissance de l'islam et les premiers califes (622 - 661)
jIirCZ1FHsU	0	407	127000	1095		102	Le renouveau du Maroc sous les Saadiens (1421 - 1659)
aZdmGIUXaqg	0	266	127000	2190		102	Le règne de Clovis (481 - 511)
2tFJ5Sp4w3Q	0	700	127000	365		102	La carte des états d'Europe moyennée sur 2000 ans d'Histoire!
xOftjnrQvfY	0	458	126000	1460		102	La civilisation étrusque et l'ascension de Rome (750 - 272 av JC)
jbsFAumzNI8	0	459	126000	1460		102	L'apogée de l'empire byzantin (de 476 à 641)
aLem0YBUsKw	0	611	125000	1460		102	Histoire génétique et linguistique des Turcs et des Mongols
bRLWRS5I0To	0	253	122000	1825		102	La protohistoire dans le monde (jusqu'en 2000 av. J.-C.)
UI-TPlrbdu4	0	357	121000	1825		102	Égypte - Du néolithique à la période thinite (de 6000 à 2650 av. J.-C.)
GxhXNPfpEbk	0	616	121000	730		102	De l'Armorique à la Bretagne: aux origines du peuple breton (de 2500 av JC à 500)
XTZeC4a1y8o	0	668	115000	1460		102	L'Histoire des Vikings en cartes animées
7ZyaohgmvKc	0	308	114000	1825		102	Les Phéniciens (de 1200 à 572 av. J.-C.)
55sJFK9R3to	0	505	114000	1095		102	Les races existent-elles?
-VGz9EUoYjE	0	437	114000	1095		102	Les mystères de la civilisation de l'Indus: la génétique lève le voile
E-pt19q-w8s	0	894	113000	365		102	Histoire de la Savoie et du Dauphiné, des origines à nos jours
oNf_-yNAsL4	0	319	109000	1825		102	La naissance de l'empire perse (de 750 à 525 av JC)
gUqy5cDBoX4	0	507	109000	1460		102	Histoire des peuples du Caucase
Q9Yf2Tw3E0w	0	1417	528000	180		103	Pourquoi Germania, le rêve d'Hitler, aurait été un enfer sur Terre
JDQr8VuyAYk	0	1682	362000	240		103	Comment Hitler a perdu la guerre : 5 décisions catastrophiques
FpqR-LEBO1M	0	2355	362000	120		103	Que savaient vraiment les Allemands des crimes nazis ?
6pqfffHwljA	0	1965	342000	30		103	Ante Pavelić et les Oustachis : Les bouchers qui ont terrifié les Nazis
OMGF5T9sII4	0	1636	336000	60		103	SECONDE GUERRE MONDIALE : ce que les vainqueurs ont préféré taire
mrkcP7Nl_pw	0	3415	331000	365		103	13 mensonges de l’Histoire que vous croyez encore vrais !
7BpOP9LHszE	0	2115	310000	730		103	Dans un château au Moyen Âge, survivre relevait du défi
luQQiLYw6Fk	0	1893	294000	60		103	Philopon : la drogue des KAMIKAZES qui a ravagé le Japon
ZlOJopSBciA	0	1353	290000	1095		103	La DIVISION CHARLEMAGNE : des Français dans la WAFFEN-SS (Documentaire)
tnTEFYVZL2w	0	3244	234000	150		103	LA SECONDE GUERRE MONDIALE : Les 10 plus grands mensonges
oHrn4DFz7Qg	0	2231	223000	90		103	Guillaume le Conquérant et les Normands : l'incroyable histoire des Vikings devenus rois
G9f_XIYdhnE	0	3757	207000	365		103	13 MENSONGES HISTORIQUES qu’on vous a ENSEIGNÉS comme des vérités
be5PxRWZWyQ	0	1992	158000	90		103	Oppenheimer vs Heisenberg : Pourquoi l'Allemagne a perdu la course à la bombe
9z2_TqdbECA	0	2332	149000	120		103	Les pires erreurs stratégiques de l’Histoire (documentaire)
u2kYwFtAckY	0	3066	148000	730		103	Que sont DEVENUS les NAZIS après la Seconde Guerre mondiale ?
EBPdIhyroQY	0	2702	145000	120		103	L’HISTOIRE VRAIE derrière le film Braveheart
zBkc46vBhdQ	0	1357	141000	365		103	Être adolescent au Moyen Âge… vous n’auriez pas tenu
8LtUB93iSNQ	0	2051	135000	90		103	Comment Rome a conquis le monde (et tout perdu) en 30 min
07oZKpvBZL4	0	1623	135000	1095		103	NIKOLA TESLA : Sa vie et ses plus grandes inventions / Documentaire
RixMPcY0uws	0	1874	117000	180		103	Le vrai visage de la guerre au Moyen Âge
zpkuVArdF0k	0	1209	112000	210		103	A-t-on véritablement retrouvé la trace du Jésus historique ?
sTs7VVXDSZA	0	2379	111000	150		103	Pourquoi les plus grandes armées de l’Histoire ont toutes perdu
VyWN_tsiYIc	0	3270	111000	365		103	Comment survivait-on à l’hiver au Moyen Âge ?
PnrRqUo0xN4	0	1403	110000	180		103	Le Graf Zeppelin : Le Plus Grand Échec Naval d’Hitler
1XCK2o6f1OQ	0	2606	105000	120		103	Comment prenait-on VRAIMENT un château fort ?
DR4jKSNW16I	0	1071	95000	30		103	Hitler dans son train : la forteresse mobile qui a survécu à la guerre
ynmeiu3iqdw	0	2397	93000	180		103	Les plus grands mensonges sur les Croisades
Ma_XilkDF1g	0	1591	92000	120		103	CE QUE LE FILM 300 NE VOUS A PAS DIT
h-QE3ogf0r0	0	1727	81000	14		103	The Patriot : Les PIRES mensonges historiques du film
fqd1FAbPvzw	0	1759	80000	365		103	Les MENSTRUATIONS et L'HYGIÈNE des Femmes MÉDIÉVALES !
r7nqFZDpZH4	0	1280	77000	730		103	Que s’est-il passé pour les généraux allemands après la Seconde Guerre mondiale ?
jzxmiDu08nE	0	2597	75000	365		103	Le Moyen Âge était-il véritablement un âge sombre ?
GA-mL2bMMIE	0	3482	75000	365		103	La Journée Typique d’un Citoyen dans la Rome Antique
7hzQfwCVLPA	0	1940	75000	1095		103	La DIVISION AZUL ou DIVISION BLEUE : des Espagnols aux côtés de la Wehrmacht
KvAL8vF0FtA	0	2125	72000	365		103	Ce que vivaient vraiment les jeunes mariés à l’époque victorienne…
7yH2LAW2cuM	0	1187	71000	1095		103	L’AMOUR au MOYEN ÂGE ? - Documentaire HIstoire
vMs59Q5FU0w	0	2047	69000	365		103	L’Histoire Complète de la 3e Division SS Totenkopf ☠️ | L’Élite de la Waffen-SS
S3RlNq59OIA	0	2049	69000	730		103	La CRIMINALITÉ au Moyen Âge
ktDupDwwLlc	0	1575	68000	730		103	La traite négrière arabo musulmane
iEDmYUDQdL8	0	2915	66000	270		103	Pourquoi Hitler persécutait-il les juifs
56lfft3FWgU	0	2138	66000	730		103	La gastronomie médiévale
nasuY1tt5uQ	0	916	65000	1095		103	La WAFFEN-SCHUTZSTAFFEL : une unité militaire d’élite ? ( Documentaire )
VeKirE25si0	0	1532	63000	30		103	Pourquoi le Japon s'est allié à Hitler ? (L'Erreur Fatale de la Seconde Guerre Mondiale)
5FoAaA5Hprg	0	1323	59000	1095		103	BAUDOUIN IV face au sultan SALADIN
iAUCJVHP78Q	0	1547	57000	365		103	Pourquoi l’Empire Romain s'est écroulé face aux Barbares ?
eNE8V_OSChY	0	3036	56000	28		103	La VRAIE Rome antique qu'on vous a cachée (Ce qu'on ne vous a jamais dit)
fPywIFoFc7M	0	2709	55000	730		103	Le COMMUNISME à travers l’Histoire
5w7fuhq2GVM	0	2360	55000	730		103	L’hygiène corporelle au Moyen Âge était-elle aussi dégoûtante qu’on le dit ?
Rs9XVrWZ6Cw	0	1887	52000	730		103	Les Monarques les Plus Sadiques de l'Histoire
SARBxAWBJak	0	2276	51000	60		103	8 défaites qui ont marqué l’Histoire, d’Alésia à Berlin
V4f6sVBJGKs	0	3333	50000	90		103	Gladiator vs Histoire : le grand mensonge de Hollywood !
0p8KjnUqlIk	0	579	50000	60		103	50 ans de chaos : La vérité sur la fin de l'Âge du Bronze
imL2yYF1F-I	0	2599	48000	180		103	Les anecdotes les plus folles sur la Rome antique !
ZuxhxkLVaU4	0	2090	46000	14		103	Génocide sous la Terreur : ce que Robespierre a ordonné (Révolution française)
S9voZfrWNZ4	0	206	46000	1460		103	La mort de LOUIS XVI : l’exécution du roi de France
3y2kuTL-8bo	0	1907	46000	730		103	Les épouses et compagnes de DICTATEURS
lpw3xl9ckpA	0	1601	44000	365		103	Dans un U-Boot de la Seconde Guerre mondiale… personne ne respire
f9FD4lWoa1I	0	1379	44000	365		103	Vivre dans une ville du Moyen Âge… vous n’auriez pas tenu
Vg7TjV9JYHI	0	1551	44000	730		103	Naître esclave à Rome : une vie sans issue
chdxjCtO9_M	0	831	41000	21		103	Pourquoi le communisme a-t-il séduit des millions de personnes ?
aNiJaa3AFdI	0	917	41000	330		103	Pourquoi le Moyen Âge avait le meilleur sommeil de l’Histoire
2cIGPotofeo	0	2449	39000	365		103	Les Batailles Navales Tragiques des Plus Grands Navires de Guerre de l'Histoire !
fLYUMHy1i84	0	2076	36000	10		103	Comment Mengele et les pires nazis ont fui après 1945
Qucu6X5dcPI	0	1808	35000	730		103	Le Moyen Âge : Temps Obscurs ou Siècles d’Innovations ?
O5Jnuk5W9O8	0	953	34000	330		103	Qui étaient vraiment les arbalétriers génois ?
oA-XFPQqO0A	0	2080	33000	730		103	Les Exécutions Brutales des Gardiennes du Camp de Concentration de Stutthof
iNjPqFpcyP8	0	2200	33000	365		103	La vie TERRIFIANTE des adolescents de la Rome antique
TbT8AF7VN7E	0	2400	30000	365		103	Les archers du Moyen Âge étaient plus dangereux que vous l’imaginez
X3DorZSI24Q	0	1249	29000	150		103	Comment Rome a construit des routes qui existent encore aujourd’hui
rLbpzVYVpKI	0	3307	28000	730		103	Les expériences scientifiques qui ont MAL tourné
ZhUyK4O64u4	0	2282	28000	730		103	Grandir dans l’Allemagne nazie… vous n’auriez pas eu le choix
X_iKb9L9NS8	0	1790	28000	60		103	Pourquoi Raspoutine est devenu l'homme le plus détesté de Russie ?
1BqX89zVDJY	0	1309	28000	365		103	Les Rois et Reines les plus MALODORANTS de l’Histoire !
ejdD7xGBt_U	0	1183	27000	365		103	Ils vivaient ici… pendant des mois (tranchées 14-18)
C6XoWMUegAo	0	274	27000	1825		103	LES PIEDS NOIRS 👣 : d’où vient ce surnom ⁉️
TY-UfsbMaKA	0	4155	26000	240		103	L’enfer des tranchées de 14-18 (vous ne tiendrez pas)
Q-Gywd97vsQ	0	1703	26000	150		103	La fortune cachée des nazis : le plus grand casse de l'Histoire
FGQ_X94X5BE	0	1889	26000	730		103	Treblinka et Sobibor : Atrocités dans les Pires Camps de Concentration Nazis
0F1xT9l0LRs	0	2980	26000	365		103	La cour de Louis XIV : un monde où tout pouvait basculer
mnGX7FAgjAA	0	1459	25000	730		103	Hitler et son Addiction à la Morphine
5eTXH5Re_TQ	0	1112	25000	300		103	La vie TERRIFIANTE des Gueules Cassées de 14-18
4cSWNbTrvsw	0	1672	25000	365		103	Le chaos d’une bataille au Moyen Âge… inimaginable
rtzYbp4lyqo	0	6583	2700000	2555		104	Secrets d'histoire - Voltaire ou la liberté de penser
q5nT4NbaSWg	0	6406	2100000	2555		104	Secrets d'Histoire - Sacré Charlemagne
92CgOVDA9dQ	0	6733	1900000	2555		104	Secrets d'histoire - Marie la Sanglante sur le trône d'Angleterre
JmkfSp2UJTw	0	6271	1700000	2555		104	Secrets d'Histoire - Aliénor d'Aquitaine, une rebelle au Moyen Âge
Pv2-AFeh0B4	0	5999	1600000	1095		104	Secrets d'Histoire - Louis XIV : le Roi est mort, vive le Roi !
oVfY-j8nFjQ	0	5928	1000000	2555		104	Secrets d'histoire - Anne de France ou l'honneur des Bourbon
J5ws1hWyFpI	0	6113	884000	1095		104	Secrets d'Histoire - Elles ont régné sur Versailles
VROXdUtFSqg	0	6221	710000	730		104	Élisabeth II, dans l'intimité du règne - Secrets d'histoire
bUVVh5pQ7co	0	6310	696000	730		104	Marie-Antoinette intime...
KFP9fmdp-Iw	0	5913	634000	1095		104	Secrets d'histoire - La marquise de Sévigné, l'esprit du Grand Siècle
kt4OBkXtvIE	0	1142	622000	1460		104	𝗟𝗘𝗦 𝗔𝗗𝗜𝗘𝗨𝗫 𝗔 𝗟𝗔 𝗥𝗘𝗜𝗡𝗘 🇬🇧 👑
Vu6flnGY4w0	0	6145	550000	730		104	Mazarin : les liaisons dangereuses... Secrets d'histoire
qcaSou1FUAQ	0	3726	547000	730		104	Victor Hugo : la face cachée du grand homme - Secrets d'histoire
BRzG--bwd8A	0	6793	541000	365		104	Thérèse, la petite sainte de Lisieux - Secrets d'histoire
tt5BCVikogU	0	6124	522000	365		104	Agatha Christie, l'étrange reine du crime - Secrets d'histoire
vGthmNkc2ig	0	5886	469000	730		104	De Gaulle, le dernier des géants - Secrets d'Histoire
T-LRyJvPd1A	0	5685	454000	365		104	La Grande Mademoiselle, une rebelle sous Louis XIV - Secrets d'histoire
vRdW6DsCX90	0	6248	429000	365		104	Cléopâtre ou la beauté fatale - Secrets d'histoire
QCTrxvD9pr4	0	8116	425000	365		104	Un homme nommé Jésus - Secrets d'Histoire
LCjzcHifSv8	0	6395	425000	365		104	Jules César ou la gloire de Rome - Secrets d'Histoire
4xRPzpmL3I0	0	4980	406000	90		104	Soliman le magnifique - Secrets d'histoire
67m866KQZYA	0	8520	397000	365		104	Ramsès II, Toutânkhamon, l'Égypte des pharaons - Secrets d'Histoire
QsYOzIgUcSY	0	5872	393000	365		104	François Ier, le roi des rois - Secrets d'Histoire
ZIrq8xPywmo	0	482	380000	365		104	Louis XI, un règne de terreur ! - Secrets d'histoire
wBL-pafJqok	0	5220	359000	180		104	Talleyrand : le diable boiteux - Secrets d'histoire
1af_QpRtyRI	0	6715	353000	365		104	Louis XIV : les passions du roi Soleil - Secrets d'Histoire
wkMKeFU7Ibs	0	6750	341000	365		104	L'irrésistible ascension de Mme de Maintenon - Secrets d'histoire
-lv8Xm9X50g	0	5982	341000	730		104	La Fayette : il était une fois l'Amérique
65BTeeVQqRg	0	6977	339000	365		104	Secrets d'histoire - Molière et ses mystères…
wWdP6WGvq5Y	0	6038	334000	330		104	Elisabeth Ière, la Reine vierge - Secrets d'histoire
KhFnMeItucU	0	582	325000	365		104	Bridgerton : la folle épopée de Charlotte d'Angleterre - Secrets d'histoire à voir sur france.tv
sM9yWNZTL_o	0	5677	316000	730		104	Moi, Charles Quint, maître du monde (intégrale) - Secrets d'histoire
HT7D4XhyO7U	0	6148	315000	365		104	Vauban, le roi et les forteresses - Secrets d'histoire
QuKM0lDuVDY	0	6136	309000	300		104	Louis XVI, l'inconnu de Versailles - Secrets d'histoire
xVlmYSm4yJI	0	6923	301000	365		104	Churchill, le lion au coeur tendre... - Secrets d'histoire
w5MAJtNikS4	0	6542	296000	210		104	Néron : le tyran de Rome - Secrets d'histoire
OnB1gI41prA	0	6695	296000	210		104	Ragnar, le Viking qui a terrorisé Paris - Secrets d'histoire
d0d8XFnzMHM	0	4785	295000	365		104	Catherine II : nuits blanches à Saint-Pétersbourg - Secrets d'Histoire
saT-jvZCDcM	0	7867	286000	365		104	Secrets d'histoire - Léonard de Vinci, le génie sans frontières
jOHdhPk0vVw	0	210	39000	1460		105	Une lutte décisive | Apocalypse : Hitler attaque à l'est | Toute l'Histoire
qCYV4MLktx8	0	218	24000	1460		105	Conquérir l’espace vital | Apocalypse : Hitler attaque à l'est | Toute l'Histoire
DpecMWaWo6E	0	289	21000	2920		105	Past Scriptum - Les 65 ans du couronnement d'Elizabeth II ft Nota Bene - Toute l'Histoire
ng_luXVwbWE	0	199	19000	1460		105	Le piège | Apocalypse : Hitler attaque à l'ouest | Toute l'Histoire
dVE_sjxDJX4	0	484	18000	2190		105	LES ARMES AUX USA - La fusillade de Columbine / La mort de Lennon ⎜Documentaire Toute l'Histoire
RKCZRNhPe70	0	385	17000	2920		105	Past Scriptum - La création de la 5ème République ft Nota Bene - Toute l'Histoire
BA4QMOjsVSY	0	227	17000	3285		105	Eric Naulleau nous parle du mouvement punk - Toute L'Histoire
nganp24Dee0	0	264	16000	3285		105	Jérôme Clément nous parle du Chili - Toute L'Histoire
yQnuScm5zWI	0	2295	14000	3285		105	Ségolène Royal face à Jeanne d'Arc (intégrale) - Toute L'Histoire
m_5f1mh7GDo	0	208	13000	1460		105	Ultimes combats | Apocalypse : Hitler attaque à l'ouest | Toute l'Histoire
XxbgMPo1T5E	0	199	11000	730		105	L'histoire de Missak Manouchian - Toute l'Histoire
_HjS9Wqg_xU	0	210	10000	1825		105	GINETTE KOLINKA : Une mémoire française | Documentaire Toute l'Histoire
PjVKIGphqOo	0	246	9300	2920		105	Nota Bene et Calie nous parlent des Historiques dont nous étions partenaires ! - Toute l'Histoire
3ssJiRbKGGk	0	207	9000	3285		105	Adèle Van Reeth nous parle de la victoire de la France en coupe du monde 1998 - Toute L'Histoire
LfaSDnjbuS0	0	222	8900	3285		105	Pascal Ory nous parle de l’Ayatollah Khomeini - Toute L'Histoire
b11Nyg9OENw	0	250	8800	2920		105	Past Scriptum - Les 100 ans de l'armistice de la Grande Guerre ft Parlons Y-Stoire -Toute l'Histoire
Zo8Z7bCf-Lk	0	336	7600	3285		105	Jean Sevilla nous parle des Khmers Rouges - Toute L'Histoire
5tMR5yz4di4	0	419	7500	2920		105	Past Scriptum - Les 50 ans de mai 68 ft Parlons Y-stoire - Toute l'Histoire
wTigeizJaFM	0	385	7400	2190		105	HISTOIRES DE TANKS | Episode 6 | Websérie - Toute l'Histoire
hYV9tdLue7o	0	373	7400	2190		105	HISTOIRES DE TANKS | Episode 7 | Websérie - Toute l'Histoire
rxG6jJrSFl0	0	1113	2200000	2555		106	Pourquoi Babylone est-elle si mythique ? (avec Maestro) [QdH#20]
7AaejeFJ5-U	0	894	1700000	2555		106	Comment les Ottomans ont-ils pris Constantinople ? [QdH#16]
VXt87tEki54	0	1448	1600000	1095		106	Comment la Corée s’est-elle divisée ? [QdH#51]
CNZgmk8M8q4	0	1765	1200000	2190		106	Comment les États-Unis se sont-ils développés après la Guerre de Sécession ? [QdH#26]
6D_ZCloXMP8	0	1128	1100000	2555		106	Quelles sont les grandes étapes de la première croisade ? [QdH#21]
1ABxRizSfHw	0	755	1100000	3650		106	Pourquoi Rome a détruit Carthage ? [Questions d'Histoire #02]
q-Y5UTiZNb0	0	780	1000000	3650		106	Comment la France a t-elle perdu l'Amérique du Nord ? [Questions d'Histoire #04]
gyqz7LDD-GA	0	1061	1000000	2555		106	Comment la guerre de Crimée modifia-t-elle l‘équilibre européen ? [QdH#22]
L_04ntBq9ug	0	1670	1000000	1095		106	Pourquoi les États-Unis se sont-ils déchirés lors de la guerre de Sécession ? [QdH#52]
lEdYC5tUKm8	0	1062	984000	2555		106	Akhenaton : inventeur du premier monothéisme ? [Portrait d'Histoire #05]
UXielWVovBo	0	1358	923000	365		106	Saddam Hussein vs l'Ayatollah Khomeini : la guerre Iran-Irak
mVtj6zQtBWs	0	1277	917000	1095		106	Pourquoi les civilisations de l’âge du bronze se sont-elles effondrées ? [QdH#48]
1TEQO5s26Lg	0	1503	917000	1095		106	Pourquoi les Khmers rouges ont-ils exterminé leur propre peuple ? [QdH#28]
Mq6jEoPOXT4	0	1137	860000	2555		106	Pourquoi la bataille de Little Bighorn est-elle si controversée ? [QdH#14]
MvSOUfouKZU	0	946	847000	2920		106	Comment le Japon a-t-il été unifié ? [QdH#13]
9s9qEY80PRA	0	818	836000	2920		106	Quelles sont les causes de la Guerre de Cent ans ? [QdH#08]
3_bx8wYXqas	0	1204	821000	2555		106	Comment la République romaine s’est-elle enlisée dans la crise ? [QdH#19]
LEcIpfu-ZxQ	0	1496	814000	1825		106	Comment les travaux forcés se sont-ils imposés en France ? [Histoire universelle#05]
ekc-YJ4NkU4	0	786	813000	2920		106	Comment Alcibiade a-t-il précipité la chute d'Athènes ? [QdH#10]
_HHXKRNwL8U	0	1570	804000	1825		106	Qui a hérité de l'empire d'Alexandre le Grand ? [QdH#29]
zU-1umnO5XA	0	773	797000	2920		106	En quoi la bataille des Champs Catalauniques nous éclaire t-elle sur le déclin de Rome ? [QdH#07]
MVf6vY1VQOI	0	1379	780000	1825		106	Pourquoi le Japon s'est-il modernisé aussi rapidement ? [QdH#31]
VCaGSlBhxXU	0	1558	750000	1460		106	Pourquoi la prohibition a-t-elle échoué ? [QdH#44]
P-FJhRYGKH4	0	1695	747000	1095		106	Comment l’État d’Israël fut-il créé ? [QdH#58]
09DNfwcmf8A	0	1373	745000	2190		106	Quelle fut l’influence des Barberousse en Méditerranée ? [QdH#27]
1E7eMMiNxd0	0	1813	743000	365		106	Qu’est-il arrivé aux 7 merveilles du monde antique ? [QdH#77]
6etYtGtD1rM	0	1321	737000	730		106	Comment les Berbères du Rif ont-ils tenu tête à la France et à l’Espagne ? La guerre du Rif [QdH#68]
D004EOl88zQ	0	1187	716000	1095		106	Pourquoi la conquête romaine de la Germanie a-t-elle échoué ? [QdH#50]
f10fkxiaA8E	0	944	709000	2920		106	Pourquoi l'Empire aztèque s'est-il effondré si rapidement ? [QdH#12]
tzDKX3bbBz8	0	1537	700000	1460		106	Comment les missiles V2 auraient-ils pu changer le cours de l’Histoire ? [QdH#39]
ykFH-KyfOCA	0	835	698000	3285		106	Comment Guillaume de Normandie est-il devenu Guillaume le Conquérant ? [Questions d'Histoire #05]
vzVU3zxUxjA	0	1185	692000	2190		106	Comment Thémistocle a-t-il sauvé Athènes ? [QdH#24]
ergc-3CAshk	0	1753	661000	1095		106	Comment le régime des mollahs s’est-il imposé en Iran ? [QdH#56]
x78e5nrya_4	0	1352	647000	1460		106	Comment le Japon s’est-il imposé face à la Russie ? [QdH#43]
pP4lS9Ri27w	0	1344	638000	1460		106	Comment était organisée la traite atlantique vers les Antilles françaises ? [QdH#46]
Jd35fms3nG0	0	910	628000	2190		106	Comment les tribus mongoles furent-elles unifiées ? [Portrait d'Histoire #06]
hBcUkmm7iLU	0	972	615000	3285		106	Pourquoi la monarchie fut-elle défiée par la Fronde ? [Questions d'Histoire #06]
8nf92BEKGnc	0	1456	595000	2190		106	Comment les tactiques de siège ont-elles évolué ? [Histoire universelle#04]
hXZEEQEHPUM	0	4726	4700000	365		107	11 septembre 2001 : le jour qui a changé l'Histoire
7WVF4DeVnco	0	2511	1700000	365		107	L'histoire des services secrets les plus puissants du monde !
mK5uOPbekhU	0	1694	1500000	300		107	L'histoire bouleversante de Martin Luther King
CgnsA8ekcXo	0	379	1500000	730		107	5 minutes pour comprendre le 11 septembre 2001
qdmZ6hNau7g	0	1202	1300000	1095		107	100 faits incroyables que tu ne connaissais pas sur l'Afrique !
_46SlQWufus	0	2625	1100000	180		107	L'histoire incroyable des services secrets les plus puissants du monde
sfNAYw4dcH0	0	1677	1000000	365		107	L'empire AFRICAIN le plus puissant de l'Histoire
oCEck4ZGaUw	0	1261	958000	730		107	100 faits géographiques incroyables que tu ne connaissais pas !
2sEwTDT9gAI	0	510	864000	730		107	L'Afrique : un continent à la géographie unique au monde 🌍
kpvzVwg_Hh4	0	2946	760000	210		107	L'horrible guerre que tout le monde a oubliée
b333Zig3g7A	0	1916	756000	210		107	L'histoire bouleversante de Frida Kahlo
A6kS1NofLFQ	0	1838	753000	30		107	Pourquoi Hitler n'a pas eu la bombe atomique ?
8XV9tpLTmH0	0	2266	750000	365		107	L'histoire de l'empire criminel le plus puissant du monde
bu3VPhdCTgE	0	1067	693000	365		107	SCHINDLER, le nazi qui sauva 1200 juifs
Pk_Ci41Cb78	0	2674	645000	90		107	L'histoire incroyable du Cartel le plus puissant du monde (Pablo Escobar, Medellín...)
8S1y4VpYIMs	0	3706	624000	30		107	L'histoire du plus grand désastre sanitaire du monde moderne
MYc2pbpBX30	0	3736	613000	365		107	L’histoire de l’homosexualité (c’est fou vraiment)
MucHyQxsDdA	0	885	599000	730		107	1 fun fact sur chaque pays du monde ! 🌍 Partie 1
80UijC_0BJE	0	1652	584000	60		107	Le petit pays africain où le roi décide de tout
kMmDa3GKJow	0	317	535000	365		107	Comprendre la GUERRE FROIDE en 5 minutes
GRFZPP6R30Y	0	2943	524000	365		107	L'histoire incroyable de l'Afghanistan
i2UVVM_nH9c	0	769	515000	365		107	50 faits étonnants sur la Science 🧪
Erg0Ddl3nzc	0	1627	480000	365		107	GERMANIA : la capitale rêvée d'Hitler
cjxnPbZrG50	0	5386	473000	240		107	L'histoire tragique du Titanic
K21rEmcy5pI	0	1690	464000	730		107	100 faits incroyables que tu ne connaissais pas sur les États-Unis 🌎
VM90PABJ2wQ	0	1364	462000	730		107	L'HISTOIRE DE FRANCE EN 100 DATES IMPORTANTES !
Eq_GhUHvyoc	0	1540	437000	730		107	100 faits sur l'ASTRONOMIE que l'école a oublié de t'apprendre !
UzD5gNv9ZvQ	0	2211	416000	180		107	L'histoire incroyable du Général de Gaulle
DHYGvwsLAOE	0	850	416000	730		107	50 faits incroyables que tu ne connaissais pas sur le corps humain 🫀
iBm77SQivrM	0	1628	403000	365		107	Les orques, prédateurs ultimes des océans
-_sIOI1YtyM	0	1005	394000	365		107	15 faits géographiques incroyables sur les Etats-Unis !
gdInJ2K_44Y	0	1057	392000	730		107	50 faits incroyables que tu ne connaissais pas sur la Première Guerre Mondiale !
ZqZh1dBGdp0	0	308	383000	730		107	L'histoire du Ku Klux Klan en 5 minutes
npMR1WLY_Nk	0	1454	377000	1095		107	100 faits incroyables que tu ne connaissais pas sur l'Asie ! 🌏
ZyjPQ2Ut_sk	0	420	368000	730		107	L'histoire de ces trois ados qui draguaient des n*zis avant de les tuer
vPJZXA85gpM	0	1580	361000	730		107	100 faits incroyables que tu ne connaissais pas sur l'Europe !
_Ah-ybYS1B8	0	750	339000	730		107	Condamné à mort parce qu’il était noir
e54yi6YxWfM	0	1084	805000	730		66	Il y a un problème avec l'Histoire et on va faire le point.
WHRBi7XOJz8	0	1741	553000	730		66	On a découvert des Cités Amazoniennes antiques !
4T9gaVXhMUY	0	1160	553000	730		66	Les femmes du Moyen Âge sont loin des clichés connus !
vJ6kGV6x0eY	0	950	386000	1095		66	Un trésor nazi découvert aux Pays-Bas ?
Gj_hsm1Fp6I	0	1769	367000	730		66	Des villes antiques dans le Pacifique plus anciennes qu'on ne le pensait...
Ie5Q6LwLQok	0	626	359000	1095		66	Persépolis, la capitale monumentale de l'Empire perse
zyA1BbE1Uw8	0	7228	341000	1825		66	La révolution française de 1789 : Entretien avec l'historien Jean-Clément Martin
dzarpnLffHY	0	1059	337000	1095		66	Les secrets du béton romain enfin révélés ?
zcFWf4m66UQ	0	253	334000	730		66	Ma réponse à Rachida Dati sur le rôle des archéologues
wdbwDP7rNGw	0	6845	310000	1825		66	Traverser l'Atlantique au 19eme siècle - Entretien avec Histony
m5UNiw-GuGE	0	434	308000	1095		66	La Chine est-elle une colonie égyptienne ?
v92oQ3WmLDI	0	1378	305000	1095		66	Les femmes chassaient elles à la Préhistoire ?
Fvsp0j4XAJU	0	7107	298000	1460		66	Qui étaient vraiment les révolutionnaires ? - Entretien avec Olivier Coquard
oufXfQ0crNE	0	6292	291000	1095		66	Que mangeait-on au Moyen Âge ? - Entretien avec Fabian Müllers
kdto3qDXZDQ	0	8124	280000	1460		66	Visite du Titanic avec commentaire par Histony
5FXBOrEVPPQ	0	1114	272000	730		66	L'histoire étonnante du vin
QwLZ_i1qK8A	0	517	243000	1460		66	La bataille des nombres au Moyen Âge - Le jeu de la Rithmomachie
mdH-y2PAGOU	0	6979	242000	1460		66	Le Premier Empire et Napoléon - Entretien avec Aurélien Lignereux
qAp_EaLZhWQ	0	6678	240000	1460		66	Tout savoir sur le Titanic - Partie 1 - Avec Histony
0427JYr5rPI	0	1020	226000	1095		66	Pourquoi l'Empire Hittite a-t-il disparu ?
Kv5_bK89tzw	0	482	52000	2190		108	Histoire - Le New Deal
q3wiL8a7Z1U	0	296	48000	1825		108	Histoire - L'invention de l'imprimerie par Gutenberg
JJshVLFWrcY	0	388	47000	2190		108	Histoire - Le coup de Prague
2vVIB9bJsT4	0	246	45000	2190		108	Histoire - La Mésopotamie ou le berceau de la civilisation
9E2tye-1Y_M	0	220	33000	2190		108	Histoire - La nuit de cristal
eN8Vbn5DK2M	0	225	22000	2190		108	Histoire - La Grande Terreur en URSS
bjAOY41jTVI	0	290	22000	2190		108	Histoire - Les causes du Krach de 1929
0sbuSo_d9E4	0	217	20000	2190		108	Histoire - Les interventions étrangères dans la guerre civile espagnole
I7DDXtz5Oy0	0	259	19000	2190		108	Histoire - Histoire de la métallurgie
zKPyHLQslMc	0	304	18000	2190		108	Histoire - La période glaciaire
ehyzzjtQdNc	0	170	18000	2190		108	Histoire - Le procès de Nuremberg
WVDW7ewFD84	0	310	17000	2190		108	Histoire - La bataille de Marathon
i_y4bnz0S58	0	569	15000	365		108	Histoire - La Révolution française (1789-1799)
sv_VOPYez7w	0	188	12000	1825		108	Histoire - Qin Shi Huang le premier empereur Chinois
LQ5YTbvg0Ng	0	178	11000	1825		108	Histoire - La bataille de Salamine
h-MYmo1dkFo	0	257	9800	1825		108	Histoire - La naissance de l'agriculture
77fYAVBAshs	0	210	9400	1825		108	Histoire - L'invention et l'évolution de la roue
IZ9bL-6qG-w	0	243	9000	2190		108	Histoire - La maîtrise du feu
h94Lkgdw2mQ	0	899	8200	730		108	Histoire - La Révolution française et l’Empire
SDeB2ENV6dc	0	241	269000	1460		109	Ça fait 1000 ans que personne n'est entré dans ce tunnel ! Fabuleuse découverte en Italie
CPXy0_0eDYA	0	2659	143000	120		109	Animal Fight Club | Batailles de pouvoir | Episode complet
DA4-adiSP6o	0	614	132000	90		109	Images rares des premières heures d'une abeille dans sa colonie
jgbYrK-3vlU	0	2711	111000	90		109	Les femmes préhistoriques | Programme complet
_SCz7toA_vk	0	269	87000	1460		109	Le terrible crash du vol USAir 1016 | AIR CRASH
tNkWUTVA0Qw	0	243	74000	150		109	Duel de prédateurs : un serpent roi de Californie affronte un crotale diamantin de l'Ouest
cmjD7Gct3RQ	0	2435	69000	240		109	Titanic : 25 ans après, avec James Cameron | Programme Complet
2u_JgNo1jtc	0	2656	49000	180		109	Femmes Viking, Reines de Guerre | Programme complet
YTz-CzpLQNg	0	231	43000	90		109	Découverte d'un cimetière de gladiateurs à Éphèse, une cité romaine antique
CVN_1UmLIyA	0	271	30000	365		109	Première plongée depuis 15 ans autour du Titanic
iGtdugEWmVo	0	242	27000	90		109	La naissance d'une nouvelle reine et d'un faux bourdon, seules abeilles à pouvoir se reproduire
wN2mB1blnSU	0	170	24000	1460		109	26 décembre 2004, le tsunami le plus meurtrier de l'histoire
_cGdsylREtM	0	269	23000	1095		109	Turbulences pendant le vol Air Astana 1388 | AIR CRASH
YRD7ZnwZgJw	0	243	22000	270		109	Un squelette au large sourire datant du 17e siècle a été mis au jour en Pologne
oqQFraCYMHA	0	252	21000	1460		109	Exploration de la somptueuse villa engloutie de l'empereur Néron
ncyRaNhYEtg	0	227	21000	30		109	Les découvertes des archéologues pourraient réécrire l'histoire du Delta du Nil
X4eq5IaXjaM	0	666	631000	1095		110	L'histoire de Baudouin IV de Jérusalem, le roi lépreux 👑
8BNRzpEBwow	0	601	52000	1095		110	L'histoire des GITANS (Tsiganes, Roms, Manouches...) 💃🏻
H-G4hmG9Ox8	0	468	42000	210		110	La Mort ABSURDE du Président Félix Faure (Il est décédé en b*isant !) 🍆
bbHe5dDzDBI	0	794	38000	1460		110	La FORMIDABLE histoire du Canal de Suez 💧
1Bxa9cRLVbg	0	339	38000	2190		110	La Gastronomie Française au Moyen Âge 🦢
AlXiMktMLRI	0	258	25000	2190		110	Triboulet : Le Bouffon du Roi François 1er 🤹🏻
fRnY7ygbvAY	0	241	23000	1825		110	Niccolò Paganini : Le plus grand Violoniste de tous les temps 🎻
P2UYhGTTdjI	0	827	19000	730		110	L'Histoire de Maria Callas : Gloire et Chute d'une Diva 🎵
EaSxGd9HsfE	0	1665	18000	1460		110	Le Temple du Peuple : La SECTE la plus meurtrière de l'Histoire ☠️
2UyIl5gaT-o	0	535	18000	1825		110	Les (sales) habitudes du Far West : les Cow-Boys étaient de sacrés dégueulasses ! 🤠
t98HadxidHw	0	411	17000	1095		110	La vie exemplaire de Saint François d'Assise, l'homme qui voulait devenir pauvre 😇
69DuIEWeCBY	0	291	17000	2555		110	La vie EXTRAORDINAIRE de Louis Cyr, l'homme le plus FORT du Monde ! 💪🏻
uFy3lBfL_uc	0	533	15000	90		110	Les Conditions de vie des Soldats de Napoléon ⚔️
HyWqxB2pa38	0	295	15000	2190		110	La Bataille de Teutobourg : La victoire des Barbares contre l'Empire Romain 🌲
grue5BzOTKw	0	370	14000	1825		110	Le Mayflower : L'incroyable voyage des Pères Pèlerins vers l'Amérique ⛵️
NHkLagTXXEE	0	389	13000	2190		110	La famille Sanson : Bourreaux de Père en Fils 🪓
Yoi9bfdMeO4	0	593	12000	1460		110	Robert Johnson : Le Guitariste qui a pactisé avec le DIABLE 😈
uGsX1TTf-aA	0	741	11000	1460		110	10 Œuvres de Raphaël 🎨
n899IQGpO7E	0	278	11000	2190		110	Le vol de la Joconde : Sur les traces du chef-d'œuvre disparu 🎨
SkM92wb_AH4	0	701	11000	1460		110	Fernand de Magellan : Le premier TOUR DU MONDE de l'Histoire ! 🗺
Fdf6P5KZnwg	0	1111	11000	1460		110	10 Œuvres de Léonard de Vinci 🎨
4lExN6dIa0Y	0	247	11000	2190		110	Mes Lectures : Le Baron perché d'Italo Calvino 🌳
3ZXtl8IFEH0	0	756	11000	1095		110	Gilles de Rais, le premier SERIAL-KILLER de l'Histoire 🩸
3TeqQWh0J1s	0	318	11000	2555		110	Le Sac de Rome : Comment les Gaulois ont mis Rome à genoux 🏛
warnsemBUeg	0	1623	10000	30		110	L'Histoire Vraie Derrière le Film Les Affranchis 🎬
mMUL2lhr-qA	0	394	10000	2555		110	Les crimes d'Élisabeth Báthory, la Comtesse Sanglante 🩸
de0H3_iZoK8	0	877	10000	730		110	Toto Riina : Le TERRIBLE Parrain de la Mafia Cosa Nostra 🩸
cMZ6cFj79rQ	0	561	10000	1095		110	La VÉRITABLE histoire de Pocahontas (On est loin de Disney !) 🍃
Z3-kuXvXdbQ	0	1034	10000	365		110	La VÉRITABLE histoire de Blanche-Neige (Ce que Disney vous a caché !) 🍎
TWvIHmaYl7k	0	801	10000	1460		110	Aleister Crowley : L'homme le plus MALSAIN du Monde 😈
EYo1SnN6K84	0	370	10000	2190		110	L'affaire Damiens : Le SUPPLICE du Régicide ⚜️
dkGs8dgH56Q	0	1097	9700	1095		110	10 Œuvres de Sandro Botticelli 🎨
M99uzSo15T0	0	420	9600	1825		110	L'histoire d'Alexander Selkirk, l'homme qui a inspiré Robinson Crusoé 🏝
A69oIpbJcKM	0	954	9600	730		110	La Loi de 1905 : La SÉPARATION de l'Église et de l'État ✝️
7xkMJDhntyc	0	1372	9500	1460		110	Hannibal : Le PIRE ennemi de Rome ⚔️
6P_N79xHh4E	0	886	9400	1460		110	La TRAGIQUE Histoire de la famille Von Erich 😢
zfr0aeryqfc	0	1074	8500	1460		110	Le maxi-procès de Palerme : Le grand procès de la MAFIA Cosa Nostra ⚖️
VO94G39YDIM	0	386	8300	1095		110	Knock de Jules Romains (ce médecin est un génie !) 🩺
WVko0L0bV4k	0	545	8000	365		110	24 Heures dans la vie de Louis XIV 👑
4u6EH7lhmew	0	1299	8000	365		110	10 Œuvres de Caravage 🎨
sc1Qo_pHj5g	0	361	7800	2190		110	Mes Lectures : La Ferme des animaux de George Orwell 🐷
vLGOfQyX63Q	0	302	7700	365		110	Les Protocoles des Sages de Sion : Le Plus Grand Complot Antisémite ✡️
94n39duS1v0	0	471	948000	1825		111	Napoléon I Quelle Histoire - TV5 Monde
kiht1B9EF_E	0	493	846000	1825		111	Cléopâtre I Quelle Histoire - TV5 Monde
vxD_G8_WMVE	0	338	840000	2555		111	La préhistoire I Quelle Histoire - TV5 Monde
JqNXR73Du48	0	261	713000	2555		111	Louis XIV I Quelle Histoire - TV5 Monde
kDX6B1HCY70	0	424	596000	1825		111	Molière I Quelle Histoire - TV5 Monde
7rkYDj9H6ZA	0	486	584000	2555		111	Frida Kahlo I Quelle Histoire - TV5 Monde
iLi7dFIzsrI	0	459	563000	2555		111	Léonard de Vinci I Quelle Histoire - TV5 Monde
BPok95_UBvs	0	431	481000	2190		111	Jean de La Fontaine I Quelle Histoire - TV5 Monde
wlCRAwQ6vXc	0	327	463000	1825		111	Jules César I Quelle Histoire - TV5 Monde
mfroa-BzP3I	0	385	429000	2555		111	Rosa Parks I Quelle Histoire - TV5 Monde
3qjW2HJ0dVU	0	393	428000	2555		111	Martin Luther King I Quelle Histoire - TV5 Monde
cj5fhsPmQKA	0	395	424000	2190		111	Victor Hugo I Quelle Histoire - TV5 Monde
i143lqjMr6Y	0	415	397000	2555		111	Les Romains I Quelle Histoire - TV5 Monde
6dAngWlrIEI	0	413	392000	2555		111	Les Égyptiens I Quelle Histoire - TV5 Monde
_utDEDqWltw	0	384	378000	2555		111	Marie-Antoinette I Quelle Histoire - TV5 Monde
bXs3gAiJE7E	0	388	370000	2555		111	Marie Curie I Quelle Histoire - TV5 Monde
cVsQB4wpRBc	0	422	369000	2555		111	Les Grecs I Quelle Histoire - TV5 Monde
zLgn2dHzQtk	0	440	362000	1825		111	Anne Frank I Quelle Histoire - TV5 Monde
YmKh37e5brc	0	423	322000	2190		111	Voltaire I Quelle Histoire - TV5 Monde
Df5MLgLrL1w	0	339	319000	2555		111	Henri IV I Quelle Histoire - TV5 Monde
F25a9UOo4MQ	0	364	309000	2555		111	Nelson Mandela I Quelle Histoire - TV5 Monde
RYhsYYaIdyU	0	336	308000	2555		111	Vincent Van Gogh I Quelle Histoire - TV5 Monde
cT1J2jR_OuU	0	378	300000	2555		111	Olympe de Gouges I Quelle Histoire - TV5 Monde
uNmiOx3Mefg	0	334	296000	2555		111	Pablo Picasso I Quelle Histoire - TV5 Monde
iJwnr4pSZ3g	0	399	296000	2555		111	Les Gaulois I Quelle Histoire - TV5 Monde
HeOCfYsenEo	0	430	288000	1825		111	Simone Veil I Quelle Histoire - TV5 Monde
YM38KtathLI	0	395	262000	2190		111	George Sand I Quelle Histoire - TV5 Monde
O0a5U7R4WrU	0	403	261000	2555		111	Les dinosaures I Quelle Histoire - TV5 Monde
Dylvl2TSEwo	0	185	252000	300		111	Louis XIV, le Roi-Soleil à Versailles - CM1 (Thème : Le temps des rois)
Qw5vKINE7WE	0	394	241000	2555		111	Albert Einstein I Quelle Histoire - TV5 Monde
Q34dtcO9v5M	0	451	230000	2555		111	Gandhi I Quelle Histoire - TV5 Monde
Bt0d7hrk6r0	0	921	49000	1825		112	Toute la CHRONOLOGIE de l'Égypte antique !
avOFz3aeFAE	0	833	48000	1095		112	Comprendre la RELIGION des anciens égyptiens
zgrwEZ0hiXI	0	565	42000	1825		112	Comprendre les SYMBOLES de l’Égypte ancienne
MMMkL1GOh2A	0	741	21000	1825		112	Qui es-tu ? L’architecte IMHOTEP | #3 (Civilisation égyptienne)
xztJX1G8gKQ	0	1131	15000	1095		112	Le voyage vers l'AU-DELÀ des anciens Égyptiens | avec @Pierre Le Vadrouilleur
f8ubn1SHDk0	0	538	14000	1825		112	La MOMIFICATION et la religion égyptienne
Ar8EpYBOylY	0	730	14000	1825		112	Qui es-tu ? Le roi NARMER | #5 (Civilisation égyptienne)
E3xv9S1EZsY	0	928	12000	1825		112	Que mangeaient les Égyptiens dans l’Antiquité ?
AnEBYhmKGPw	0	614	9000	1460		112	Dynastie I - NARMER, LE PREMIER PHARAON ? | Chronologie de l'Égypte antique
QIge9A4UViE	0	666	8600	1460		112	Dynastie 0 - VERS LA PREMIÈRE UNIFICATION DE L’ÉGYPTE | Chronologie de l'Égypte antique
5TodsfZhCAQ	0	609	7800	1825		112	Qui es-tu ? Le pharaon SÉTHI Ier | #4 (Civilisation égyptienne)
P-TkQ8dJvcE	0	1293	7600	730		112	RAMSÈS III, le dernier grand pharaon d’Égypte
tQq-NWbf7tQ	0	721	6500	1460		112	L’AGRICULTURE, le fondement de la civilisation égyptienne ?
6ztTxss2Lys	0	733	6300	365		112	Comprendre les SYMBOLES de l'Égypte ancienne 2
zJ3zaNjAkDE	0	5448	36000000	1460		113	Hitler et les apôtres du mal
pUVKkhSgD5o	0	6411	22000000	1460		113	Le sacre de l'homme - Homo sapiens invente les civilisations
rVUD43as79c	0	4990	16000000	1460		113	Staline, le tyran rouge
4eYzmO1udt4	0	3360	7200000	1460		113	Staline vs Truman : Aux origines de la Guerre Froide
TYqWvgtsyuo	0	1538	6500000	2920		113	Colombie : le roi des émeraudes
FMds9JelUqw	0	5455	5900000	730		113	Le chien est le premier ami de l'homme : l'histoire inédite des chiens
K37bIOt31ow	0	4244	5700000	730		113	Hitler, la folie d'un homme (Seconde Guerre mondiale)
SFxtJNIm08g	0	6734	4200000	1460		113	De Gaulle : histoire d'un géant
zAl605xIjjE	0	2931	4099999	2920		113	La guerre des 6 jours : La victoire de la stratégie | Israël - Palestine
J1UktrMTnV0	0	3151	3800000	730		113	30 ATTENTATS POUR LE TUER ! 💣 Les tentatives d'assassinat d'Adolf Hitler
Md3xw7O-QbU	0	3081	3600000	730		113	La vérité sur les Templiers
Lrpw-nh_Amc	0	4964	3600000	60		113	Hitler : les 12 années qui ont changé l'histoire du Monde
H2Ka8G9SLeg	0	3581	3300000	365		113	Égypte, ils ont tué le président Anouar el-Sadate
CD90QpO4lF4	0	5883	3100000	1095		113	De l'Allemagne nazie à Israël, une tragédie sans fin
TwnBx0sgT4M	0	3076	3000000	730		113	Karakoum, la civilisation des oasis
he56dXW9O44	0	1520	2500000	60		113	Le Roi des Emeraudes : l'homme qui contrôlait 35 % du marché mondial
O4g0lQciIhU	0	5627	2300000	730		113	Août 1944, Ils ont libéré Paris (Seconde Guerre mondiale)
1csTf2kH-VI	0	5555	2300000	1095		113	L'évasion de Louis XVI
WOaiAhS1J90	0	6560	2000000	365		113	De 1940, à 1944 : L'occupation allemande
q37jHaIbCVg	0	3002	1800000	1825		113	Clovis, premier roi des francs (481-511)
OxTPPWGK1rQ	0	3899	1800000	365		113	Été 1944 : l’ultime convoi vers Dachau
LixcvHS9oSY	0	2901	1800000	1460		113	Hitler pensait écraser l’URSS en trois mois
0RWIggoQ26o	0	3119	1800000	730		113	Guerre 1914-1918 : l'enfer des "Poilus"
P-gItBSAl1M	0	2700	1700000	365		113	Avril 1945 : La FIN des Nazis NON CENSURÉ
y-I7fZAM-w4	0	4232	1600000	3285		113	La Vraie Histoire d'Amy Winehouse
ffyavboFfQM	0	3136	1600000	365		113	Barbès | Histoire d'un Quartier d'Immigrés
fG5z6K9SK-0	0	3696	1600000	730		113	Guerre du Vietnam, les Traces Cachées
UtzRxygI5jM	0	3008	1600000	3285		113	La guerre d'Algérie : le coup d'état des généraux - 4
OXypfOK4KRg	0	353	1200000	1095		113	Le débarquement chaotique de la plage d'Omaha
825BLqk5Izo	0	3311	1200000	3285		113	La guerre d'Algérie : Les chemins de la rébellion - 1
V-fDClqJoLk	0	3143	1100000	90		113	PARIS OCCUPÉ : L'INFILTRATION NAZIE
ySG2DPDIszA	0	3104	1000000	730		113	Iran islamique : l'histoire d'une ascension
k51c-9Fjbvs	0	4985	1000000	730		113	Guerre 39-45 : Les raisins de la guerre
UZLksxIJHhw	0	3015	1000000	1825		113	Napoleon 1er, empereur des Français
3rdcrET6NMQ	0	5448	1000000	120		113	Les dirigeants nazis qui ont façonné le Troisième Reich
yESOgtVzt-w	0	3153	989000	90		113	1940 : Comment la France s'est effondrée en quelques semaines
Uvj1eLfBWEU	0	3094	982000	365		113	Che Guevara : le dernier jour d'un révolutionnaire
x2jRDK5FAY4	0	3119	972000	730		113	Iran : la découverte qui pourrait réécrire l’Histoire des civilisations
25tIjbb6wrs	0	3131	969000	730		113	Adolf Hitler, le parcours d'un dictateur
g6A_o5adHQE	0	3173	941000	30		113	Cameroun : la guerre de la Viande de Brousse
hvUuM-sfLEY	0	3981	929000	1460		113	1er novembre 1954, la Toussaint rouge - les débuts de la guerre d'Algérie
Dgd_IUq7wAI	0	2940	864000	730		113	Opération Foxley, l'assassinat d'Hitler
VwMXf1_fY1U	0	523	863000	1095		113	La bataille de Normandie fait éclater les chiffres
AEdAnxBgN_Y	0	3508	805000	1460		113	1945, de Yalta à Potsdam, ou le partage de l'Europe
N6PvTjYyxp0	0	3062	800000	1825		113	Louis XI, l'araignée (1461 à 1483)
Q28yFuQN01k	0	229	792000	1095		113	Les lourdes pertes des alliés après le débarquement
i_vBmGvKU88	0	3001	788000	1825		113	Dagobert 1er, Roi de France (632 - 639) | Documentaire
ZdFXEWyKVN8	0	6396	785000	365		113	Klaus Barbie : sur les traces d'un criminel nazi
7DqCQ0tby6k	0	3117	746000	730		113	Adolf Hitler, la naissance d'un bourreau
FYsu9hNb9Io	0	1047	739000	2555		113	L'empire Dessange en crise : La guerre entre père et fils
Pi080DzYzH8	0	3058	725000	1825		113	Napoléon III (1851-1870)
eBnvzrEJULg	0	3340	714000	730		113	À la recherche du pharaon perdu
Dtuxe01MrTE	0	3160	623000	300		113	COMMENT ILS ONT BÂTI L’IMPOSSIBLE ! 🗼 Tour Eiffel : l’exploit d’ingénierie de 1889
uknL-hY3CkY	0	2825	616000	1825		113	Louis XVI, la période pré-révolutionnaire (1754-1789)
SdCjT0CZo94	0	5196	616000	1825		113	Les Mystères de Jérusalem : Découverte de l'histoire d'Israël | #ArchéologieBiblique
hdmVrPITHxQ	0	3239	609000	2190		113	La Grande Histoire des châteaux forts
mv5XqRjYNBk	0	3007	606000	1825		113	Hugues Capet, fondateur de la dynastie capétienne
-dkWFPeeAz0	0	5228	601000	365		113	Jésus de Nazareth : Ce que l'Histoire nous cache !
MrFdHqClQLQ	0	3123	594000	365		113	Far West : la véritable histoire de la Ruée vers l'or
RMyoNfRSyuU	0	3307	591000	21		113	Jésus : ce que révèlent les dernières fouilles archéologiques
kb_fhLt7kls	1	2659	3300000	2190		6	SPINOZA - Le libre arbitre n'est-il qu'une illusion ?
Y29UYT9qzsg	1	2432	2000000	2190		6	LE STOÏCISME - Trouver la paix intérieure
BJIM41TnDHI	1	2473	2000000	1825		6	SARTRE - Le regard des autres
crt1WS-SAC8	1	2623	1800000	2190		6	SPINOZA - Dieu n'attend rien de nous
HVQRjluNjLE	1	2233	1800000	2190		6	SCHOPENHAUER - L'art d'avoir toujours raison (Analyse de cinq stratagèmes)
UvkhFpb7M7Y	1	1768	1600000	2190		6	EDWARD BERNAYS - Comment manipuler l'opinion
9tt12zMrx3M	1	1492	1600000	2190		6	MACHIAVEL - L'art de gouverner
QJFdcQYBkDY	1	2633	1300000	2190		6	SOCRATE - La maïeutique
l--VNy2IpPI	1	3020	1100000	1460		6	ECKHART TOLLE - Le pouvoir du moment présent
CYbrdHqnWfo	1	2627	1000000	1460		6	RENÉ GUÉNON - La crise du monde moderne
5V5cBHKWaXk	1	3084	1000000	1460		6	PLATON - La corruption
6t-l8VGGf2w	1	1754	984000	1825		6	LA PHILOSOPHIE DES ANCIENS ÉGYPTIENS
CNr84ZlVfVY	1	1952	918000	2190		6	PASCAL - Le cœur a ses raisons que la raison ignore
ztLfA9RBq5s	1	2959	883000	2190		6	HEGEL - La dialectique
3pujnGvXZ-A	1	2344	861000	1825		6	SPINOZA - Le déterminisme
5BCjCYimqlc	1	2774	835000	1825		6	SARTRE - L'amour
X_K4vRpp5fo	1	1785	821000	2190		6	SCHOPENHAUER - L'origine de notre souffrance
rEAxxsX_um0	1	1931	806000	2190		6	MARX - L'aliénation
vpzwD2cqqII	1	3764	797000	1095		6	CAMUS - L'étranger
JLyf30q1mHk	1	2964	730000	1460		6	QU'EST-CE QUE LE WOKISME ?
isCVgDObx4c	1	1755	709000	2190		6	HOBBES - L'homme est un loup pour l'homme
FpXdTgerxiI	1	1778	683000	2190		6	ROUSSEAU - L'homme est bon par nature
LxSCq1F7pSk	1	2859	656000	1460		6	PROTAGORAS - Le relativisme
C3H9njeXftY	1	3065	648000	1460		6	LE HASARD EXISTE-T-IL ?
2qecLXMw1nU	1	861	648000	1825		6	LES 10 MEILLEURES CITATIONS DU STOÏCISME
ZJKr-vJt3NE	1	1509	627000	2190		6	LEIBNIZ - Le mal n'existe pas
Pg0qv0kIaKo	1	2150	627000	1825		6	SIMONE WEIL - Pourquoi il faut supprimer les partis politiques
-5rMu0-46Tg	1	1495	624000	2190		6	PLATON - La vérité n'est pas de ce monde
SWgNY2E40y4	1	1808	601000	2190		6	BERGSON - Le temps
3yGf52XWPL4	1	2376	600000	1825		6	HEGEL - Le désir de reconnaissance
3h_6zy58acE	1	2760	588000	1460		6	SOCRATE - Son procès et sa condamnation à mort
OjKY5Okx9wQ	1	1579	544000	2190		6	DESCARTES - Je pense donc je suis
OIvtWvDkkVk	1	2167	544000	1825		6	ADAM SMITH - La main invisible
uYd0Xi3ACQ8	1	1407	530000	2190		6	FREUD - L'origine de la religion
bxuWO71hrkE	1	2456	526000	1460		6	ORWELL - La novlangue
UBojQFk0Rkw	1	2927	515000	1825		6	[ENTRETIEN] ANDRÉ COMTE-SPONVILLE - Penser mieux pour vivre mieux
DRlqv6FlbfY	1	2600	512000	1095		6	LA PHILOSOPHIE DE GAME OF THRONES (Analyse de 7 personnages)
WeVVtxlg_oE	1	1322	493000	2190		6	NIETZSCHE - L'exaltation de la vie
RyvA5feyjt4	1	2733	488000	1825		6	HARARI - Comment Sapiens est devenu le maître du monde
1-rbcEwDAck	1	1549	485000	2190		6	PASCAL - Le divertissement
Uwrh3vIK9vY	1	2508	473000	1460		6	JACQUES ELLUL - Être sincère avec soi-même
qAfpNKtvy90	1	2452	470000	1095		6	BAKOUNINE - Pourquoi Dieu empêche la révolution
vjqVQczCnco	1	2558	465000	2190		6	ADAM ET ÈVE - Quelle faute ont-ils commise ?
k_wfQQPFcJM	1	4860	459000	1095		6	QU'EST-CE QUE LA ZÉTÉTIQUE ?
6wjWS-91KeA	1	1836	456000	2190		6	L'EXPÉRIENCE DE MILGRAM - La soumission à l'autorité
oMBlJwR2YcY	1	2592	455000	1095		6	MARX - La lutte des classes
aFbRdhRIPWs	1	2660	454000	1095		6	SUN TZU - L'art de la guerre
Uy_ApDmnR-8	1	2731	454000	1825		6	DURKHEIM - L'invention de la sociologie
3IWYmQ81wyk	1	2412	433000	1460		6	LA PHILOSOPHIE DES LUMIÈRES
7hx8bcACwaI	1	747	432000	1825		6	LA PHILOSOPHIE DE VEGETA
RY4iJFWLUe8	1	3279	417000	730		6	LES 4 ACCORDS TOLTÈQUES - Apprendre à accepter
gKkFQxnm3cM	1	1375	408000	730		6	LA PHILOSOPHIE DE MICHAEL CORLEONE
qN4m4bbZIGU	1	2837	401000	1095		6	ÉPICTÈTE - Le Manuel (Livre audio)
gjCpUd48qDo	1	627	391000	2920		6	APPRENDS LES FIGURES DE STYLE AVEC BOOBA
_Haf2S5Dbm8	1	2408	387000	1825		6	SPINOZA - Le conatus
H--ZdMR40Co	1	3619	378000	2190		6	[ENTRETIEN] JEAN-PIERRE PETIT - Science, cosmologie et modèle Janus
CLIoxw6TXuk	1	1753	364000	2190		6	HUME - Tout n'est que croyance
mOvMYYsJpKE	1	3213	356000	365		6	LES PSYCHÉDÉLIQUES - La chimie de la pleine conscience ?
OUM2UKRQLEU	1	1978	355000	1825		6	PROMÉTHÉE - Le don de la connaissance
xN0ysLkGiP8	1	1136	353000	2190		6	SARTRE - Nous sommes condamnés à être libres
EKfQ2XunoYk	1	1876	351000	1825		6	WILLIAM JAMES - Le pragmatisme
J3AW5eQEs68	1	2303	350000	1825		6	SIMONE DE BEAUVOIR - Le féminisme existentialiste
u3e2HwZyf2I	1	3015	334000	1095		6	CALLICLÈS - La loi du plus fort
LQ6UeaV-VTs	1	2168	332000	1095		6	BOURDIEU - La reproduction sociale
PS25rur5438	1	2760	325000	730		6	KARL POPPER - Le paradoxe de la tolérance
iKl9bk8BQqY	1	2747	324000	1095		6	CLOUSCARD - L'idéologie du désir
PjCUoMbbS5g	1	3043	321000	1825		6	MICHÉA - Le libéralisme
BjL5GWZN5eA	1	2454	321000	1460		6	SARTRE - La mauvaise foi
2c6jMZr6-Jc	1	4210	321000	730		6	BENTHAM - Sommes-nous tous égoïstes ?
AZBDMN5wZ-8	1	1048	646000	3285		5	Jusqu'où serez-vous utilitariste ? (Ft. Science4All)
R2fjRbc9Sa0	1	2243	525000	1095		5	De quoi ChatGPT est-il VRAIMENT capable ? | Ft. Science4All
4Hds4WFCcRY	1	1308	516000	2555		5	Le pire scientifique de l'histoire ? Ft. DirtyBiology
fFyveQxiyEE	1	2659	484000	365		5	Le plus sulfureux des philosophes | Epicure
e5kDHL-nnh4	1	3350	435000	365		5	Luc Julia au Sénat : autopsie d'un grand N'IMPORTE QUOI
EvUZ5eToi10	1	920	429000	3650		5	LA NOVLANGUE dans 1984 d'Orwell
RA84xvOiP5A	1	2463	405000	1460		5	Le plus terrifiant dans 1984... est une idée philosophique. | 2+2=5
8SOGL5abq1Y	1	514	400000	3285		5	LE PARADOXE DU CONDAMNÉ À MORT - Pour "e-penser" une seconde fois - Argument frappant #4
AtTTn7KMIys	1	899	387000	3650		5	SOMMES-NOUS DES SIMULATIONS ? L'argument de la simulation de Nick Bostrom - Argument frappant #1
dDhTMIao-fM	1	2622	383000	1095		5	GPT-4 est-il incontrôlable ?
pwvJdaJRZ5Q	1	596	336000	3285		5	BAC PHILO | 5 conseils pour ne pas rater sa DISSERTATION
7KmAKVaO-Xc	1	827	329000	3285		5	À CHACUN SA MORALE ? | Relativisme vs. réalisme | Grain de philo #12
ih9TRJQbLeg	1	1791	327000	1460		5	Diogène dit les termes
YQ_qr-LA3AU	1	2616	320000	1460		5	LA SCIENCE EST UNE CROYANCE (si c'est vrai c'est très grave) | Quelques bases en épistémologie
zf0KkTpiUzc	1	2248	285000	730		5	Le pire argument de l'histoire de la philosophie
JY3SAzlgBYY	1	942	285000	1825		5	Ce principe sur lequel tout le monde s'entend
eN2-1J2RvO0	1	1037	280000	2920		5	BLACK MIRROR, la série qui ne voulait pas qu'on la regarde | PopPhi #1
hCUuM8F_0VE	1	2978	278000	1825		5	Le paradoxe de Newcomb expliqué (et ça vous rendra encore plus fou)
rJE2qkP0Gk4	1	2815	270000	730		5	AI slop philosophique : c'est pire que ce que j'imaginais
u3lapME67VI	1	820	261000	3285		5	Libre ou déterminé ?
azNw7Vx1R8o	1	835	222000	3650		5	ADAM SMITH : Le paradoxe de la veste de laine
6U9WBN0Sck8	1	631	221000	3650		5	SI DIEU N'EXISTE PAS, TOUT EST PERMIS ? - Religion et morale (1/2) - Grain de philo #3
3FOrWMDL8CY	1	583	221000	3650		5	LA LOI DE BAYES (1/2) - Argument frappant #3
VlWvnhSiuck	1	2401	205000	1460		5	Nous sommes spécistes. Justifions-le. | Avec @Philoxime
XeZDt43Pij8	1	943	203000	2920		5	JE N'EXISTE PAS - Grain de philo #17
jpWrjgLxM3A	1	5427	201000	1095		5	Cette histoire vous fera des noeuds au cerveau.
JlSXc9hf1bE	1	1286	198000	2190		5	Peut-on se tromper en disant "J'ai mal" ? (Non. Et ça pose un problème étrange.)
9FFI9bwYuK0	1	1253	198000	2190		5	La philosophie morale dans _The Good Place_ (sans spoiler)
GuTgfnkILGs	1	1660	192000	1460		5	Le progrès des sciences nous condamne-t-il à l'apocalypse ? ⚛️
_XJsAQsT0Bo	1	2314	183000	1095		5	La preuve définitive que ChatGPT ne comprend rien
3hCffvguLTQ	1	878	179000	3285		5	CONSÉQUENTIALISME - Quel est le but de la morale ? | Grain de philo #16
LtuypN7L5jc	1	2781	178000	1095		5	Anti-natalisme : la philosophie radicale de David Benatar
JhlFxHoVW6Q	1	413	176000	3285		5	BAC PHILO | 5 conseils pour ne pas rater son EXPLICATION DE TEXTE
Gqu6Di353ok	1	796	169000	3285		5	LE SCEPTICISME - Le trilemme d'Agrippa | Grain de philo #14 (Ep.2)
mt4JXMcxlwI	1	1127	168000	3650		5	LE DROIT À L'AVORTEMENT - L'argument du violoniste (J.J. Thomson) - Argument frappant #2
0-6mXQ746KI	1	1195	168000	2190		5	Qu'a-t-on fait d'Aristote pendant 2000 ans ?
Hj7JDMlJjJE	1	999	166000	2555		5	TU DOIS ! — l'impératif catégorique selon Kant | Grain de philo #31
qyDWSpX3xAk	1	790	165000	3650		5	MATÉRIALISME ET TERMINATOR - Esprit et matière (5/5) - Grain de philo #2
5DoT2NQTZD4	1	2602	162000	365		5	Vous n'avez pas d'âme (et c'est ok)
JcFRbecX6bk	1	1834	158000	1095		5	ChatGPT : la philosophie du baratin
2FVwXaNWPQ0	1	1019	158000	2920		5	La machine à expérience de Nozick
ZYlu7xxQogA	1	785	156000	3285		5	ADAM SMITH : DIVISION DU TRAVAIL & MAIN INVISIBLE
GsUsgx2oPYA	1	1123	154000	2555		5	L'EUGÉNISME LIBÉRAL - Grain de philo #32
SXLHijQeYok	1	800	150000	2920		5	La théorie peut-elle réfuter l'expérience ? | Grain de philo #22
m8pwDJlslsA	1	916	148000	2920		5	Voulez-vous mourir ?
6D1XIbkm4JE	1	2904	145000	730		5	ChatGPT rêve-t-il de cavaliers électriques ?
LgoVqA0LphY	1	679	142000	3650		5	LA CHOSE QUI PENSE - Esprit et matière (2/5) - Grain de philo #2
ska8cx379XA	1	540	141000	3285		5	LE PARADOXE DU CONDAMNÉ À MORT - Ep.2 - Argument frappant #4
cw9wcNKDOtQ	1	3058	141000	730		5	Manipulation et falsification d'alignement dans les LLM
AwUpxjODogQ	1	2416	139000	365		5	Comment parler intelligemment d'intelligence ?
nqFlQJI6OrE	1	2973	135000	365		5	L'autonomie des IA expliquée aux humains
alGQ-g2-FxM	1	697	135000	3285		5	IMAGES SUBLIMINALES | Grain de philo #15 (Ep.1)
xJDQu0OLwME	1	876	134000	2555		5	L'homosexualité selon Bentham - Grain de philo #30
y2l8lxi-9aY	1	1095	133000	3285		5	ENCORE PLUS UTILITARISTE ? | Argument frappant #6 (Ep.2)
wiYdEDDRQzE	1	801	132000	2920		5	Le PARADOXE DU MENTEUR et le THÉORÈME DE TARSKI | Argument frappant #8
cz9hapGsHuA	1	2445	132000	1825		5	Le dilemme du prisonnier et le paradoxe de la coopération
c5JfOHyfFP0	1	1331	131000	1825		5	Deux formes de liberté d'expression
avTMg2THEvM	1	2393	131000	1095		5	Le problème de la chance morale 🎲
cHmLvkvLKKI	1	1941	130000	120		5	Ce qu'on sait de la philosophie antique pourrait bientôt radicalement changer
G5E6-HhMR3s	1	1525	129000	1460		5	Le problème de la MER DU JAPON (c'est plus intéressant que ça en a l'air !) ft. @Vous Avez Le Droit​
nvDcEpG7WU4	1	537	128000	2920		5	Méthodo Philo #1 - L'art des réponses longues et intelligentes aux questions brèves et stupides
G2CNSB83Xu4	1	624	126000	3650		5	Descartes : LA TÉLÉKINÉSIE POUR LES NULS - Esprit et matière (3/5) - Grain de philo #2
8ArJN4CQs84	1	801	125000	2555		5	Le PARADOXE DES DEUX ENFANTS (dédicace à Science4All !) - Argument frappant #11
SR7DFabsU48	1	545	124000	3650		5	Philosophie, onanisme intellectuel ? (1/2) - PHILOSOPHIE vs. SCIENCES - Grain de philo #1
hI89r4LqaCc	1	819	123000	3285		5	LE PRINCIPE DE CONDORCET (1/2) Une norme démocratique - Grain de philo #9
0reBHYw50mk	1	1993	123000	1460		5	Quelques mindfucks sur la conscience - ft. @DirtyBiology
NpUcdhbcmuI	1	716	120000	2920		5	« Il vaut mieux être Socrate insatisfait qu'un imbécile satisfait » John Stuart Mill | Dixit 2
GJAQCRJZmic	1	2127	118000	730		5	Une expérience de philosophie morale
enZpq8jvFEs	1	1032	117000	3285		5	L'AXIOMATIQUE - Les Éléments d'Euclide | Grain de philo #14 (Ep.4)
aU7EWwLtiOg	1	1043	117000	3650		5	LA LOI DE BAYES (2/2) - Argument frappant #3
HaVWbdlAiCQ	1	925	117000	2920		5	Cet argument probabiliste va changer votre point de vue sur l'ÉTHIQUE ANIMALE
iQ-AWuLk32c	1	1060	116000	2920		5	LA RÈGLE DES RÈGLES - Grain de philo #14 (Ep.6)
2ViiYYFb7xM	1	420	33000	365		7	RENÉ GIRARD - Comment ces marques ont réussi à vous faire acheter leurs produits
0Ye0jBfqEek	1	829	26000	365		7	SPINOZA - Le libre arbitre n'existe pas
gKsY7tEN1X8	1	833	23000	210		7	NIETZSCHE - La psychologie du faible
LfmHoSsa-hg	1	661	21000	30		7	AYN RAND - La morale du sacrifice
BaRKGUKdsU4	1	781	21000	365		7	RENÉ GUÉNON - Les cycles cosmiques
5GjowO72xu8	1	610	21000	365		7	MACHIAVEL - Les hommes sont incapables de vertu
hu8gMHtukew	1	592	20000	365		7	SCHOPENHAUER - Le véritable sens de l'amour
S5EZqLiFXkw	1	786	20000	365		7	ELLUL - L'hypocrisie moderne
XPazo3OJx6E	1	610	19000	90		7	BAKOUNINE - L'idéalisme mène à l'esclavage
Eub0O1WQ6kY	1	594	18000	120		7	SPINOZA - Nous projetons sur Dieu ce que nous sommes
pvkZwYZp7ns	1	1087	17000	30		7	PROTAGORAS - Chacun son point de vue
luzL6pNyW0M	1	593	17000	30		7	SAINT AUGUSTIN - Le désir est un cercle vicieux
Wovl5XkIalw	1	738	16000	365		7	MONTAIGNE - Les cannibales sont-ils des barbares ?
Q-JeLaVNXLk	1	585	16000	60		7	PASCAL - L'angoisse de la mort
NcnsF008ZgA	1	938	16000	60		7	SARTRE - Nous sommes tous de mauvaise foi
E72mx4-NF4U	1	787	16000	60		7	SCHOPENHAUER - La finitude de l'être humain
8vf4tvkXJPA	1	661	15000	30		7	HUXLEY - Le totalitarisme qui vous rend heureux
ziOHiuyavsQ	1	936	14000	30		7	SPINOZA - Dieu, c'est la nature
uO6EJEN9UlE	1	668	14000	90		7	FREUD - La sublimation
oYVBGD9gOf4	1	293	14000	60		7	WATZLAWICK - Vous voulez être malheureux ? Pensez à la place des autres
KV5ZVu85He4	1	607	14000	60		7	SIMONE DE BEAUVOIR - L'inégalité hommes-femmes
WQ0jVP4nXYk	1	1465	13000	330		7	FREUD - Qu'est-ce que la psychanalyse ?
W5WZwX1GnuQ	1	464	13000	365		7	ORWELL - La manipulation par le langage
OpmEPbaL450	1	577	13000	240		7	LE STOÏCISME - Tout est logique
MoO1C-2Jzn0	1	871	13000	365		7	BOURDIEU - Qu'est-ce que la reproduction sociale ?
JCzq4Emw8qk	1	1004	13000	120		7	SOCRATE - La théorie de la réminiscence
EtGXcr12Ybo	1	893	13000	90		7	SOCRATE - De quoi était-il accusé ?
CRQut0YAqEI	1	1177	13000	365		7	SQUID GAME - Le message philosophique que personne n'a vu
vAicPl2atXk	1	590	12000	90		7	RENÉ GUÉNON - Le rationalisme moderne
khu9XIwZjMs	1	844	12000	30		7	INTELLIGENCE ARTIFICIELLE - Et si nous n'étions que des machines ?
fHaBYMJuRmc	1	778	12000	365		7	NIETZSCHE - La volonté de puissance
ZO8cabzygYE	1	340	12000	30		7	SARTRE - Sortir de notre rôle
Q6zB_Lg17kg	1	704	12000	365		7	KARL POPPER - Faut-il tout tolérer ?
IapFuBlGD1g	1	587	12000	60		7	DESCARTES - La réalité n'est pas matérielle
GPSUvdQAonU	1	970	12000	150		7	LEIBNIZ - La fonction du mal
DyhIpNs8Byc	1	800	12000	365		7	FREUD - Pourquoi l'homme a inventé Dieu
pyrF9K33Oqs	1	537	11000	365		7	BAKOUNINE - Comprendre le matérialisme
iCS1jVdXc_M	1	769	10000	210		7	ALBERT CAMUS - Le besoin de sens
cWnygwAqTqQ	1	1063	9700	90		7	KARL POPPER - Où commence l'intolérance ?
LVasfinbLKM	1	407	9700	21		7	MICHÉA - Le libéralisme contre la tradition
_qpISImpwi0	1	625	9500	30		7	RENÉ GIRARD - Quand l'admiration devient rivalité
PJtCcRuVoXw	1	655	9300	30		7	IONESCO - Le militant politique a besoin d'un coupable
vwrZGP_G-jA	1	754	9200	210		7	PASCAL - Notre besoin de divertissement
IYK4HdKrmnM	1	431	9200	120		7	ARISTOTE - La culture, c'est notre nature
U3G8S8A_0G8	1	703	9100	365		7	EDWARD BERNAYS - L'homme qui a enfumé les femmes américaines
BloS4Cc_Jsw	1	766	9100	90		7	SQUID GAME - Tout le monde est capable du pire
X5ADJkOoOjo	1	658	9000	150		7	WILLIAM JAMES - Toutes nos idées sont des croyances
oVgA5hZrPqM	1	713	8900	90		7	HOBBES - L'invention de l'État
KKqWLUuYm1s	1	556	8900	365		7	LE STOÏCISME - Espérer ne sert à rien
U8dbH0pazbc	1	736	8600	270		7	ROUSSEAU - Les conventions sociales
QBCoE57yig4	1	907	8600	240		7	EDWARD BERNAYS - La puissance de la propagande
KVxLDsyzxDA	1	258	8500	90		7	SCHOPENHAUER - Détourner le débat
TFEEyR2a_gw	1	845	8300	365		7	SCHOPENHAUER - La volonté et la représentation
MsgpdOuKFHU	1	557	8100	365		7	DESCARTES - La première preuve de l'existence de Dieu
11-yDM31_60	1	599	8100	240		7	LE MYTHE DE NARCISSE - La version qui remet tout en question
PCojO5a-N2A	1	771	8000	210		7	SARTRE - L'enfer, c'est les autres
bmMO37OPitA	1	982	7900	365		7	CLOUSCARD - Capitalisme et désir
uRldBjVRJe8	1	546	7700	180		7	ADAM SMITH - La loi de l'intérêt
CqRoiiOfeys	1	601	7200	330		7	LA BOÉTIE - Nous sommes responsables de notre servitude
dleoTUEN6b0	1	1074	7100	365		7	HUME - Les principes de l'empirisme
To0lhyhuM-k	1	810	7100	150		7	SARTRE - L'autre ne pourra jamais me connaître
eE2e38Nm7TY	1	536	7000	240		7	BAKOUNINE - Pourquoi Dieu n'est plus nécessaire
rnb5LDQI7Ac	1	644	6500	0		7	INTELLIGENCE ARTIFICIELLE - Le livre qui a piégé tout le monde
S_aEHdzDViY	1	881	6500	240		7	SARTRE - Qu'est-ce qui t'empêche d'être libre ?
Xoa3QjJHknY	1	774	6300	270		7	SOCRATE - Le rôle du philosophe
TscXleKwD9Y	1	452	6300	120		7	LE STOÏCISME - Nous sommes esclaves de nos émotions
XuTqXU0OF8k	1	768	6200	365		7	NIETZSCHE - Le dionysiaque et l'apollinien
58O2-2Pcx_8	1	609	6200	120		7	MARX - Nous avons les idées de notre situation matérielle
QjH9eax8dGk	1	967	6000	270		7	LE MARQUIS DE SADE - L'éloge de la monstruosité
B29k00atdPM	1	843	6000	365		7	MICHÉA - Comment le capitalisme vous manipule
hkW3Xu4VGiM	1	766	5900	300		7	SCHOPENHAUER - Le besoin d'avoir raison
zcLcyRQF4Eg	1	4528	32000	3285		114	Biodiversité algorithmique | Axiome 1
__11zlc8Fdo	1	5163	23000	3285		114	Optimisme probabiliste | Axiome 2
5HGwcFoeQ9Y	1	8271	21000	3285		114	Utilitarisme artificiel | Axiome 3
-zH5E9H4EmE	1	6739	15000	3285		114	Vulgarisation anti-démocratique | Axiome 4
Mmiuo9Q9mqU	1	8281	14000	3285		114	Automates pédagogiques | Axiome 6
8J23-sS1Eiw	1	8988	10000	2920		114	Altruisme efficace | Axiome 13
CyKCZLdCiCY	1	2445	7400	2555		114	Paradoxes paradoxaux | Axiome 23
S6Hir62THuM	1	6976	7000	2190		114	Homéostasie épidémique | Axiome 28
8fw7Xkcg6tE	1	5138	6500	2920		114	Faut-il rendre la mort facultative ? Rencontre avec le public
N8G-KGqn2Lg	1	2470	62000	730		9	Mars, la planète B ? (ft. @Le Sense Of Wonder)
F7YlkbhYq3s	1	1283	49000	1825		9	Les éco-gestes sont-ils futiles? (Climat #4)
eObSmuqWDyU	1	809	48000	1460		9	Don't Look Up ⬆️ Et si tout était vrai ?
yEnu048_htA	1	2244	46000	150		9	LA solution pour le climat... dont personne ne veut (ft @lereveilleur)
-IHWcphOqKY	1	2728	43000	1095		9	Taxe carbone : injuste ? (avec @Le Réveilleur & @Heu?reka)
VBoc6dQKmTo	1	1488	39000	1095		9	L'éthique de la voiture électrique
R3m6D0gvS_o	1	1023	34000	2190		9	Rouler en SUV, c'est mal? (Climat #2)
YVtW5d94KN0	1	1695	32000	1460		9	Justice climatique : la COP où tout a déraillé
IYm3mlRRQJ0	1	1436	31000	1825		9	Climat: qui est VRAIMENT responsable ? (Climat #5)
dJBG5uhIqrk	1	2052	27000	730		9	Climat : faut-il saboter les pipelines ?
nJYt8Qni2sM	1	2011	26000	365		9	Faut-il débattre avec tout le monde ? (le "Libre marché des idées")
hqFynZQWYB8	1	1443	26000	2190		9	Assemblées citoyennes tirées au sort : quelle légitimité ? (ft. @Le Réveilleur)
l2j8IaLx0Yk	1	1010	25000	1825		9	Neutralité carbone : Guide de survie (Climat #6)
TofGNBrbzHA	1	2314	23000	1095		9	IA : Après la "fin du travail"
Bdo-vvlm6y0	1	1828	23000	730		9	Guide philosophique pour écologistes désespérés (ft. @ApresLaBiere )
EceUIJf9avo	1	1369	22000	1460		9	Des libertariens écologistes, ça existe ?
v706YV563aw	1	1151	21000	1095		9	Le socialisme utopique n'est pas mort: G. A. Cohen
8cvPYzmU574	1	1122	21000	1825		9	Le partage des efforts pour le climat - Justice climatique
_WvCG8guEo4	1	1720	18000	60		9	Feux de forêt : pourquoi on accuse toujours les pyromanes.
XU6lp7coH_M	1	1157	18000	1095		9	Neutralité axiologique : peut-on être un "prof engagé" ?
vnIIVeCBJuw	1	1997	17000	1460		9	La Grande Canicule - Le Ministère du Futur (Kim Stanley Robinson)
u9Dsj5MgL_c	1	1717	16000	90		9	FICTION - Le Bureau des Faits Climatiques (Mitch Sullivan)
t6g1V7fHfRQ	1	1098	16000	1460		9	Les droits humains sont-ils sacrés ? 📜
UPaRhtq45qA	1	1701	16000	365		9	Égoïsme psychologique - Sommes-nous vraiment moraux ?
3ZUY_lCbFL8	1	1508	16000	1095		9	Climato-réalisme : faut-il dealer avec les pétroliers ?
tnQBasl0ZDg	1	1245	15000	300		9	L'égoïsme, un devoir moral ?
SVAAEIDyMhI	1	1290	15000	1825		9	Pourquoi la propriété intellectuelle ? Locke et le droit naturel (PI #1)
uQLQo7uP3SY	1	1548	98000	2190		115	Méthode de l'explication de texte en philosophie
MPo5TOzkH4w	1	1916	22000	2190		115	MONTAIGNE - Une culture peut-elle être supérieure à une autre ? ("des cannibales" et "des coches")
O8h1hpFS_dA	1	651	18000	2190		115	Analyser un concept (méthode pour la dissertation et l'explication de texte en philosophie)
aWUaHOPWvEQ	1	1016	16000	1460		115	PLATON - L'allégorie de la caverne (avec les voix de@Monsieur Phi et @Philoxime)
Mkru5XuU5Ag	1	1216	16000	2190		115	BERGSON - Conscience animale et conscience humaine (Evolution créatrice, explication de texte, 1/2)
DAaqlR7v9AI	1	965	11000	2190		115	Le but de la vie est-il de se faire plaisir ? L'Ethique à Nicomaque d'Aristote 1/2
VpA-IFkZ1t8	1	1539	9100	1825		115	Corrigé Bac 2021 de philosophie : explication du texte de Durkheim (terminale générale)
43Lyndm8Z4k	1	1027	7700	1825		115	BAUDELAIRE - Faut-il exclure de l'art la laideur, la souffrance, et l’immoralité ? Les Fleurs du mal
BTVjEHW7VDo	1	1368	7600	2190		115	BERGSON - Conscience animale et conscience humaine (Evolution créatrice, explication de texte 2/2)
6-H4sKJGb0c	1	1137	7400	2190		115	ARISTOTE - But de la vie et bonheur selon l'Ethique à Nicomaque d'Aristote (2/2)
fU1GI01EvLw	1	1385	6600	1825		115	HOBBES - Vivre pacifiquement sans Etat est-il possible ? Le Léviathan (1/6) : les causes de conflit
7YDU2eeGSBA	1	1016	5400	1825		115	ÉPICURE - Le bonheur, un plaisir stable, une absence de troubles. Lettre à Ménécée.
HGfF4FNT6Jg	1	1135	5200	1825		115	LA BOÉTIE - Liberté et soumission. Le discours de la servitude volontaire (1/2).
utO8bqlTxeQ	1	2009	5100	1460		115	Est-il irrationnel d'avoir des croyances ? LOCKE et KANT
TpBPdHO9uVo	1	1500	5000	1460		115	BAUDELAIRE - Le spleen, un mal mystérieux à consoler. Les Fleurs du mal (3/3)
iZNweAUNu84	1	1678	4600	1460		115	Corrigé du bac de philo 2022 : COURNOT - L'observation intérieure peut-elle être scientifique ?
YR1R5kr4TJM	1	1137	4100	1825		115	HOBBES : d'où proviennent nos notions de la justice et du devoir moral ? Le Léviathan (4/6)
iYE7puRxHP0	1	1600	4000	1825		115	LA BOÉTIE - Liberté et soumission. Le Discours de la servitude volontaire (2/2)
zxWvzc83ofI	1	1415	3800	1825		115	HOBBES - Le pacte au fondement de l'Etat. La philosophie politique de Hobbes dans le Léviathan (5/6)
InOAkLcqj8k	1	3100	2700000	1460		116	TOUT le programme du BAC PHILO en 1H !
GZOgSvJifJI	1	482	631000	1095		116	Méthode dissertation de philo en 8mn !
OfAVGWsWtVc	1	431	404000	1095		116	Explication de texte : La méthode
5r3zg4Ip-r4	1	855	163000	180		116	Comment avoir 20/20 à l'explication de texte en philo !
S9WLDcu1XN0	1	1932	160000	1460		116	TOUT LE PROGRAMME HLP Tle EN 1H ! (part.1/2)
kLYhwDKpU-E	1	318	94000	1095		116	BAC PHILO : 5 défauts qui énervent le correcteur
nru51Yd9m00	1	397	84000	1095		116	BAC PHILO : 5 erreurs fatales 😱
E0ChgjGcdeg	1	186	74000	1460		116	C'est quoi la philo?
7LzysUs_W7g	1	1490	70000	1095		116	TOUT LE PROGRAMME HLP Tle EN 1H ! (part.2/2)
b0QOAu1-aMk	1	197	55000	1095		116	Notion Bac de PHILO 1 : La conscience
Dq6siMH63dI	1	367	52000	1095		116	BAC PHILO: 5 conseils !
SZ83Wqm1r5Y	1	1729	41000	1460		116	TOUT LE PROGRAMME HLP 1ère EN 1H ! (part.1/2)
tK_MozNhEwM	1	764	40000	2190		116	La vie a-t-elle un sens ? Part.1: Aristote
4fsUKzlLDC0	1	298	26000	1095		116	Quelle est la vraie religion?
OKSK2kL2Wac	1	1050	23000	2555		116	L'amour est-il une illusion? SCHOPENHAUER
B0tS6WZ7Efg	1	946	21000	2190		116	La vie a-t-elle un sens ? Part. 2 : Sartre
BFUKgh-qYTQ	1	545	17000	1460		116	CORRIGÉ BAC PHILO 2022 (Général)
dY-e8XVuyVQ	1	1198	16000	1825		116	Freud : La religion est une névrose
CFm5zvigja0	1	408	13000	1095		116	La religion est-elle réfutable?
qP3SrgcDXTo	1	879	11000	1825		116	Il est où le bonheur ???
jtHJqMUe3SY	1	394	11000	2190		116	Pourquoi je ne montrerai pas les caricatures du prophète en classe
lNexvsGjuRk	1	1345	10000	1825		116	Mbappé mérite-t-il son salaire? Feat. Osons Causer
jhUvwuJWERo	1	189	10000	1095		116	"Plus on est conscient, plus on est désespéré" Schopenhauer
XkcebUhKUVw	1	1457	10000	2190		116	Pourquoi a-t-on aboli l'esclavage? Le matérialisme historique de Marx
XQIKZotTyaI	1	860	10000	2190		116	Un philosophe nous raconte son trip 😱
EtWyxpyMM1M	1	1399	10000	2555		116	Est-il moral de tuer des animaux ? Véganisme et antispécisme
0eF-GPM9bEQ	1	512	9300	2190		116	Polanski : Doit-on séparer l’œuvre de l’artiste ?
agWRTBZpKyA	1	515	261000	1460		117	Méthode en philosophie - Exemple d'introduction de dissertation
wpkLV9dc4Cg	1	585	225000	1460		117	La liberté - Philosophie - Terminale
TIPBr5aczuM	1	462	213000	1095		117	Qu'est-ce que la philosophie ?
NxF-IKH-KJI	1	315	83000	1460		117	Méthode - Réussir le développement de son explication de texte en philosophie
ToGU8ZdAvNc	1	344	79000	1460		117	Le bonheur - Philosophie - Terminale
CnDcFJNcmTk	1	423	66000	1460		117	Exemple d'introduction d'explication de texte en philosophie
kkC4Mfpa528	1	454	64000	1825		117	Méthode de l'explication de texte en philosophie : 4 étapes pour réussir l'introduction
5Bkbsvin9gQ	1	533	58000	730		117	L’État - Philosophie - Terminale
4lNuPa6hg7M	1	324	56000	1095		117	La nature - Bac de philosophie - Terminale
N8CyAKFoFfM	1	387	55000	1460		117	L'introduction de la dissertation de philosophie - Méthode pour le bac.
xz7TocElBpM	1	469	54000	1460		117	Philosophie - Formuler un bon argument dans sa dissertation
BAG2Ls-ehgQ	1	419	50000	1095		117	Le devoir - Philosophie - Terminale
ZiQA6FceypQ	1	433	37000	1095		117	Le temps - Philosophie - Terminale
d1xh2HEvUAE	1	775	31000	365		117	Le langage - Philosophie - Terminale
Nf5CAN73wd8	1	626	30000	730		117	Le travail - Philosophie - Terminale
udF1gmrAMUY	1	392	29000	1095		117	L'explication de texte en philosophie
U1MJopXJMt0	1	545	26000	1460		117	Méthode du plan - Réussir son plan de dissertation en philosophie
T7r6PPvFGQM	1	391	22000	1460		117	Réussir son accroche de dissertation en philosophie
Ta4EGAJkDpk	1	373	21000	1095		117	Socrate : un philosophe emblématique
pET_W_2h0is	1	330	19000	1460		117	Méthode du développement de la dissertation de philosophie
SMMWFNNsDRw	1	600	17000	365		117	La conscience - Philosophie - Terminale
WKtj4uxUz1I	1	568	16000	1460		117	8 erreurs à éviter pour réussir sa dissertation de philosophie
2sbLLblvEZw	1	536	14000	1095		117	L'éthique du stoïcisme : Épictète, Sénèque, Marc Aurèle
RVhfYinYGDc	1	640	12000	1460		117	Epicure : le bonheur dépend-il de nous ?
WjPq4UPP9Y0	1	587	10000	180		117	L'Inconscient - Philosophie - Terminale
ElSNb4WNcPc	1	512	10000	730		117	Défi : formuler une problématique en philosophie !
CJjUrafFkUU	1	562	6500	365		117	Qu'est-ce que l'éthique ?
9mw1D_I7vD4	1	419	313000	1460		118	ClaP 28 — Le WOKISME, clairement et simplement.
tToAS8pUXzU	1	517	115000	1095		118	ClaP 57 — Le CONTRAT SOCIAL chez ROUSSEAU, clairement et simplement.
8sYAaiDjf0U	1	408	98000	1825		118	ClaP 2 — Le "LÉVIATHAN" de THOMAS HOBBES, clairement et simplement.
oOTR5HF_Afo	1	348	94000	1825		118	ClaP 23 — Le STOÏCISME, clairement et simplement. (SÉNÈQUE, MARC AURÈLE, ÉPICTÈTE)
BoF4XtVH87A	1	351	93000	1460		118	ClaP 47 — La MÉTAPHYSIQUE, clairement et simplement.
x4z-TLoOQ5Q	1	394	72000	1460		118	ClaP 46 — "LE PRINCE" de MACHIAVEL, clairement et simplement.
h7tg2Mf5-o8	1	399	66000	1460		118	ClaP 48 — Le "DISCOURS DE LA SERVITUDE VOLONTAIRE" de LA BOÉTIE, clairement et simplement.
o3aO68N3LIE	1	439	65000	1095		118	ClaP 60 — L'EXISTENTIALISME, clairement et simplement. (SARTRE)
ORMLzyK7XVw	1	1886	60000	2190		118	Cours de philosophie n°1 — Qu'est-ce que la PHILOSOPHIE ?
3Rricioks08	1	370	60000	1460		118	ClaP 32 — L'ABSURDE chez CAMUS, clairement et simplement.
n1brw_hmcV8	1	410	51000	1095		118	ClaP 55 — Le POSITIVISME, clairement et simplement. (AUGUSTE COMTE)
2AKYkSMqdFA	1	390	49000	1825		118	ClaP 20 — Le MYTHE de la CAVERNE de PLATON, clairement et simplement.
o5TbXYe64A8	1	382	42000	1825		118	ClaP 19 — La THÉORIE DES IDÉES chez PLATON, clairement et simplement.
ILDauqm6gwY	1	1045	39000	2190		118	Cours d'anthropologie culturelle n°1 (UPDiC) — INTRODUCTION À L'ANTHROPOLOGIE (1)
hzVniynrWhs	1	342	38000	1825		118	ClaP 25 — La MÉTHODE CARTÉSIENNE, clairement et simplement. (DESCARTES)
QVQOcQ9eOjA	1	411	38000	1825		118	ClaP 5 — Le NIHILISME, clairement et simplement.
yCDOVcvNYpY	1	299	37000	1825		118	ClaP 11 — L'UTILITARISME, clairement et simplement. (Jeremy BENTHAM, John Stuart MILL)
p8r9BYjZ7SQ	1	257	37000	1460		118	ClaP 29 — Le MATÉRIALISME, clairement et simplement. (DÉMOCRITE, ÉPICURE, LA METTRIE)
ryfWjoSTN5E	1	337	34000	1825		118	ClaP 1 — La MÉTHODE SOCRATIQUE, clairement et simplement.
fvA0IBRWCso	1	358	34000	1825		118	ClaP 24 — "L'UTOPIE" de THOMAS MORE, clairement et simplement.
HVfHH6MWCTw	1	394	34000	1460		118	ClaP 37 — L'ÉPICURISME, clairement et simplement.
7O_3_nBqYWk	1	298	32000	365		118	ClaP 82 — L'ÉPISTÉMOLOGIE, clairement et simplement.
NPIJHZO7hQo	1	366	30000	1460		118	ClaP 27 — Le PRINCIPE RESPONSABILITÉ de HANS JONAS, clairement et simplement.
Utfpqq2mhX8	1	379	29000	1825		118	ClaP 22 — Le SCEPTICISME, clairement et simplement. (PYRRHON)
BNXCl6SZyYs	1	208	26000	1825		118	ClaP 3 — L'IDÉALISME philosophique, clairement et simplement.
q3RsQnPZAlU	1	303	25000	1095		118	ClaP 58 — La MAÏEUTIQUE chez SOCRATE, clairement et simplement.
pkRWhuO0wX0	1	356	24000	1460		118	ClaP 33 — La RÉVOLTE chez CAMUS, clairement et simplement.
IBc46RLZxe4	1	542	24000	1095		118	ClaP 64 — "L'ESPRIT DES LOIS" de MONTESQUIEU, clairement et simplement.
tnkBwhLB5PQ	1	553	23000	2190		118	Cours d'anthropologie culturelle n°0 (UPDiC) — PRÉSENTATION DU COURS
jGRufkdfE20	1	273	22000	1460		118	ClaP 39 — L'IMPÉRATIF CATÉGORIQUE, clairement et simplement. (KANT)
OIKwI5qu4y8	1	535	22000	730		118	ClaP 72 — La "THÉORIE DE LA JUSTICE" de John RAWLS, clairement et simplement.
0LfRIWuYsJQ	1	406	21000	1095		118	ClaP 52 — Le DIEU de SPINOZA, clairement et simplement.
apgD4rmRUR4	1	340	20000	1825		118	ClaP 12 — Le SURHOMME chez NIETZSCHE, clairement et simplement.
ZlM3sOa2t5U	1	879	20000	240		118	Les 17 NOTIONS DU BAC PHILO (en 15 minutes !)
WFqZ8X9ziHI	1	322	20000	1825		118	ClaP 21 — Les CYNIQUES (DIOGÈNE, ANTISTHÈNE), clairement et simplement.
SP-sdIMH58E	1	398	19000	1095		118	ClaP 56 — La CITÉ IDÉALE chez PLATON, clairement et simplement.
SKHqrWZgo_I	1	269	19000	1825		118	ClaP 4 — L'HUMANISME, clairement et simplement.
tC2TDk9GeVI	1	386	18000	1825		118	ClaP 14 — La KULA, clairement et simplement. (Anthropologie culturelle)
l4PX2P-KuBE	1	346	18000	1825		118	ClaP 8 — Le PLAISIR et l'HÉDONISME, clairement et simplement.
fNri0ZxoEQY	1	307	18000	1460		118	ClaP 42 — La BANALITÉ DU MAL chez HANNAH ARENDT, clairement et simplement.
ZLGeeJcue2s	1	440	18000	1825		118	ClaP 18 — "LA DÉSOBÉISSANCE CIVILE" de HENRY THOREAU, clairement et simplement.
Sulft4mVHJI	1	278	18000	1825		118	ClaP 9 — Le COGITO chez Descartes, clairement et simplement. ("JE PENSE, DONC JE SUIS")
OoSSN-75OZg	1	434	18000	1825		118	ClaP 15 — Le POTLATCH, clairement et simplement. (Anthropologie culturelle)
iu3cp_GMW3o	1	1667	17000	2190		118	Cours de philosophie n°2 — THALÈS et la pensée des débuts
3B0HjPLx72Y	1	570	17000	30		118	La PHÉNOMÉNOLOGIE, clairement et simplement.
NnfwzGkcxsw	1	352	16000	730		118	ClaP 69 — La théorie du SYLLOGISME chez ARISTOTE, clairement et simplement.
8azeiCTH3UE	1	379	16000	1095		118	ClaP 59 — L'ÉVOLUTIONNISME, clairement et simplement. (Anthropologie culturelle)
0D3VXVUIgf0	1	612	16000	60		118	La philosophie de MARX, clairement et simplement.
rht9LvXmuR8	1	390	15000	730		118	ClaP 75 — Le LIBÉRALISME, clairement et simplement. (John LOCKE / Adam SMITH)
cIaRrIuSdWI	1	1146	15000	2190		118	Cours d'anthropologie culturelle n°2 (UPDiC) — INTRODUCTION À L'ANTHROPOLOGIE (2)
3mwEKA0vPqY	1	343	15000	1095		118	ClaP 50 — Le FAIT SOCIAL TOTAL chez Marcel MAUSS, clairement et simplement.
20uVwCu5xyg	1	335	15000	1095		118	ClaP 66 — L'EMPIRISME, clairement et simplement.
nxbK8bc5rAg	1	1272	14000	2190		118	Cours de philosophie n°9 (UReP) — SOCRATE : dialectique et maïeutique
X5bZKSCfc_g	1	1560	14000	2190		118	Cours de philosophie n°7 (UReP) — PROTAGORAS et les SOPHISTES : rhétorique et relativisme
MvnnkjyZBnc	1	293	14000	1460		118	ClaP 26 — L'OBSERVATION PARTICIPANTE selon MALINOWSKI, clairement et simplement.
Ihzrb9M08DA	1	317	14000	1460		118	ClaP 49 — L'ARKHÈ des PRÉSOCRATIQUES, clairement et simplement.
FoWFLpm8eX0	1	308	14000	1825		118	ClaP 13 — Le PARI DE PASCAL, clairement et simplement.
7qWprXX8eIQ	1	338	14000	1460		118	ClaP 31 — Le DIVERTISSEMENT PASCALIEN, clairement et simplement.
5uBhCNebbAA	1	1518	14000	2190		118	Cours de philosophie n°15 (UReP) — ÉPICURE et la morale du plaisir
d0sC3LMIA6Q	1	965	13000	2190		118	Cours d'anthropologie culturelle n°4 (UPDiC) — L'OBSERVATION PARTICIPANTE
bcRG8iefT-o	1	1073	13000	2190		118	Cours d'anthropologie culturelle n°12 (UPDiC) — PARENTÉ, FILIATION et DESCENDANCE
3LlWjCLTic0	1	409	13000	1460		118	ClaP 30 — La MORALE PAR PROVISION chez DESCARTES, clairement et simplement.
EqIfiXVecos	1	256	12000	1460		118	ClaP 41 — La MAUVAISE FOI chez SARTRE, clairement et simplement.
7o-vBNYpzVk	1	1025	12000	2190		118	Cours de philosophie n°3 — PYTHAGORE : un monde mathématisé
0WHgJN0c2mk	1	1235	12000	2190		118	Cours d'anthropologie culturelle n°7 (UPDiC) — Le RELATIVISME CULTUREL
xgJs6XN8D04	1	418	11000	730		118	ClaP 77 — Le CARRÉ LOGIQUE chez ARISTOTE et APULÉE, clairement et simplement.
_uXOu9ZRD4I	1	1268	11000	2190		118	Cours de philosophie n°6 (UReP) — DÉMOCRITE et le matérialisme
ML_9TstkivE	1	518	11000	1095		118	ClaP 63 — La LUTTE DES CLASSES chez MARX, clairement et simplement.
5SeX5ezEf5w	1	373	11000	730		118	ClaP 67 — L'ETHNOCENTRISME, clairement et simplement. (Anthropologie culturelle)
3G3kVl0GbA8	1	959	11000	2190		118	Cours de philosophie n°21 (UReP) — CONDORCET et l'éloge de l'instruction
q9Rn1VP6pnM	1	294	10000	365		118	ClaP 83 — Le RATIONALISME, clairement et simplement.
ipUtE0O36RY	1	1118	10000	2190		118	Cours de philosophie n°16 (UReP) — SÉNÈQUE et le stoïcisme
fb5rJEeIWas	1	1434	10000	2190		118	Cours de philosophie n°23 (UReP) — CHARLES FOURIER : utopie sociale et phalanstères
eTTYBlf3u64	1	343	10000	730		118	ClaP 68 — La LOI DES 3 ÉTATS chez Auguste COMTE, clairement et simplement.
F3AKuGgzmmQ	1	309	10000	1095		118	ClaP 54 — L'EXISTENCE DE DIEU chez THOMAS D'AQUIN, clairement et simplement.
4QAgAP6YRoA	1	357	10000	1825		118	ClaP 10 — La notion de PROGRÈS, clairement et simplement.
2IU-04hKnmA	1	304	10000	1095		118	ClaP 61 — Le BOVARYSME, clairement et simplement. (Gustave FLAUBERT)
sdtUeSrAOHQ	1	783	9900	2190		118	Cours d'anthropologie culturelle n°3 (UPDiC) — Une SCIENCE GLOBALE et UNIVERSELLE
M1xhpWqNfWw	1	1418	912000	730		119	SPINOZA : Qui est Dieu ?
mN425No69K4	1	1840	603000	730		119	La philosophie de MACHIAVEL
eAxokVZx5kg	1	1650	408000	1095		119	La philosophie de L'ANARCHISME
Z9ESmUtw6F4	1	2020	366000	1095		119	PLATON : Comprendre l'allégorie de la caverne
KMpOysoiZjE	1	2240	280000	730		119	SPINOZA : L'âme humaine
PN33AwUBs7Q	1	2123	227000	730		119	La philosophie du BOUDDHISME
skh3yeqLDjE	1	1946	193000	365		119	La philosophie de JUNG
T6GmE9m-ARs	1	1749	187000	730		119	SPINOZA : Comprendre nos sentiments
qozOyALs6S4	1	1807	175000	730		119	La philosophie de SCHOPENHAUER
W1w2Q-jpj8Q	1	1676	174000	730		119	NIETZSCHE : Le surhomme
9hchLgKUSpU	1	2163	150000	730		119	La philosophie de FRANTZ FANON
cb1YHXSuxlM	1	2251	147000	1095		119	ÉPICURE : La philosophie du bonheur
0396m_LByjY	1	3454	145000	365		119	La philosophie de L'ATHÉISME
YBTN3Ajyq-c	1	1961	130000	730		119	Comprendre KANT
5bey28ALopE	1	1573	129000	730		119	La philosophie de HANNAH ARENDT
dIH-Pg1q1pE	1	1519	124000	730		119	La philosophie de MONTAIGNE
yEr9V1FL91o	1	1513	120000	1095		119	La philosophie de MARC AURÈLE
dREQA9Eeoi8	1	1323	118000	730		119	La philosophie d'ALBERT CAMUS
omHcB3SBEI8	1	1027	106000	1095		119	Le désir selon SPINOZA
WK4hXne8Q7E	1	1783	105000	730		119	PLATON : Qu'est-ce que l'amour ?
xSPNsPndvJw	1	1522	97000	365		119	Pourquoi y a-t-il quelque chose plutôt que rien ?
mnmXpuZmeTc	1	1182	97000	1095		119	THALÈS : La naissance de la philosophie
slYG4f0xfpw	1	2499	95000	730		119	La philosophie de DESCARTES
YfJ3YI-HRYY	1	1460	94000	1095		119	La philosophie de SAINT-EXUPÉRY
QzGNpojZxTI	1	1740	94000	150		119	VENGEANCE : Le droit de ne pas pardonner - Laurence Devillairs
oj2TSASSlDg	1	1989	84000	1095		119	GÜNTHER ANDERS : L'obsolescence de l'homme
aNUDOhr9yLs	1	1509	84000	730		119	La philosophie de DIOGÈNE
tucQqnXDNyE	1	1591	83000	365		119	GEORGE ORWELL : Le crime de la pensée
shb6rnBrbsw	1	1517	83000	1095		119	NIETZSCHE contre le christianisme
A_oRA5DHCyw	1	2305	79000	365		119	SIMONE WEIL : Les besoins de l'âme
Ioq5Iecdw0A	1	1773	77000	1095		119	Comprendre WITTGENSTEIN
6OXY1KCObCQ	1	1529	76000	730		119	NIETZSCHE : L'éternel retour
PG9-T_XlX_g	1	1996	70000	365		119	Qu'est-ce que L'INTELLIGENCE ?
gOU9-wMHG9o	1	1576	68000	365		119	NIETZSCHE : Les trois métamorphoses
O3QJCLVMpNY	1	1950	66000	1095		119	La philosophie de GUY DEBORD
tpT4FJuGBoA	1	2196	62000	365		119	La philosophie de GILLES DELEUZE
QYTKoHPrKxI	1	1459	62000	730		119	RENÉ GIRARD : Le bouc émissaire
aTw5Jh_5ESc	1	1851	59000	365		119	La philosophie de HEGEL
iCyS9mgXJpg	1	1044	591000	4015		10	Ep04 Les documentaires moisis (Les géants ont-ils existé ?)
ZSI5IK8Lu8s	1	1223	555000	3650		10	Ep11 Spiritualité Quantique : les utilisations abusives du vocabulaire scientifique
oniJv4raglM	1	1674	539000	3650		10	Ep14 Enquêter sur le Paranormal : les Diapositives de Roswell
iB6gcSyl6Fs	1	2106	468000	2920		10	Ep27 Crop Circles - spécificité et sensibilité des tests sur le paranormal
pyj6ysoUBNw	1	1362	434000	3650		10	Ep13 Comment Tester le Paranormal avec la Science ? (Les cartes de Zener)
tBfxnYtV4sc	1	790	354000	3650		10	Ep08 Les publications scientifiques (l’énergie libre - Effet Dumas)
rhnb21RZsWk	1	3123	238000	3285		10	Ep15 Illusionnisme et Imposture - Florent Martin
_W0CK0TRWc8	1	2780	225000	3285		10	Ep21 La Neutralité de point de vue (Sur Wikipedia)
PFjX5tgu0iQ	1	1414	215000	2190		10	Ep30 Dois-je être rationnel ?
Ek1FltlIxaQ	1	1281	192000	2190		10	Ep31 La Rationalité appliquée
jv1wuvpz1eU	1	576	173000	3285		10	Ep17 Le 1er Avril = La Fete de l'Esprit Critique
fQQ_YpmQ1WE	1	239	169000	3285		10	Ricky Gervais - L'Athéisme et l'Agnosticisme
ThEQ34nKfS0	1	1070	169000	1825		10	Ep33 - Faire confiance à la théorie, ou a l'expérience ?
sDPk-r18sb0	1	1409	154000	1460		10	Ep35 La Régression vers la Moyenne
C5R-XgS172k	1	460	138000	2920		10	Ep23 La lune a-t-elle une influence sur les naissances ? (Frequentisme)
ppU_XuaDUaQ	1	845	112000	3285		10	Les Fake News et leur pouvoir de sculpter la réalité - Christophe MICHEL
5opz8kvVovs	1	546	96000	2920		10	Phil Plait - Ne soyez pas un enfoiré (Don't be a dick)
p5L5D0WY2aI	1	225	93000	2920		10	Björk - Ma Télévision
Vywj5m8o3tw	1	760	152000	3285		12	Foucault - Surveiller et punir - De Dicto #10
UrzraH8oFdE	1	586	151000	3650		12	Rousseau - Discours sur l'origine et les fondements de l'inégalité parmi les hommes - De Dicto #5
I4j2LwCPq2g	1	949	123000	3285		12	Hobbes - Léviathan - De Dicto #15
spdWp7ocFgE	1	732	117000	3650		12	Rousseau - Du Contrat Social - De Dicto #7
I8uyVbjga9Y	1	446	117000	3650		12	Max Weber - L'éthique protestante et l'esprit du capitalisme - De dicto #1
yvC-F43oE1U	1	760	113000	3285		12	Platon - La République - De Dicto #13
zZcYNrCEA6U	1	584	112000	3285		12	Machiavel - Le Prince - De Dicto #11
gMIpjM8xLzM	1	462	96000	3650		12	Hannah Arendt - Condition de l'homme moderne - De Dicto #4
-dbDVmBsE4s	1	467	68000	3650		12	Nietzsche - La généalogie de la morale - De Dicto #3
fXbym1hArXo	1	694	67000	3285		12	Spinoza - Traité théologico Politique - De Dicto #12
xqfB844lV4k	1	722	64000	3650		12	Le libéralisme politique de John Rawls / Politikon #1
DxWHw-IpU0g	1	447	64000	3650		12	Habermas - L'Espace Public - De Dicto #2
SG9ZGcPplIs	1	697	61000	3650		12	Kant - Idée d'une histoire universelle au point de vue cosmopolitique - De Dicto #8
pOl8nn8KChM	1	909	44000	2920		12	"Calculer le bonheur" - L'utilitarisme classique / Politikon #13
5lLKwizHxI8	1	705	43000	3285		12	Amartya Sen - Repenser l'inégalité - De Dicto #14
maPZAi9_pX4	1	1107	36000	2190		12	Locke - Second Traité du gouvernement civil - De Dicto #23
JQE4_2ti_10	1	1136	36000	730		12	La pensée politique de Deleuze et Guattari - Partie 1 / L'anti-Oedipe
5Riu6WqSIws	1	922	35000	2920		12	Mill - De la liberté - De Dicto #19
BAb6bpvvYOQ	1	1169	23000	1095		12	Avant et après le capitalisme (Marx, Engels, Godelier)
1ngGLEtHpBQ	1	266	838000	4745		8	Le Coup de Phil' #4 - L'Existentialisme de Sartre
5q3pRZSsHr8	1	343	804000	4380		8	Le Coup de Phil' #10 - Le Déterminisme de Spinoza
lUzzPWFrWmo	1	2543	755000	1095		8	Sommes-nous des M*rdes ? (ft Marine LB, Ben Nevert, Benjamin Verrecchia)
B05qGUXs6gM	1	1235	692000	1095		8	La vie du meilleur des philosophes : Spinoza
ybXEYXdD8gY	1	323	563000	4745		8	Le Coup De Phil' #2 - Le Prince de Machiavel
U5fNhPmBZJ8	1	1099	504000	1095		8	L'incroyable histoire d'Aristote : du disciple à la légende
NWo0sTbIHr4	1	283	486000	4380		8	Le Coup de Phil' #7 - Le Contrat Social de Rousseau
eg6yd-P90T8	1	254	469000	4380		8	Le Coup de Phil' #12 - L'Epicurisme d'Epicure
lyiTzXZfDXk	1	425	452000	3650		8	Le Désir de Schopenhauer - Le Coup de Phil' #22
yp_UUPR6gfg	1	1061	429000	1095		8	La vie de Socrate (et sa face cachée)
c67GEYsM2yA	1	337	417000	3285		8	L'Habitus de Pierre Bourdieu - Le Coup de Phil' #27
2U2SAAH1tKg	1	1152	416000	1825		8	Je suis la routine de Marc Aurèle pendant 30 jours (ou presque)
QTjRNX9sBEE	1	287	405000	3285		8	[Réupload] Le Coup de Phil' #6 - Le Cogito de Descartes (Cogito Ergo Sum)
XvaB1eER8E8	1	1049	399000	1825		8	Mon problème avec la liberté d'expression
5uCXsCbhDtk	1	1176	384000	730		8	La vie du philosophe le plus puissant du monde : Marc Aurèle
b9FHAuO65aw	1	2482	501000	2190		11	Hold Up - La vérité c'est important !
jg3gG1X8L08	1	2480	464000	1460		11	Idriss Aberkane ATOMISE la zététosphère [TdF 6.6]
jIFPEauoEPs	1	3470	354000	1825		11	Trajectoire vers le complotisme d'un sociologue | Laurent Mucchielli (Tronche de Fake 6.2)
3ObKKkToWpI	1	8521	319000	3285		11	La Tronche en Biais + Stop Mensonges (TenL40 partie 2)
-dr5It4xr98	1	704	303000	4380		11	Un peu de méthode (Introduction à la zététique) - La Tronche en Biais, épisode Pilote
7Cs-AMjyVbM	1	974	302000	2555		11	Homéopathie : Les preuves d'efficacité - Tronche de Fake 4.3
UPMKUNFkYGY	1	1528	295000	2190		11	Le virus, le Nobel & le complot - Tronche de Fake 5.3
pUpTPaouP6c	1	4064	290000	1095		11	Netflix, l'apocalypse et les pseudosciences [TdF8.1]
2RbhqFhwYyw	1	1563	290000	2555		11	La rhétorique des homéopathes - Tronche de Fake #4.5
kGDLDljaYxg	1	925	276000	2555		11	Homéopathie : les Principes - Tronche de Fake #4.1
HzYKPsSQySY	1	1515	271000	2190		11	Virus & pseudosciences (Tronche de Fake 5.2)
WxNQp0fDFg0	1	7481	256000	2555		11	"Métaphysique et Zététique" Entretien Sceptique avec Sardoche
hKTc5U6IhAY	1	2737	238000	1825		11	Ce cours d'homéopathie à l'UNIVERSITÉ est-il une catastrophe ?
RxjEPKe05as	1	963	234000	2555		11	Homéopathie : Le placebo - Tronche de Fake #4.4
E2VoFFUFWaY	1	4666	225000	1095		11	Fausse expertise chez les anti complotisme ? [TdF9.1] Marie Peltier & Stéphanie Lamy
DKHJJjUOy98	1	3165	214000	1460		11	France Soir, JDM, et le complot des Fact Checkers
Hf-KkI2U8b8	1	856	211000	4015		11	La dissonance cognitive -- La Tronche en Biais #3
fCUIlQcZ8tU	1	881	178000	4015		11	La Méthode Hypercritique - La Tronche en Biais #2
DkWHv942xJU	1	6416	175000	2555		11	Dieu, les preuves, la foi & la raison -- Entretien Sceptique#04
MEEa3VDYInY	1	6934	172000	2920		11	Science : la question des origines (Etienne KLEIN) - TenL#62
W-kUwe1z85A	1	1745	169000	1460		11	Il ne faut pas critiquer l'homéopathie à l'Université de Lorraine ? [NB: Affaire réglée]
-6uGz7PojHU	1	395	161000	2555		11	Le truc qui pourrit tous les débats
6cxEu-OP5mM	1	924	159000	4015		11	Les Biais de Confirmation - La Tronche en Biais #5
ze7oPCCmzWQ	1	7477	157000	1825		11	Les Théories du 11 Septembre [TenL 104] -- Nuit Zététique 01
hxYYVMqhk28	1	655	157000	1460		11	Trois actions judiciaires pour La Tronche en Biais
5lXIK_4tpDs	1	851	150000	3650		11	L'appel à la nature - La Tronche en Biais #7
qUqC712Lupc	1	2153	144000	1460		11	La faculté de pharmacie défend-elle une pseudoscience ?
C9bLMf6Q-qk	1	627	141000	2190		11	Pour en finir avec l'homéopathie - Tronche de Fake 4.8
krFrmzWBMwA	1	1437	127000	3650		11	Le Scepticisme au Moyen-Âge
MXWgNfIeYVA	1	533	120000	1460		11	Le HARCELEUR a toujours raison
uIcTlgT7044	1	1193	117000	1460		11	Il y a des raisons de croire en Dieu
31qBTKGf2Gk	1	1021	115000	3650		11	L'essentialisme - La Tronche en Biais #6
iJR1YIBttew	1	704	113000	2555		11	Y'en a marre des zététiciens !!
2msN0dbn2Y4	1	723	111000	4015		11	La Rationalisation -- La Tronche en Biais #4
vzJAvChiozY	1	712	110000	1460		11	Chers complotistes — Rien de personnel
KPKPDdCtNbQ	1	471	107000	4015		11	La "vérité" scientifique - Le Point dans la Tronche #2
tSyBWtdJCLk	1	582	102000	1460		11	Homéopathie à l'Université : soyons raisonnables
hRoHfeNyTk8	1	2173	101000	3285		11	Esprit critique es-tu là ?
07E2MysDPQg	1	1719	97000	730		11	Arnaque, GUERLAIN et Science Quantique
lMbecboMPzY	1	2591	95000	2190		11	Comment réagir à l'irrationnel ? (Vidéo chorale)
Xluyg1v167k	1	1588	94000	730		11	France Inter : Pseudosciences, faux experts & censure
zWK-H-clP9o	1	425	93000	2190		11	Votre colère ne vous donne pas raison
12SExERmh2Q	1	1098	93000	730		11	Que vaut vraiment La MEDITATION de Pleine Conscience ? [PSNC]
nAuwfVY9JIQ	1	342	92000	730		11	Plagiat en science - le douloureux cas Etienne Klein [Zet'NEWS]
Yuxz7gmuQeE	1	4249	91000	2555		11	Vivre une anomalie : Expérience du Paranormal (Le Bénéfice du doute #3)
tVY37RcYvyQ	1	2078	88000	1460		11	Les zététiciens qui doutaient devant leur télé à l'intérieur de votre écran
y8KZs1De6Jg	1	1151	77000	1825		11	Réponse aux critiques contre les Zététiciens
MlB9Oq6XT0Y	1	885	75000	2555		11	La grande menace qui pèse sur la vérité
jkGyHezXeGI	1	6045	74000	270		11	Le problème avec le complotisme - Conversation avec Greg Tabibian
eQkFnFw_tWA	1	3160	28000	365		120	Implications philosophiques de l'IA (1) - Claudine Tiercelin (2024-2025)
aAhv9FfnMTo	1	7333	16000	365		120	De la nature humaine (1) - Claudine Tiercelin (2024-2025)
RigL1AETLtU	1	2952	9000	365		120	Implications philosophiques de l'IA (2) - Claudine Tiercelin (2024-2025)
BwSLmqRWdI4	1	187	8400	1460		120	Les principes de l'épistémologie (1) - Claudine Tiercelin (2017-2018)
GdhQH9-OsJ4	1	2576	6300	365		120	Implications philosophiques de l'IA (13) - Claudine Tiercelin (2024-2025)
LOaw3XHTw3g	1	3102	5200	365		120	Implications philosophiques de l'IA (3) - Claudine Tiercelin (2024-2025)
XxDv1wrdFUA	1	5376	4500	365		120	De nouveaux défis pour la métaphysique - Claudine Tiercelin (2025)
EMlgkwOlk7U	1	4260	4400	365		120	Philosophie du langage et de l’esprit (1) - François Recanati (2024-2025)
aTJSUPU9Yes	1	7405	3900	1095		120	Scepticisme et connaissance : de nouveaux défis (1) - Claudine Tiercelin (2022-2023)
ofDV_aMhyGY	1	7271	3700	365		120	De la nature humaine (3) - Claudine Tiercelin (2024-2025)
Rt7LBuhyNcA	1	4136	3400	1460		120	Dans le labyrinthe : nécessité, contingence et liberté chez Leibniz (1) - J. Bouveresse (2008-2009)
MYlqsaPAguM	1	3795	3400	1460		120	Les principes métaphysiques (1) - Claudine Tiercelin (2018-2019)
P9MsMYbm4tM	1	2882	3300	365		120	Implications philosophiques de l'IA (4) - Claudine Tiercelin (2024-2025)
8RMwrpQTAw4	1	4787	3100	365		120	De la nature humaine (2) - Claudine Tiercelin (2024-2025)
u3OMgsPsBRg	1	3400	2800	365		120	Implications philosophiques de l'IA (9) - Claudine Tiercelin (2024-2025)
pKAHE7p5EOc	1	2415	2600	365		120	Implications philosophiques de l'IA (7) - Claudine Tiercelin (2024-2025)
oomeYIwc-3k	1	7447	2400	730		120	Scepticisme et connaissance (suite et fin) (1) - Claudine Tiercelin (2023-2024)
l0jDXC4o9fo	1	3472	2300	1460		120	Philosophie du langage et de l’esprit (4) - François Recanati (2022-2023)
d8u1_28Z6G0	1	2889	2300	365		120	Implications philosophiques de l'IA (5) - Claudine Tiercelin (2024-2025)
47iyMKTGCyI	1	5436	2300	1095		120	La connaissance métaphysique de la nature (1) - Claudine Tiercelin (2011-2012)
A3RaYESpdyY	1	2599	2200	1460		120	Les principes de l'épistémologie (3) - Claudine Tiercelin (2017-2018)
vBJsTKn8D60	1	7421	2100	365		120	De la nature humaine (5) - Claudine Tiercelin (2024-2025)
P7406NGcm_c	1	8018	2100	365		120	De la nature humaine (9) - Claudine Tiercelin (2024-2025)
tblPSh5RFIY	1	4950	2000	365		120	De la nature humaine (12) - Claudine Tiercelin (2024-2025)
ialtxm17EII	1	2434	2000	365		120	Implications philosophiques de l'IA (6) - Claudine Tiercelin (2024-2025)
nkp31anWozI	1	4504	1900	365		120	De la nature humaine (4) - Claudine Tiercelin (2024-2025)
jmrvW6XWrdo	1	2812	1900	365		120	Implications philosophiques de l'IA (8) - Claudine Tiercelin (2024-2025)
Z2alLiObhIM	1	5502	1900	365		120	Philosophie du langage et de l’esprit (2) - François Recanati (2024-2025)
ItAHfBM5MYM	1	4964	1900	365		120	De la nature humaine (6) - Claudine Tiercelin (2024-2025)
m9mXluglcI0	1	7242	1700	1095		120	Scepticisme et connaissance : de nouveaux défis (2) - Claudine Tiercelin (2022-2023)
jbVuwn_rEaI	1	479	324000	2920		121	Comment faire une introduction ?
IVENiJzb5Rw	1	839	266000	3285		121	Le procès de Socrate #ÇaTourneMal
Bj--D6n7fVA	1	431	260000	3285		121	5 astuces pour l'explication de texte au Bac Philo
1XcmGcP-rW8	1	691	239000	2555		121	Qu'est-ce que le Contrat Social ?
gNfi6c78f7Y	1	421	147000	1460		121	Révisions bac philo : la Science
fpUKEq17CtU	1	274	146000	1460		121	Révisions bac philosophie : La Nature
7XcBIyaAPQc	1	327	145000	1460		121	Révisions bac philosophie : La Justice
62UQ2aR53X4	1	372	127000	1460		121	Révisions bac philo : La Vérité
Q4NuG5lywIg	1	298	126000	3285		121	C'est quoi cette histoire de caverne ?
sTgGbN_-gMA	1	338	123000	1460		121	Révisions bac philosophie : L’Etat
Ukq3luR2CDk	1	341	119000	1460		121	Révisions bac philo : la raison
KbwfLTFXJKQ	1	434	107000	1460		121	Révisions bac philo : Le Devoir
XoxHelQTxQw	1	265	100000	1460		121	Révisions bac philosophie : La Conscience
uCfTe7mOyMs	1	363	91000	1460		121	Révisions bac philosophie : La Liberté
ppx4E0JgVYc	1	343	91000	1460		121	Révisions bac philo : la religion
jGzTHOM0CV0	1	871	88000	365		121	BAC : Faire une dissertation de philo de A à Z 🤓
nnZWEzq9HvU	1	303	79000	1460		121	Révisions bac philosophie : L’art
N7gAU1gU2TY	1	531	79000	2920		121	Comment réviser la philo au Bac ?
Smcce1qtEGA	1	832	70000	2920		121	La connaissance chez Kant
A7ueRNQSjrY	1	275	68000	1460		121	Révisions bac philosophie : La technique
_anv06DkX0I	1	431	65000	1460		121	Révisions bac philo : Le Bonheur
zrDmiFu85r0	1	419	63000	2555		121	Qu'est-ce que l'utilitarisme ?
bWFc6m5JMn0	1	281	62000	1460		121	Révisions bac philo : le Langage
OZKIjNSBFAg	1	408	60000	1460		121	Révisions bac philosophie : Le Temps
glT39P-KdkE	1	336	59000	2920		121	Comment faire un plan ?
RfD3gJYB4fU	1	291	57000	1460		121	Révisions bac philosophie : L’inconscient
qvO65h3ITjw	1	343	48000	1460		121	Révisions bac philosophie : Le Travail
twU3E5014wM	1	210	40000	3285		121	A quoi ça sert la Philo ?
Hg8ToxbUlNk	1	464	40000	1460		121	La méthodologie pour réussir son épreuve de Philosophie au Bac !
zrpQDThupUs	1	1458	38000	2190		121	L'Emile de Rousseau
4hRWME73HtA	1	512	22000	2555		121	Réviser la philo en moins de 3h !
uXyFnC_JjVo	1	420	19000	1825		121	PhiloMas #6 : Saint-Augustin
EQLlK_KdHEw	1	639	19000	2920		121	La recette du bonheur, version Stoïciens
OJ0fFj6yQsU	1	525	18000	3285		121	La Gestation pour Autrui, c'est quoi le problème ?
tov5u1fHZPI	1	314	16000	1825		121	philoMas #7 : Saint-Thomas d'Aquin
pt0BaCekruQ	1	575	16000	2190		121	5 conseils pour commencer la Philo
bv5hGA2NXVI	1	337	16000	365		121	C'est quoi une problématique ? Comment la trouver ? (Dissertation, Bac, Méthode claire)
O-k_GHptkEE	1	362	16000	2190		121	Qu'est-ce que la volonté générale ?
O5qnvPGfjyg	1	642	14000	2920		121	Le Prince dans Game of Thrones ? Machiavel feat G.R.R Martin
MQ93U7_-VXc	1	595	14000	2555		121	4 philosophies qui dérangent
sh3RD-nCTrY	1	1114	13000	2190		121	Qu'est-ce que le Minimalisme ?
I3k-8CbHHwg	1	230	13000	180		121	Tu ne comprends RIEN au sujet ? Voici quoi faire
FZh1SQb-RnU	1	1144	12000	2190		121	Spinoza et le traité theologiquo-politique #Fun
WNxoHSnP95Y	1	678	10000	730		121	La Démocratie : le Meilleur des Régimes ? 🤔
yMbONchrUhY	1	875	9400	2555		121	5 astuces pour travailler efficacement !
Z3VW1mCjTCE	1	373	9300	2920		121	L'épreuve de philo au bac #çatournemal
OonO-eGmbwk	1	2405	1300000	365		122	Les 5 mécanismes psychologiques qui empêchent d'être heureux - Dialogue avec Thomas d'Ansembourg
RJ_Poi-zAvU	1	3902	380000	730		122	Inventer une sagesse à hauteur d'homme - Dialogue avec André Comte-Sponville
gZBCFHBezIE	1	2557	288000	1095		122	Par delà la sagesse - Dialogue avec Jean-Luc Giribone
orOxuIHT_vc	1	2977	254000	365		122	Les clés d’un philosophe inspiré pour mieux vivre - Dialogue avec Charles Pépin
KXGrOsy4uEY	1	3218	213000	1460		122	Le bonheur est caché dans un coin de votre cerveau 🧠✨ - Dialogue avec @FabienOlicard
F0-uY9yhKmg	1	3087	140000	365		122	Les piliers de la sagesse - Dialogue avec Frédéric Lenoir
XLiZxYAZ_yo	1	5035	116000	14		122	Comprendre l'implacable logique du trauma - Dialogue avec Flavie Flament
Yq_a6KVRB-4	1	4045	104000	730		122	Pour une éducation à la liberté et à l'amour - Dialogue avec Pierre Vesperini
PKLMJitdGfA	1	2642	79000	730		122	Le cerveau, la conscience et la mort - Dialogue avec Stéphane Allix
xyYwkNYfGPE	1	2492	71000	180		122	La quête d'un bonheur préfabriqué bousille votre santé mentale - Dialogue avec Louise Aubery
rRaEhiKsiXo	1	2912	67000	300		122	S'ouvrir à la sagesse universelle - Dialogue avec Teresa Robles
b-LVvskLZNc	1	5085	56000	180		122	Influence et manipulation : s'en protéger, les utiliser éthiquement - Dialogue avec Marwan Mery
ZCoUhSAiky8	1	2029	48000	1460		122	La philosophe qui nous réconforte - Dialogue avec Marie Robert
QxuYdJdh6yQ	1	3355	37000	2190		122	Neurosciences pour sortir de l'effondrement — La crise écologique — Sébastien Bohler — Dialogues #3
H1-8zPyZYrU	1	3435	37000	730		122	Et si on s'était trompé sur Marc Aurèle ? - Dialogue avec Pierre Vesperini
01Z5G7SmGLg	1	3372	37000	30		122	L’extase et la joie - Dialogue avec Benjamin Couchot
FDFAdfbt1d4	1	3753	34000	210		122	Les victimes ont avant tout besoin que justice soit rendue - Dialogue avec Laurence Devillairs
6t37w0gUm2Q	1	3012	292000	3650		123	Emmanuel Kant (1/5) : Critique de la raison pure
IEqCLFIRFh4	1	4961	255000	3285		123	CARL GUSTAV JUNG (1875-1961) – Une vie, une œuvre [1985]
6xatl_FL85g	1	2908	245000	2920		123	L'Éthique de Spinoza (1/4) : De Dieu
E-kkOsU5qPY	1	4815	238000	3285		123	BARUCH SPINOZA (1632-1677) – Une vie, une œuvre [1986]
GaHTJzjwgZ8	1	1475	235000	3650		123	Albert Camus, entretien et lecture d'un fragment de L'Homme révolté
byt5bgadD20	1	2983	170000	3650		123	L'absurde (1/5) : Albert Camus
mT8Nr7Oh9DI	1	1663	159000	3650		123	Le nihilisme (1/5) : Le nihilisme dans la pensée grecque antique
JMznMbdsFQk	1	5005	146000	3650		123	ARTHUR SCHOPENHAUER (1788-1860) : Franc-tireur de la philosophie – Une vie, une œuvre [1988]
bJbWACqZ71A	1	3026	143000	3285		123	Être et Temps de Heidegger (1/4) : Qu'est-ce que le Dasein ?
dISPMZlBilQ	1	4660	136000	3285		123	PLATON (vers 428-348 av. J.-C.) ou le commencement – Une Vie, une œuvre [1987]
AZt2j4O6Rl4	1	810	136000	3285		123	La leçon de Marcel Proust selon Roland Barthes
X-XZ_Ac7E4c	1	3001	127000	3650		123	Schopenhauer (1/5) : L'homme
R79d4OhwPjU	1	3510	123000	3285		123	Albert Camus (I) (1/5) : L’homme
uoBxiN3uDOo	1	3230	120000	3650		123	NIETZSCHE contre FOUCAULT — Par Jacques BOUVERESSE (France Culture, 2016)
xoCBYvfMsVo	1	3587	119000	3285		123	LÉON TOLSTOÏ (1828-1910) : De l'amour de la vie à la quête de la perfection [2009]
gK3R6jLuqWU	1	4751	116000	3285		123	SAINT AUGUSTIN (354-430) – Une vie, une œuvre [1987]
pweGf4jRegw	1	4959	107000	3285		123	GEORG WILHELM FRIEDRICH HEGEL (1770-1831) – Une vie, une œuvre [1995]
e3S0WTporOI	1	3605	107000	3285		123	PROUDHON (1809-1865) : Un penseur inconfortable – Une vie, une œuvre [2009]
IdC_VrOsaNA	1	3100	105000	3285		123	Sénèque, Lettres à Lucilius (1/4) : Qu'est-ce que la philosophie stoïcienne ?
3jROFogsIe0	1	3561	105000	3285		123	Montaigne philosophe (1/5) : Montaigne philosophe
uxx3iOtbQew	1	767	104000	3285		123	La leçon de Marcel Proust selon Marguerite Duras
KlotHkckOsE	1	3297	104000	2920		123	Radioscopie : André Malraux [1974]
yomv4bSWFR4	1	3592	103000	3650		123	Albert Camus – L'art de la révolte
Pc2w-9DR4w0	1	3093	103000	3285		123	Deleuze et la littérature (1/4) : Sous les signes de Proust
xvmiCqrYqWo	1	4819	102000	3285		123	SOCRATE (vers 470-399 av. J.-C.) – Une vie, une œuvre [1987]
oDejFqDMBfk	1	3542	102000	3285		123	Dostoïevski (1/4) : Une vie de Dostoïevski
d1M9EwIJH5k	1	3584	101000	3285		123	Devenir soi avec Kierkegaard (1/4) : L’esthète et le séducteur
iOHaFG6pUBM	1	7191	100000	3650		123	Analyse spectrale de l'Occident : Friedrich Nietzsche
1T7OS-RUEus	1	4943	97000	3650		123	EMMANUEL KANT (1724-1804), ou l'amour fou de la métaphysique – Une vie, une œuvre [1986]
TFMgkSn914M	1	2989	94000	2920		123	L'Éthique de Spinoza (2/4) : De l'esprit
R2u9HCdSlMM	1	3081	94000	3285		123	La Critique de la raison pure (1/4) : Le monde : entre déterminisme et liberté
yoTqCmRu4VE	1	2937	91000	2920		123	L'Éthique de Spinoza (3/4) : Affects et servitude
V4Nf16Ve35c	1	3486	91000	3285		123	BOUDDHA (vers 566-486 av. J.C.) – Une vie, une œuvre [2013]
tYtIJBW8tcg	1	4950	86000	3285		123	Une vie, une œuvre : Jacques Lacan (1901-1981)
LlmYY8AERs4	1	4884	85000	3285		123	ÉPICURE (vers 342-270 av. J.-C.) ou la fin du désir – Une Vie, une œuvre [1990]
WV_iwlVD1qk	1	5146	84000	3285		123	NICOLAS MACHIAVEL (1469-1527) – Une vie, une œuvre [1991]
B10Kc0M5hZc	1	5102	84000	3285		123	Une Vie, une œuvre : Hannah Arendt, un monde en partage (1906-1975)
zV1qD_sJH9s	1	3029	82000	3650		123	Emmanuel Kant (2/5) : Écrits moraux, Critique de la raison pratique
7fJkFWDziY4	1	3591	82000	3650		123	Albert Camus – L'Étranger
yTWzTlyLnIE	1	4858	81000	3285		123	GEORGE ORWELL (1903-1950) – Une vie, une œuvre [1997]
jdBIZcb-P3Y	1	388	81000	3285		123	Albert Camus présente Les Possédés au Théâtre Antoine (1959)
12Fr-I42dsI	1	5008	80000	3285		123	PYTHAGORE (vers 580-495 av. J.-C.) : Les mystères d'Apollon – Une vie, une œuvre [1987]
Xn0hBCwOuR8	1	3164	79000	3650		123	Emil Cioran (1/4) : Penser contre soi
oo01qPbFMH0	1	2888	75000	2920		123	L'Éthique de Spinoza (4/4) : De la liberté humaine
Q7Ga18yP4zg	1	4795	75000	3285		123	Une Vie, une œuvre : Pablo Picasso (1881-1973)
kQhm9IYbHgo	1	7176	74000	3285		123	Analyse spectrale de l'Occident : Fiodor Dostoievski
_E2tNhzK7KA	1	5104	73000	3285		123	Une Vie, une œuvre : Arthur Rimbaud (1854-1891), la dernière innocence et la dernière timidité
srHuelquRps	1	5332	72000	3285		123	TCHOUANG TSEU (370-287 av. J.C.) : Le geste et la parole – Une Vie, une œuvre [2004]
DYl9OeKzmH8	1	3247	72000	3650		123	Le monde de Schopenhauer Livre I (1/4) : Comment distinguer le vrai du faux ?
gD-59omYU9Y	1	4813	71000	3285		123	Une Vie, une œuvre : Henri Matisse (1869-1954)
LD3LQubHt6Q	1	3561	70000	3285		123	DIOGÈNE DE SINOPE (vers 413-327 av. J.-C.) : Le chien royal – Une Vie, une œuvre [2011]
46mUMjJ7ph4	1	4969	70000	3285		123	MIKHAÏL BAKOUNINE (1814-1876) ou l'ouragan révolutionnaire – Une vie, une œuvre [1994]
ruQH36RQoZ4	1	3434	69000	3285		123	Roland Barthes (1/5) : Mythologies
MGi6umnJC_M	1	4936	69000	3285		123	MAÎTRE ECKHART (vers 1260-1327) – Une vie, une œuvre [1994]
HYmJ6F9Dmz4	1	4908	69000	3285		123	ROMAIN GARY (1914-1980), l'insaisi – Une vie, une œuvre [1993]
6z5Fs_xnIH0	1	3159	68000	2920		123	Radioscopie : Raymond Aron [1969]
PDK5n4r6k4I	1	2989	67000	3650		123	Schopenhauer (2/5) : Le pessimisme
FNRmKEQzn7E	1	3540	67000	3650		123	Jean-Paul Sartre I (2/5) : L'Etre et le Néant
rORjZ2ol3kc	1	5091	66000	3285		123	Une vie, une œuvre : Émile Zola (1840-1902), la fabrique d'une œuvre
4xyia4_gjhI	1	3607	66000	2920		123	LUDWIG WITTGENSTEIN (1889-1951) – Les Vendredis de la philosophie [2008]
2j45t6l7gmI	1	3004	65000	3285		123	Dostoïevski (1/4) : l'Idiot
N0qO0vhLhSs	1	3628	63000	2920		123	Marcel Proust à Paris (1/3) : À la recherche du faubourg (avec Roland Barthes)
a6KMzq144xE	1	3489	62000	3285		123	Marx (1/5) : Rencontre avec Karl Marx
FXlc0KvfJ9I	1	3553	62000	3285		123	« Être et temps » (1/5) : Dasein, authenticité, déchéance
DN5W_zJT_Os	1	3502	62000	3285		123	Michel Foucault (2/5) : Les Mots et les choses
9szVWlR19is	1	4913	62000	2920		123	GALILÉE (1564-1642) – Une vie, une œuvre [1986]
0OyE386RO3s	1	4600	62000	3285		123	VIRGINIA WOOLF (1882-1941) – Une vie, une œuvre [1998]
oQ3CkQi0aZc	1	3019	61000	3650		123	Emmanuel Kant (3/5) : Écrits esthétiques, Critique de la faculté de juger
b3nIw164jbA	1	5275	61000	3285		123	CICÉRON (106-43 av. J.-C) – Une vie, une œuvre [2006]
HK0NmqLodpw	1	4846	61000	3285		123	Une vie, une œuvre : Sigmund Freud (1856-1939)
2urAjALI-rg	1	3562	61000	2920		123	DELEUZE ET GUATTARI – Les Vendredis de la philosophie [2007]
In_MlJ8oP1A	1	5375	60000	3285		123	THUCYDIDE (vers 460-397 av. J.-C.) ou l'histoire la plus vraie – Une vie, une œuvre [1997]
gyYYMHtNtcg	1	2812	59000	2920		123	Les Pensées de Pascal (1/5) : Le contexte intellectuel de la rédaction des Pensées
XKRYgHNirgE	1	3550	59000	3650		123	Jean-Paul Sartre I (1/5) : Vie et biographie
nJQz_b84bLc	1	4988	58000	3285		123	RENÉ DESCARTES (1596-1650) et la révolution cartésienne – Une vie, une œuvre [1988]
LZb3WL2Z9_c	1	5372	58000	3650		123	Une Vie, une œuvre : Emil Cioran, ou les nuits suspendues (1911-1995)
gVtAm-3rb4Y	1	3587	57000	2920		123	SIMONE DE BEAUVOIR (1908-1986) – Une vie, une œuvre [2008]
Qg6FnPErTec	1	3464	57000	2920		123	L'autre Spinoza (1/5) : Liberté, multitude et laïcité, le 'Traité Théologico-Politique'
UumTBffKlig	1	2985	55000	3285		123	Être et Temps de Heidegger (2/4) : La métaphysique a-t-elle oublié l’Homme ?
UWWegDECktU	1	3559	54000	3650		123	Albert Camus – Le Mythe de Sisyphe (1/2)
sonoNaZjQCg	1	2962	52000	3650		123	Schopenhauer (4/5) : Schopenhauer et Nietzsche
m8C7GwbabMo	1	4922	52000	3285		123	FERNANDO PESSOA (1888-1935) : Celui qui était personne – Une vie, une œuvre [1987]
f41F3WyCsEU	1	5026	52000	3285		123	LÉONARD DE VINCI (1452-1519) : La curiosité omniprésente – Une vie, une œuvre [1992]
BM9zjuVc7X0	1	3502	52000	2920		123	William Shakespeare (1/4) : Sa vie son œuvre
8vFaLnXo754	1	5181	52000	3285		123	FRANZ KAFKA (1883-1924) – Une vie, une œuvre [1987]
WEMAPc-ql6s	1	3579	51000	3285		123	JÉSUS-CHRIST (vers 7 av. J.-C. - 30 ap. J.-C.) – Une vie, une œuvre [2012]
H7I3hY3Na5U	1	3093	51000	3285		123	La Critique de la raison pure (2/4) : Qu’est-ce qu’une chose en soi ?
G9j2SiLRMBE	1	2898	51000	3650		123	Schopenhauer (3/5) : La métaphysique
dpNE6buk7V0	1	5050	49000	3285		123	FRANÇOIS RENÉ DE CHATEAUBRIAND (1768-1848) – Une vie, une œuvre [1996]
DmRRgmYC4hI	1	2944	49000	3285		123	Le Crépuscule des idoles (1/4) : Philosopher en maniant le marteau
36_3-5SJwgo	1	5095	49000	3285		123	EDGAR ALLAN POE (1809-1849) – Une vie, une œuvre [1999]
UY6EZsKqb8w	1	4459	48000	3285		123	Une Vie, une œuvre : Gaston Bachelard, une enfance parmi les eaux (1884-1962)
R-hiVmJ3TKo	1	5296	48000	3650		123	Une Vie, une œuvre : Samuel Beckett (1906-1989)
KKVa87T-KTQ	1	3586	48000	3285		123	Montaigne philosophe (2/5) : La fable de l'identité
5b0mo3grJFg	1	3560	48000	3650		123	Jean-Paul Sartre (1/4) : Le garçon de café : L'Être et le Néant
fzckeZeowgI	1	5084	47000	3285		123	Une Vie, une œuvre : Amedeo Modigliani (1884-1920)
dSjvLsVL6rY	1	5233	47000	3285		123	BLAISE PASCAL (1623-1662) ou la raison désabusée – Une vie, une œuvre [1992]
_5nDQm5wN60	1	5044	47000	3285		123	Une Vie, une œuvre : Anton Tchekhov (1860-1904)
oy4kZ2WBY2M	1	755	46000	3285		123	La leçon de Marcel Proust selon Nathalie Sarraute
hdy8f7Kl46c	1	3521	46000	2920		123	Retour sur le LIBRE ARBITRE – Les Vendredis de la philosophie [2008]
QNJkswN2HyQ	1	1635	46000	3650		123	Le nihilisme (2/5) : La pensée du rien
JZKxjnQj7wU	1	3401	46000	3285		123	ÉTIENNE DE LA BOÉTIE (1530-1563) – Une vie, une œuvre [2010]
4-x264RMYgA	1	3148	46000	3285		123	Guy Debord (1/4) : L’art de déplaire
qLPOT-4N8jI	1	5106	45000	3285		123	Une vie, une œuvre : Georges Bernanos (1888-1948), le dernier témoin de la pitié sacrée [1987]
NSvK_xweQOI	1	3076	45000	3285		123	Silence ! (1/4) : Camus et le silence déraisonnable du monde
BmXQMWNFSIk	1	3230	45000	3285		123	Bergson, tout simplement (1/4) : Les premiers textes
-B1Oesr7ssU	1	5033	45000	3285		123	THOMAS HOBBES (1588-1679) : Philosophe défiguré – Une vie, une œuvre [1985]
mBkyXgcxYOo	1	2947	44000	3650		123	Schopenhauer (5/5) : L'esthétique
Lrxc1t95qWY	1	4850	44000	3285		123	DANTE ALIGHIERI (1265-1321) : Le voyage de Dante – Une vie, une œuvre [1986]
niZqhcKBdLw	1	4976	43000	2920		123	DŌGEN ZENJI (1200-1253) : Moine zen – Une vie, une œuvre [1998]
rsjEGCtNppQ	1	3532	42000	3285		123	Préhistoire de la pensée (1/5) : Parménide
rjvG4l6AvKY	1	2952	42000	3650		123	L'absurde (2/5) : Samuel Beckett
rg6yIqIO-PU	1	4994	42000	2920		123	Une vie, une œuvre : Raymond Aron, entre ruse et raison (1905-1983)
mTeS_BoTrHY	1	2959	42000	3650		123	L'absurde (5/5) : Franz Kafka
cvHhuJSt8Q0	1	3572	42000	3285		123	Une Vie, une œuvre : Michel Foucault, ou les jeux de la vérité (1926-1984)
Fse7exX_fLI	1	5158	42000	3285		123	Une Vie, une œuvre : René Char (1907-1988)
ZzqPKYiEoYM	1	3636	41000	3285		123	MOÏSE : Au-delà du mystère – Une vie, une œuvre [2015]
QZl29zraaf0	1	3012	41000	3650		123	Emmanuel Kant (4/5) : Le problème du mal radical
aypQFMuHozM	1	3147	40000	3285		123	Deleuze et la littérature (3/4) : Kafka, pour une littérature mineure
NH4IlQGWBLY	1	3585	40000	3285		123	Proust à contretemps (1/5) : Les intermittences du cœur
CvHOBoIpJB8	1	2980	40000	3285		123	Philosophie japonaise : L'École de Kyōto
BdWXqfOlr_o	1	3566	40000	3285		123	HÉRACLITE (vers 544-480 av. J.-C.) : À contre courant – Une vie, une œuvre [2009]
60NGfCp_DQs	1	4836	40000	3285		123	HOMÈRE (VIIIe siècle av. J.-C.) : L' Iliade, la divine colère d'Achille – Une vie, une œuvre [1995]
YXspOZ76c3c	1	4998	39000	3285		123	Une Vie, une œuvre : Ernest Hemingway (1899-1961)
g3NoJ3SqPAc	1	3564	38000	3285		123	Une Vie, une œuvre : Paul Ricœur (1913-2005)
DOXEQ-s8Xgg	1	4822	38000	3285		123	GOETHE (1749-1832) – Une vie, une œuvre [1989]
yTZgev8g3Ng	1	5203	37000	3285		123	LE CARAVAGE (1571-1610) : Fils de Méduse – Une vie, une œuvre [1998]
tGzzOJ9POaQ	1	3004	37000	3285		123	Être et Temps de Heidegger (3/4) : À la recherche de la vie quotidienne
kdjYQblW_MY	1	3536	37000	3285		123	Roland Barthes (5/5) : Fragments d’un discours amoureux
azI42aXZps8	1	3514	37000	3285		123	Albert Camus (I) (2/5) : Caligula
NSdBqsuq4AU	1	3530	37000	3285		123	GUSTAVE FLAUBERT (1821-1880) : Une apparition – Une vie, une œuvre [2007]
nuoC_0zRVZA	1	3567	36000	3650		123	Jean-Paul Sartre (4/4) : L'humaniste : L'existentialisme est un humanisme
XSd-px-FrM0	1	3535	36000	2920		123	Marguerite Duras (1/4) : Vivre et écrire
UJZPfRZtn3M	1	3426	36000	3285		123	Une Vie, une œuvre : Kateb Yacine, le poète errant (1929-1989)
Rq85rXtah00	1	3940	36000	2920		123	CHATEAUBRIAND : Portrait souvenir [RTF, 1963]
QaFUcL1Fq10	1	5064	36000	3285		123	IGNACE DE LOYOLA (1491-1556) : L'hidalgo du Christ – Une vie, une œuvre [1991]
rVzp8F4Sirs	1	3522	35000	3285		123	RAINER MARIA RILKE (1875-1926), l'Ouvert et la métamorphose – Une vie, une œuvre [2009]
qJaTYBM15LQ	1	3590	35000	2920		123	KANT, œuvre ouverte – Les Vendredis de la philosophie [2008]
oxpuKDrHrWI	1	3554	35000	3650		123	Albert Camus – Noces (1/2)
ly3H8xxBoYQ	1	1629	35000	3650		123	Le nihilisme (3/5) : Schopenhauer et la genèse du nihilisme moderne
jKWA4Lys8Io	1	5026	35000	3285		123	GOTTFRIED WHILHELM LEIBNIZ (1646-1716) – Une vie, une œuvre [1985]
av_gUDk1yMg	1	5147	35000	3285		123	KARL MARX (1818-1883) : Relire Marx – Une vie, une œuvre [1992]
CcCqo22PcEE	1	3103	35000	3285		123	La pensée avant Socrate (1/4) : Parménide
ACQ_lyDvO4s	1	4802	35000	2920		123	Une vie, une œuvre : Maurice Barrès, complexe ou ambigu ? (1862-1923)
6tbtmaU_Gm4	1	4767	35000	3285		123	CHARLES BAUDELAIRE (1821-1867) – Une vie, une œuvre [1999]
lBoe21F-MRg	1	3081	34000	3285		123	Être et Temps de Heidegger (4/4) : Sommes-nous dans le monde ?
jZ7s1SGh38g	1	5291	34000	3285		123	Une Vie, une œuvre : Georges Bataille (1897-1962) [2007]
gPSyG0Cs-Cs	1	5028	34000	3285		123	Une Vie, une œuvre : Vassily Kandinsky, un visage pour l'abstraction (1866-1944)
exjcjdMLCjs	1	4876	34000	3285		123	Une vie, une œuvre : Joris-Karl Huysmans (1848-1907) et le centenaire de 'À rebours'
jgNPpn7YzmA	1	888	358000	1825		124	PLATON - C'est quoi l'AMOUR ?
lvcP9fDWpW8	1	1559	220000	1825		124	DOSTOÏEVSKI - LES CARNETS DU SOUS-SOL
EhwBqSZHQIA	1	3106	208000	1095		124	LE ROMAN D'UNE VIE - DOSTOÏEVSKI
KKSRqzRdBx0	1	2486	173000	1095		124	MARC AURÈLE - PENSÉES POUR MOI-MÊME
qeq28EMWRMA	1	3464	164000	1460		124	LE ROMAN D'UNE VIE - SPINOZA
SQy7y5Iozs0	1	976	152000	60		124	La meilleure façon de rater sa vie...
Xy4wBYIMZlA	1	2980	150000	1095		124	SPINOZA - ETHIQUE
w7ElGKp_Qow	1	2895	143000	730		124	SPINOZA - "DIEU, CET ASILE DE L'IGNORANCE"
nP2gQI9G4c0	1	972	141000	1825		124	KANT - C'est quoi la raison pure ?
dodiBVQ4uqM	1	2955	140000	730		124	KRISHNAMURTI - SE LIBÉRER DU CONNU
cyT10qaOvJQ	1	3916	137000	1460		124	LE ROMAN D'UNE VIE - NIETZSCHE
-0L3ltZwzac	1	2781	123000	730		124	SPINOZA - LES PASSIONS TRISTES
llvU5bRjpfs	1	1441	120000	1825		124	MARCEL PROUST - LA RECHERCHE DU TEMPS PERDU
E-v2eO_m_Fg	1	1003	120000	1825		124	BERGSON - C'est quoi la conscience ?
0Y_RRdsr-dE	1	1971	120000	1460		124	HERMANN HESSE - LE LOUP DES STEPPES
TNgEN7yerF4	1	2986	118000	1095		124	BERGSON - L'ÉVOLUTION CRÉATRICE
5JRrAqgmr4I	1	2310	112000	1460		124	DOSTOÏEVSKI - LES FRÈRES KARAMAZOV
gc3FWgySSEY	1	2766	104000	1095		124	Comprendre Hegel
ERnes4a6m6w	1	939	101000	1825		124	ROUSSEAU - C'est quoi l'amour-propre ?
vcpJtf_w4dk	1	1327	100000	1825		124	L-F. CÉLINE - VOYAGE AU BOUT DE LA NUIT
0qHtJe2Q8Lo	1	1540	100000	1460		124	KUNDERA - L'INSOUTENABLE LÉGÈRETÉ DE L'ÊTRE
hY8-7DeMDd0	1	1480	82000	1825		124	DESCARTES - C'est quoi les Méditations métaphysiques ?
ccZxEpP7XsI	1	1104	78000	1825		124	KANT - C'est quoi le beau ?
qSrvZvjPG_w	1	1396	77000	1825		124	PLATON - C'est quoi la république ?
_ITGtKs056M	1	2438	68000	1095		124	LE CYNISME
YPwgiG8UUFY	1	3186	68000	1095		124	LE ROMAN D'UNE VIE - ALBERT CAMUS
qKXwK8Sj-24	1	1078	66000	1825		124	MONTAIGNE - C'est quoi Les Essais ?
vIkx3sXUw60	1	1559	65000	1825		124	SHAKESPEARE - HAMLET
VkDa3MGYUk0	1	1307	64000	1825		124	SOCRATE - C'EST QUOI L' INJUSTICE ?
5vemE1ebAl0	1	974	64000	1825		124	ARISTOTE - C'est quoi l'éthique ?
bR7p4YXkGWI	1	3417	63000	1460		124	LE ROMAN D'UNE VIE - CÉLINE
EXXh5boR7_o	1	1011	62000	1825		124	HEGEL - C'est quoi la dialectique ?
NBed096e6u0	1	1436	60000	1825		124	ALBERT CAMUS - CALIGULA
GcvDVx9zzlM	1	1535	59000	1460		124	HOUELLEBECQ - EXTENSION DU DOMAINE DE LA LUTTE
4lRbtwaz03E	1	3458	59000	1095		124	LE ROMAN D'UNE VIE - TOLSTOÏ
VHXV9MYGLss	1	1695	58000	1460		124	TOLSTOÏ - LA GUERRE ET LA PAIX
QP_o9y1B1nw	1	955	58000	1825		124	MACHIAVEL - C'est quoi le POUVOIR ? (2)
y7jxXQqUc6Y	1	3219	57000	1095		124	LE ROMAN D'UNE VIE - JÉSUS
jDZqOM7FjWc	1	3366	57000	1095		124	LE ROMAN D'UNE VIE - PLATON
NiGRBncPjFM	1	3243	57000	1095		124	NIETZSCHE - LE DIONYSIAQUE
BxV-HyzI1LA	1	2120	57000	730		124	La bien-pensance
524L8GGgv1s	1	2531	57000	1095		124	SCHOPENHAUER - L'ART D'AVOIR TOUJOURS RAISON
4Tb8hS2zs5Q	1	778	57000	1825		124	SPINOZA - C'est quoi la nature ? (1)
OM8C9Zm8TIk	1	2441	56000	1095		124	ARTHUR KOESTLER - LE ZÉRO ET L'INFINI
EZstWdgpYJg	1	949	56000	1825		124	SENEQUE - C'est quoi le bonheur ?
q3yKNXl2a-w	1	1311	55000	1825		124	STENDHAL - LE ROUGE ET LE NOIR
VXcn0uxvqNQ	1	1507	55000	1460		124	ORWELL - LA FERME DES ANIMAUX
uPNksykMbgs	1	1493	54000	1460		124	MOLIÈRE - TARTUFFE
yiHMPFMCUvo	1	2748	53000	1095		124	MERLEAU-PONTY - L'OEIL ET L'ESPRIT
B99RKKjFwkE	1	3181	52000	1460		124	LE ROMAN D' UNE VIE - BAUDELAIRE
r1_7iY9ZTlc	1	1498	50000	1460		124	VOLTAIRE - CANDIDE
KQTIFUxVwxo	1	982	50000	1825		124	HANNAH ARENDT - C'est quoi la politique ?
fNfZNj_FRHg	1	1070	49000	1825		124	SCHOPENHAUER - C'est quoi le désir ?
6o82tWTsqbU	1	2338	49000	1095		124	SARTRE - LA NAUSÉE
dO7vE2FIqkQ	1	3261	48000	1460		124	LE ROMAN D'UNE VIE - BOUDDHA
70IULt2KeGc	1	2432	48000	1095		124	ORWELL - 1984
PJdCNc-0Ybk	1	2003	46000	1460		124	SADE - JUSTINE OU LES MALHEURS DE LA VERTU
8qAmXymv7ow	1	3502	46000	1095		124	LE ROMAN D'UNE VIE - VICTOR HUGO
XcGYMExrxy0	1	2495	45000	1095		124	Comment vivre ?
D-fU2DMB8T0	1	1576	45000	1460		124	AYN RAND - Faut-il ne penser qu'à soi ?
3uIjGv6jfSE	1	3015	45000	730		124	PASCAL - PENSÉES
yh4xqiB8K4g	1	1776	44000	1460		124	KAFKA - LE PROCÈS
OL4fFfld9Pw	1	795	43000	1825		124	BLAISE PASCAL - C'est quoi le pouvoir ? (1)
Mf6mt-U1dkA	1	3097	43000	12		124	UMBERTO ECO - LE PENDULE DE FOUCAULT
1SmNftnxS6g	1	1628	43000	1460		124	HUGO - LES MISÉRABLES
__f6A-2NCD4	1	2923	42000	730		124	LUCRÈCE - L'HISTOIRE VRAIE D'UN CLASSIQUE DE LA PHILOSOPHIE
NiWMczh3YKc	1	3218	42000	1095		124	LE ROMAN D'UNE VIE - LÉONARD DE VINCI
IJrjoUGw2OI	1	3073	42000	730		124	NIETZSCHE ET LES FEMMES
NtxGWQ89g_k	1	1593	41000	1460		124	DIDEROT - JACQUES LE FATALISTE
2U_IwCQ0eVA	1	3753	41000	14		124	CARL JUNG - Cette part cachée de vous qui parle à votre place
71KfPQlmPI8	1	2381	40000	1460		124	HOMÈRE - L' ILIADE
fmDdZv0QjQA	1	1714	39000	1460		124	SOPHOCLE - OEDIPE ROI
Mu4yZIMfju0	1	1608	39000	1460		124	THOREAU - WALDEN
rDGaehzxR5Y	1	2387	38000	1095		124	SHAKESPEARE - MACBETH
ns5CBbDMdjo	1	2197	38000	1460		124	MARGUERITE YOURCENAR - MÉMOIRES D' HADRIEN
vj2s0Dfcj9s	1	1133	37000	1825		124	SARTRE - C'est quoi la liberté ? (1)
_BaVjqlK4BU	1	1453	37000	1460		124	FLAUBERT - MADAME BOVARY
ZYlPby5cVSM	1	2545	37000	365		124	Les textes clés de l'Ethique de Spinoza
TcTyypIeJCY	1	1783	37000	1460		124	MAUPASSANT - BEL-AMI
oAOCwQv_O1o	1	1373	36000	1460		124	LACLOS - LES LIAISONS DANGEREUSES
mI6IiaM-7vk	1	3033	36000	1095		124	LE ROMAN D'UNE VIE - VOLTAIRE
7BHPjPHPhAA	1	1044	35000	30		124	Pourquoi vous perdez votre temps avec les imbéciles ?!
z7LedNHsTjM	1	2370	34000	1460		124	HOMÈRE - L'ODYSSÉE
__SbkbnR7wA	1	384	99000	2190		108	Philosophie - La vie et la pensée de Socrate
pXp_8c8a5v8	1	1140	92000	2190		108	Philosophie - Méthode : Comment réussir le bac de philosophie en technologie (ancien bac)
x2cDna7SUNM	1	551	67000	2190		108	Philosophie - Sartre « L'enfer c'est les autres » explication
kX3saEPOG-g	1	378	60000	2190		108	Philosophie - Sartre « L'existence précède l'essence » explication
Zo1J19uk-Cc	1	387	60000	1825		108	Philosophie - L'éthique de la vertu d'Aristote
U8qjsknCyVs	1	517	44000	2555		108	Philosophie - John Locke et les droits naturels
lFenlpwJM0g	1	315	39000	2190		108	Philosophie - Hobbes « L'homme est un loup pour l'homme » explication
W0oEQqgHtJs	1	576	37000	2555		108	Philosophie - Comment être heureux selon Épicure ?
0JJwwBghaEo	1	313	37000	2190		108	Philosophie - Marx « La religion est l'opium du peuple » explication de citation
IBgL6YE-Eag	1	354	36000	2190		108	Philosophie - Camus « Il faut imaginer Sisyphe heureux » explication
6hmOtuWvkZ0	1	235	34000	2190		108	Religion - Petite biographie de Moïse
eTbHgOklvg8	1	606	32000	2190		108	Philosophie - Kant : L'agréable et le beau
3kJaLmT11Qg	1	564	32000	2190		108	Philosophie - Pascal : Qu'est-ce que le « moi » ?
CGH15g_sYJo	1	505	31000	2190		108	Philosophie - Schopenhauer « La vie oscille entre la souffrance et l'ennui » explication
8kbFgnKta1k	1	495	31000	2190		108	Philosophie - Montesquieu et la séparation des pouvoirs
sdYp2a0c3RM	1	596	26000	2190		108	Philosophie - Aristote « L'homme est un animal politique » explication de citation
Xabds2I4ebc	1	206	26000	1825		108	Philosophie - Diogène de Sinope : le plus célèbre des cyniques
PYhZI4sKEb0	1	286	26000	2190		108	Philosophie - La vertu pour Aristote
XKwUbskujHw	1	383	25000	1825		108	Philosophie - Comment être heureux selon Spinoza ?
VdUs-g2mEvI	1	187	25000	2190		108	Philosophie - Pascal « Le cœur a ses raisons que la raison ignore » explication
OahADLjKQJE	1	437	24000	2190		108	Philosophie - Y a t’il vraiment une distinction entre la nature et la culture ?
_sPfobW8-hk	1	573	23000	2555		108	Philosophie - Platon et l'anneau de Gygès : la justice est-elle seulement une contrainte ?
woz7dK6X670	1	566	21000	2190		108	Philosophie - Saint Augustin : Qu'est-ce que le temps ?
rK8EWfoas7E	1	219	21000	2190		108	Religion - La Tour de Babel
RHopZAbUbG8	1	359	20000	2190		108	Philosophie - Épicure : Pourquoi la mort n'est-elle pas à craindre ?
KRDuCMmH7_U	1	278	20000	2190		108	Philosophie - Henri Bergson
ClO5qDK6xKM	1	282	20000	2190		108	Philosophie - Pourquoi le changement est-il impossible pour Parménide ?
B-j0P2eKyMU	1	246	20000	1825		108	Philosophie - La théorie des formes de Platon
2yfRRIbvF0g	1	286	19000	2190		108	Philosophie - Le paradoxe d'Achille et de la tortue
sK2GVEn5YAU	1	561	18000	2190		108	Philosophie - Descartes : pourquoi le langage est-il le propre de l'homme ?
mlqnLKBzC28	1	262	18000	2555		108	Philosophie - Jeremy Bentham et l'utilitarisme
I1ned0WDUnw	1	515	18000	2190		108	Philosophie - John Locke, le bateau de Thésée et le problème de l'identité
yONhnzu-SQw	1	293	17000	2190		108	Philosophie - L'argument ontologique de l'existence de Dieu
BpvccA5z58U	1	240	17000	2555		108	Philosophie - Pourquoi ne se baigne-t-on jamais deux fois dans le même fleuve selon Héraclite ?
xKbQzZLQs54	1	566	16000	2190		108	Philosophie - Leibniz : qu'est ce qu'une monade ? Suis-je seul dans l'Univers ?
l7TyN_LMlnk	1	565	16000	2555		108	Philosophie - Spinoza : l'homme est-il plus libre qu'une pierre ?
BMlUnftIirs	1	332	16000	2190		108	Philosophie - Bergson : Pourquoi les mots sont-ils des étiquettes qui trahissent le réel ?
kLyBA8Xfqq8	1	480	15000	2555		108	Philosophie - Nietzsche et l'éternel retour
b7t1xPaQ9Ho	1	463	15000	2190		108	Philosophie - Platon et les tonneaux percés de Calliclès
Zd9ZFF5uLK0	1	201	15000	2190		108	Philosophie - Protagoras ou le plus grand des sophistes
ywJer0nQjmw	1	488	14000	1825		108	Philosophie - Kant et le problème de la conscience de soi
b9CNYVGbV6I	1	202	14000	2190		108	Philosophie - Pascal « L'homme est un roseau pensant » explication de citation
Y2XcdlXVC-A	1	678	13000	2555		108	Philosophie - Kant et l'impératif catégorique
ym7J3DBW9a4	1	487	12000	2190		108	Philosophie - Kant : Pourquoi le je" unifie-t-il mes représentations ?
m5A0k4z0LZU	1	565	12000	365		108	Philosophie - Jean-Paul Sartre : l'existentialisme
3_RAMEDCIe8	1	253	12000	2555		108	Philosophie - Le dilemme du tramway
rR9_RHhK5Ac	1	675	11000	2190		108	Philosophie - Leibniz et les petites perceptions
R05KSa9HQPU	1	177	11000	2555		108	Philosophie - La distinction entre légal et légitime
qTOdLb72SAU	1	200	10000	2190		108	Philosophie - La distinction entre l'art et la technique
qShXfJdFBeY	1	325	10000	2190		108	Philosophie - Hannah Arendt
NuK9Z4Xl_RM	1	545	10000	2190		108	Philosophie - Nietzsche « Quelque chose pense » explication
N5mzJVEPyns	1	354	10000	2190		108	Philosophie - Platon : L'Euthyphron et les principes du dialogue socratique
Aodhjko6yEo	1	537	10000	2190		108	Philosophie - Hegel : L'histoire a-t-elle une fin ?
5x7J2u5LSh4	1	203	10000	2190		108	Philosophie - L'origine de l'Univers selon Anaximandre
3V74H2ELCUE	1	187	10000	2190		108	Philosophie - Thalès
2UPq-Y4wISI	1	364	10000	2190		108	Philosophie - Platon « Nul n'est méchant volontairement » explication
bfZ09q7K55c	1	629	9400	2190		108	Philosophie - Platon : Le monde des idées et la critique de l'art
gcyFtJ1ZtrA	1	462	8800	2190		108	Philosophie - Berkeley « Être c'est être perçu ou percevoir » explication
AGvcey2B3Vc	1	177	8600	1825		108	Philosophie - L'atomisme des philosophes grecs
q_4JidAM9PM	1	469	8300	2190		108	Philosophie - Sommes-nous libres ou déterminés ?
SXzHtaA7cic	1	391	7800	2190		108	Religion - Petite biographie de Siddhartha Gautama (le Bouddha)
kSexhyY2dyo	1	317	7300	2190		108	Philosophie - Machiavel
JwbYQdWzN8k	1	244	7000	2190		108	Religion - La Bible hébraïque : Le Tanakh
2HVecPSfNXk	1	472	6800	2555		108	Philosophie - Le rôle de la philosophie pour Épictète et les stoïciens
8tBDLj5bMQE	1	373	6700	2190		108	Philosophie - Pascal et les deux infinis
YARvIHYmTMc	1	5425	26000	2920		125	Bergson ou le problème de la personnalité comme problème central de la philosophie
F9UTs-0dGCE	1	4071	18000	2920		125	Conscience et identité narrative Lionel Naccache
l0dhn7ecqyg	1	6907	15000	3285		125	Séminaires de Sainte-Anne - Qu’est-ce que devenir sujet en philosophie et psychanalyse ?
Zhxf-wPzgBA	1	7431	15000	2920		125	Quelle phénoménologie en psychiatrie ? - Philippe Cabestan
RQF6s8NgeLU	1	5141	12000	2920		125	Ethique du care
tn1w3yfUDc0	1	888	11000	1460		125	Maladie et santé. Canguilhem, le normal et le pathologique (B. Berthelier)
RAhPAGLc4mA	1	5655	11000	3285		125	La psychiatrie phénoménologique - Jean Naudin
JfXSYY467Ps	1	5204	10000	1095		125	Lire "Mille Plateaux" de Deleuze et Guattari avec Manola Antonioli
DfAq_GSKoGc	1	5756	10000	1825		125	Critique et clinique : autour de la pensée de Gilles Deleuze
WNvwFyjyM3g	1	5544	9200	3285		125	Souffrance et bonheur selon les enseignements du Bouddha et les écoles de pensées bouddhistes
zFIsUpd9GVA	1	8394	8000	1460		125	Le monde se créolise : psychanalyse et chaos-monde (Deleuze, Guattari, Glissant)
fokF67nysL4	1	4889	7700	2920		125	Aliénation sociale et avatars. Ce qu’en disent la philosophie et la psychanalyse.
18pg21JXqtw	1	8575	7700	1095		125	On a l'inconscient qu'on mérite ! Psychanalyse et esthétique (De Freud à Deleuze et Guattari)
8E6qwrF7Y6U	1	7614	6800	730		125	Laurie Laufer : “Michel Foucault, un drôle de genre pour la psychanalyse”
hWAdYsRSqN0	1	4870	5900	3285		125	CM introduction à la philosophie à l’hôpital - Goffman: Les usages sociaux des handicaps
Dlz8iIzoSYI	1	4993	5300	3650		125	CM Introduction à la philosophie à l'hôpital - Autour de Roustang
h6NMNOtL9IY	1	5497	4800	3650		125	CM Introduction à la philosophie à l'hôpital - Autour d’Alice Miller
3JNDox82J4A	1	5121	4500	2920		125	Cynthia Fleury - Enjeux éthiques de l’intelligence artificielle et ...
bZyUwqV7cUE	1	4923	4300	2920		125	Introduction à la bioéthique - 12 mars 2018
a-nq-O4TMe0	1	4378	4100	1095		125	Phénoménologie de l'existence malheureuse
JBr_NWAHKcE	1	4111	3900	3285		125	Les destins actuels de la rationalité instrumentale : d’Adorno à Honneth Cynthia Fleury
yZ1EToUyDdQ	1	4777	3700	3650		125	Introduction à la philosophie à l’hôpital : notions et textes - Autour de Canguilhem 15 mars 2016
oYGH08krRBk	1	4269	3400	1095		125	Foucault : La folie comme mesure des dispositifs de pouvoir
jGxxkOxzLes	1	4318	3400	1095		125	L'envers du normal et du pathologique
L86feL1OpeY	1	4441	3400	2920		125	Corine Pelluchon : A propos de l’ouvrage Éthique de la considération
3_3YstyZ4zo	1	4969	3400	3650		125	CM Introduction à la philosophie à l'hôpital - Autour de Winnicott : le soin primordial maternel
uvsTE9ao3L4	1	4970	3300	1095		125	Nietzsche et la psychopathologie des croyances
RlZSJ99kj1w	1	6128	3000	2190		125	Le soi et son cerveau - Autour de la pensée de Karl Popper
HUBEVBZ6q7Q	1	5496	2600	1095		125	Lire "Kafka : pour une littérature mineure" de Deleuze et Guattari avec Fabrice Bourlez
UxR-9Q6N81s	1	3854	2500	2555		125	Le langage : espace de liberté et contrainte
klbLNJ3M-h0	1	3324	2200	730		125	Phénoménologie et schizophrénie : recherche pour une anthropologie du contact
6HvC2CdnQNY	1	5622	2200	1825		125	La charpente comme éthique du faire avec Arthur Lochmann
vOE0fxH7Oj0	1	6822	2100	365		125	Séance avec Pascal Ory, en présence de Cynthia Fleury et Guillaume Le Blanc
o9SwJ1KH8So	1	4778	2100	2190		125	Cellule d’urgence médico-psychologique de Paris
zi7Va_4ekko	1	4588	241000	5475		126	Searle : Philosophie de l'esprit, cours 1
qJ9YQ5IHzrI	1	4535	50000	5475		126	Searle : Philosophie de l'esprit, cours 3
P8rBECMnNAk	1	4734	44000	5475		126	Searle : Philosophie du langage, cours 2
qivOmLRn5Oc	1	4368	36000	5475		126	Searle : Philosophie de l'esprit, leçon 4
yYU6x1kzNXU	1	4401	30000	5475		126	Searle : Philosophie de l'esprit, leçon 5
zLQjbACTaZM	1	4451	26000	5475		126	Searle : Philosophie de l'esprit, cours 6
QCcSM7wPwbY	1	4412	26000	5475		126	Searle : Philosophie du langage, cours 3
E1Cqtsl92l0	1	4357	22000	5475		126	Searle : Philosophie de l'esprit, cours 8
G1_dc6sAy1k	1	3661	21000	5475		126	Searle : Philosophie de la société, leçon 1
5bY_55aam5g	1	4163	19000	5475		126	Searle : Philosophie de l'esprit, cours 10
dvgvMUGhK4A	1	4720	18000	5475		126	Searle : Philosophie du langage, cours 4
XSob1aButTg	1	4430	17000	5475		126	Searle : Philosophie de l'esprit, cours 11
Ov3JJyXvjGU	1	4504	16000	5475		126	Searle : Philosophie de l'esprit, cours 14
TJcxwk9PJ9Q	1	4581	15000	5475		126	Searle : Philosophie du langage, cours 5
P1wZZPoPfUE	1	4382	15000	5475		126	Searle : Philosophie de l'esprit, cours 12
LLfYCVP1upw	1	4342	14000	5475		126	Searle : Philosophie de l'esprit, cours 13
vbwAzu8k76c	1	4656	12000	5475		126	Searle : Philosophie du langage, cours 6
SX7ZokdYct4	1	4468	11000	5475		126	Searle : Philosophie de l'esprit, cours 16
uLFX2kPzj6E	1	4621	10000	5475		126	Searle : Philosophie du langage, cours 7
WVnZo3QCWtM	1	4791	10000	5475		126	Searle : Philosophie du langage, cours 10
4gayQs-JAoA	1	4613	9900	5475		126	Searle : Philosophie de la société, leçon 2
_kLqN1NnS1A	1	4401	9800	5475		126	Searle : Philosophie de l'esprit, conférence 19
LvzwDO3alVU	1	4505	9800	5475		126	Searle : Philosophie de l'esprit, conférence 20
5b5V-ZXg_EI	1	4517	9300	5475		126	Searle : Philosophie du langage, leçon 8
6ABZV97g6W8	1	4481	9200	5475		126	Searle : Philosophie du langage, cours 13
-uLGLkSd0m0	1	4502	9000	5475		126	Searle : Philosophie de l'esprit, leçon 22
lN4_QJkGETQ	1	312	86000	2190		127	Tout ce qu'il faut savoir #Kant et la #morale en 5 minutes - Impératif catégorique
ez2NAFEKZfU	1	507	41000	1460		127	Lettre à Ménécée d'Épicure - Tout ce qu'il faut savoir en 8 minutes #bonheur #Désir #Epicure
qNWxM0sVWmA	1	176	21000	2190		127	Calliclès, Tout ce qu'il faut savoir en 3 minutes #Gorgias de #Platon #Calliclès #bonheur #plaisir
inKl_0_mZNw	1	536	7800	1825		127	L'essence de la technique n'est pas technique 1/2 - #Heidegger La #Technique - 09 - IV/2
-zgVTt8p3w4	1	429	5200	1825		127	Le principe responsabilité - 1/3 - H. #Jonas La #Technique - 06 - III/1 #Ecologie #Responsabilité
gYxJWP1F2gI	1	345	3800	1825		127	La Technique - 01 - I/ Qu'est-ce que la technique -1
2h1Mr3iRTL0	1	497	3700	1825		127	Falsificationnisme de #Popper Présentation 1/2 #Science & #Expérience 5II/A #falsificationnisme
NAguvc42cLA	1	347	3600	1825		127	L'essence de la technique n'est pas technique 2/2 - #heidegger - La #Technique - 10 -IV/2
2xtVlnEIQu0	1	443	3000	2190		127	Feuerbach : Dieu comme extra- position de l'homme - 1/2 #Religion 8 #Feuerbach #Christianisme #Dieu
1A58QqHyZ14	1	969	3000	2190		127	Mythe de Prométhée, Protagoras de #Platon - 9 - Philo du Dimanche #Protagoras #Prométhée #Mythe
088oY6ENp1A	1	954	2900	1825		127	Le principe responsabilité, H. Jonas. Tout savoir sur les origines de l'écologie. #Jonas #ecologie
MWvAp5edVTY	1	608	2300	1825		127	Maîtres et possesseurs de la Nature, #Descartes , Discours de la méthode - #Technique - 04 - II/B
H-JNsi_Ud8k	1	574	2300	2190		127	Freud 2è leçon sur la psychanalyse 3/9 #Refoulement #Sujet 19 II/B #Inconscient #Freud #psychanalyse
l24hX2P7ftU	1	376	2200	1825		127	L'inductivisme - Présentation & Définition #Science et #Expérience 2 - I/A/ #inductivisme #Induction
KENDI4lkP3I	1	275	2100	1825		127	Descartes, Maitres et possesseurs de la nature et #Genèse - #Technique - 04bis -II/B/2 #Descartes
Gmv4E8PalFA	1	620	1800	2190		127	La biopolitique 2 - La philo du dimanche #Foucault #Biopolitique #Biopouvoir
UPn5xr_TgPI	1	329	1700	1825		127	Le principe responsabilité - 2/3 - H. #Jonas La #Technique - 07 - III/2 #Ecologie #Responsabilité
8sr9czcH5wk	1	601	1700	1825		127	Le principe responsabilité - 3/3 - H. #Jonas La #Technique - 08 - III/ 3 #Ecologie #responsabilité
3nvms1YUlI0	1	521	1700	1825		127	Falsificationnisme sophistiqué de Lakatos 1/2 #Science & #Expérience 10 III/A-B #Lakatos
oG0mDPgRc3k	1	596	1600	2190		127	Freud, 1è Leçon sur la #psychanalyse 1/9 Anna O #Sujet 17 II/B #Inconscient #Freud #découverte #Anna
cs0v0DzUui8	1	413	1500	1825		127	Progrès infini de l'humanité - Bacon & Condorcet - La #Technique - 05 - II/B/ #progrès #Philosophie
7L0ppEZwUJM	1	310	1500	1825		127	Cours - Science et Expérience 1 - Intro
uu04tmE95gY	1	945	1400	2190		127	Politique 1 - Introduction Générale sur la Politique
q597DS-vUxE	1	361	1400	1825		127	Qu'est-ce que la technique - Aristote - La #Technique - 02 - I/A/2 - #Aristote #science #contingent
ikDBlinvRE8	1	539	1400	2190		127	Marx, la religion est l'opium du peuple 1/5 - #Religion 10 #Opium #Marx
a4zIVUKSgjE	1	575	1400	2190		127	Politique 2 - Introduction du cours "Pourquoi faut-il respecter la loi?"
8cbJXeMBf7A	1	494	1400	1825		127	Nature, mathématiques et technique - 1 - La #Technique - 03 - II/A #science #galilée #mathematiques
f15E2yFma9I	1	430	1300	1825		127	Aristote, Bonheur, métier d'homme 1/5 - #devoir & #bonheur 14 III/A/ #Aristote #Ethique à Nicomaque
VrYErsD3T2Y	1	460	1300	1825		127	Falsificationnisme de #Popper - conséquences 2/2 - #Science & #Expérience 6 II/B #falsificationnisme
9u_TI_Dl1go	1	1199	1300	1825		127	Le concept de Dieu après Auschwitz #Jonas Force des idées #PhiloDim - 13 #Dieu #Religion #Auschwitz
ZZYnDsEcKw8	1	1234	1200	2190		127	Antigone résistante - Hypothèse du droit naturel - Pb & critique #Politique 8 - III/A/ B/ #Antigone
Vtsyvd6UE4k	1	345	1200	1825		127	Critique de l'induction 1/2 - #Science et #Expérience 3 - I/C/#Induction #Inductivisme
Wh1wW42tXGk	1	526	1100	2190		127	Feuerbach : Dieu comme extra- position de l'homme - 2/2 #Religion 9 #Feuerbach #Christianisme #Dieu
Sgxzsdt9MGY	1	366	1100	2190		127	Freud 3è leçon sur la #psychanalyse 4/9 #determinisme #Sujet 20 II/B #Inconscient #Freud #psychique
zigvyrAUV30	1	373	1000	2190		127	Méthode de l'explication de texte - 4 L'argumentation
lAs_bH5T9nI	1	437	1000	1825		127	Falsificationnisme sophistiqué de Lakatos 2/2 #Science & #Expérience 11 III/C #Lakatos
XBILLmuKmSs	1	274	1000	1825		127	Pseudoscience dans le falsificationnisme de #Popper - #Science & #Expérience 7 II/B/ #Marx & #Freud
QT12P6O4x6E	1	361	1000	2190		127	Méthode explication de l'explication de texte 1
HRkEkFj7-wc	1	612	1000	1825		127	Observation pure - Critique - #Science & #Expérience 4 - I/C/2 #observation #Induction #inductivisme
_wPpHwFUigQ	1	594	990	2190		127	#devoir & #bonheur 1 - Introduction et problématique
7Qj0iPd_lZY	1	453	929	2190		127	Nietzsche, ça pense 2/2 #Sujet 15 #conscience #liberté #Nietzsche
5DCahpS1o2I	1	590	921	2190		127	Freud, leçon sur la #psychanalyse - #liberté & #inconscient? 9/9 #Sujet 24 II/B #thérapie #Freud
ubjy015kKSI	1	445	911	1825		127	Critique du falsificationnisme de #Popper 1/2 #Science & #Expérience 8 - II/ C/ 1/2
jtv_eqyDHhQ	1	770	910	2190		127	Etat de Nature - #Hobbes #Léviathan I XIII - L'homme est un loup pour l'homme #Politique 3
-NTvJVBtBg8	1	413	909	2190		127	Leibniz et petites perceptions 1/2 #Sujet 12 #conscience #liberté #Leibniz #Perceptions #inconscient
my0Q9c9F8jE	1	486	901	2190		127	Leibniz et petites perceptions 2/2 #Sujet 13 #conscience #liberté #Leibniz #Perceptions #inconscient
gqBgP_-j39E	1	322	888	2190		127	Freud 2è leçon sur la psychanalyse 2/9 #Refoulement #Sujet 18 II/B #Inconscient #Freud #psychanalyse
gJ48OSrvAKk	1	726	884	1460		127	Kant vs Constant 4/4 - #Conséquentialisme vs #déontologisme - #devoir & #bonheur 15 #Kant #Constant
OpvE_n1ceJY	1	448	880	2190		127	Nietzsche, ça pense 1/2 #Sujet 14 #conscience #liberté #Nietzsche
fJoryrbA7Bw	1	380	113000	1825		128	Tutophilo #1 - Comprendre la thèse d'un texte - #philosophie #méthode #baccalauréat
i_zY6lKdOEE	1	1155	15000	4015		128	Méditations métaphysiques - seconde méditation
TA8obDnW7j4	1	171	10000	365		128	TUTOPHILO #11 - L'explication de texte - voie technologique #baccalauréat #philosophie #lycees
UElcfdxoOqY	1	1979	9900	4015		128	Méditations métaphysiques - Troisième méditation
HuOR_EbIBmw	1	1053	5900	4015		128	Méditations métaphysique - Quatrième méditation
ZNV2EQnUmpw	1	455	5400	1095		128	Tutophilo#5 - Expliquer un texte sans paraphraser - #baccalauréat #philosophie #classeinversée
3X0K6o8p2O4	1	2039	4000	4015		128	Méditations métaphysiques - Sixième méditation
AvU9CIbiECc	1	383	3400	1460		128	Tutophilo #3 - Exprimer le plan d'un texte - #méthode #philosophie #baccalauréat
nzicUeP-WGM	1	841	3200	4015		128	Méditations Métaphysiques - Cinquième méditation
e9dqGFGElXc	1	412	2700	1825		128	Tutophilo #2 - Comprendre un sujet de dissertation - #dissertation #philosophie #méthode
E8-iil41NTc	1	298	1500	1095		128	Tutophilo #6 -Construire une synthèse en dissertation - #baccalauréat #philosophie #dissertation
2lqfodW3-6o	1	262	1200	2190		128	Comment se construit le savoir scientifique ? - Présentation d'un texte de Emmanuel Kant.
GYvpMbtKZAI	1	659	1100	2190		128	Voir n'est pas savoir - La connaissance scientifique chez Emmanuel Kant
oG8lXz5sOFI	1	322	1000	1095		128	Tutophilo #4 - Problématiser en dissertation - #philosophie #méthode #dissertationhelp
qwqvmt6bPfg	1	190	683	2190		128	De l'oisiveté, Michel de Montaigne, Les Essais, L.I, ch 8. Vocophilo 1. #Montaigne #philosophie
w_N4Q4-PEPA	1	813	574	2190		128	Conscience et personne - John Locke et Black Mirror
11W8_-J_HNQ	1	385	464	365		128	Tutophilo #10 - Rédiger un bon préambule. #philosophie #baccalauréat #dissertationhelp
bxlkQNGymdA	1	796	276	365		128	Lewis Mumford-TOPoPHILo 2 #philosophie #technique #LGV #A69
aChYOdbi3Uo	1	1481	251	2190		128	Conscience et personne - John Locke/Black Mirror
zZVCdOawe2E	1	591	293000	1825		75	La nature - Philosophie - Terminale - Les Bons Profs
hh1gGmHRtlc	1	341	147000	2555		75	Bac de Philosophie : nos conseils de dernière minute - Les Bons Profs
HFEar52TFig	1	452	116000	1095		75	La science - Philosophie - Terminale - Les Bons Profs
mX8gL0vmh3Y	1	468	94000	1095		75	Le langage - Philosophie - Terminale - Les Bons Profs
9Jh04C_6LDA	1	472	89000	1095		75	Explication de texte : brouillon et introduction - Philosophie - Terminale - Les Bons Profs
WHF5_GmotTw	1	370	70000	1095		75	La religion - Philosophie - Terminale - Les Bons Profs
sQAf5SF0yn8	1	620	66000	1095		75	L’inconscient - Philosophie - Terminale - Les Bons Profs
bQyHJlLk4ds	1	544	64000	1095		75	La justice - Philosophie - Terminale - Les Bons Profs
ZAJmoK22Q1o	1	666	63000	1095		75	L’État - Philosophie - Terminale - Les Bons Profs
GsZorAP7X_M	1	571	60000	1095		75	La raison - Philosophie - Terminale - Les Bons Profs
ZvKIhVPomjw	1	615	56000	1095		75	La technique - Philosophie - Terminale - Les Bons Profs
vIX0ZA2Sz0M	1	379	47000	1095		75	La liberté (partie 1) - Philosophie - Terminale - Les Bons Profs
Yk9usJn1tsE	1	559	43000	1095		75	Le travail - Philosophie - Terminale - Les Bons Profs
4axLImXX0R4	1	1373	42000	2555		75	Corrigé Philosophie - Dissertation : Peut-on se mentir à soi-même ?
pC8MIQ5A9HE	1	430	33000	1095		75	Le temps - Philosophie - Terminale - Les Bons Profs
TEYuTk3s7ik	1	437	33000	1460		75	Sartre, conscience et liberté - Philosophie - Terminale - Les Bons Profs
G2qPVUcazEY	1	542	33000	1460		75	Descartes, vers le cogito - Philosophie - Terminale - Les Bons Profs
zT1avZJB-_M	2	1193	2300000	2920		13	Pourquoi y a-t-il des gauchers ?
zPolTp0ddRg	2	930	2200000	2920		13	La Plus Belle Expérience de la Physique
muWrmfXpivY	2	923	2100000	3285		13	Voyage au centre de la Terre
28UN70790Do	2	2794	2100000	2190		13	Les inégalités de BELL & les expériences d'Alain ASPECT
EmfvKXO5DZk	2	570	2000000	4015		13	La plus grosse erreur de l'histoire de la physique
lms2jQeHnVs	2	1716	1800000	1825		13	LA THÉORIE DU BIG-BANG 💥
xJO5GstqTSY	2	463	1600000	3650		13	L'effet de Halo — Crétin de cerveau ! #1
cTYvCpLRwao	2	1472	1600000	3285		13	Les mathématiques de la musique (avec Vled Tapas)
Sz-tnYUqkC4	2	600	1600000	4015		13	Stephen Hawking et la Théorie du Tout
R6eywXdssMw	2	1033	1600000	4015		13	Faut-il croire au réchauffement climatique ?
DutKGuQu4a0	2	1898	1600000	90		13	EL NIÑO : Pourquoi l'Océan Pacifique bascule-t-il ?
R37JHiA-HOg	2	440	1500000	3650		13	Les nombres premiers
TdnER8AeIdw	2	843	1400000	4015		13	Les trous noirs
7ell8KEbhJo	2	1643	1400000	1095		13	Ce qui se cache derrière le fonctionnement de ChatGPT
urA4kc35VAs	2	1792	1300000	730		13	Pourquoi c'est si compliqué de faire une bombe atomique ? 💥🍄
StRqGx9ri2I	2	817	1300000	3285		13	La Théorie des Jeux
KIGfevsoS8Q	2	868	1300000	3285		13	E=mc² et le boson de Higgs
bD9wUg2aaKM	2	541	1200000	3650		13	Adam et Eve ont-ils existé ?
ZoGH7d51bvc	2	1146	1200000	3650		13	Réformons l'élection présidentielle !
T-z_zRcLGAk	2	1784	1200000	2190		13	Le paradoxe des jumeaux : rajeunir à la vitesse de la lumière ?
r-ESaj_4ujc	2	1336	1100000	2555		13	Comment les avions volent-ils ?
fxTxU0Echq8	2	419	1100000	3650		13	L'effet d'ancrage — Crétin de cerveau #2
YhEFWFs6BJs	2	975	1100000	3285		13	Alcool, hormones & décisions — Crétin de Cerveau #6
n3z9AEqSwFU	2	1537	1000000	2190		13	Comment mesurer l'âge des choses grâce au Carbone 14 ?
850Zr6dzxYU	2	867	1000000	3285		13	Tous racistes ? Les biais implicites — Crétin de Cerveau #7
1MUcizMqVAc	2	630	1000000	3650		13	Fusion vs Fission nucléaire
-oRYuFFSokc	2	2149	1000000	730		13	Que se passe-t-il (vraiment) dans les fils électriques ? 💡🔌⚡️
AgtOCNCejQ8	2	1638	996000	2190		13	Nos algorithmes pourraient-ils être BEAUCOUP plus rapides ? (P=NP ?)
dZw31yMDokk	2	1221	984000	1095		13	Ces galaxies impossibles vont-elles bouleverser la cosmologie ?
GCmfXMMhRzk	2	667	979000	3650		13	Les coûts irrécupérables — Crétin de cerveau #3
MXcY8Cf6hsI	2	750	916000	3650		13	Les cycles de Milankovitch et les changements climatiques
du34gPopY5Y	2	1115	838000	3650		13	Le Bitcoin et la Blockchain (avec Heu?Reka)
xUEu6tSL-Gg	2	1287	793000	2190		13	Qu'est-ce que la vie ? [Astrobiologie #1]
TEp_9-ycjdI	2	3231	750000	365		13	Les MYSTÈRES du Champ Magnétique Terrestre
HAolyfAKM-E	2	1694	4000000	4015		14	7 histoires incroyables mais vraies - 28 - e-penser
7GiQuG2S26Q	2	1800	2500000	4380		14	10 choses insensées que votre cerveau sait faire sans e-penser - Ep.20 - e-penser
bEiPds-nL6E	2	1856	2400000	4015		14	Voyage dans le temps - 26 - e-penser
KX9QSjv0Ib0	2	1801	2400000	4380		14	La relativité restreinte 1/2 (introduction) - Ep.18 - e-penser
zzGrS0W9ziQ	2	2681	2100000	2190		14	Les trous noirs (2/2) - 49 - e-penser
omNX_8WcrRY	2	1157	1900000	3650		14	1ère partie de l'Exoconférence - Hors série - e-penser
ItffNZtUYXA	2	670	1800000	4380		14	10 choses à savoir sur l'univers 1/2 - Ep.23 - e-penser
lg2hFq9RlYM	2	332	1700000	4380		14	Le lieu le plus dangereux de France - quickie 01 - e-penser
3iIpl6tvT7A	2	1444	1700000	4015		14	L'atome (partie 1) - 30 - e-penser
0lNuTSz6KVM	2	1200	1700000	4380		14	Dimitri Mendeleiev - Classer les éléments sans les comprendre - LPPV.03 - e-penser
uu1DIgEMa7c	2	1106	1500000	4380		14	10 choses à savoir sur l'univers 2/2 - Ep.24 - E-penser
_4Af9UrWEtc	2	1573	1500000	4380		14	La relativité restreinte 2/2 - Ep.19 - e-penser
Ky0Qcjs2uiA	2	2118	1500000	2555		14	Le Big Bang (1/3)- 44 - e-penser
HqyJ7-ibUmo	2	1020	1500000	3650		14	Werner Heisenberg - Le principe d'incertitude - LPPV.08 - e-penser
8hoEX_qPNHo	2	1052	1400000	4015		14	Les files d'attente - quickie 05 - e-penser
6G5SiVJnJM4	2	1349	1400000	3650		14	Faux souvenirs - 37 - e-penser
GvYAM4PU5Yc	2	910	1300000	4380		14	L'inversion des pôles...la fin du Monde - Ep.14 - e-penser
Adm-8rNBrCU	2	652	1300000	4015		14	Gaucher ou droitier - quickie 07 - e-penser
v7CKK7aoj_0	2	1610	1200000	4015		14	L'atome (partie 2) - 31 - e-penser
BTaPtvxa_Uo	2	802	1200000	4015		14	Joseph Lagrange - les 2 lunes de la Terre - LPPV.06 - e-penser
8UmosJ3EPzk	2	1893	1200000	4015		14	Le secret des magiciens - 29 - e-penser
6XQhUJ5fqMk	2	546	1200000	4380		14	Nous avons plus que 5 sens - Ep.11 - e-penser
yqE6xH901ow	2	311	1100000	4745		14	Pourquoi internet est le royaume des chats - Ep.08 - e-penser
4U6H96VU-Vg	2	623	1100000	4380		14	Votre ADN dans la grande pyramide de Kheops - quickie 04 - e-penser
pwUAPlYiFgk	2	514	1000000	4745		14	Pourquoi la gueule de bois - Ep.09 - e-penser
kN03meGEtSo	2	507	1000000	4380		14	Le champ profond de Hubble - quickie 03 - e-penser
dQxmdIBU2Ok	2	1748	1000000	2555		14	Le Big Bang (3/3) - 46 - e-penser
dJWp9aPSuro	2	448	1000000	4745		14	Chute des corps : La balle la plus lourde tombe-t-elle plus vite - Ep.02 - e-penser
bAljyiRHUms	2	1594	1000000	2555		14	Le Big Bang (2/3) - 45 - e-penser (LIRE LA DESCRIPTION)
XnGuu75vX9U	2	840	1000000	3650		14	Illusions visuelles - quickie 14 - e-penser
SgTPqCFj_Vk	2	2311	1000000	2190		14	Vous n'existez pas réellement - 50 - e-penser
mHwIXNnrvcM	2	1574	1000000	90		22	Que cache l’intérieur d’un ver de terre ? - C'est pas sorcier
w58ScvO2NXY	2	1573	988000	730		22	L'islam - C'est pas sorcier [Intégrale]
5B_6lMs5Ick	2	1573	950000	365		22	Mieux comprendre l'Islam - C'est pas sorcier
uKEFMvTbQtk	2	4531	935000	365		22	Les origines des grandes religions ! - C'est pas sorcier
cJhVjVQT95A	2	1553	901000	2190		22	C'est Pas Sorcier - La Tour Eiffel des pieds à la tête
xNzOiSs3NNk	2	1558	891000	2190		22	C'est Pas Sorcier - Le génie des fourmis
i6RTZLGRXr0	2	1584	763000	365		22	Pourquoi manger des bananes change ton corps ? - C'est pas sorcier
JtulDX0nwQI	2	1567	603000	365		22	Comment ont disparu les dinosaures ? - C'est pas sorcier
yBI-0nZfapM	2	1578	601000	365		22	Pourquoi le cannabis rend-il accro ? - C'est pas sorcier
xoy-68cI56E	2	1573	535000	730		22	1 Dieu 3 religions - C'est pas sorcier
fiVg5VQ0UJ8	2	1568	479000	365		22	Boire de la bière est bon pour la santé ? - C'est pas sorcier
T2cULYcA8es	2	1531	446000	730		22	Les châteaux forts - C'est pas sorcier [Intégrale]
ADOuLZPoF0Y	2	1560	440000	1825		22	C'est Pas Sorcier - Sahara, le plus grand des déserts
BGMrSXWC3d0	2	1531	427000	30		22	Comment attaquer un château fort au Moyen Âge ? - C'est pas sorcier
_f3ho03gbg4	2	1703	401000	30		22	Pourquoi la Première Guerre mondiale a été si meurtrière ? - C'est pas sorcier
zHHFQtlHqkc	2	1523	398000	1460		22	Le Métro - C'est pas sorcier Intégrale
2OJxB29RHqk	2	1561	398000	60		22	Comment fonctionne le cerveau d’un dyslexique ? - C'est pas sorcier
TdfPyyXsq5A	2	1570	388000	365		22	Comment éviter les piqûres de moustiques ? - C'est pas sorcier
-S7a1PH_4ZA	2	1561	386000	730		22	Comment améliorer sa mémoire ? - C'est pas sorcier [Intégrale]
qB0faq_8SAc	2	1612	379000	365		22	Comment bien dormir ? - C'est pas sorcier
EYgll-IUdyM	2	1563	377000	1825		22	C'est Pas Sorcier - Kourou, aux portes de l'espace
wnIt7UPlPMs	2	3151	338000	1460		22	Les baleines - C'est pas sorcier Intégrale
6fLisQXzGpI	2	1561	328000	365		22	Les crocodiles, mangent-ils des humains ? - C'est pas sorcier
xo1jB5tf-24	2	3119	321000	1460		22	C'est Pas Sorcier - Sahara, la grande traversée
eteCHcV0dzw	2	1560	320000	240		22	Combien de temps faut-il dormir chaque jour ? - C'est pas sorcier
OKNE-h0MWok	2	1561	319000	730		22	LES SERPENTS - C'est pas sorcier [Intégrale]
l2xwK8ZoVZg	2	1566	309000	730		22	A380 : Le nouveaugéant du ciel ! - C'est pas sorcier [Intégrale]
88ERW3l09AA	2	3051	304000	1460		22	C'est Pas Sorcier - L'espace : les nouveaux défis [Intégrale]
7gjZKV2asfc	2	1561	301000	1095		22	Police scientifique : Les sorciers mènent l'enquête - C'est pas sorcier [Intégrale]
K2JuMsP6EV4	2	1572	300000	1095		22	Les sorciers décrochent la lune - C'est pas sorcier [Intégrale]
oSS3Yee75Ss	2	1506	297000	120		22	Que se passe-t-il pendant une éclipse solaire ? - C'est pas sorcier
IuDnJJvaLKU	2	1543	288000	365		22	Comment fonctionnent les satellites ? - C'est pas sorcier
Hg-vF0kMH3Y	2	1577	279000	730		22	Judaisme : La 1er religion monothéiste - C'est pas sorcier [Intégrale]
E6aVekbpSbs	2	1560	278000	2190		22	C'est Pas Sorcier - Les acrobates du ciel, les voltigeurs de la patrouille de France
5LC6gyBH8xE	2	1561	270000	365		22	D'où vient l'eau qu'on boit ? - C'est pas sorcier
ru5VfXDE9ic	2	1561	267000	90		22	Comment fabriquer un parfum ? - C'est pas sorcier
JK0YXdKFJdM	2	3046	257000	60		22	Le sucre des bonbons peut vous tuer ? - C'est pas sorcier
V_T7JSUzLtU	2	1560	256000	730		22	LES MANEGES : Le grand frisson ! - C'est pas sorcier [Intégrale]
mH3B2l5OEgI	2	1533	239000	365		22	Les pires secrets sur le tabac ! (Journée mondiale) - C'est pas sorcier
TOIs8MEj9vo	2	1572	237000	365		22	Les requins mangent vraiment des Hommes ? - C'est pas sorcier
0wKnhuqdsPY	2	1562	234000	365		22	La meilleure technique pour pêcher des poissons ! - C'est pas sorcier
NiP1slwRtjM	2	1562	231000	365		22	Les soldats du débarquement de Normandie ! - C'est pas sorcier
MJaYLIfUVF8	2	1563	223000	60		22	Pourquoi courir un marathon est essentiel ? - C'est pas sorcier
-LrVnb_eOdc	2	1563	217000	90		22	Les mouches peuvent pourrir votre nourriture ? - C'est pas sorcier
aTinphS-ZDg	2	1561	216000	730		22	Comment prendre du muscle ? - C'est pas sorcier
BA2MHofsNbU	2	1561	216000	180		22	Comment les grands vaisseaux ont navigué dans le monde ? - C'est pas sorcier
CPRBOsg2qLM	2	1572	213000	730		22	Comment naissent les bébés ? - C'est pas sorcier
7kv_LOWACyk	2	1566	213000	365		22	Pourquoi les Tortues vivent si longtemps ? - C'est pas sorcier
7FQI_mVIYd0	2	1563	212000	365		22	Les incroyables bienfaits de l'huile d'olive sur votre santé ! - C'est pas sorcier
ppDnU_FIJOI	2	1566	209000	365		22	Comment trouver du pétrole ? - C'est pas sorcier
TKNm0AH09n4	2	1561	209000	365		22	Le café vous fait vivre plus longtemps ? - C'est pas sorcier
NPnFrqXVWao	2	1566	208000	730		22	Nos ancêtres et les des dinosaures ! - C'est pas sorcier [Intégrale]
h_RfvH8CXxw	2	1561	206000	730		22	Les secrets des commandos ! - C'est pas sorcier [Intégrale]
_O8e_xSU_z4	2	1561	206000	90		22	Comment s’entraînent les commandos français ? - C'est pas sorcier
IqYTXkpYlR0	2	1561	201000	60		22	Comment gagner toutes vos parties de billard ? - C'est pas sorcier
SI2Qhxg15K8	2	1568	196000	1460		22	Les chiens de traineaux - C'est pas sorcier
pTd5nPFpjJY	2	1563	195000	365		22	Comment les avions volent-ils ? - C'est pas sorcier
EQfaOenasXU	2	1561	195000	90		22	Comment fonctionne une anesthésie ? - C'est pas sorcier
s95KkheM_zs	2	3057	192000	60		22	Comment notre corps réagit à l’automne ? - C'est pas sorcier
7RptsnJebXM	2	3103	192000	90		22	Une voiture est plus dangereuse qu’une moto ? - C'est pas sorcier
Gz_JFaXt1dc	2	1576	189000	365		22	Comment les hommes préhistoriques ont disparu ? - C'est pas sorcier
EJPSoLKE_RM	2	1627	188000	365		22	Comment notre univers est-il né ? - C'est pas sorcier
xY9yrbQyuW4	2	1562	184000	365		22	L’aluminium est dangereux ? - C'est pas sorcier
Vgz039x_UBk	2	1582	184000	365		22	Comment éviter de manger des pesticides ? - C'est pas sorcier
zQgnlDJ8vF8	2	1566	183000	730		22	Les dangers de la route ! - C'est pas sorcier [Intégrale]
oZ8m6uNfP3g	2	4367	183000	365		22	Les secrets des Trains et leur vitesse incroyable ! - C'est pas sorcier
n45axcTlCVI	2	1570	183000	1460		22	C'est Pas Sorcier - Les stations de ski: les sorciers ouvrent la piste [Intégrale]
GtVTx7zGqgU	2	1571	182000	730		22	SECOURISME : Les gestes qui sauvent - C'est pas sorcier [Intégrale]
itdD7XzecYM	2	1578	180000	730		22	Le cannabis, si mauvais pour la santé ? - C'est pas sorcier [Intégrale]
0W3JaRpA7HE	2	1562	180000	365		22	Comment prendre soin de ses dents ? - C'est pas sorcier
sVtH9hEmv_Y	2	1574	176000	365		22	Comment fonctionnent les Barrages ? - C'est pas sorcier
DOLC6pckfjA	2	1573	176000	1095		22	Les grands cétacés : des géants vulnérables - C'est pas sorcier [Intégrale]
2TrDwry5JGI	2	1561	176000	300		22	Comment le sucre attaque votre corps ! - C’est pas sorcier
BxGevVTIoZo	2	1562	173000	90		22	Ce train vole grâce à la puissance des aimants ! - C'est pas sorcier
coSj2U1sCrg	2	1681	168000	730		22	LES GAULOIS - C'est pas sorcier [Intégrale]
GN4NqMNbD54	2	1560	167000	330		22	On vous a menti sur l’histoire de la France ! - C'est pas sorcier
AlEyz1Ur3VA	2	1575	167000	365		22	Pourquoi les aigles volent à 250 Km/h ? - C'est pas sorcier
6u7pzfoZiaM	2	1560	164000	330		22	Comment éviter une crise cardiaque ? - C'est pas sorcier
g6u2GJwFXYQ	2	1567	163000	150		22	Les extraterrestres existent vraiment ? - C'est pas sorcier
bPkXnikjAzM	2	1581	161000	730		22	La peur des araignées : Un danger justifié ? - C'est pas sorcier [Intégrale]
ZBbzXqDMpoE	2	1563	158000	730		22	LES TRAINS : L’histoire de leur grande vitesse ! - C'est pas sorcier [Intégrale]
inOW5rRMVEc	2	1563	154000	365		22	Comment fonctionne un aéroport ? - C'est pas sorcier
HcJehWkdlEQ	2	1621	151000	365		22	Comment une fusée décolle vers l'espace ? - C'est pas sorcier
OsHjebGho1s	2	1560	150000	730		22	Les sous marins - C'est pas sorcier [Intégrale]
OGrn83ictsE	2	1562	149000	365		22	Comment vivent les animaux sauvages ? - C'est pas sorcier
Hq1fGXpI2_I	2	1562	147000	730		22	Le fonctionnement d'Internet ? - C'est pas sorcier [Intégrale]
btgj2cJvVCY	2	1561	146000	365		22	Comment notre corps réagit à l'anesthésie ? - C'est pas sorcier
DMf9y8nyjzQ	2	1573	146000	365		22	Quelles sont les origines de la France ? - C'est pas sorcier
CbwypVIubpE	2	1565	146000	365		22	Le miel ne périme jamais ? - C'est pas sorcier
HlA7dm74zSg	2	517	145000	730		22	Dissoudre l'Assemblée nationale, quel est l'intérêt ? C'est pas sorcier
8SN7bS3Hf8I	2	1578	144000	365		22	Comment créer de l’électricité ? - C'est pas sorcier
2SRU_56Y-WQ	2	1562	142000	730		22	L'histoire entière de la Terre ! - C'est pas sorcier
xqu4F7ApP20	2	1562	140000	365		22	Pourquoi les bonbons détruisent nos dents ? - C'est pas sorcier
kVgSVRkBlNA	2	1574	139000	1095		22	La radioactivité - C'est pas sorcier [Intégrale]
nM8--IC0xqk	2	1547	137000	365		22	Comment piloter un hélicoptère ? - C'est pas sorcier
dZm03bKtZHE	2	1562	137000	365		22	Pourquoi les poules font des œufs ? - C'est pas sorcier
JTzndUravl4	2	1562	137000	210		22	Pourquoi il fait aussi chaud en ce moment ? - C'est pas sorcier
b_1bKay_QRs	2	1654	135000	730		22	Les différents instruments d'un orchestre ! - C'est pas sorcier [Intégrale]
Fwrm89T7bSg	2	669	16000000	730		24	On a volé le cerveau d’Einstein !
a51n70HPDPI	2	788	9700000	730		24	Le jour où la JOCONDE a disparu !
-fyKkrfzagU	2	610	8400000	730		24	Cet homme a sauvé la France (avec une fourchette) !
QBqoEIBQVUw	2	899	3100000	365		24	Arnaque monumentale au château de Versailles !
8JUhoRWwOtM	2	520	2800000	1460		24	Le micro-ondes est-il dangereux pour la santé ?
bPT3rFalapc	2	462	2700000	1460		24	5 animaux quasi immortels | TOP 5
Y9hV0qXGHEM	2	743	2700000	1460		24	Qui est le plus grand conquérant ? Napoléon, Alexandre Le Grand, Gengis Khan ft @Histoire Appliquée
uHk75LGSrGc	2	764	2600000	330		24	L'exploit de la première ascension du Mont Blanc 🏔️
KfUjm6MDcqY	2	627	2600000	1095		24	5 photos iconiques qui cachent un secret 📸🤫
D5xJOkfxoAU	2	625	2600000	1460		24	La malédiction de Toutânkhamon ft @Histoire Appliquée
9MGGAZyq1Mw	2	292	2500000	2190		24	🌊 Pourquoi la mer est-elle salée ?
US4Pkf44EHk	2	690	2400000	730		24	Un SUPER VOLCAN invisible menace l'Europe
YoLMNpbOmkc	2	617	2300000	1095		24	On observe le corps humain au microscope
l4Po4cdCsI0	2	506	2100000	1460		24	Pourquoi la Terre n'est pas plate ? 🌍
V8Z-xt1pSS0	2	688	2100000	1095		24	BOMBE ATOMIQUE sur PARIS : ça fait quoi ?
NrNh_5df9tc	2	900	2100000	210		24	L'île la plus dangereuse du monde (North Sentinel Island)
eCxf53q7sgI	2	626	2000000	730		24	Le trésor des templiers : où est-il caché ? Avec @Histoire Appliquée
riLoLnuGYgA	2	964	1900000	1460		24	Vrai vs Faux miel : comment bien choisir son miel ?
dDOQg5Y-xdg	2	883	1800000	365		24	L'incroyable erreur derrière la découverte des dinosaures !
LBb3HWtEL64	2	674	1800000	1460		24	Les animaux les plus DANGEREUX du monde
n7-9hIcxm6s	2	612	1700000	1460		24	5 Catastrophes naturelles qui pourraient vraiment nous arriver | TOP 5
I70aFjbCx_Q	2	911	1700000	120		24	L'animal qui a rendu la France complètement folle !
aP-Ukf0zpEs	2	573	1600000	730		24	Le café empêche-t-il vraiment de dormir ?
9M1Rw7h05Xk	2	447	1600000	1460		24	📱 Comment faire durer nos batteries de téléphone plus longtemps ?
Q9yIutVqMwk	2	585	1500000	1095		24	Île de Pâques : le mystère des statues géantes enfin résolu ?
AE3kORuheRs	2	635	1500000	365		24	Ressusciter les mammouths : C'est possible ?
Zl8hbq1WT3c	2	934	1400000	330		24	L'homme qui s'est évadé de la prison de l'île du diable !
U60S1H7geTE	2	787	1400000	365		24	Big One : Le super-séisme qui va détruire les États-Unis !
HD8OJ_uUPrA	2	687	1400000	730		24	Gagner au casino : quelles sont nos chances ?
71isRf1N2wo	2	683	1400000	1095		24	Le moustique est-il utile ?
-7cnQFMSUos	2	1042	1400000	1825		24	Les volcans d'Auvergne peuvent-ils se réveiller ? 🌋
pXRlPlmaLVI	2	643	1300000	365		24	Frelon asiatique = danger ?
SDVAjnvXH1U	2	1421	1300000	1460		24	Jamy dort dans un igloo (4 activités à la montagne)
ognAG3ra2QI	2	667	1200000	730		24	VIVRE SUR LA LUNE : C'est possible ?
o13Lb1wljbU	2	486	1200000	1095		24	Quelle est l'origine du COUSCOUS ?
b0vbLIFulXc	2	816	1200000	1095		24	Roadtrip électrique : On part faire du char à voile ft @Bruno Maltor @Virginie Hilssone-Lévy​
VXLVdkL02ps	2	817	1200000	365		24	Vivre sur Mars, c'est possible ?
QYpHSC4ZWFQ	2	394	1200000	1460		24	Déjà-vu = prémonition ?
5dv0qEHYvPM	2	666	1200000	730		24	ATLANTIDE Le continent disparu : Mythe ou Réalité ?
YQLu3NauILY	2	536	1100000	300		24	Poux, cafards, mites : Sommes-nous tous sales ?
5Om-I6tR-Ss	2	713	1100000	730		24	Les extraterrestres existent-ils ? 👽
sOSboG1eKyM	2	1654	1000000	1825		24	🇨🇭 La Suisse : un pays riche en paysages et culture
0_A1MV--koY	2	463	33000000	2555		74	🐶Lioda, malinois et membre des forces spéciales 🪖 Le meilleur du monde de Jamy
udfDCD_lg5g	2	437	2700000	2920		74	Le meilleur du Monde de Jamy - Un perroquet, ça parle énormément
5giNKiU1ank	2	486	1500000	2555		74	Baignade : Comment faire face aux courants ? - Le meilleur du monde de Jamy
1_-6oESiQnw	2	243	1300000	1095		74	Anti-moustique : l'arme fatale - C Jamy
0zlQD3Bu4a4	2	418	1100000	3285		74	Le meilleur du Monde de Jamy - Jamy prend feu !
wHz6S2dbYb4	2	319	904000	3285		74	Le meilleur du Monde de Jamy - Comment se forment les bouchons ?
l2bOCiIUToc	2	618	795000	3285		74	Le meilleur du Monde de Jamy - Chien ou chat, qui nous aime le plus ?
GuOiMCwPSO4	2	549	724000	1825		74	💦🚘 Inondations : quels sont les bons réflexes au volant ?
J-mCFX_Gm2Y	2	745	715000	2190		74	Une nuit par -30°C sous la tente - Le meilleur du monde de Jamy
VXKDndFnMo0	2	1269	713000	210		74	Canicule : les solutions qui changent vraiment la température ! - Le monde de Jamy
iI8d4ZWf88o	2	358	547000	1095		74	Jamy monte à bord d'un Canadair !
D9N3WVD8eMI	2	436	541000	2555		74	Figaro, un cacatoès plus qu'intelligent ! - Le meilleur du monde de Jamy
4_1tiV13zmI	2	707	530000	3285		74	Le meilleur du Monde de Jamy - Les corbeaux (inédit !)
gpUwLfs8zog	2	643	445000	1825		74	À quoi ressemblait la crue de 1910 à Paris ?
EsE0yYJ0xFc	2	338	437000	2555		74	Le meilleur du monde de Jamy – Comment un chien guide d’aveugle se repère dans le métro ?
GM0lm9mXVq8	2	473	435000	2555		74	Jamy teste la centrifugeuse ! (Le monde de Jamy - Avec Thomas Pesquet, la tête dans les étoiles !)
PVIBSiKECXM	2	805	387000	1825		74	Rhône : quand le monstre sort de son lit (partie 1)
7RmCFiAM6I0	2	335	351000	3285		74	Le meilleur du Monde de Jamy - Koala, peluche ou bête sauvage ?
ctbFB57xr4A	2	1099	337000	90		74	Villages en danger face aux coulées de boue et de roches - Le monde de Jamy
EWWYNKpP_ig	2	395	330000	3285		74	Le meilleur du Monde de Jamy - Myriam tombe de haut
voIlPUYYm-w	2	285	322000	3285		74	Le meilleur du Monde de Jamy - Les animaux ont-ils le sens de l'injustice ?
_uf94NQRRvY	2	783	321000	2555		74	Le meilleur du monde de Jamy – Qu’est-ce que l’hippothérapie ?
FoBl22MVMWk	2	1538	314000	365		74	New York : Gratte-ciel et innovation architecturale - Dans le secret des Bâtisseurs
lBrNbed57ag	2	538	301000	330		74	Pompe à chaleur : le chauffage qui divise la facture par trois - Le monde de Jamy
NDavLy6WteI	2	411	292000	3285		74	Le meilleur du Monde de Jamy - Les montagnes russes
FnI16iryZEU	2	615	277000	1460		74	🐮🌱 Le pâturage tournant dynamique !
98mKIGrNgr8	2	378	260000	2190		74	Nager dans l'eau glacée - Le meilleur du monde de Jamy
SCb0J8ItsFk	2	741	249000	365		74	Les fantômes existent-ils ? Origine, mythes et explications scientifiques - C chaud - C Jamy
SZxa62bhtMk	2	596	245000	3285		74	Le meilleur du Monde de Jamy - Chien policier, sur la trace de Myriam
3C9wbuuwmIU	2	405	230000	2555		74	Comment se forment les orages ? - Le meilleur du monde de Jamy
IwbebCXuxYw	2	544	225000	2555		74	5 choses à savoir sur les Tempêtes - On ne sait Jamy ! ("La France face aux tempêtes")
lIzlPTJ41rQ	2	508	220000	365		74	La Fast Fashion face aux tests en laboratoire - Comment s’habiller sans essorer la planète ?
Ae93fT_tQqg	2	644	220000	180		74	Feux géants : la Sécurité civile manque-t-elle de moyens ? - Le monde de Jamy
WYaLJOfQCkg	2	655	215000	365		74	Comment nos canalisations empoisonnent l’eau - Peut-on boire l'eau du robinet ?
nX8_U3v39Ks	2	819	1200000	2190		19	Pourquoi sortir le pied de la couette est-il si efficace ?
ARAQUgkdIvQ	2	1035	1200000	1825		19	Votre meilleur tournevis est... nul (et il y a bien mieux). Feat Nota Bene
179xP-fF6wA	2	522	812000	2190		19	Pourquoi les manteaux ont de la fourrure sur la capuche ?
xFoJzjfMaIo	2	789	783000	1460		19	Le "réflexe du cintre" est... surprenant !
BYgHbAzVDAU	2	523	748000	4015		19	Faut-il VRAIMENT porter du blanc en été ?
aSGhvNMGe7A	2	414	727000	3650		19	5 mythes sur le rasage et l'épilation des poils - Scilabus 48
396Zm7w2cNo	2	643	664000	1095		19	Peut-on vraiment se chauffer avec des bougies ?
M5Ya8D8iaII	2	538	638000	1095		19	L'astuce anatomique pour se suspendre indéfiniment
61JT7BlI3-0	2	887	598000	730		19	Comment gérer la chaleur sans climatiseur
qO36985fowo	2	753	594000	2555		19	La vérité sur les "ouvertures faciles" qui ne le sont pas !
wKB-ZI2gXsk	2	790	586000	1460		19	Comment fonctionne un QR code ? Ça se falsifie ?
ZCvXfQdJDBQ	2	689	569000	2555		19	Pourquoi les mêlées ne fonctionnent pas au rugby ?
4njWobbybnM	2	612	479000	2555		19	Peut-on faire confiance aux balances intelligentes ?
9q07HMOqlFo	2	781	455000	1095		19	Pourquoi replier une notice de médicament est presque impossible ?
mj3OiMz8SH4	2	783	452000	1825		19	Nous n'avons pas de muscles dans les doigts ! Ben ? Comment ils bougent alors ?!
5IFfrlavypg	2	643	442000	2190		19	Un t-shirt mouillé est plus sombre ou plus transparent ?
gzJxYB-rLIU	2	508	415000	2190		19	Comment s'évader d'un labyrinthe à tous les coups ? ft Manon Bril
P2oSxXyNSiw	2	1406	410000	3285		19	Les métaux de nos bijoux nous affaiblissent ?! Mythe ou réalité ? ft hygiène mentale
N3NXWRWXVK0	2	1285	403000	1825		19	Comment choisir sa brosse à dents ?
q1FsjJVKnNg	2	586	391000	1460		19	La technologie derrière la robe en spray de Bella Hadid #AuDelàDuBuzz…
IjNuPb-PhHI	2	694	385000	2190		19	Quelle est la composition de l'air dans les cavités du poivron ?
Hf7v9IZBFuw	2	922	357000	1825		19	Les effets (trop) réels de la réalité virtuelle ?
FJ3Jb4SUvf8	2	617	353000	2555		19	Pourquoi l'ourlet des t-shirts est-il indispensable ?
CpcUkn4c7x4	2	523	353000	1460		19	Pourquoi il y a des trous à côté des ronds-points ?
JZefv86jReI	2	1045	349000	1460		19	Impossible de deviner à quoi servent ces vieux objets ! avec @Mercilaphysique​
w4FGJVueXjg	2	526	344000	2920		19	À quoi servent les ondulations du carton ? À gerber !
TXmrwimtWS0	2	854	1200000	1825		81	APOLLO 11: ils étaient suivis ! Le Saviez Vous n°20 - Le Journal de l'Espace
pgPqzJWW53w	2	1243	1100000	90		81	BÉTELGEUSE aurait déjà EXPLOSÉ ! Quel DANGER pour la Terre ? - On Se l'Demande #209 - Le JDE
K-4WAYF_LHM	2	954	1000000	730		81	Que se passe-t-il si on tente de le FRANCHIR ? - On Se l'Demande #86 - Le JDE
IClB5-EjtNM	2	934	940000	1460		81	Les VRAIES RAISONS du retour sur la LUNE! - Le Saviez Vous #24 - Le Journal de l'Espace
fbN6zaAC7Xw	2	1007	916000	730		81	OVNIS en ORBITE : le témoignage des ASTRONAUTES ! - On Se l'Demande #91 - Le JDE
tIVpstUEpxw	2	2551	691000	1095		81	RAMA: Un vaisseau géant traverse le système Solaire (feat. Roland Lehoucq)- On Se l'Demande #52 -JDE
rK6ItFwQeCE	2	953	641000	30		81	La TERRE a reçu un signal LASER d’une autre GALAXIE ! - On Se l'Demande #220 - Le JDE
yIfn1TQNcfo	2	1058	601000	1095		81	Un vaisseau ABANDONNÉ détecté autour du SOLEIL ! - On Se l'Demande #68
v1EFOUzATyo	2	1169	586000	1095		81	Ils ont percuté un MUR INVISIBLE ! - On Se l'Demande #44 - Le Journal de l'Espace
TkR3-Cx23Ys	2	1050	586000	1095		81	L'arme SECRÈTE FURTIVE des SOVIÉTIQUES - On Se l'Demande #63 - Le JDE
5QOlOPojXWo	2	1299	562000	365		81	ELON MUSK: les RAISONS de ses MENSONGES - On Se l'Demande #139 - Le JDE
9g-WjrTtAmQ	2	1489	540000	730		81	Pourquoi personne n'est RETOURNÉ sur la LUNE ? (Documentaire) - On Se l'Demande #93 - Le JDE
zAwMn-wOsko	2	1544	520000	90		81	La NASA découvre une MATIÈRE INCONNUE sur BENNU ! - On Se l'Demande#211 - Le JDE
-rPddGU4TQk	2	1499	508000	730		81	Sommes-nous prêts à gravir l'ÉCHELLE de KARDACHEV ? (documentaire) - On Se l'Demande #105 - Le JDE
Vj_rxWr7SjU	2	1239	435000	365		81	RECORD: Ils ont franchi le MUR du SON en SILENCE ! (Impossible ?) - On Se l'Demande #159 - Le JDE
yfjD371Im08	2	1235	425000	730		81	Une LUNE HABITABLE aux confins du SYSTÈME SOLAIRE ! - On Se l'Demande #95 - Le JDE
s2ni4HZuSNw	2	868	420000	1460		81	Que révèlent les ENREGISTREMENTS du PENTAGONE ? - Le Saviez Vous #28 - Le Journal de l'Espace
zbDeeslunC4	2	901	400000	90		81	BÉTELGEUSE n'est pas ce qu'on CROYAIT - On Se l'Demande #217 - Le JDE
cv5sm_el14g	2	930	398000	1095		81	Il a observé une CIVILISATION EXTRATERRESTRE - On Se l'Demande #38
36jct9UfpfA	2	1184	387000	180		81	NÉMÉSIS, la MENACE que personne n'a prise au SÉRIEUX - On Se l'Demande #202 - Le JDE
DSI9M6qLTlc	2	1199	357000	365		81	Que se passe-t-il si on TIRE dans l'ESPACE ? - On Se l'Demande #130 - Le JDE
Tf4RihkDErc	2	1536	356000	30		81	Ce qu'on a trouvé au fond de la FOSSE des MARIANNES - On Se l'Demande #OSD217 - Le JDE
yd3tQFt2QUY	2	1486	3400000	2190		18	Les FUTURS LOINTAINS, un voyage en direction de l'éternité
v8QjXxZMJt0	2	1415	2600000	2555		18	Les planètes Terre oubliées : voyage dans les mondes disparus du passé
RISzCEaOI-A	2	1041	2500000	1825		18	ABYSSES: Voyage dans les profondeurs maximales
Vt2pK9sVpRc	2	1166	2300000	1460		18	L'étrange réalité des MONDES QUANTIQUES
7KJbzgoBUX0	2	745	2300000	1460		18	La disparition de la mer Méditerranée
86-T834tOU8	2	1441	2100000	730		18	LE GIGANTISME des Abysses, pourquoi les grands fonds engendrent des géants ?
RM8VBA3dIoY	2	716	2000000	2920		18	Voyage dans l’infiniment GRAND - aussi loin qu'il est possible d'aller
vJxa3SogauE	2	734	1700000	1460		18	ZÉLANDIA le continent oublié
LhfXGjKcXHw	2	766	1700000	2555		18	Comparaison des tailles et des puissances des étoiles
A30YbDvQB14	2	1058	1600000	1460		18	MÉGA TSUNAMI et avalanches sous-marines
EoKm6P2Sl6w	2	876	1500000	1825		18	Le véritable mouvement de la TERRE dans l'espace
qLrl6JdtjaY	2	1430	1400000	730		18	ABYSSES: l’inconnu révélé par les robots
CgoZi_8ou6E	2	832	1400000	1095		18	L'EAU INVISIBLE, de l'or bleu sous les continents
7en1aQCcbMI	2	593	1400000	2920		18	Les derniers endroits découverts sur Terre
ON6myN9-bC0	2	1626	1300000	1460		18	La carte des continents engloutis - à quoi ressemble la Terre sous les eaux ?
Ix5kZ-U4Jvs	2	1988	1300000	730		18	ABYSSES: Les habitants de la nuit éternelle
4NYYrfFH3XM	2	897	1300000	1825		18	L'univers tourne autour de ce Pendule de Foucault !
_p1YSNa1Tdw	2	715	1200000	2555		18	Le calendrier COSMIQUE - tout le temps qui s'est écoulé
Y-fUbmuIouA	2	1046	1200000	2555		18	Ce qu'ont vu nos ancêtres, Voyage sur une ligne de vie
2mS73tyMwUc	2	1311	1200000	1095		18	À quoi ressemblait le monde il y a 15 000 ans ? Les paysages incroyables de la dernière glaciation
POK_Iw4m3fY	2	286	1100000	3285		18	Ne RIEN comprendre à l'univers en 5 minutes
vkJDZ9LaK_w	2	705	1000000	2190		18	Ce que le virus nous dit de notre avenir ?
veISDhvZwZo	2	868	1000000	1460		18	L'expérience quantique qui a transformé notre façon de voir le monde : la double fente de Young
TBRi5fskvoU	2	2390	1000000	365		18	L’étrange carte des cratères d'impacts, là où le ciel nous est tombé sur la tête
NFJk2fmIidU	2	1671	1000000	730		18	Des milliards d’autres planètes !
70s1mPPkkmo	2	830	1000000	2555		18	La Lumière, la clef pour comprendre l'univers
5yC2aXwl7BA	2	485	1000000	2555		18	Et si vous plongiez dans JUPITER ?
zQeA9CdWZzQ	2	2130	992000	365		18	Les véritables images de MARS, la planète rouge comme vous ne l'avez jamais vue
blLFPiR03Tc	2	856	978000	2555		18	L'immortalité qui se cache en nous - l'origine des vos éléments
1PlyKN58Bn8	2	7948	968000	365		18	Le monde en 2050: avec Jean Marc Jancovici
hDGx4HXFWXM	2	1734	959000	730		18	La folle histoire du plus grand génie de tous les temps: Newton le dernier des magiciens.
J-fVPkRE4Pc	2	1034	935000	1825		18	PULSARS , les plus bizarres des étoiles
dAY3jd1rb-Q	2	3265	925000	300		18	La folle histoire de l’Univers en 365 jours.
WXg1qAw-r_o	2	1159	887000	1460		18	À quoi ressemble vraiment un atome ?
dEPrLwaADek	2	1604	856000	730		18	LE BIG BANG : la mystérieuse naissance de l’Univers ?
VF5fEiLZ9qw	2	1069	849000	1095		18	Déluge de vagues géantes au cœur d'un continent - les inondations de Missoula
mtXxv57HYyg	2	966	848000	1460		18	Ces images de la Terre pourraient changer votre vision du monde
o2EcskmkKZ0	2	1325	843000	365		18	La vérité sur le BIG BANG va vous faire halluciner !
X9D43ECoYWg	2	640	837000	2555		18	Le BIG BANG - comment fabriquer l'univers ?
QGqZKwjGFKU	2	581	832000	2555		18	Et si vous plongiez dans un TROU NOIR ?
SYoId6cxJ2o	2	966	818000	2190		18	D'étranges planètes HABITABLES ?
--41f-GXJJg	2	1633	813000	1095		18	Le projet ITER : la fusion nucléaire, l’énergie du futur ?
37Z7yKvzVaw	2	2397	767000	365		18	La fabuleuse Histoire géographique des fruits
f62jFt9KxI4	2	428	738000	2920		18	Voyage dans l’infiniment PETIT - aussi près qu'il est possible d'aller
fdTlOG4c8u0	2	1262	730000	365		18	On a découvert des créatures en verre dans les abysses
lj6D5T15srQ	2	447	701000	2920		18	Aussi loin que possible de tout être humain !
cvbjZqlufB8	2	3673	2100000	2190		129	🚀 L'Odyssée VOYAGER - Documentaire Espace
pmh9JBNSing	2	3584	1300000	2190		129	🚀 13 années autour de SATURNE - CASSINI - DOCUMENTAIRE COMPLET
6V3XrByg77I	2	3938	1300000	2555		129	🚀 Apollo 17 - Les derniers pas sur la Lune - Documentaire
3w0hg69zKdk	2	2380	1100000	1460		129	✈️ Antonov, le nom d'un géant - Documentaire Aviation
8wuG7e3x0X0	2	7142	999000	730		129	🚀 Apollo 11 - Toute l'Histoire - Documentaire Espace
rYwgf6coJVs	2	787	952000	2920		129	✈️ Quand un 747 fait la course avec un Concorde - Histoires de Vols #4
9FIP26EftVY	2	1232	950000	2190		129	✈️ AIR FORCE ONE - La Maison Blanche volante
9oNoQoBVdE0	2	736	949000	2555		129	✈️ Boeing X-32 - L’avion le plus heureux du monde
CRX30_SDYjY	2	761	900000	2555		129	✈️ L'avion ABANDONNÉ de l'Aéroport LYONNAIS
FGG_ab_v4G0	2	1316	846000	2555		129	🚀 Apollo 13 - Une histoire de survie (documentaire)
FPFSjeRIm4s	2	324	843000	2920		129	✈️ L'HOMME QUI A VOLÉ UN AVION DE CHASSE
GRWEhtL9Mig	2	2727	837000	1095		129	✈️ BLACKBIRD - Documentaire Aviation
4YI4zUnAIDk	2	1549	820000	1460		129	La Chute du Faucon Noir, l'histoire vraie
aBK8ORt1v9M	2	3198	783000	730		129	A400M : Le pari réussi d'Airbus - Documentaire Aviation
xI8OLUPjOAU	2	2111	758000	2190		129	🚀 L'accident de Challenger - Documentaire 2020
dznc4PTX6n0	2	2023	719000	2920		129	🚀 Apollo 14 - Golf, rando et théorie des aliens
cdHpDcn3fZk	2	4015	676000	1460		129	🚀 La tragédie de Columbia - Documentaire espace 2022
19TWcIyuayY	2	1046	648000	2555		129	🚀 Apollo 1 - Sacrifiés pour la Lune
9ZHZEG36zyE	2	3771	609000	1095		129	✈️ Concorde - Le Rêve Supersonique - Documentaire Aviation
g5iSSINnYHs	2	1220	604000	2920		129	🚀 Apollo 12 - La mission oubliée
b3CHozaQORQ	2	883	545000	2920		129	✈️ Le plus gros avion du monde était fait de bois - Histoires de Vols #5
xAbEMo7Tn64	2	1032	500000	2555		129	🚀 STS-1 Le tout premier vol d'une Navette Spatiale
GTuk2onkxuY	2	551	495000	2920		129	🚀 Les plus incroyables sorties spatiales
P4GEJvmCbPg	2	734	493000	2555		129	✈️ Tomber sans parachute et survivre - Histoires de Vols #7
tOmYh3IjZIo	2	841	487000	2555		129	🚀 Une navette larguée par un 747
IBcmetrQysE	2	3227	486000	1460		129	🚀 Rosetta/Philae - L'exploit européen - Documentaire Espace
JzYwARg0NAg	2	1273	475000	3650		129	MISSIONS APOLLO : CONSPIRATION ?
FNGMkHbiulk	2	462	463000	2555		129	✈️ Pilote de ligne pendant 13 ans, sans aucune licence - Histoires de Vols #6
j2iiCYl1pWk	2	3087	458000	365		129	B-2 SPIRIT - La puissance FURTIVE - Documentaire Aviation 2025
tYf3CpbqAVo	2	820	3100000	2190		80	Le calcul qui divise : 6÷2(1+2) - Micmaths
c4X_8cufW3g	2	456	1300000	4380		80	L'équation x²=2 n'est pas résoluble - Micmaths
YfI7iQrqKGg	2	453	1200000	4380		80	L'énigme des cavaliers d'Al-Adli - Micmaths
rWfl7Pw8YVE	2	913	620000	4380		80	Merveilleux logarithmes - Micmaths
iFA3g_4myFw	2	672	574000	4015		80	Les fractales - Micmaths
ysx1888Y2Fo	2	822	559000	2555		80	Un bug géométrique dans Google Map ? - Micmaths
WC-FaGALgtA	2	427	550000	4380		80	Comment multiplier rien du tout ? - Micmaths
G7Txr9qoxos	2	199	510000	3285		80	Je raconte une blague
GnMgHsos7cY	2	633	466000	3285		80	Les bouliers - Machines à calculer #1 - Micmaths
0rqqst1RVpc	2	473	359000	4380		80	Fabriquer des cubes et polycubes en origami - Micmaths
-3IsCOJieCc	2	701	355000	2920		80	Le taquin impossible - Micmaths
XwvC-HWBxCo	2	358	354000	2555		80	Trois cent trente-trois mille trois cent trente-trois - Micmaths
lLzUcJf3E60	2	837	340000	4015		80	Un tour de probabilité - Micmaths
l5oI4SQ0LWw	2	456	331000	4380		80	Le théorème de Thalès - Micmaths
yMp2PYBSGHk	2	292	327000	4745		80	Le théorème de Pythagore 3 (La démonstration)
v8-2YdUqQqM	2	870	325000	4015		80	Quelques problèmes d'ordre... - Micmaths
HcUvd-v6x0o	2	533	309000	4380		80	La solution à l'énigme des cavaliers d'Al-Adli - Micmaths
aQo8tYQuWQw	2	284	308000	4380		80	Les hexaflexagones - Micmaths
eDsFmYur9Yo	2	670	301000	4380		80	Les 5 solides de Platon - Micmaths
l68oiOnTqFE	2	674	295000	4380		80	[Solution] Gagner au jeu des bâtonnets de Fort Boyard - Micmaths
nhyFhFczWtA	2	726	285000	2555		80	On mesure la tour Eiffel ! (avec Manu Houdart)
ZxwvIY9hBZw	2	550	285000	4380		80	Addition contre multiplication - Micmaths
v2HthC0zMxk	2	288	284000	4380		80	La trajectoire d'un arbitre de foot - Micmaths
wsZp7NzWejM	2	462	262000	4015		80	Les poules et le code de la route - Micmaths
vN1FJPQG9co	2	776	258000	4380		80	Étoiles géométriques en origami - Micmaths
vOGtYgu7V7Q	2	900	249000	3285		80	Addiator - Machines à calculer #2 - Micmaths
RaqlxOihGxw	2	404	249000	4745		80	Structures algébriques 1 (Introduction : Monoïdes, Groupes, Anneaux, Corps)
S8HHX0941Ac	2	314	248000	3650		80	Connaissez-vous la date de votre anniversaire ? - Micmaths
n9Ej5E47TNI	2	380	1100000	1825		130	Europe’s climate in 2050
M-UkowEvgOY	2	370	702000	365		130	Apollon, un laser plus puissant que la foudre | Reportage CNRS
kOTCSc3cORI	2	975	601000	2920		130	Le frelon asiatique, chronique d'une mort espérée | Documentaire CNRS
64xNugjI6jc	2	352	521000	1825		130	Quel climat en Europe pour 2050 ?
wNJEL2hUQ5E	2	1565	328000	1095		130	Hydrogène, la révolution verte ? | Documentaire CNRS
Yu9EDT_ycMQ	2	421	274000	1095		130	Recycler grâce aux fluides supercritiques | Reportage CNRS
6dH2Ct3JEvA	2	287	260000	2190		130	Le Blob, une cellule qui apprend | Reportage CNRS
tAPuTz3bDiM	2	516	217000	2920		130	Sur les tombes des croisés | Reportage CNRS
mJD6yNiQ_fc	2	5259	181000	3285		130	Les secrets du microbiote intestinal | Grand Débat | CNRS
hIrxQEAiYIs	2	5220	164000	3285		130	A l'origine de la vie | Grand Débat | CNRS
wv00_XJk1_I	2	447	154000	2920		130	Les mystérieux manuscrits de Shiva | Reportage CNRS
uyVVknT0gpY	2	677	146000	1460		130	Comment élever un blob ? | Derrière le blob, la recherche
YTIgxVTP6uk	2	649	140000	1825		130	À Notre-Dame, les matériaux livrent leurs secrets | Reportage CNRS
vTdpvlDXVTY	2	440	131000	730		130	L'énergie bleue du futur ? | Reportage CNRS
THe-3pp-QsY	2	533	126000	730		130	Alaska : le sol se dérobe | Reportage CNRS
ccpnTmrp2l4	2	452	122000	1095		130	Le système vestibulaire, un sixième sens méconnu | Reportage CNRS
NaGYp_tYLn8	2	390	120000	300		130	Hydrogène : un gisement en Lorraine ? | Reportage CNRS
E9gHk0sGR8U	2	195	107000	60		130	Les batteries du futur | Impact
yAPuhquEN7g	2	483	106000	30		130	Fossiles du Quercy : témoins d’un bouleversement climatique I Reportage CNRS
M1U8zkYX1II	2	383	89000	240		130	L’ADN peut-il révolutionner la cryptographie ? | Reportage CNRS
kbkdHMxCMyI	2	5336	76000	3285		130	Comportement, mémoire : ce que devoile l'épigénétique | Grand Débat | CNRS
WLnz4wJ4DiU	2	1987	72000	2920		130	MUSE, la machine à explorer le temps | Documentaire CNRS
w7SdbbXEBaA	2	361	70000	365		130	Momoko Seto, exploratrice du vivant I Reportage CNRS
TNQMV0P2eys	2	469	70000	270		130	Les cellules s'exposent au Musée d'Orsay | Reportage CNRS
VWYAu1x0Hko	2	1578	68000	1095		130	Puits de carbone, une chance pour le climat | Documentaire CNRS
XyX5qD5189E	2	428	67000	2555		130	Le geste du pianiste | Reportage CNRS
UEj1aCFn914	2	479	64000	2555		130	La grande histoire du punk | Reportage CNRS
cNoiw6jMCz4	2	5867	335000	2190		131	SUPRÉMATIE QUANTIQUE ?
mpKaJsEppU4	2	5133	213000	2920		131	À LA RECHERCHE DE L'UNIVERS INVISIBLE... MATIÈRE NOIRE, ÉNERGIE NOIRE, TROUS NOIRS
Jqf9UCqFQ64	2	5007	134000	2555		131	LE VIDE QUANTIQUE, SOURCE D'ÉNERGIE ET D'ÉMERVEILLEMENT
di2gFuyhHj4	2	4065	84000	2920		131	PLEINS FEUX SUR LA MATIÈRE NOIRE
ThfC9vkN_p4	2	5286	63000	2555		131	SIRIUS, L'ÉTOILE DOGON
_fLCmy4J0M8	2	4973	60000	2920		131	PEUT-ON COMPRENDRE D’OÙ VIENT L'EFFICACITÉ DES MATHÉMATIQUES EN PHYSIQUE ?
9AgQ6m_pcE0	2	3918	58000	2920		131	COMMENT SE TISSE LA TOILE COSMIQUE ?
UquCWVc5VbA	2	4962	57000	2920		131	LE PHOTON, PARTICULE OU ONDE ?
84fmbHg18yk	2	5015	48000	2555		131	LA GRAVITATION : HISTOIRE ET PROBLÈMES ACTUELS
1bOsf5Z4CV8	2	5602	48000	2920		131	MATIÈRE NOIRE ET ÉNERGIE SOMBRE : QUE VA NOUS APPRENDRE EUCLID ?
SLaABZtBLe4	2	5252	40000	2555		131	LES VOYAGES INTERSTELLAIRES
RPE9Oa3PFpw	2	3371	40000	2555		131	« L'énergie noire » - Pauline Zarrouk
zwH4kkBKloA	2	5101	37000	3285		131	AVANT LE BIG-BANG
0ITKGFDpkO4	2	5515	37000	3285		131	LES SURSAUTS GAMMA
QB6pvRcGKV4	2	5253	35000	2920		131	RELATIVITÉ ET QUANTA, LE MARIAGE IMPOSSIBLE ?
5a5sW2BIJys	2	5226	35000	2555		131	L'UNIVERS A-T-IL TOUJOURS ÉTÉ EN EXPANSION ?
Gp2NDSVqsok	2	3806	32000	2190		131	LE TÉLESCOPE SPATIAL JAMES WEBB
QecUblItkf8	2	4307	31000	2190		131	Observons-nous des points de Hawking dans le ciel des micro-ondes ?
QgxuB0JZGOM	2	736	1200000	300		132	Ce MOTEUR n'a pas été construit par des humains !
IHXXpDPIo3U	2	710	1200000	1460		132	Le MOTEUR qu'on CROYAIT IMPOSSIBLE est OPÉRATIONNEL ! (Moteur à détonation rotative)
6JcCnqvLQYk	2	743	849000	2555		132	Des PLANÈTES encore plus HABITABLES que la Terre ? DNDE #119
S64_eLJe4h4	2	739	835000	2555		132	Un TROU NOIR avale une ÉTOILE à neutron et fait vibrer l'espace-temps ! DNDE #105
kBUobhLbXi8	2	776	768000	2555		132	VENERA - L'incroyable exploration de Venus par l'URSS
Y5lpIxvikI0	2	691	662000	2920		132	Un 5ème état de la matière créé dans l'Espace ! - DNDE#82
TM_CH06SKE4	2	680	577000	2920		132	Pâtes Nucléaires : Le matériau le plus dur de l'univers ! DNDE #76
GfPT2HSIjtE	2	683	536000	730		132	La NASA a mis au point un moteur révolutionnaire ! DNDE 327 (détonation rotative)
xpLNjZdWNEo	2	661	514000	3285		132	Coloniser Venus - Les Dossiers De L'espace
OmDl87gETJw	2	736	494000	2190		132	Fusion nucléaire - La porte vers les étoiles ? LDDE
kqVHCiK0POM	2	558	487000	3285		132	LES DOSSIERS DE L'ESPACE: DÉPASSER LA VITESSE DE LA LUMIÈRE ?
PcyfsUSzXsk	2	700	484000	730		132	La PLUS GRANDE CATASTROPHE de l’histoire du système solaire (Uranus) - Documentaire
qho538tBXqg	2	682	482000	2920		132	Le moteur EmDrive peut-il défier la physique ? DNDE #59
O9AS6kWYecs	2	665	475000	1825		132	Les TECHNOLOGIES les plus INCROYABLES de la NASA !
eE4MIAiTSYM	2	742	464000	1095		132	La PROPULSION NUCLÉAIRE spatiale arrive ENFIN ! Pourquoi va-t-elle tout changer !
s4WsZidQhkI	2	716	448000	2555		132	AEROSPIKE - Le FUTUR de la propulsion spatiale ? LDDE
BsE448ia204	2	540	433000	240		132	ARTEMIS II - L'incroyable SURVOL de la LUNE, et les IMAGES MAGNIFIQUES !
Byq9AKP_RLA	2	703	432000	2920		132	Pourquoi est-il si difficile d'atterrir sur Mars ? - LDDE
gQm4NzwHg7U	2	628	415000	1460		132	Il se PASSE quelque chose D'ÉTRANGE avec Voyager-1 !
P-nXCNFXFig	2	665	409000	1460		132	ELON MUSK pense que nous VIVONS dans un jeu vidéo ! (Et il a peut être raison)
gr0aKIjqXgc	2	642	408000	2920		132	Coloniser MARS - Les Dossiers de l'Espace
_mUpRkn6WVA	2	709	408000	3285		132	Une Ville Spatiale ? - Les Dossiers De L'espace
vc7CRCeAKKw	2	779	406000	330		132	Ils développent un moteur à fusion nucléaire impossible !
M0leEpzeMmU	2	696	397000	2920		132	Hypérion - Découverte d'un géant cosmique dans l'univers primitif ! DNDE#80
rKhtEkr127Y	2	195	391000	240		132	ARTEMIS-2 - 4K Cinematic Launch No Music / RAW IMAGES
6mVkrK5lzDU	2	733	390000	2920		132	Angara : Les nouveaux lanceurs lourds de la Russie - LDDE
mAzhT823ZTE	2	1143	387000	1825		132	Les PROJETS LES PLUS FOUS de L'HISTOIRE Spatiale - Les Documentaires de l'Espace
MEqtjWIIDRw	2	699	383000	2920		132	La NASA tire la sonde la plus rapide de l’Histoire – DNDE#71
rtUkqCjarj8	2	826	378000	2555		132	🚀SPACEX- Le STARSHIP bientôt une réalité ? LDDE
dUaSifzwtU8	2	714	378000	1825		132	CHINE - Une NOUVELLE ARME SPATIALE alerte les ETATS-UNIS ! DNDE 220 - 4k
d6HDdcKaLmg	2	731	375000	2190		132	Ces MATÉRIAUX EXTRAORDINAIRES développés par la NASA – LDDE
zKMaLwtLLDY	2	780	369000	2555		132	Orion - Le PROJET SECRET d'un vaisseau spatial Nucléaire ! LDDE
l-Z569_b9dg	2	690	369000	2190		132	De la GRAVITÉ ARTIFICIELLE pour vivre dans l'espace - LDDE
mfcHeoZouE4	2	688	364000	1460		132	Une GIGANTESQUE STRUCTURE découverte dans notre GALAXIE ! DNDE 232 - 4K
RmN2Ib5vZUU	2	431	364000	365		132	INCROYABLE , la NASA pense avoir découvert des TRACES DE VIE sur MARS !
XvrP7GD0jP8	2	633	358000	2920		132	SLS : La nouvelle Fusée Monstre de la NASA ! - LDDE
hQSN5I_L9_g	2	1004	353000	1095		132	TACHYONS, des PARTICULES plus rapides que la lumière ? Documentaire 2024
u2vGXl7JMrg	2	446	347000	240		132	ARTEMIS 2, un retour sur TERRE incroyable et les images MAGNIFIQUES du SURVOL LUNAIRE !
TqrvDKpJOWU	2	785	345000	1460		132	L'UNIVERS aura-t-il une FIN ? - 4K
Du_qrlysTiE	2	784	344000	1460		132	HISTORIQUE - Découvrez les PREMIÈRES IMAGES de JAMES WEBB ! DNDE#259
K663GyLQ8co	2	1289	339000	1095		132	Et si EINSTEIN s’était TROMPÉ ! (Les nouvelles théories de la Gravitation) - DOCUMENTAIRE 2024
Vj4XogHMfM8	2	836	335000	2555		132	⚫Un TROU NOIR de 40 MILLIARDS de masses solaires ! DNDE #117
THZGT0TgR9g	2	705	334000	2555		132	FAST - Le radiotélescope géant qui va sonder l'univers ! LDDE
AOaQ04eVfj8	2	946	327000	90		132	La matière noire a peut-être laissé une trace, ENFIN !
v3_4KHGJn9Y	2	761	317000	2555		132	COLONISER PLUTON et au delà ! LDDE
gA_X72i6CUQ	2	701	317000	1825		132	LE MYSTÉRIEUX NUAGE D'OORT - LDDE
5U6ZxwH1mS4	2	274	3300000	240		133	Comment surviennent les malentendus (et comment les éviter) - Katherine Hampsten
ojA-nrk7e5U	2	304	2700000	240		133	3 conseils pour étudier efficacement
ybsreRbg5pQ	2	286	2000000	365		133	Pourquoi devriez-vous lire « Sa Majesté des mouches » de William Golding ? – Jill Dash
0zoLVSMkyB0	2	315	1300000	240		133	Est-il normal de se parler à soi-même ?
756gf7nkgH4	2	319	1200000	240		133	Et si vous viviez toutes les vies humaines de l’histoire ?
DjdavKKecj4	2	292	718000	730		133	Le fonctionnement du système digestif - Emma Bryce
5YErbIxdpnU	2	336	187000	730		133	Les effets surprenants de la grossesse
TsHS0SVaIlY	2	273	133000	1095		133	Que se passe-t-il si on ne dort pas ? - Claudia Aguirre
IRfjVVBJ2cg	2	323	99000	365		133	Pourquoi les machines à mouvement perpétuel ne fonctionnent-elles pas ? - Netta Schramm
VD64fHJlcSA	2	283	95000	1095		133	Les origines de la danse classique - Jennifer Tortorello et Adrienne Westwood
sI18poMrOIQ	2	274	79000	1095		133	Allégorie de la caverne de Platon – Alex Gendler
6EGiGKjNLB8	2	307	64000	730		133	Qu'est-ce qu'une situation "kafkaïenne"? - Noah Tavlin
BDESfIdI8h0	2	264	61000	365		133	La surprenante course du Soleil dans le ciel - Gordon Williamson
wyLUrEmH1cM	2	343	34000	365		133	L’expansion de l’univers va vers quoi ? - Sajan Saini
bRl-XsnBXA0	2	256	27000	730		133	Comment se forment les tornades? - James Spann
JD3YuklUqHc	2	239	18000	1095		133	Comment une plaie guérit-elle ? – Sarthak Sinha
t08M0HmYkQg	2	308	16000	730		133	Comment fonctionne le test de Rorschach ? - Damion Searls
FTJLWwxki3Q	2	218	15000	1095		133	Comment fonctionnent les tsunamis – Alex Gendler
mQQX-236-KM	2	300	14000	730		133	Comment fonctionne l'anesthésie? - Steven Zheng
0k4Yaw6ox1A	2	273	13000	730		133	Comment le problème du pont de Königsberg a changé les mathématiques - Dan Van der Vieren
z2uZJcA2xNk	2	376	10000	1095		133	Le paradoxe des jumeaux d'Einstein - Amber Stuver
xd9in9hO_OU	2	245	10000	730		133	Le sens caché du yin et du yang - John Bellaimey
1eOJl3dEdqE	2	272	10000	730		133	5 conseils pour améliorer votre esprit critique - Samantha Agoos
pqi2SNftFlo	2	318	9900	730		133	Comment le tunnel sous-marin le plus long du monde a-t-il été construit ? - Alex Gendler
L2Fgf6YgHF0	2	300	9900	730		133	Qui suis-je ? Une quête philosophique - Amy Adkins
q_fs3AvzZYw	2	349	9800	730		133	Comment reconnaître une dystopie - Alex Gendler
XrKIN_D4EFA	2	276	9700	1095		133	D'où vient l'or? - David Lunney
pN0WzekIldo	2	260	9400	730		133	Pourquoi il faut écouter les "Quatre Saisons" de Vivaldi - Betsy Schwarm
cXBKYGNMAks	2	293	8500	1095		133	Que se passe-t-il durant une crise cardiaque ? - Krishna Sudhir
YVPymWy62QM	2	320	8200	730		133	L'épopée de Gilgamesh, le roi qui tenta de vaincre la mort - Soraya Field Fiorio
YQxprdTtjmo	2	276	8200	730		133	Le chat de Schrödinger : expérience de pensée en mécanique quantique - Chad Orzel
GK6cvgru-Yw	2	320	7400	1095		133	Les couleurs les plus dangereuses de l'Histoire - J. V. Maranto
lnoqkDbwlRo	2	283	7200	730		133	Le test de Turing : une machine peut-elle se faire passer pour une être humain ?- Alex Gendler
S53UraHxsfs	2	279	7000	730		133	Qu'advient-il de notre corps après la mort ? - Farnaz Khatibi Jafari
-0SSMOxhRuE	2	288	6900	730		133	À quel âge est-on le plus intelligent ? - Shannon Odell
O3vk34R9XKI	2	332	6700	730		133	Histoire courte sur le plastique
vYDm_gcHz20	2	669	6500	730		133	Les cinq grandes religions - John Bellaimey
7TJBPKS_XeI	2	325	6200	1095		133	La philosophie du stoïcisme - Massimo Pigliucci
gaqMb5-zM4I	2	284	5500	270		133	L’histoire du mariage - Alex Gendler
eYp4KunqGOU	2	303	5200	730		133	Pourquoi la Tour de Pise ne tombe-t-elle pas ? - Alex Gendler
D3h2wrlWvPA	2	306	5100	1095		133	Pourquoi certaines personnes sont-elles gauchères ? – Daniel M. Abrams
XJ-bZbE9J-Y	2	306	4700	730		133	La géométrie complexe du design islamique – Eric Broug
NP-qRbcdkzc	2	314	4400	730		133	Pourquoi les Pays-Bas ne sont-ils pas sous l’eau ? -Stefan Al
E4KBKQ9GdEk	2	388	4400	730		133	La construction et la chute du mur de Berlin - Konrad H. Jarausch
Vv2hGTqRo2A	2	343	4300	730		133	Pourquoi vous remettez les choses à plus tard, même lorsque ce n’est pas bon pour vous
pppD8ZCQzzM	2	306	4100	730		133	La meilleure façon de s’excuser (d’après la science)
J5Vhj7oFMv0	2	192	4000	365		133	L’Homme de Vitruve de De Vinci et les mathématiques - James Earle
IjBT2Nwxld8	2	259	3700	730		133	Pourquoi la biodiversité est-elle si importante ? - Kim Preshoff
26R_per9mBU	2	330	3300	730		133	Pourquoi la Joconde est-elle si célèbre ? - Noah Charney
km5lPd1C_V8	2	267	3200	730		133	Comment le premier métro du monde a été construit - Christian Wolmar
XIBUrNtzbh4	2	340	3200	730		133	Pourquoi rêvons-nous? - Amy Adkins
LR-4Cje3TCk	2	260	2900	300		133	Le génie du tableau périodique des éléments de Mendeleïev - Lou Serico
LSNh98xa6-o	2	235	2800	730		133	D'où est venue l'eau de la Terre ? - Zachary Metz
oHtGNyxrXkY	2	342	2700	730		133	Qu’est ce qui provoque les hallucinations ? - Elizabeth Cox
iMxm5CPbipo	2	289	2700	730		133	Comment bien s'entraîner... pour à peu près tout - Annie Bosler and Don Greene
SZ0G0WR4IBg	2	344	2700	365		133	Les secrets de « La Flûte enchantée » de Mozart - Joshua Borths
d_cGl4SKB3o	2	273	2500	60		133	Comment fonctionnent les courants océaniques ? - Jennifer Verduin
twGUkXPyjA8	2	271	2400	730		133	Le fonctionnement de la tension artérielle – Wilfred Manzano
iB0EWXtqS90	2	309	2400	365		133	Pourquoi devriez-vous lire « Hamlet » ? – Iseult Gillespie
H0YF3gUwA80	2	343	2400	730		133	Dilemme éthique : meurtres au burger - George Siedel et Christine Ladwig
E3NWJYPwI_k	2	320	2400	1095		133	Pourquoi les éléphants n'oublient jamais - Alex Gendler
i1o7nlBSsos	2	290	2300	1095		133	Pourquoi les animaux ont-ils des durées de vie si différentes ? - Joao Pedro de Magalhaes
b7v0DThNsKo	2	297	2300	60		133	En quoi consiste la tragédie des communs ? - Nicholas Amendolare
0uCMi9Z-9v8	2	283	2300	90		133	Comment fonctionne précisément le code binaire ? - José Américo N L F Freitas
eN80Fkp7f7k	2	319	2200	730		133	Comment fabriquer un monde fictif – Kate Messner
5TDenQ73CZY	2	250	2200	730		133	Le tardigrade, la créature la plus coriace sur Terre - Thomas Boothby
rBhBOsk0N7Y	2	309	2100	365		133	Le parcours étonnamment complexe de l’oxygène dans notre corps – Enda Butler
SgjRhZTqPDY	2	346	2100	730		133	Pourquoi nous aimons ? Enquête philosophique - Skye C. Cleary
C41cz0qdirI	2	281	2100	120		133	Quel est le moyen le plus rapide de classer vos livres par ordre alphabétique ? - Chand John
GeCQx1-yz4c	2	293	2000	365		133	Tout ce que vous devez savoir pour lire l’« Odyssée » de Homère - Jill Dash
wad23kec6MY	2	316	1900	730		133	L'histoire du médecin qui a défié la mort - Iseult Gillespie
cgrhdpGt-As	2	223	1900	730		133	Comment plier du papier peut vous emmener jusqu'à la lune - Adrian Paenza
ciAUol-FNQg	2	278	1800	365		133	La science de l'attirance - Dawn Maslar
_xfy8xMGZNo	2	241	1800	210		133	Est-ce mauvais de se retenir de faire pipi ? - Heba Shaheed
nN6lEzvsnFE	2	329	6300000	2920		23	LES PIRES TRUCS RETROUVÉS DANS UN CORPS !
yvBJh5xQ0CY	2	483	6200000	3285		23	Amixem teste des objets scientifiques !
v1zIh-FJYGg	2	247	6200000	3285		23	DE L’ACIDE SUR UNE POMME ? Will it dissolve
hgjcPnI5qF4	2	318	5500000	3285		23	CET OBJET EST BIEN TROP ÉTONNANT ! (gyroscope de précision)
1Bc08b4jcCI	2	607	5300000	2920		23	J'OUVRE LA PLUS GROSSE GÉODE !
5bUEYV4Rnd0	2	224	4900000	4745		23	Dr Nozman - Expérience Balle Rebondissante - Facile !
V6OxSKl1uOU	2	667	4600000	730		23	L’effrayant secret de la puff !
bmOI5M_g5fE	2	420	4500000	3285		23	LE CANNABIS EST MOINS DANGEREUX QUE LE TABAC ? Vrai ou Faux #49
WdDhKBi03UA	2	537	4400000	1825		23	C'est quoi les pires douleurs ? (et pourquoi)
CeCZV_qs2lA	2	732	4300000	2555		23	Les plus horribles expériences scientifiques !
nmrD5CfRgBs	2	660	4200000	1825		23	Les plus grands animaux de tous les temps !
4wmylAORCx8	2	860	4200000	1460		23	Pourquoi ce katana est surpuissant ?
pW7IVn1moyw	2	906	4099999	2920		23	CASSER DES THÉORIES DU COMPLOT AVEC ALEXANDRE ASTIER !
FOBAjvUP46s	2	565	4099999	3285		23	LE CERVEAU RESTE ACTIF APRÈS LA MORT ? Vrai Ou Faux #43
f5SwljbFilM	2	221	4000000	4015		23	Draw My Life : La planète Terre !
ZpV04-pOVUw	2	436	4000000	3285		23	LE PANJANDRUM, LA PIRE ARME DU MONDE ? Vrai ou Faux #51
iC5ZRmFQ1nE	2	565	3900000	1095		23	5 phénomènes quantiques incroyables !
u6-Dyzn44tw	2	305	3800000	3285		23	CET OBJET M'A RETOURNÉ LE CERVEAU ! (disque d’Euler)
PVJunr77pGE	2	616	3600000	2920		23	OUVRIR DES GÉODES AVEC ALEXANDRE ASTIER !
CQPVMxQOh-E	2	370	3600000	2920		23	JE VOUS MONTRE MON SANG AU MICROSCOPE !
0_OlKhGCsFA	2	714	3600000	2920		23	SE CRAQUER LES DOIGTS EST TRÈS DANGEREUX ?! Vrai ou Faux #67
q53Rw_anCG8	2	365	3500000	3285		23	DU METAL EN FUSION DANS LA MAIN ! (Gallium)
PxRPpdzmbUQ	2	460	404000	3650		53	Pourquoi π est-il si fou ? Relativité 1
GZqpMXBmRuU	2	731	301000	3650		53	Que signifie vraiment E=mc² ? Relativité 6
WJT8zhlObs8	2	965	237000	3650		53	La conjecture de Poincaré | Relativité 25
T89yGlF-9ro	2	919	233000	3650		53	Les maisons numérotées de Ramanujan | Infini 6
fBYCoPAmpr4	2	807	230000	3285		53	La main invisible d'un mathématicien malveillant | Démocratie 1
uijJJ2OczNs	2	1134	223000	3285		53	Top 10 de la théorie des jeux | Démocratie 14
ZEukm18IMkw	2	710	204000	2555		53	Le paradoxe des 2 enfants
wIx_W-5nGgs	2	1597	183000	3650		53	Les tenseurs de la relativité générale 🌶️ 🌶️
MgbditIaThw	2	812	182000	3650		53	La relativité générale | Relativité 18
UJGhgTPl-TM	2	726	179000	3650		53	Comment sait-on que la Terre est ronde ? Relativité 4
ereqx8KiPX4	2	876	173000	3650		53	La loi de la chute des corps | Relativité 13
Yc7snENoFqs	2	1286	171000	3650		53	Les trous noirs | Relativité 24
jy9b1HSqtSk	2	1224	143000	2555		53	La plus grosse confusion des sciences : la p-value !! 🌶️
IH5rkOEwGMs	2	566	143000	3650		53	Les cartes du monde | Relativité 11
E8YuCjwVZLw	2	689	139000	1825		53	Prebunking : les vaccinés hospitalisés
_AtkIpi6KP0	2	1096	138000	3650		53	Une pile de cartes qui tend vers l'infini ? Infini 3
wKimU8jy2a8	2	1595	129000	3285		53	Le scrutin de Condorcet randomisé | Démocratie 5
S0k15TrT1tY	2	909	128000	3650		53	La fin du monde et la plus grosse bêtise d'Einstein | Relativité 21
NGytp55uALo	2	1495	125000	3650		53	La gravité, accélération ou courbure ? Relativité 19
QzCj0BSWUNI	2	1165	119000	3285		53	L'intelligence humaine, une spécificité humaine ? | Intelligence Artificielle 2 (ft. @Monsieur Phi)
fYioC7v1F3U	2	1560	115000	3285		53	7 arguments CONTRE la démocratie | Démocratie 30
8v2JxCUDW6M	2	612	111000	3650		53	Peut-on coller les côtés opposés d'une feuille carrée ? Relativité 9
l8mVsmzmqfU	2	460	110000	3285		53	π est une fraude ! Hors-série (La Science à Contre-Pied)
Cm0GvResyR4	2	946	107000	3650		53	L'axiome du choix | Infini 15
X0gYOzxua64	2	958	106000	2555		53	Les lois des probabilités
bIJBoElJkoE	2	800	105000	3650		53	La relativité restreinte | Relativité 5
VNcj7-XUhoc	2	1364	103000	3285		53	3 théorèmes anti-démocratiques (et la lotocratie) | Démocratie 3
sowPM0qDxGo	2	8535	2800000	4380		134	🕳️ [Jean-Pierre Luminet] La forme de l'espace, des trous noirs à l'Univers chiffonné
HVwXSQHaECA	2	6197	2800000	2920		134	🌌 [David Elbaz] L’Univers est-il une illusion ?
DyVEU71Azno	2	7348	2400000	4380		134	⏳ [Etienne Klein] Peut-on voyager dans le temps ?
BgIf6HrUq58	2	7724	1800000	4380		134	🛸 [Pierre Lagrange] Les ovnis : une histoire de sciences
j6h6fUKnRAY	2	7058	1300000	4380		134	[Julien Bobroff] Voir la quantique ?
bhnv_U22yYA	2	6607	1000000	4380		134	🌌 [David Elbaz] Les galaxies et le monde extragalactique
zaHLXhLIQ0k	2	7901	943000	4015		134	🔦 [Alain Aspect] L'étrangeté quantique mise en lumière
9VOWalVRcUk	2	8068	926000	4380		134	[Jean-Pierre Bibring] L'exploration spatiale de Mars : tout commence
UL9NoU4sWQY	2	6391	830000	4015		134	[Christophe Galfard] Voyage vers le Big Bang
Sj5eue4jm9c	2	6851	775000	4380		134	[Julien Bobroff] Les supraconducteurs et leurs fascinantes propriétés
4u09XUoCxRw	2	8558	758000	4380		134	🚀 [Jean-Pierre Bibring] Mars : un monde "habitable" ?
eLoskKqj-dA	2	7509	731000	4380		134	[Jean-Pierre Luminet] Le destin de l'univers : Trous noirs et énergie sombre
aA5b0EejINs	2	6027	452000	4380		134	[Étienne Klein] En cherchant Majorana, le physicien absolu
f9-izPdonfc	2	5830	415000	3285		134	[Julien Bobroff] À la recherche des matières quantiques
URRNFyDajrU	2	6099	405000	3285		134	[Christophe Galfard] E=mc2 : l’équation de tous les possibles
0j0dz9aHGRg	2	6619	390000	4380		134	[Boris Cyrulnik] Le théâtre intime de la honte
MSGmGwbvL2g	2	6816	382000	4015		134	[Jean Dalibard] Lumière et matière : la physique quantique en action
c6r4RH5lrCc	2	7924	381000	4380		134	[Hubert Reeves] Astronomie et écologie
dpiNYrPasac	2	7294	380000	4380		134	[Cédric Villani] La meilleure et la pire des erreurs de Poincaré
wjzEMIox_a8	2	5176	347000	2920		134	[Audrey Dussutour] Le Blob
J1huQha6ZQE	2	6532	347000	4380		134	[Hubert Reeves] Un peu de tourisme du coté des trous noirs
CUyavt8C_sw	2	6918	268000	2555		134	💥 [Jean-Philippe Uzan] Le big bang : un siècle de cosmologie
Bqm_NNAb1II	2	6434	266000	4015		134	[Hubert Reeves] Cosmos et créativité
UrdPaxfrbqs	2	8116	262000	4380		134	[Pierre-Henri Gouyon] Darwin : la théorie de l'évolution et la génétique humaine
HSeybpMJy_0	2	6946	247000	4380		134	☀️ [Cédric Villani] Peut-on mathématiquement prédire l'avenir du système solaire ?
9D9g2qZaunA	2	6443	242000	3650		134	[Roland Lehoucq] Planètes à gogo
qVeQJFgUrbU	2	7380	4600000	5110		54	Voyage dans l'espace-temps
eMotO_iyo-I	2	178	989000	3285		54	[Comment ça marche ?] L’origine des séismes
_7ii9nhqYDA	2	6943	824000	4015		54	🎬Science vs Fiction : Interstellar décrypté par Roland Lehoucq
4XQuNnVWHgU	2	8267	793000	3285		54	[Conférence] Notions de base sur la relativité générale et la relativité restreinte
2byu0bYPj0c	2	7802	772000	2190		54	[Conférence] Le goût du vrai par Etienne Klein
hXFBWXuZIdo	2	178	605000	3285		54	[Comment ça marche] Le cerveau et les neurones
w7y-1eY0mcE	2	262	492000	2920		54	[Comment ça marche ?] Qu'est-ce qu'une onde électromagnétique ?
LCIU6yZmCSk	2	194	483000	2920		54	[Comment ça marche ?] Comment produit-on de l’électricité ?
OVDzfqxUm54	2	325	418000	3285		54	[Histoire des sciences] L’histoire de l’Univers selon le modèle du Big Bang
eYJCrfLYabA	2	3961	381000	2555		54	[Conférence] La notion de vide par Etienne Klein
jmUUR4jG3To	2	3527	354000	4015		54	[Conférence] Origine de la matière [1/7]
A7JZYuPxJGc	2	3683	352000	365		54	☀La physique du Problème à trois corps décryptée par Roland Lehoucq, science versus science-fiction
AFZZoMc8PjU	2	260	332000	2555		54	[Comment ça marche ?] L’électrolyseur et la pile à combustible
Nb2S7oge8TQ	2	5963	317000	4745		54	De quoi l'énergie est-elle le nom ?
VevQyq3kzGQ	2	172	316000	3650		54	[Comment ça marche ?] Quelles sont les différentes familles de matériaux qui nous entourent ?
H5a-2o5Tt7g	2	8774	308000	5110		54	RAYONS COSMIQUES Turbulences dans l'azur
hoa2jdUJ1Bg	2	371	283000	4380		54	[Histoire des sciences] La découverte de la radioactivité
5z1aNBe0mGc	2	232	275000	2920		54	[Comment ça marche ?] La gravitation
2jTJDvfowFI	2	5150	269000	2190		54	David Elbaz - A la recherche du tueur de galaxies
g3aETl-9dfw	2	252	248000	2920		54	[Comment ça marche ?] Comment une onde transporte-t-elle de l’information ?
Zn_vbpyT15M	2	2919	244000	4380		54	Débat sur la mécanique quantique, La notion de localité
I-fWI6dKEys	2	211	209000	3285		54	[Comment ça marche ?] Comment s’est créée la matière ?
13dAtElPn6Q	2	6840	204000	2920		54	Conférence Cyclope - ScanPyramids : percer les mystères sans percer les murs
iARAMmS_43Y	2	194	200000	2920		54	[Comment ça marche ?] Qu’est-ce que l’intelligence artificielle (IA) ?
748L1mBgjgo	2	332	194000	2555		54	[Comment ça marche] Le tableau de Mendeleïev
xMW2_X_qqN0	2	3190	174000	365		54	Remplacer les humains... l'IA en est-elle capable ?
qmwJx-r5vmw	2	459	173000	2920		54	[Histoire des sciences] L’histoire de l’intelligence artificielle (IA)
qddbs66-EbI	2	842	715000	1460		84	Allons-nous coloniser la galaxie ? | Le Vortex S06E03 | ARTE
QQ3Hc3jnBP8	2	1012	657000	2190		84	Pourquoi Kaamelott ne fait pas rire tout le monde ? | Linguisticae | Le Vortex#28
CEq1aJeBfZo	2	595	482000	2555		84	La fiabilité des articles scientifiques | Hygiène Mentale & Zeste de Science | Le Vortex #15
OhjARTjyOXk	2	1082	453000	2190		84	Pourquoi Red Bull ne donne plus d'ailes ? | Un Créatif | Le Vortex#30
xOqcgkg61Xg	2	1104	416000	1825		84	Quand la notion du temps n'existait pas ! | Nota Bene | Le Vortex #45
6NZLdDNQQkQ	2	550	398000	2555		84	Les Grecs ont-ils cru en leurs mythes ? | Manon Bril & Hygiène Mentale | Le Vortex #14
5ioYlx3a5dk	2	1239	377000	2190		84	Pourquoi on aime les serial killers ? | Un Créatif | Le Vortex#26
rRBEE9-8cSs	2	1483	371000	1825		84	La France est-elle encore catholique ? | Linguisticae | Le Vortex #43
fw_1ULoxLCY	2	928	367000	1460		84	Vivons-nous dans un multivers ? | Le Vortex S06E01 | ARTE
J3r36awGX-s	2	1397	351000	2190		84	Une LANGUE pour les GOUVERNER tous ! | Linguisticae | Le Vortex#32
BoQCc9ugTUQ	2	1304	334000	1095		84	Le brutalisme, l'architecture de la dépression ? 🏢 avec @ARCHITEKTON - histoires d'architectures et @Enfants de l'Est I ARTE
R3y1mMB-y4o	2	636	298000	2190		84	Vous ne ferez pas de vieux os☠️ (mais les poulets oui !) | Zeste de Science & Axolot | Le Vortex #23
bXBfuukv904	2	1084	295000	2190		84	À qui appartient l'Antarctique ? | Angle Droit | Le Vortex#27
2kqvfoUUhA4	2	1228	289000	1460		84	La fusion nucléaire peut-elle nous sauver ? 💫⚛️🧲☢️ | Le Vortex S06E04 | ARTE
17cNUsu7coU	2	1279	280000	1825		84	Fake news, tous coupables ? | Angle Droit | Le Vortex#44
qyCt9HcYaas	2	1356	277000	1825		84	Les super-héros sont-ils tous de droite ? | C’est une autre histoire | Le Vortex #42
HhLFGElO4D8	2	573	272000	1825		84	Fin du game pour le pétrole ! (et c'est chaud) | Stupid Economics | Le Vortex 48
mJflQJA4rzs	2	1232	270000	1825		84	Ils nous VOLENT notre TRAVAIL ! | Linguisticae | Le Vortex #37
nUJqRXGwhHI	2	662	265000	2555		84	Faut-il être mignon pour survivre ? | Zeste de Science & Hygiène Mentale | Le Vortex #16
93ZTC_04gt4	2	1416	263000	2190		84	IL LECHAIT LES CAILLOUX : le collectionneur s'étouffe !! | Angle Droit | Le Vortex#31
xqqzMjfFa10	2	1471	261000	1460		84	Comment mesurer l'intelligence d'un groupe ? | Le Vortex S06E08 | ARTE
gUVITE9dRfY	2	1307	260000	2190		84	L'animal est-il un meuble ? (oui) | Angle Droit | Le Vortex#33
lhbGHInmfxc	2	1272	257000	1825		84	Tu n'es pas le centre du monde (mais tu avais de bonnes raisons de le croire) | MrPhi | Le Vortex#41
PAJMKVjm9fo	2	602	254000	2190		84	Mario Party et voyages dans le temps | Axolot feat tout le monde | Le Vortex #24
LimoOg7WFrw	2	1456	246000	1825		84	Les chemins du vivant | Marie Wild | Le Vortex #47
TTD-wCmvHLA	2	1289	242000	1825		84	Vous ne savez pas pourquoi la musique est bonne | Florent Garcia | Le Vortex #39
pUdJ5BphNz4	2	1111	235000	1825		84	Pourquoi les roux puent ? | Léa Bello | Le Vortex #40
z88ap25hA48	2	240	91000	1825		108	Biologie - Les cellules eucaryotes
VXD0Ebi00AM	2	256	36000	2190		108	Physique - Le principe de Pascal et son application dans un système hydraulique
0nXr7ceKbjQ	2	284	36000	2190		108	Chimie - La découverte de l'électron par J.J. Thomson
JRdikN-opoI	2	209	31000	2190		108	Biologie - La forme élémentaire du vivant : la cellule procaryote
cYX0NP417n8	2	308	24000	1825		108	Biologie - L'anatomie du système visuel
2pf05bejNKs	2	317	24000	2190		108	Mathématiques - Petite biographie de Pythagore
crJJfqd56MY	2	300	19000	2190		108	Chimie - Le numéro atomique et le nombre de masse
UddhSCezAAk	2	477	17000	2190		108	Mathématiques - L'histoire des nombres
3qtMSZ-roms	2	554	13000	2190		108	Astronomie - Le modèle géocentrique de Ptolémée
sgy1ecvAw9Y	2	274	12000	1825		108	Biologie - Qu'est-ce que l'ADN ?
M79xWlfvtGA	2	283	11000	2190		108	Chimie - La loi des proportions multiples et des proportions définies
4LSo-oJpzHc	2	703	11000	2190		108	Mathématiques - Résoudre une équation du second degré avec la méthode de Al-Khwarizmi
ckanFBDGggE	2	702	10000	2190		108	Physique - Calculer l'accélération moyenne
2KI3ulieBYI	2	326	10000	2190		108	Science - Petite biographie d'Archimède
5ZfUUnWj_eE	2	267	9800	2190		108	Mathématiques - Comment trouver le côté adjacent, le côté opposé et l'hypothénuse dans un triangle ?
4LtOCi2CSj4	2	291	9300	2190		108	Physique - Comment calculer la vitesse moyenne ?
tTD_8MltcaQ	2	213	9000	2190		108	Astronomie - L'orbite de la Terre autour du Soleil
W29EV3BIx8w	2	356	8600	2190		108	Physique - Comment calculer la force et la pression exercée sur un barrage ?
Fvfo0dbBrHo	2	289	8600	2190		108	Science - Robert Hooke et de la découverte de la microbiologie
1DBt9Ltgh6Y	2	687	7900	2190		108	Physique - Comment calculer une distance de freinage ?
sFEMDaGawTM	2	193	7500	2190		108	Mathématiques - Comment écrire une égalité à partir d'une division ?
b1YDk-JY4jE	2	209	7500	2190		108	Chimie - Calculer la masse atomique moyenne d'un élément
nl8yWXDsu0I	2	245	7300	2190		108	Astronomie - La formation du système solaire
MR1VKCgWemc	2	265	7100	1825		108	Science - L'invention des engrenages
iQaI1YOe_v0	2	824	7000	2190		108	Astronomie - Le système solaire et la voie lactée
GlrBuah13YI	2	323	201000	2190		75	Loi des mailles, loi des nœuds - Physique-Chimie - 2de - Les Bons Profs
m7EMH6VMags	2	278	126000	2555		75	Bac de Physique-Chimie : nos conseils de dernière minute - Les Bons Profs
LvQKhVTpPrU	2	296	122000	1825		75	Les états de la matière - Physique-Chimie - Collège - Les Bons Profs
uWm_A5cefl8	2	335	116000	2555		75	ADN, chromosome, locus, gène, allèle - SVT 1ère - Les Bons Profs
d64z4RU6eEM	2	689	107000	1460		75	Vecteur position, vitesse et accélération - Physique-Chimie - Terminale - Les Bons Profs
lazdRiCIdOY	2	349	100000	1460		75	Incertitudes - Physique-Chimie - Terminale - Les Bons Profs
IFaNfBp3N-4	2	298	93000	2555		75	Bac de SVT : nos conseils de dernière minute - Les Bons Profs
c4SFG5mT180	2	189	90000	2555		75	Bac de Maths : nos conseils de dernière minute - Les Bons Profs
sdJTrD5yUm0	2	1492	72000	2555		75	Corrigé SVT - Exercice : le brassage génétique
R-YWclkRHig	2	426	72000	1460		75	Conductivité, conductance - Physique-Chimie - Terminale - Les Bons Profs
FMEdNDNAe7U	2	693	64000	1460		75	Logique : implication et équivalence - Maths Seconde - Les Bons Profs
iGQAa4YVOCo	2	830	56000	1460		75	Les grands principes de la datation relative - SVT - Terminale - Les Bons Profs
nODfb5QNtV4	2	329	52000	1095		75	La classification du vivant - SVT - collège - sixième - Les Bons Profs
z7FKRIGdvRI	2	352	50000	2190		75	L'effet Joule - Physique-Chimie 1re - Les Bons Profs
GSpCFKa-fqM	2	436	50000	2190		75	Les référentiels galiléens - Physique-Chimie - Terminale - Les Bons Profs
52DqSKatRqs	2	311	49000	1460		75	Électrolyse - Physique-Chimie - Terminale - Les Bons Profs
_2ZkC3TtzA8	2	533	48000	1460		75	Rendement d'une cellule photovoltaïque - Physique-Chimie - Terminale - Les Bons Profs
SjvlxlImsSw	2	335	48000	2555		75	Algorithme et dichotomie - Tous niveaux - Maths - Les Bons Profs
HYAlMzQQKVI	2	478	48000	1460		75	Le modèle de Hardy-Weinberg - SVT - Terminale - Les Bons Profs
jb8jp1ZfdeA	2	351	47000	1460		75	Altération et érosion des roches : exemple du granit - SVT - Seconde - Les Bons Profs
j1iqcUwu4mU	2	359	47000	1460		75	Le cycle ovarien et utérin - SVT - Seconde - Les Bons Profs
xvSc7tw1LaI	2	482	45000	1460		75	Crossing-over inégal, duplications géniques et familles multigéniques - SVT - Les Bons Profs
26hHt2V8-_c	2	241	43000	1095		75	Corps purs et mélanges - Physique-Chimie - Seconde - Les Bons Profs
yCf_fPx-mR8	2	1731	42000	2555		75	Corrigé Physique-Chimie - Exercice de mécanique
gINwFjcV3BU	2	341	42000	1460		75	Hétérozygote VS homozygote - SVT - Terminale - Les Bons Profs
sJPzYatz_zs	2	251	41000	1095		75	La notion d'être vivant - SVT - collège - sixième - Les Bons Profs
53XT3ZAPbR8	2	324	40000	1460		75	Équilibre chimique - Physique-Chimie - Terminale - Les Bons Profs
veRDNzrfd-M	2	385	37000	2190		75	Autotrophie/hétérotrophie pour le carbone - SVT - 2de - Les Bons Profs
qS4RubPOVzE	2	289	37000	2190		75	pH et relations - Physique-chimie - Terminale - Les Bons Profs
MwmhSV-BRyM	3	1404	3000000	4015		0	Mythologie Egyptienne - Mythes et légendes #3
SWEPb5KJffk	3	1371	2400000	4015		0	La mythologie nordique - Mythes et légendes #2
1fYuAZRR3HQ	3	1511	2000000	4015		0	Star Wars histoire et mythologie - Motion VS History #5
ELUfQQSUcEo	3	955	1900000	4380		0	Mythologie grecque - Mythes et Légendes #1
rZQnEa8ZQrM	3	1748	1400000	2190		0	La mythologie Chinoise - Mythes et légendes #5
2-jI9j9rAaQ	3	1257	1400000	2190		0	Comment sont nés les dragons ? (Histoire médiévale et Fantasy)
EnAZQP0GEKE	3	1448	1300000	2190		0	Les épées magiques et légendaires (Excalibur, Durendal, Narsil…)
wwBp31YbKTo	3	1007	1100000	3650		0	Mythologie Aztèque - Mythes et Légendes #4
WKdlIpBmOrA	3	1358	1100000	1825		0	La mystérieuse armée de terre cuite du 1er empereur chinois
Ezk36KGsNqs	3	1273	931000	2190		0	La mystérieuse cité d'or d'El Dorado
pYkdudibadY	3	865	697000	1460		0	L'épopée de Gilgamesh - Mythologie Mésopotamienne
hblyQzYP63k	3	604	610000	2920		0	Kratos veut il tuer Jesus ? (Mythe de Balder) - Mythes et Légendes #2.6
QGgTf_HO054	3	286	574000	4380		0	Les sorcières et leur place dans la société - UPH #2
BYEQ7NohBEs	3	1343	564000	180		0	La chasse aux sorcières : le système où avouer te condamne… et te taire aussi
-PvH_urJx5A	3	1888	489000	90		0	J'ai enquêté sur des vrais cas de vampires en Europe - feat The Blood of Dawnwalker
u2P55GYMhQU	3	1226	486000	2190		0	Wonder Woman, l'Histoire derrière la légende
dZ5Mgg07GUU	3	346	486000	4015		0	Le vol du marteau de Thor - Mythes et Légendes #2.1
ln9vSD-tO7k	3	1215	484000	1460		0	Le destin de Guenièvre et Morgane - Mythologie Arthurienne
gNDgxmCGxhg	3	710	470000	1825		0	Les Yōkai : créatures étranges de la mythologie Japonaise
Ijt335fTQGY	3	2293	442000	30		0	Zelda a recyclé toutes les mythologies
fQUCyDBuW2g	3	483	426000	4015		0	Jason, les argonautes et la toison d'or - Mythes et légendes #1.1
HRToM-5V2Nc	3	400	417000	4015		0	Persée, Méduse et prophétie - Mythes et Légendes #1.2
hkzQM404A-A	3	1275	412000	1825		0	Les origines mythologiques du Nouvel An Chinois !
jjMH2Skw390	3	494	1100000	4380		87	5 lieux tenus secrets et très difficilement visitables - RDM #4
K6AE-gMjSHI	3	2349	1100000	1825		87	Tunnels cachés, pièces secrètes... 4 théories autour du Sphinx - TDM #6
sM3WMzTISdc	3	720	825000	3285		87	Atlantide : Des Preuves Archéologiques ? - RDM #23
7b-tEqaHpvw	3	933	745000	1825		87	Ces rituels de beauté (très) étranges de l'Histoire
DhlmFfCfLKA	3	2289	675000	330		87	Déchiffrer le code le plus secret de l'Histoire
J11rH3cLMi8	3	559	499000	4015		87	Ces lieux incroyables et disparus - RDM #10
55u-vBtTNIM	3	596	484000	3650		87	Cité Maya et poignard Alien - RDM #19
J0Nv3WG6dMA	3	1595	468000	1095		87	Le MYSTÈRE de la tombe PERDUE de Cléopâtre - Partie 1/2
6MBkkmgb74s	3	536	423000	4015		87	La malédiction du Pharaon - RDM #14
ZmjuRd6PdXY	3	2082	408000	1095		87	Le MYSTÈRE de la tombe PERDUE de Cléopâtre - Partie 2/2
NvXh0pBaRuk	3	463	378000	4015		87	Un tunnel caché sous les pyramides du Mexique - RDM #11
WivgM01sWBc	3	572	372000	4380		87	Les Cités Perdues d'Amérique Latine - RDM #5
oyNVRRLWA_Y	3	363	371000	3650		87	Le secret caché de la Carte de Roanoke - RDM #15
RXvKpEvJGgo	3	1283	365000	1460		87	Le mystère des premiers robots de l'Histoire
VCGxayEPjXg	3	602	357000	3285		87	Comment construire les Pyramides - RDM #26
PTz150Tlmqc	3	407	349000	4015		87	Les Pyramides de Bosnie - RDM #9
RosRX3qPj-Y	3	865	342000	2190		87	Le disparu des jeux olympiques de 1912 - RDM #35
zV6_ICRW7AQ	3	2310	1600000	1460		100	La sombre histoire des Services Secrets en Russie (Tchéka, NKVD, KGB...)
mD4veB0lgc8	3	1266	1100000	1460		100	Pourquoi l'EMPIRE OTTOMAN a-t-il disparu ?
fcUsYupmQyw	3	2136	1000000	6		100	Pourquoi la Civilisation Égyptienne a-t-elle disparu ?
UXpOebkbx0Y	3	825	979000	1825		100	De communiste à collabo, l’énigmatique führer français
wxK83R50Z98	3	693	860000	2190		100	La Véritable histoire des Illuminati (Illuminés de Bavière)
QDeBBq-0XIY	3	1750	857000	1095		100	L'étrange rôle du Pape pendant la Seconde Guerre mondiale
g3leIcV_sqg	3	633	849000	2555		100	Qui était vraiment Raspoutine ? (le mystère Raspoutine...)
wrD4YX7yrB0	3	754	745000	1825		100	Pourquoi les VIKINGS ont-ils disparu ?
N6_sN9qmuz4	3	941	571000	1825		100	Le criminel le plus mystérieux du Far West (Billy The Kid)
J3MEZJjQSaE	3	997	494000	2190		100	La Légende Noire des Borgia
WBUEUz_oSUI	3	1359	492000	365		100	Pourquoi les Samouraïs ont-ils disparu ?
RXNMAai8fto	3	420	440000	2555		100	VOICI L’ÎLE LA PLUS SECRÈTE DE FRANCE (et son histoire...) - L'Île Longue
YqMauTvS18s	3	680	408000	2190		100	LES SECRETS DE LEONARD DE VINCI
DOQFZ1DGZ60	3	402	404000	2555		100	LES MONSTRES DE TCHERNOBYL
yvtnNky0wKQ	3	802	394000	2190		100	L'agent secret le plus étrange de la 1ère Guerre mondiale (Lawrence d'Arabie)
3jJXne_Au_M	3	1222	390000	1825		100	L’étrange milliardaire qui a fasciné l’Amérique (Howard Hughes)
gpVgwLcTHO0	3	439	321000	2190		100	UN VILLAGE FRANÇAIS EMPOISONNÉ PAR LA CIA ? (L'Affaire du Pain maudit de Pont Saint Esprit)
PBaAiCiIn50	3	741	288000	2190		100	Ces pilotes TERRIFIAIENT les allemands pendant la 2nde Guerre mondiale (Sorcières de la Nuit)
U5CLm-OOmC0	3	1348	287000	1825		100	Comment Georges Guynemer est-il devenu une légende de la 1ère Guerre mondiale ?
IJorfdyxeO8	3	1002	233000	1825		100	Y’avait t-il des agents secrets au Moyen Âge ? (Oui, mais pas comme vous l’imaginez)
5g4TxahJISQ	3	899	194000	1460		100	4 villes qui ont été mystérieusement englouties...
hm-TwistSqQ	3	665	179000	1825		100	L’Opération secrète qui a changé le cours du Débarquement en Normandie (Opération Fortitude)
sezmJyEBkr0	3	513	171000	2920		100	LES PROPHÉTIES DE NOSTRADAMUS SONT VRAIES ! (Ou pas)
WHdix_aN0xE	3	742	150000	2190		100	LA PLUS VIEILLE MOMIE JAMAIS DÉCOUVERTE (Le mystère Ötzi)
oW4-E9yBit8	3	462	142000	2555		100	LE MYSTÈRE DU CONCORDSKI (un étrange avion russe...)
khNpjITZdXM	3	2331	239000	60		103	Pourquoi le tombeau d’ALEXANDRE le GRAND reste introuvable
q6xtyQ3t8Qk	3	1979	204000	730		103	Les Secrets Immondes du Château de Versailles
E5Mn0q0Ch98	3	1458	170000	730		103	Les secrets de la GUILLOTINE durant la RÉVOLUTION
_1x7CBQRrXg	3	467	169000	1095		103	Comment des membres de la WAFFEN-SS se sont engagés dans la Légion étrangère française après 1945 ?
hJ55O4dsXFo	3	1787	107000	365		103	Le secret de l’armée romaine ? Marcher jusqu’à l’épuisement
949qMrMqJaU	3	1990	74000	730		103	Les secrets sur le CAMP D’AUSCHWITZ
q1GTCoBbTs8	3	2898	66000	730		103	Les secrets sur les SYMBOLES NAZIS
0rZBe2_uEqc	3	1785	63000	1460		103	HITLER et les secrets de l’occultisme nazi
eOzx7L93JAw	3	3814	60000	730		103	Les secrets sur MAXIMILIEN ROBESPIERRE
spDXPitPyjM	3	1546	50000	270		103	Le secret de l’endurance des légionnaires romains
FFNf8pmHAag	3	829	50000	1095		103	Qui a volé le fabuleux TRÉSOR de la CASBAH d’ALGER en 1830 ?
RsOCsShoRig	3	3112	48000	365		103	Quels sont les Secrets Inavouables des Rois de France ?
1i0-wZuEVn8	3	2056	46000	210		103	Les secrets interdits de Hitler que les nazis cachaient au monde !
cGaM4kRlx1I	3	1843	44000	150		103	L’Enfer de Dien Bien Phu : Pourquoi la Légion étrangère n’a jamais oublié
ifQE0lMtCwk	3	4157	36000	730		103	Les secrets sur la vie de JESUS
wzEB5jXE0WE	3	3648	34000	730		103	D-DAY - Les secrets sur le jour le plus long
k8yBAY73d4k	3	1648	26000	180		103	La base secrète nazie : mystères et folie au pôle Nord
yJADltxT6wg	3	1491	25000	365		103	Les Secrets Enfouis au CHATEAU de VERSAILLES !
ESYlSEwmIeI	3	1465	23000	730		103	La POLICE SECRÈTE hitlérienne
Ql0Zfk2fh7c	3	1083	22000	730		103	Le STRUTHOF les secrets sur le seul camp de la mort en France
ZQmntC78we8	3	2412	20000	210		103	Le dernier secret du IIIe Reich : Hitler a-t-il fui ?
LH8QxxgDRnY	3	1411	20000	1095		103	L’Histoire SECRÈTE de la RÉSISTANCE
a-issDcRL5E	3	1625	16000	30		103	Le visage du Sphinx de Gizeh a-t-il été retaillé ? La vérité scientifique
-WgxYc2kNaY	3	2041	16000	730		103	Les secrets sur la LÉGION ÉTRANGÈRE
3XKJIkqiac8	3	1100	12000	730		103	Le mystère ANUNNAKI
o8bDSSc1bJg	3	1482	11000	730		103	Manigances Royales : Les Complots Inavoués des Rois et Reines
sTpQIJYR-CI	3	3420	10000	730		103	Les secrets de la puissance des PANZER
OuYww2khsRg	3	2070	9900	240		103	Le secret le plus sombre des familles royales (Et comment il les a détruites)
Ov4TWzXR1Cc	3	936	1600000	1825		18	PLANÈTE NOIRE, les “extraterrestres” des abysses
si4PrX5xg4Y	3	2859	808000	90		18	La possible découverte de vie extraterrestres dans le système solaire
NRgEOrSh4gk	3	645	733000	2920		18	👽 Sommes-nous seuls dans l'univers ? Où et combien sont les extraterrestres ?
3BEu_payZto	3	1582	568000	730		18	MÉTÉO EXTRATERRESTRE: les phénomènes extrêmes sur d’autres planètes
1MTTg16qeRo	3	1286	560000	1095		18	OCÉANS EXTRATERRESTRES, ce qui se cache sous la surface des lunes glacées Encelade et Europe ?
NEzSHFTMHs4	3	1201	532000	1095		18	Et si la vie extraterrestre était à base de silicium ?
RvBWSO0Y2So	3	1473	408000	730		18	Les mystères de la première image de l’Univers
xnHOn3pDCKY	3	671	341000	1460		18	Combien sont les extraterrestres ? L’équation qui permet de compter les aliens !
X29vqD4p6FM	3	961	341000	730		18	Les plus extraterrestres de tous les terriens, les super-pouvoirs des pieuvres.
z3PIEBz2OLs	3	712	373000	365		132	Un SIGNAL a duré 7H dans l'espace et laisse tout le monde perplexe !
39fPrcIUrFg	3	646	359000	1095		132	Des IA ont-elles TROUVÉ la vie EXTRATERRESTRE ?
YNruo4jIT0g	3	950	352000	60		132	Un SIGNAL RADIO capté sur une EXOPLANÈTE : une première !
gBqApgxsJ48	3	734	307000	2190		132	Le PREMIER SIGNAL RADIO provenant d’une EXOPLANÈTE détecté ? DNDE #182
bNAYnV8I9bk	3	708	292000	3285		132	Et Si Des Extraterrestres Nous Contactaient ? - Les Dossiers De L'espace
264KaEFMIFo	3	676	292000	1095		132	JAMES WEBB a-t-il DÉCOUVERT un premier signe de vie extraterrestre ?! DNDE 311
hLqIanbDrrQ	3	667	276000	1460		132	Des CIVILISATIONS qui VOYAGENT sur des PLANÈTES ERRANTES ? DNDE 253
7eW8BiNZkvE	3	737	266000	2920		132	New Horizons : Mystères et Merveilles de Pluton - LDDE
6lU09Sm65_Q	3	778	256000	2190		132	FRB - Un SIGNAL à 500 millions d'années lumières ! DNDE #136
bRk0I1HHLcY	3	688	236000	1825		132	AVONS-NOUS VRAIMENT REÇU un SIGNAL de PROXIMA DU CENTAURE ? (non) - EC
D629D-eJ-a0	3	693	227000	1095		132	Une vie EXTRATERRESTRE totalement DIFFÉRENTE DE LA NOTRE ? Documentaire
uzvtfwVGzMQ	3	732	212000	1825		132	FRB - Un SIGNAL venant d'une AUTRE GALAXIE ! DNDE 221 - #4K
NicypqEq7HA	3	907	202000	365		132	Des CHERCHEURS pensent avoir RÉSOLU le MYSTÈRE de L'ÉNERGIE NOIRE (une ILLUSION ?) DNDE 374
Sx2iLBUPf_U	3	798	191000	2555		132	Un NOUVEAU MYSTÈRE martien ! DNDE #130
PqjCU9JLVcQ	3	670	189000	1825		132	PREUVES DE VIE EXTRATERRESTRE - UN DÉBAT SANS FIN ?
BWyDwIbAuhs	3	701	185000	1825		132	OVNIS - Pourquoi le Pentagone s'y intéresse ?
103yggM1WoI	3	725	183000	2190		132	PHOSPHINE - Un nouveau MYSTÈRE sur VÉNUS ! DNDE #168
vsqZ2UzpK3U	3	973	182000	270		132	Ce signal de 36 minutes dans l’Espace ne trouve aucune Explication ! DNDE 438
m3FJ_trvQaw	3	693	176000	1460		132	Un MYSTÉRIEUX SIGNAL dans la VOIE LACTÉE – DNDE #236 - 4K
zEBmFv_bSew	3	996	175000	730		132	TROU NOIRS : La technologie ultime des civilisation les plus avancées !
yhogKHurzcA	3	689	175000	90		132	Le nouveau mystère de Saturne : un décagone sorti de nulle part !
q92eiDMM-Ko	3	899	173000	60		132	ENCELADE : deux études relancent la recherche de VIE EXTRATERRESTRE ! DNDE
fiHeOEQ41Po	3	782	173000	2555		132	Le MYSTÈRE de la MATIÈRE NOIRE s’épaissit ! DNDE #134
NPxrmrRbv-o	3	783	173000	1095		132	JAMES WEBB révèle un mystère au centre de notre galaxie ! DNDE 332
gcdAhrgliaA	3	675	169000	1460		132	Le signal "WOW!" pourrait se répéter ! DNDE #258
49toVve6tWA	3	742	162000	1825		132	LE MYSTÈRE DU MOTEUR EMDRIVE ENFIN RÉSOLU ? DNDE #196
lovYNwy12cY	3	647	152000	1460		132	Une GALAXIE à DEUX ENDROITS à la fois ? (Le mystère de la galaxie de Schrödinger)
BQJFBXq_few	3	278	63000	730		133	Le mythe tragique d'Orphée et Eurydice - Brendan Pelsue
S5bcoPzzp0w	3	284	24000	1095		133	Le mythe de Prométhée - Iseult Gillespie
I7qv0Nbpu6s	3	294	18000	730		133	Le mythe de Sisyphe - Alex Gendler
W70VgMXSNFw	3	329	12000	730		133	Le mythe de Cupidon et Psyché - Brendan Pelsue
iWPnkJuZILs	3	312	11000	1095		133	Le mythe d’Icare et de Dédale - Amy Adkins
Npz3l0TZxzQ	3	298	10000	730		133	Le mythe du roi Midas et ses mains d'or - Iseult Gillespie
hzWr7AZiL_Q	3	255	9700	1095		133	Le mythe à l’origine du zodiaque chinois - Megan Campisi et Pen-Pen Chen
6nxWAI8I4Ys	3	275	9600	730		133	Le mythe d'Arachné et Athéna - Iseult Gillespie
iJrHpIhi8Vo	3	243	8600	730		133	Le mythe de la boîte de Pandore - Iseult Gillespie
t65Rxc6HhFc	3	465	7900	730		133	Le Mythe d’Hercule – Les douze travaux - Alex Gendler
SH_Nurm4gJk	3	276	4700	730		133	La légende de la grenouille bouillie
-53iWe5bLhY	3	323	2900	365		133	Le mythe tragique du fils du Dieu Soleil - Iseult Gillespie
b8c1_TCEH2A	3	239	2100	730		133	Le mythe chinois du serpent immortel blanc - Shunan Teng
rxK3skqAwms	3	254	1500	30		133	Le mythe égyptien de la mort d’Osiris - Alex Gendler
j90zyS8xvOM	3	740	2700000	3285		21	🪐Pourquoi la Terre doit-elle être plate ?
QDxjhXkrqR0	3	3206	2600000	2920		21	🪐La Vérité sur les Crop Circles 2/3 : les Témoignages
02bN47HZS18	3	1078	2200000	3285		21	🪐La vérité sur Nibiru, la planète X. - ASTRONOGEEK
afcAyJuuCI4	3	821	2000000	3650		21	🪐Le jour où les extraterrestres nous ont contactés... et qu'on était sur répondeur.
XtO_KLxb2Mk	3	2738	2000000	2920		21	🪐La Vérité sur les Crop Circles 1/3 : les Preuves
M74B0YHZabQ	3	1637	2000000	3650		21	🪐Sommes-nous VRAIMENT allés sur la Lune ?
Ry0hME4YuAU	3	2107	1500000	2190		21	🪐Les armes spatiales secrètes des Nazis
LEhZmaD-nTk	3	698	1400000	2920		21	🪐Les Cosmonautes Fantômes - ASTRONOGEEK
HEvR2s7YXIo	3	802	1400000	3285		21	🪐Une planète plate. Vraiment.
p_JywC6Edt4	3	1595	1300000	2920		21	🪐La Vérité sur les Crop Circles 3/3 : les "Spécialistes".
kO5SxmeA70I	3	911	1300000	3285		21	🪐La Sibérie dévastée par une comète
eBQ2JAiGWLA	3	854	1300000	1825		21	🪐La substance la plus dangereuse sur Terre !
I-esujsHcA4	3	934	1300000	2920		21	🪐Un tank soviétique sur la Lune !? - ASTRONOGEEK
E-U_PQCcUfQ	3	1809	1300000	330		21	🪐Ils n'ont pas été faits par l'Homme : les réacteurs nucléaires d'Oklo
mTiAxGAqcB8	3	1378	1200000	1825		21	🪐Le phénomène le plus rare de l'Univers (vraiment).
QbksWtPKnz0	3	1541	1200000	2920		21	🪐Les preuves de l'existence des OVNIs
tzSKzyRfeOU	3	1966	1100000	2555		21	🪐Si un robot extra-terrestre veut vous sucer le cerveau... laissez-le faire !
aSG0ZIhq4Ow	3	537	1100000	3285		21	🪐On ne peut pas traverser la ceinture de Van Halen.
XJcd1yc0fuc	3	471	1100000	3285		21	🪐Un satellite extra-terrestre autour de l'ISS
SEHNjLHPK94	3	1297	1100000	1825		21	🚀Phobos, la sonde attaquée par des extra-terrestres
vwIkkYAJ_6A	3	678	1000000	3650		21	🪐On a découvert une planète susceptible d'abriter la vie !
qmvRoO47JjE	3	1890	1000000	730		21	🪐Le tocard sur l'Everest
bxsQmodpmrE	3	2539	1000000	2555		21	🪐Deux chercheurs découvrent le premier monde extra-terrestre !
SunIGKSeyE8	3	1835	1000000	2555		21	🪐Une lune noire brillera dans le ciel !
JqRNnDzj_-g	3	3215	1000000	1460		21	🪐Ces condamnés à mort qu'on a ratés...
GSahCD1GbIU	3	1523	1000000	2555		21	🪐Quelle est la probabilité de l'existence des Extra-Terrestres ?
1zHv3WeKtww	3	1038	1000000	1460		21	🪐Anatoli Bugorski, l'homme qui a mis sa tête dans un accélérateur de particules.
87tqmwJOX7w	3	522	995000	3285		21	🪐Les Monstres d'Einstein
jrPnLj0rWnk	3	762	986000	2920		21	🪐Un OVNI survole Los Angeles - ASTRONOGEEK
U13BqdxMOVY	3	1080	980000	3285		21	🪐Le plus gros Pétard du Monde
7ZrVTLeu-3g	3	780	952000	4015		21	🪐TOP 10 - les plus beaux objets de l'Univers
Is56W1JQZLs	3	1713	912000	2190		21	🚀Sur Jupiter, une deuxième grande tache rouge se forme. - HERMES #11
EXwQJXuJwiA	3	540	908000	3285		21	🪐Avons-nous été visités par un vaisseau extra-terrestre ? - ASTRONOGEEK
0EC8uRCWDys	3	1449	908000	2190		21	🪐Un VRAI témoignage fiable de rencontre avec des extra-terrestres
gFVLT07EeDY	3	1654	900000	1825		21	🪐Le Spaceship d'Elon Musk bientôt sur Mars !
b2-cmgEjt2s	3	1630	876000	2190		21	🚀D'étranges structures à la surface de la Lune... - HERMES#5
qUkGZOEsV8U	3	1191	873000	2555		21	🪐A quoi ressemblera la fin du monde ?
XMKfLkXHSkc	3	2207	866000	3285		21	🪐Le Big Bang
YYLwmWL1cYk	3	1413	848000	1095		21	🪐Kychtym, la catastrophe nucléaire inconnue...
35dPbej9kgo	3	1576	810000	1095		21	🪐Panne au milieu de l'Atlantique : l'histoire d'Air Transat 236
vBVOVqM0_3A	3	1411	808000	2190		21	🚀L'endroit le plus dangereux du monde ! - HERMES#3
F-INNALaUFs	3	1349	805000	1460		21	🪐Un ordinateur Russe peut lancer leurs missiles nucléaires automatiquement.
6ed15Ypvpmc	3	1641	790000	365		21	🪐Le brouillard qui a tué plus que Tchernobyl
MygqfD__fSY	3	745	779000	2920		21	🪐Un microbe extra-terrestre à bord de l'ISS ?
NAJb7vzqGzw	3	1768	759000	2190		21	🪐Comment communiquer avec les extra-terrestres ?
Mah4ZMGAvNQ	3	1247	759000	1095		21	🪐La catastrophe de Nedelin, le plus grave accident de l'histoire de l'Aérospatiale.
ZhtadX3ZBgU	3	2598	756000	1095		21	🪐Comment préparer la plus puissante bombe nucléaire au monde ?
YsL6K5lG__Q	3	1278	749000	3285		21	🪐Acheter un télescope pour pas cher.
UllU3bmfbxg	3	1573	749000	2920		21	🪐Une deuxième étoile dans le Système Solaire ?
SV17Wxxm7gw	3	3508	729000	1460		21	🪐Comprendre les images de James Webb... - PARTIE 1/2
EieVxBUDd5c	3	1191	719000	2920		21	🪐La comète qui tua un empereur - feat. Nota Bene - ASTRONOGEEK
eWF0JKAF2_s	3	1461	718000	1095		21	🪐Ils volent 600 millions à la France : le scandale des avions renifleurs.
ner0oDav5sk	3	1280	703000	1825		21	🪐Quand la NASA sauva le monde - le projet Icarus
WwEEbRijPng	3	515	680000	2920		21	🪐Y-a-t-il des Extra-Terrestres sur Terre ? - ASTRONOGEEK
ss2R60ooLrs	3	437	675000	2920		21	🪐Tesla a-t-il causé un orage spatial ? - ASTRONOGEEK
tYNcsPkzJVw	3	1378	672000	1825		21	🪐La LUMIERE peut-elle tuer ?
nd9QmIa-kwQ	3	1055	660000	730		21	🪐Ce lac a tué plus de monde que Tchernobyl... en une seule nuit
55o49yy2yWM	3	875	658000	2920		21	🪐La Super Lune Bleue de Sang - ASTRONOGEEK
4J5Vl2Vyz6E	3	1730	656000	1095		21	🪐La plus grave catastrophe aérienne de l'Histoire...
n4QheSThrC8	3	1443	650000	1095		21	🪐L'explosion d'Ariane 501 était due à... une ligne de code.
QGMnk4vWMfk	3	3098	650000	365		21	🪐Faut qu'on parle de Bruce...
bj8Y61jiQno	3	1110	645000	2190		21	🚀Un monde extra-terrestre perturbe le Système Solaire - HERMES#14
6UEJ7p4S1Ww	3	1284	642000	3285		21	🪐Des projectiles mortels dans l'Espace
CVK8i5pFySw	3	3105	633000	120		21	🪐Peut-on mesurer l'imbécilité ?
E9G3N59Qe0o	3	508	631000	4015		21	🪐5 faits marrants à propos de la Lune
HlNDw_OghRo	3	2949	624000	2920		21	🪐Cette vidéo sert à faire bugger votre cerveau.
-5oEnsPPb0w	3	458	623000	3285		21	🪐Et si une fusée explose au décollage ?
lEILnXDXiek	3	1672	622000	1460		21	🪐Un OVNI capté en vidéo par des enquêteurs
6FWSVKxrFA4	3	1082	616000	1095		21	🪐Le noyau de la Terre s'est arrêté de tourner...
rJnWg9fLxlk	3	1217	615000	1095		21	🪐L'éruption volcanique qui a failli éradiquer toute vie sur Terre
R3F-RpEYkwI	3	1455	615000	2190		21	🚀Y a-t-il eu de la vie sur Vénus ? - HERMES#8
m0gmQTx9JnI	3	916	612000	2190		21	🪐Un OVNI aperçu dans le sud de la France, enquête du GEIPAN
piTGUaBTbEc	3	1184	610000	2190		21	🚀Qu'arrive-t-il à la surface de Mercure ? - HERMES #7
QZv_9z75Tps	3	970	608000	2190		21	🪐Comète géante extrasolaire et planètes mortes : bienvenue dans le système Lich.
yOl7saD6uVw	3	886	602000	730		21	🪐L'arbre le plus dangereux du monde... se trouve en France !
Qo8Oln4pO34	3	1241	595000	1825		21	🚀De la vie extra-terrestre sur Titan ?
pMnwP6lX1BQ	3	594	593000	3285		21	🪐Aller dans l'Espace, ça sert à rien.
IiisU2NhgKY	3	1111	592000	1460		21	🪐Quand les USA ont perdu deux bombes nucléaires
FmWSuKDcwiA	3	1237	588000	1825		21	🚀 Une neuvième planète dans le système solaire ? - HERMES#20
G1dej62uzIA	3	1792	585000	365		21	🪐Les extra-terrestres piégés sous les glaces de l'Antarctique
xSz1J7qL6Rc	3	1254	583000	1095		21	🪐A-t-on utilisé une machine à tremblements de Terre en Turquie ?
OUoBWmLilPw	3	1680	581000	2190		21	🚀Quand la France avait sa propre navette spatiale... - HERMES#1
jL-NhMiBltE	3	1243	573000	1825		21	🚀On a perdu 4 planètes !
6E6YILvjmX0	3	1265	566000	4015		21	🪐Connaître la distance Terre-Lune au millimètre près !
o2MthqLOSgg	3	3560	561000	730		21	🪐Ma plus grosse déception vidéoludique...
tWZ2YTtYQHQ	3	2273	559000	2555		21	🪐La plus grosse caméra du monde servira à surveiller l'espace
d2SIEnjqdIg	3	1058	551000	3285		21	🪐Laïka et l'armée des Cosmochiens
ZmxMbZHTGeg	3	1297	550000	1095		21	🪐La plus grave catastrophe maritime de l'Histoire.
tAzDm3fdC1k	3	1818	547000	2190		21	🚀Le plus gros volcan n'est pas celui que vous croyez - HERMES#10
5RD-QlpNbaI	3	582	536000	3285		21	🪐De curieux flashs dans le ciel
RpHQwEaDM60	3	4988	534000	1460		21	🪐Il trouve de vieilles pellicules photos à Chernobyl... et fait des photos avec.
rW3xjBytteM	3	1758	533000	2190		21	🚀Cet endroit rend tout le monde malade. - Feat. Primum Non Nocere - HERMES#4
Nb7L0ooYbpk	3	587	527000	1825		21	🪐Les OVNI lunaires (et ça, c'est pas un fake).
opAZgrQLhN4	3	344	521000	1825		21	🪐Crop-circles, 3 ans après : la leçon n'est pas retenue...
SzOw1KsfnJw	3	3258	521000	365		21	🪐Attentat terroriste ou complot ? la catastrophe AZF
HzbGVSVDMUA	3	481	520000	4015		21	🪐D'étranges lueurs dans le ciel de New-York
8mXA8n9zAL4	3	1094	520000	1825		21	🪐Einstein avait tort... et c'est ce mec qui l'a prouvé.
bLPapJWz8Tg	3	2191	519000	150		21	🪐Voilà ce qui se passe quand on verse du pétrole enflammé sur une ville.
rUUqyxMcyOA	3	1890	508000	365		21	🪐Piégés par 200m de fond...
pfoGuSXW6FI	3	1064	503000	2555		21	🪐Cet homme n'est pas allé sur la Lune !
bxD5XKzxet0	3	1292	502000	1825		21	🪐L'incroyable histoire de Phineas Gage
SEdBUiEHXiM	3	1591	499000	365		21	Un danger mortel se cache dans la Manche...
UDeJ2qkFYxg	3	2444	493000	365		21	🪐Une catastrophe aérienne majeure évitée à 2m près à Roissy : l'histoire de Red Nose 4311
6zWn93srJZA	3	617	491000	3285		21	🪐Kerbal Space Program !
vpDrwJoviA4	3	2155	485000	1460		21	🪐Comprendre les images de James Webb... - PARTIE 2/2
ASm6GWMHUF4	3	824	484000	1825		21	🪐Jurassic Park... en vrai ?
7r2ssK6DKs8	3	2010	484000	365		21	Enlevé par des aliens devant 2 témoins : L'histoire qui a choqué la France (1/2)
MBYGJZW3JQQ	3	2053	480000	730		21	🪐Les Monstres.
uwojs6OZov4	3	935	479000	1460		21	🪐la plus grave éruption volcanique documentée
kGxbc9Evrro	3	1736	478000	365		21	🪐Le médicament nazi à l'origine du plus gros scandale sanitaire moderne
so2odTMRt6s	3	5022	473000	1460		21	🪐Droit de réponse à AstronoGeek
BzbLFrA9x5k	3	1115	466000	1095		21	🪐Malchance sur le Titanic...
YuvihdHSUb4	3	2098	465000	2555		21	🔫On descend à 500m sous terre ! (Hors-Série)
pPIZXByDVCE	3	3285	464000	730		21	🪐Que se passe-t-il quand un Youtuber meurt ?
yhus50ICZIU	3	3007	462000	180		21	🪐La grosse claque humiliante mise au gouvernement américain...
KfSzBo3iZA4	3	858	456000	1095		21	🪐Les nazis ont failli avoir la bombe...
HTQaOFpXSmk	3	1779	454000	730		21	🪐Le crash du Hindenburg... inévitable ?
atPcflpIMLA	3	2132	453000	2190		21	🪐On tente un vol avec SOFIA, ça tourne (vraiment) mal...
zma6iLtN6-c	3	553	452000	1460		21	🪐A-t-on trouvé le bord de l'Univers ?
oNAw2YNWGJE	3	1647	449000	1095		21	🪐Une incroyable découverte près d'Andromède !
RXoHPTHV_3g	3	1217	449000	1095		21	🪐Les morts stupides
E9HxUK4ws44	3	1905	447000	365		21	🪐Les pires explosions de l'histoire
kfjxp2xDRQQ	3	2307	444000	365		21	🪐L’expérience médicale la plus risquée de l’histoire
43dVV_No32o	3	999	443000	1825		21	🪐Une tête décapitée continue-t-elle à vivre ? - SPECIAL HALLOWEEN
6uv5RzB8BX8	3	1018	11000000	2190		135	L’ancien NAZI piégé par un journaliste en pleine interview (1972) - HDG #18
oGD2KZYW0ZM	3	866	7600000	2555		135	Hitler est-il vraiment mort en 1945 ? HDG #12
i_5oHWaiaqs	3	1756	5500000	1460		135	L'histoire de l'horrible « sorcière nazie » du camp de Buchenwald - HDG #39
p50v8afkeX8	3	873	5300000	2190		135	Le prisonnier qui a passé un message codé en pleine interview - HDG #21
S3sF9KK8cOs	3	1258	4700000	1825		135	L'histoire du mystérieux cube d'uranium NAZI retrouvé en 2013 - HDG #33
1mfDiIlRxBc	3	746	4400000	2920		135	LES PLUS GROSSES BOMBES ATOMIQUES DE L'HISTOIRE - HDG #7
ngN7i-LNA8I	3	847	3900000	2190		135	Le pilote allemand qui a risqué sa vie pour sauver un bombardier américain (1943) - HDG #17
_lDJGbZOrEo	3	2250	3500000	1095		135	Les mystères de l'assassinat de JFK - HDG #47
GbkxChQSEmw	3	1863	3500000	1095		135	La sombre histoire des enfants des chefs nazis - HDG #50
VTSeoh8hS2k	3	1551	3300000	1825		135	Les 638 tentatives de la CIA pour assassiner Fidel Castro ? HDG #37
IX9FT2c6WaA	3	1202	2900000	2190		135	Le fugitif allemand caché pendant 40 ans aux USA après la 2nde Guerre mondiale - HDG #20
F8tcQplh1Is	3	754	2800000	2920		135	LE MATCH DE LA MORT (Football en 1942) - HDG #8
kxI2CKOxZlM	3	1702	2700000	1460		135	La sombre histoire des femmes des chefs nazis - HDG #45
QM-DuD5lGG0	3	1890	2700000	1460		135	L'horrible histoire du seul camp de concentration nazi en France - HDG #46
IGRsy9lPU5k	3	1317	2700000	2190		135	Le médecin qui droguait Adolf Hitler ? HDG #23
ZML1IsWoo9M	3	978	2600000	2190		135	Les 35 ans de cavale du NAZI le plus recherché au monde (Josef Mengele) - HDG #25
zR9fRLy4fOU	3	920	2500000	2555		135	Les armes secrètes de la Seconde Guerre mondiale - HDG #15
oAzaKU9YR2I	3	658	2500000	2555		135	USA + Allemands VS Nazis : Bataille la plus étrange de la 2nd Guerre mondiale - HDG #13
_cf-CJno32Y	3	1325	2400000	1460		135	L'histoire étrange de Rudolf Hess, le dernier prisonnier NAZI (40 ans en prison) - HDG #43
EKcE5qYsp1g	3	1330	2400000	1825		135	Le prisonnier qui s'est fait passer pour un IDIOT pour être libéré de prison - HDG #36
7ftbrVDw1VY	3	638	2400000	2920		135	Le jour où Hitler aurait dû mourir (Attentat 1944) - HDG #10
48aIyQsG4o0	3	1335	2400000	2190		135	L'homme qui a survécu aux 2 bombes atomiques (Hiroshima & Nagasaki) - HDG #22
B5BHoqMN8RA	3	837	2300000	2555		135	Le soldat qui s'est rendu 30 ans après la fin de la 2nd Guerre mondiale (1974) - HDG #14
TGPYqrXIL4Q	3	738	2200000	3285		135	L'agent double qui a changé le cours de la Seconde Guerre mondiale - HDG #2
HVLSj24gGgs	3	1056	2000000	3285		135	On a enfin rencontré Richard, le papy gardien du château du gangster !
qeZhB5jPAwE	3	1186	1900000	1825		135	L’ordre secret de Hitler pour détruire Paris (23 août 1944) - HDG #34
YbXMw_qmZJc	3	1527	1900000	1825		135	L'homme qui a failli tuer HITLER (à 13 minutes près) - HDG #32
RmzC7BVg8kg	3	766	1900000	3285		135	​L'homme interné de son plein gré dans le camp de la mort d'Auschwitz - HDG #3
MhznMxJm6bQ	3	1113	1900000	1825		135	Le soldat américain qui a déserté pour vivre en Corée du Nord - HDG #31
PJ9dgbTnTUo	3	1118	1800000	2555		135	Cet homme vit dans un fort de guerre abandonné depuis 10 ans ​
FXUVdqjSR20	3	1019	1800000	2555		135	Le soldat qui a combattu dans 3 armées différentes - HDG #16
ORwziZCkUVM	3	1162	1700000	2190		135	Le cadavre qui a trompé HITLER pendant la guerre - HDG #27
giD6jx54ZHM	3	1123	1600000	3650		135	L'exploration nocturne d'un bunker abandonné vire au cauchemar (Spéciale Halloween)
TJrKA5G1Hgc	3	1332	1600000	3285		135	On s'infiltre à l'intérieur du château d'un gangster
C2jPHYLIRkc	3	1880	1600000	730		135	La sombre histoire de la France de Vichy - HDG #53
zv7mKblJfvk	3	1175	1500000	365		135	Ce que les nazis ont fait aux femmes soldats soviétiques capturées - HDG #64
rWK3n6h38Dc	3	1323	1500000	2555		135	NOS EXPLORATIONS QUI ONT « MAL TOURNÉ » #2 (Blessure, infection & avalanche)
xULYFpY376M	3	1536	1400000	1095		135	L’histoire occulte des « sciences » nazies - HDG #52
q5LmMyfyPpQ	3	1527	1400000	2555		135	EXPLORATION NOCTURNE D’UN CHÂTEAU AVEC STÉPHANE BERN
pic7So5-FwE	3	1462	1400000	2555		135	J'EXPLORE UN SOUS-MARIN ABANDONNÉ (ft @Hit the Road)
nX4UUNVo56I	3	879	1400000	2190		135	Les 2 infirmiers qui ont soigné Allemands et Américains (2nde Guerre mondiale) - HDG#19
Z5bFKvJ31Qw	3	654	1400000	3285		135	​Grosse embrouille dans un train en rentrant d'une exploration nocturne (Débrief)
5N44KboToXA	3	1570	1400000	1825		135	Le GANGSTER devenu agent double pendant la guerre - HDG #29
1SmBEcWhc7g	3	2130	1400000	3650		135	La Clinique du Diable - Explorations nocturnes
uDRK7fTzNO0	3	1538	1300000	1460		135	L’histoire du plus jeune soldat de la 2nd Guerre mondiale (6 ans) - HDG #38
XzS5NLM-alM	3	1207	1300000	365		135	Le seul enregistrement secret de la « vraie voix » d’Adolf Hitler - HDG #62
SW8S_xrAB1M	3	1430	1300000	3285		135	Notre enquête au « manoir hanté »
GiOKbxKvtRk	3	864	1300000	2920		135	Un ancien détenu nous fait visiter sa prison (abandonnée)
BgbZ20cQa3U	3	1084	1300000	2190		135	Le soldat qui a sauvé le monde de la destruction nucléaire (27 octobre 1962) - HDG #28
6euVaMeJ-y4	3	816	1300000	3285		135	L'ancien NAZI devenu chef à la NASA - HDG #5
4TuraVb0rtM	3	1171	1300000	1460		135	L’avion qui a largué par ERREUR une bombe atomique aux États-Unis (1957) - HDG #40
uA3sbgqth24	3	2030	1200000	730		135	La sombre vérité sur les « enfants » des chefs nazis - HDG #57
rJOpn8T40jU	3	2206	1200000	2920		135	SEUL DANS LE CHÂTEAU DE VERSAILLES (Exploration insolite)
k9R7Q-QmrSE	3	503	1200000	3285		135	​La folle évasion de Benito Mussolini - Histoire de guerre
__1A9D10kQo	3	887	1200000	2920		135	EXPLORATION SOUS-MARINE D'UN AVION ABANDONNÉ (François)
_Kqzywt1Moc	3	937	1200000	3285		135	ON A TROUVÉ DES CANONS DANS UN BUNKER SECRET !
GZkxpyCKCHI	3	1393	1200000	1460		135	Les mystérieux réseaux d'exfiltration de NAZIS du Vatican - HDG #44
AHp3ho9M8dI	3	561	1200000	3285		135	L'ours qui a fait la guerre (2nd Guerre mondiale) - HDG #4
3LiyXGnWrA8	3	1459	1200000	3285		135	UN FORT DE GUERRE ABANDONNÉ À 3130M D'ALTITUDE
qCYCHdp80oc	3	1100	1100000	2190		135	L'homme trahi par le pays qu'il a sauvé pendant la guerre (Alan Turing) - HDG #26
kRhyRVaGwNs	3	1421	1100000	1460		135	LES ÉPAVES OUBLIÉES DU DÉBARQUEMENT DE NORMANDIE
ZUmof5JNCVI	3	1402	1100000	2920		135	Dans les passages secrets du Mont-Saint-Michel !
QVivnAyO_Dk	3	973	1100000	2190		135	DES FORTS DE GUERRE ABANDONNÉS EN PLEINE MER
AxcaqqR5U28	3	613	1100000	3650		135	UN SOUTERRAIN NAZI SECRET SOUS MON IMMEUBLE !
7ptUt7btBdI	3	1363	1100000	1825		135	Le plan secret des NAZIS pour fabriquer 9 millions de faux billets - HDG #30
zf2r5ZnWopw	3	1269	1000000	2920		135	EXPLORATION FLIPPANTE D'UN ASILE PSYCHIATRIQUE ABANDONNÉ
uaZWTF0Ci4k	3	1273	1000000	3650		135	LES OSSEMENTS SECRETS DES CATACOMBES - Explorations nocturnes
fy9uiZeHvgw	3	1617	1000000	1095		135	La sombre histoire des essais nucléaires français - HDG #51
f5QZzjdY6H0	3	1458	1000000	365		135	Qu’est-il arrivé aux nazis après le procès de Nuremberg (1946) ? HDG #60
V42uW1_Wgj8	3	1288	1000000	1825		135	Le pilote qui a survécu à un headshot et qui a retrouvé son ennemi 41 ans plus tard - HDG #35
63FEVvmFsU0	3	2301	1000000	1095		135	Les mystères de la disparition de Saint-Exupéry pendant la guerre - HDG #49
4IBxVpuKKk0	3	1273	1000000	365		135	L’homosexualité chez les nazis - HDG #66
-Kl2ERHVqUc	3	1652	1000000	3650		135	BASE AÉRIENNE ABANDONNÉE : TOUR DE CONTRÔLE ET BUNKER ANTI-AÉRIEN (1/2)
hvQKhB0v7Sg	3	598	995000	2555		135	On ouvre une mystérieuse boîte d’objets 2nd Guerre mondiale
WvgGGmTPE_w	3	867	962000	2555		135	Exploration d'une grotte de glace souterraine (Claustrophobie)
mHKUycEjP90	3	904	956000	3285		135	ON A RETROUVÉ UN ANCIEN DÉTENU DE LA PRISON ABANDONNÉE !
65by9yQJfO4	3	825	948000	2920		135	L’escalier secret de la Tour Eiffel !
84p_4P8f_DI	3	540	946000	3650		135	L'HOMME DISPARU DES CATACOMBES (Débrief Explorations)
ZQLdJj0qpc8	3	1512	917000	1460		135	La fausse armée qui a trompé les NAZIS pendant la guerre - HDG #41
VMnKhDYRCFM	3	963	911000	2555		135	L’exploration d’un fort abandonné tourne mal (Horrible rencontre)
qyXRbN5PLuw	3	916	887000	2555		135	NOS 2 EXPLORATIONS QUI ONT « MAL TOURNÉ » ! (Débrief)
vPN0s8rqwhE	3	1082	872000	2920		135	​ON EXPLORE UNE GROTTE SOUTERRAINE (Claustrophobie)
3HUjAGBdXT0	3	940	852000	2555		135	Les déportés déguisés en NAZI pour s'échapper d'Auschwitz - HDG #11
rGFOd5atMKQ	3	745	846000	3285		135	LES 5 MOMENTS LES PLUS FLIPPANTS DES EXPLORATIONS NOCTURNES
DITLZ4Z8Vbw	3	1700	825000	730		135	La sombre histoire des Jeux Olympiques nazis (1936) - HDG #56
Sa_44rdekNo	3	1023	784000	3285		135	4 EXPLORATIONS NOCTURNES JAMAIS SORTIES !
qlODXv5n3Js	3	2348	764000	3285		135	ON A DORMI DANS UN HÔPITAL ABANDONNÉ (feat. LE GRAND JD) - Explorations nocturnes
jy3M8KXadX4	3	1601	753000	330		135	La fois où un nazi a avoué tous ses crimes - HDG #67
c3l23-2ue8E	3	822	751000	3650		135	L'ÉNIGME CACHÉE DE SLENDERMAN (Débrief Explorations)
988lzcxYH8g	3	1573	743000	14		135	La Mort blanche : le sniper le plus meurtrier de l’histoire - HDG #74
1IXfgNk5xHU	3	618	739000	2190		135	NOS EXPLORATIONS QUI ONT « MAL TOURNÉ » #4 (Cambriolage caravane)
845r2unhlfM	3	1414	738000	730		135	Projet « Lebensborn » – L'horrible histoire des maternités nazies - HDG #58
ii7-oCg-BAQ	3	636	733000	2920		135	À L'INTÉRIEUR D'UNE BANQUE ABANDONNÉE (Salle des coffres)
d9p-9-5fFso	3	680	733000	2555		135	J'EXPLORE UN PARC D’ATTRACTION ABANDONNÉ DEPUIS 15 ANS ​
eKDGV86-ZjQ	3	1146	726000	2555		135	NOS EXPLORATIONS QUI ONT « MAL TOURNÉ » #3 (Arrestation, Tchernobyl & feu)
BKlE2GZq7UM	3	602	707000	3650		135	LE MYSTÈRE DE SLENDERMAN RÉSOLU !
0GO3uaTSqTA	3	1318	707000	3650		135	DÉCOUVERTE D'UN ABRI DANS UN TRAIN ABANDONNÉ
soVgxgPS7FE	3	724	705000	3650		135	ARRÊTÉ DANS UNE PRISON ABANDONNÉE - Explorations nocturnes
_1h2EOPG_NE	3	637	701000	2920		135	Repéré par les services secrets pendant une exploration (Débrief)
l0fOC0Jqhzo	3	1291	685000	3285		135	UNE NUIT AGITÉE DANS UN HÔPITAL ABANDONNÉ !
1_ONO3pTPs4	3	1344	663000	2920		135	DANS LE PASSAGE SECRET D’UN FORT DE GUERRE À 3130M D’ALTITUDE (Sortie secrète)
JokmAsFNKP8	3	1361	659000	365		135	L’histoire tragique des « Gueules Cassées », martyrs de la Grande Guerre - HDG #59
x6ccDlXoBeE	3	2452	658000	730		135	La sombre histoire de la guerre de la drogue - HDG #55
YfgkZG6y-xw	3	629	652000	2555		135	Exploration de l'épave d'un navire de la 2nd Guerre mondiale (obus à l'intérieur)
zzUd5maVREY	3	1383	650000	2920		135	DANS LES PASSAGES SECRETS D'UNE CATHÉDRALE !
EZGJT68a5uE	3	1243	643000	3285		135	ON S'INFILTRE À L'INTÉRIEUR D'UNE PRISON ABANDONNÉE !
VnrgaxzGOsw	3	917	637000	3285		135	On part explorer un château abandonné avec Richard, le papy gardien !
UK9Jo4jFmD4	3	1186	628000	3285		135	AVEC LAINK ET TERRACID DANS UN BUNKER ABANDONNÉ
Nse_hu69FCo	3	1520	628000	3285		135	Dans un gigantesque hôpital abandonné de la 2nd Guerre mondiale - Explorations Nocturnes
EdaF_ZRWA1Q	3	1259	628000	2555		135	L'interview de Robert, l'ermite qui vit dans le fort de guerre abandonné
zGGK8iakcnA	3	1104	614000	2920		135	Morgue et bloc opératoire dans un hôpital abandonné (Exploration nocturne)
xUPvLUUWjAo	3	1171	605000	2920		135	ILS CONSTRUISENT UN CHÂTEAU FORT COMME AU MOYEN ÂGE !
uXcbEZzEhrc	3	899	599000	3650		135	​SLENDERMAN DANS MON DOS ?! (Débrief Explorations)
FkFYsAlGKKs	3	882	599000	3285		135	ON RETOURNE DANS LE BUNKER DE LA PLUS GRANDE PEUR DE MA VIE (Découverte de l'abri d'un ermite)
GohCYjLSGxg	3	656	596000	2920		135	Le pigeon qui a sauvé la vie à 194 soldats pendant la guerre - HDG #9
rc7F2-XJAvU	3	656	587000	3650		135	QUELLE EST CETTE OMBRE MYSTÉRIEUSE ? (Débrief Explorations)
cVtAA3yrr_I	3	451	587000	2555		135	CE QUE VOUS N'AVEZ JAMAIS VU DANS LES EXPLORATIONS #3
jz8ZRDQh9uE	3	919	582000	2190		135	Le match de football qui a déclenché une guerre (1969) - HDG #24
pWxOYQO-Zuc	3	1486	581000	365		135	La sombre histoire des collabos qui ont échappé à la justice - HDG #63
vugLiFnfgYo	3	1137	574000	2920		135	Retour au château du Gangster avec Richard, le papy gardien
tKEpiPvApaA	3	1129	574000	1095		135	L’horrible histoire du camp nazi de ma ville - HDG #48
kknxnSoVxIQ	3	1660	565000	3650		135	Le village fantôme - Explorations nocturnes
__Qpt3waDak	3	1336	562000	1095		135	L'histoire étrange de Pyramiden, la ville fantôme du pôle Nord (Documentaire)
YpoqHeGmHvI	3	1853	553000	120		135	Ce que les soldats ont vécu dans les tranchées - HDG #72
rule9xOoGo0	3	1301	518000	1460		135	La fake news qui a déclenché une guerre (1870-1871) - HDG #42
3uWeoozxM00	3	1868	516000	3650		135	J'INFILTRE UN NAVIRE DE GUERRE ABANDONNÉ
GsS9_SyTohk	3	1842	513000	3650		135	50 MÈTRES SOUS TERRE - Explorations nocturnes
bsw2iuVIPvo	3	1005	488000	210		135	Les images non censurées d'Hiroshima - HDG #70
I6CBfaSfMUk	3	703	317000	365		136	Méduse – Le Film – La Prêtresse trahie par Athéna
wnHaDbhmFqA	3	4414	160000	730		136	Toute l'Histoire de la Mythologie Nordique Expliquée - Meilleure Série Animée
47hl1i-ScNc	3	1616	151000	1095		136	Les Démons les plus Maléfiques de la Bible et de la tradition chrétienne juive
2llZu7xzUM4	3	4449	149000	1095		136	Les MEILLEURES histoires de la MYTHOLOGIE NORDIQUE
zEbyEiKvJpE	3	1297	139000	730		136	L'Histoire d'Œdipe (complète) - Mythologie Grecque
LnNRwX7q9Hw	3	1754	128000	730		136	Athéna : Les Étranges Mythes de la Déesse de la Sagesse - Mythologie grecque (version animée)
IERJ55wUxQQ	3	691	103000	730		136	Les Centaures dans la Mythologie Grecque
yUkEUfEn-ic	3	2604	98000	730		136	L'Histoire d'Hercule - Complète - Mythologie Grecque
QqfSMVdJIj0	3	4303	96000	730		136	Les DIEUX et DÉESSES INCROYABLES de l'Hindouisme - Mythologie Hindoue
IcTLadcl3H0	3	4717	92000	1095		136	Les Aventures des Plus Grands Héros de la Mythologie Grecque: Persée - Thésée - Hercule -Bellérophon
1vMJ_Cq40ng	3	3322	91000	730		136	18 DIEUX INCROYABLES de l'Ancienne Égypte - MYTHOLOGIE ÉGYPTIENNE
oNgRlFovWl4	3	452	74000	730		136	Quand la Beauté Devient une Malédiction - L'Histoire d'Andromède
TgluH_2Na1o	3	3543	65000	730		136	La Saga de Jason et les Argonautes - Complète - Mythologie Grecque
vjRmSbHccjc	3	491	63000	730		136	Sun Wukong - L'Origine de l'INCROYABLE Roi Singe - Mythologie Chinoise - Ép. 1
bEa-IRhajc8	3	4002	59000	730		136	MYTHES GRECS INCROYABLES que beaucoup de gens NE CONNAISSENT PAS - MYTHOLOGIE GRECQUE
_tbDQw39gDw	3	618	57000	1095		136	Cthulhu - La Terreur Ultime des Profondeurs - Créatures de H.P. Lovecraft
Nbc-lm7oX88	3	535	54000	1095		136	L'Histoire d'Achille - Le Plus Grand Héros de la Guerre de Troie
px6mM7Nz4dY	3	674	50000	730		136	Necronomicon - Le Livre Maudit - Mythos de Cthulhu
IkKx1u9xu2w	3	209	47000	1095		136	Glaucos et Scylla - Les Dangers de l'Amour Non Partagé - Mythologie Grecque
IB8N8SB1j_0	3	1586	45000	730		136	Les Incroyables Dieux Sumériens - Mythologie Sumérienne
oEjWk12pyxw	3	198	42000	1095		136	Janus - Le Dieu à Deux Visages qui a Donné Naissance au Mois de Janvier - Mythologie Romaine
l4-PQw6nyms	3	1104	35000	730		136	Sun Wukong – L'INCROYABLE Histoire du Roi Singe – Complet – Mythologie Chinoise
y5Lz2IUmwAo	3	1665	34000	1095		136	La Saga de Thésée - Vidéo Complète - Mythologie Grecque - Histoire et Mythologie en BD
fA0HwtmP8M8	3	275	28000	730		136	L'Incroyable Histoire d'Œdipe - Partie 1 - Mythologie Grecque
XWudrjs_X5E	3	5410	27000	330		136	Dormez Bien avec L'Histoire Complète des 12 Travaux d'Hercule
fj7Q6UCCqz4	3	628	26000	730		136	La Montée et la Chute du Roi Singe (Sun Wukong) – Mythologie Chinoise – Épisode 2
TB63VikiTTA	3	1249	26000	14		136	Pourquoi l'Imperium se Méfie-t-il des Aeldari ? Les Elfes de l'Espace | Warhammer 40K
ufsq05D7p9Y	3	806	25000	730		136	Les Incroyables Guerrières Amazones – Mythologie Grecque
sMbNj2pa36k	3	207	25000	1095		136	La Mort et l'Apothéose d'Hercule - Hauts Faits Tardifs d'Hercule - Ep 3/3 - Mythologie Grecque
ACS670o9rlc	3	4856	25000	730		136	8 Monstres Cosmiques et Divinités BRUTALES des Mythes de Cthulhu - Créatures Cosmiques Incroyables
FqRUot63vTQ	3	170	22000	1095		136	Gorgones - Les Créatures Éblouissantes de la Mythologie Grecque
-Zsen5dIv-0	3	576	22000	1095		136	Perséphone - La Majestueuse Déesse du Printemps et Reine des Enfers de la Mythologie Grecque
qzc1LMCVdcA	3	852	20000	1095		136	L’Orestie - Vidéo Complète - Mythologie Grecque - Histoire et Mythologie en BD
QN6-J7QjTbU	3	285	20000	1095		136	La Naissance de la Déesse Athéna - Version Animée - Mythologie Grecque
-xl2nbsuSvY	3	230	19000	730		136	Œdipe Fait Face au Sphinx - Partie 2 - L'Incroyable Histoire d'Œdipe - Mythologie Grecque
wzthvGQmxJY	3	674	18000	730		136	Azathoth - Le Dieu Idiot Qui Dort - Mythes de Cthulhu
nOiKkYGS414	3	1529	18000	1095		136	9 Puissants Orishas de la Mythologie Yoruba
g-DERtfZj8Y	3	951	18000	730		136	Les Fascinantes Créatures de la Mythologie Française
fO9-cftmHK0	3	4232	18000	150		136	L'Odyssée Complète : Le Voyage d'Ulysse de Troie à Ithaque
e3540ZWj-LQ	3	826	18000	730		136	Œdipe Roi - La Tragédie du Destin - Partie 3 - Mythologie Grecque
dHXxQMiKRpU	3	588	18000	1095		136	Hauts Faits Tardifs d'Hercule - Vidéo Complète - Mythologie Grecque
AtD3egx52u8	3	533	18000	730		136	Cerbère – Le Chien Infernal à Trois Têtes – Mythologie Grecque
A-6cOxpKHvU	3	390	18000	1095		136	La Folie d'Akhenaton - Le Pharaon qui Tenta de Mettre fin aux Dieux Égyptiens - Histoire Égyptienne
9BJIdjVZN2M	3	646	18000	1095		136	Les 3 GRANDS MYTHES sur la fondation de Rome - Mythologie romaine
zHDYKVnIaec	3	215	17000	1095		136	Hathor - La Déesse Égyptienne de l'amour et de la Beauté
_BOyDHfxijQ	3	216	17000	1095		136	Les Muses Inspirantes de la Mythologie Grecque
D67V-6ZwrNs	3	245	17000	365		136	Khopesh - L’Arme Égyptienne Légendaire : Qu’est-Il Devenu ?
5zXyCAEHqvM	3	1277	17000	14		136	Sanguinius Contre Horus : Le Dernier Duel du Grand Ange
toUVR5nvRXY	3	1502	16000	730		136	Les 10 Avatars de Vishnu - Mythologie Hindoue
spg3rZ_5fPE	3	717	15000	60		136	Le cauchemar des dieux - Typhon : Le monstre qui vainquit Zeus
s7kMw_h6AMY	3	228	15000	1095		136	Baba Yaga - La Terrifiante Sorcière du Folklore Russe
fRW7Upu307I	3	482	15000	730		136	Horus – Le Souverain des Cieux – Mythologie Égyptienne
VAVCDr10qGQ	3	228	15000	1095		136	L'Origine du Loup-garou - Zeus et Lycaon - Version Animée - Mythologie Grecque
V8e1n4ewy8U	3	3192	15000	365		136	Les Légendes du Roi Arthur - VERSION ANIMÉE
F2_40VgR3c4	3	547	15000	730		136	Hastur – Le Sinistre Roi en Jaune - Mythes de Cthulhu
CJ44JB_FzBo	3	489	15000	365		136	Comment Héra fit disparaître l’héritier de Zeus – L’histoire de Zagreus – Mythologie Grecque
2zJw13zv16o	3	189	15000	1095		136	Bélial - Le Terrible Ange des Ténèbres - Démonologie
tAPZy2IGUho	3	229	13000	730		136	Krishna – L'Avatar de la Sagesse Divine – Mythologie Hindoue – Les Avatars de Vishnu
VY0a0FeR1zo	3	509	13000	730		136	Le Livre d'Hénoch - Les Visions Apocalyptiques d'Hénoch - Ép 1
QXIGurMKmT8	3	540	13000	730		136	Erwin Rommel et la Division Fantôme - Le Renard du Désert - Partie 1
MIUWNiTh1SY	3	566	13000	730		136	Osiris – Le Souverain de l'Au-delà – Mythologie Égyptienne
Kepk4kU1VQQ	3	275	13000	1095		136	Daphné et Apollon - Amour non partagé - Version Animée - Mythologie Grecque
KaNpDodOsi0	3	240	13000	730		136	Parvati - La Dévouée Déesse Mère de la Mythologie Hindoue
JdMXuT4UgIU	3	1250	13000	730		136	Les Fascinants Dieux de la Mythologie Aztèque
2rO8h2XKUVU	3	396	13000	1095		136	La Légende de l'Oiseau de feu et de la Princesse Vassilissa - Folklore Russe
ug3CSdeSwrA	3	227	12000	90		136	Le Toucher de Midas - La Malédiction de l'Or
lHqDgodRBnw	3	399	12000	1095		136	Le Mythe de Sisyphe: l'homme qui a Trompé les Dieux - Version Animée - Mythologie Grecque
dVvD3eqzSUY	3	485	12000	730		136	Arès et Aphrodite - Piège d'Héphaïstos (Vénus et Mars) - Version Animée - Mythologie Grecque
X6cS2eSzTqc	3	199	12000	1095		136	L'Incroyable Voyage du Dieu Râ dans son Bateau Solaire - Mythologie Égyptienne
J1qQgYSDZRE	3	173	12000	730		136	Plaisirs ou Gloire : Le Choix d'Hercule
IGRywKQKY34	3	441	12000	730		136	Le Saint Guerrier - L'Histoire de Saint Georges et du Dragon
5zJuVOPuB_c	3	524	12000	730		136	Moloch - Le Dieu Dévoreur d’Enfants - Mythologie Cananéenne
eTe3PyMP9ig	3	238	11000	1095		136	Le Roi Midas et la Touche d'or (La Malédiction de la Cupidité) - Version Animée - Mythologie Grecque
Hj2AIpNgmNY	3	1263	11000	730		136	Les 12 Dieux Slaves INCROYABLES - Mythologie Slave
Fm5POCN3LKw	3	563	11000	730		136	Agamemnon – Le Roi Grec Ambitieux qui a Ruiné Troie – Mythologie Grecque
CHlSNa6ZXh4	3	1178	11000	730		136	15 YOKAIS BRUTAUX ET EFFRAYANTS Qui Ne Vous Laisseront Pas Dormir La Nuit
8ZpWI3MyNtc	3	207	11000	730		136	L'Origine Étonnante du Monde Nordique - Mythologie Nordique - Version Animée
atoc4erESu0	3	262	10000	730		136	Inanna (Ishtar) – La Déesse de l'Amour – Mythologie Sumérienne
ZdchiOjw_cM	3	3151	10000	730		136	Les Créatures Étonnantes du Folklore Nord-Américain
YOXjwuHU_kI	3	2775	10000	365		136	La Malédiction de la Famille d'Œdipe – La Trilogie Thébaine – Œdipe Roi, Œdipe à Colone et Antigone
X5laz8kphMs	3	4227	10000	730		136	Les Meilleures Histoires de la Mythologie Sumérienne et Babylonienne
J-Xs8RD7bmw	3	187	10000	730		136	La Déesse de la Richesse et de la Prospérité dans la Mythologie Hindoue - Lakshmi
FxELSo9lL1k	3	307	10000	1095		136	Ménélas - Le Roi Spartiate Trahi de la Guerre de Troie - Mythologie Grecque
8p7qmzylmSk	3	565	10000	30		136	Be’lakor : Le Démon Devant Qui des Milliards se Sont Agenouillés #Warhammer40K
2BYiOqCvHZI	3	186	10000	1095		136	Yama - Le Seigneur des Enfers Hindous - Hindouisme - Mythologie Hindoue
XV6AyOHK65o	3	668	9800	730		136	Nyarlathotep - Le Chaos Rampant - Mythes de Cthulhu
JyxxvPEe8nw	3	216	9800	1095		136	Indra - Le Puissant Dieu Hindou du Tonnerre ( Hindouisme )
9Vdq2s2aOYI	3	177	9800	730		136	La Légende du Serpent Blanc – Mythologie Chinoise
VwY825qn-Zw	3	498	9700	90		136	Adonis : Le Mortel Aimé par Deux Déesses
e8LUT1oi1-g	3	314	9600	30		136	Les Machines-Dieux de l’Imperium – Les Titans de #Warhammer40K
mQuOMXfMVoY	3	219	9400	730		136	Hercule Affronte le Géant Dolions – Épisode 4 - La Saga de Jason et les Argonautes
FFh-WNPA5OQ	3	186	9400	730		136	Kraken – Le Gigantesque Monstre Marin des Profondeurs – Folklore Nordique
737jMRvP_V8	3	235	9200	1095		136	Oshun - La Charmante Déesse des Rivières - Mythologie Yoruba
i_v3DkqhBQc	3	483	9100	730		136	La Punition d'Ixion: L'Homme qui Voulait la Femme de Zeus - Version Animée - Mythologie Grecque
8Wd8bJOKH64	3	1128	9000	730		136	Les 3 DÉTESTÉS par les DIEUX - Les Pires Châtiments de la Mythologie Grecque
nDT55CcKISs	3	222	8900	1095		136	Pour la Gloire de Rome - Le Serment des Horaces - Mythologie Romaine
tyzyyD7upxg	3	199	8800	1095		136	Oya ( Iansã ) - Le Puissant Orisha des Vents et des Tempêtes - Mythologie Yoruba
RPBkDDuQF7c	3	235	8800	1095		136	Le Mariage de Zeus et Hera - Le Châtiment de Chélone - Version Animée - Mythologie Grecque
44WYna_uj-A	3	234	8800	730		136	Le Glorieux Prince Rama – Mythologie Hindoue – Les Avatars de Vishnou
rR-5q3foVD8	3	616	8600	365		136	Hécate – La Puissante Déesse de la Magie et des Sorcières – Mythologie Grecque
Sm_v7ykZomY	3	230	8300	730		136	Enki – Le Dieu Sumérien qui a Créé l'Humanité
qdRRZkftMmA	3	188	7900	730		136	La Grande Bataille entre les Dieux et les Titans - Titanomachie - Version Animée
G9O8p4k3TAM	3	247	7800	730		136	La Naissance Surprenante des Dieux Olympiens - Mythologie Grecque - Version Animée
xF68Bw-y9NU	3	616	7600	730		136	Les 6 Grands Dieux Irlandais - Mythologie Celtique
idllNk8kmyo	3	620	7600	730		136	Les Divinités de la Mythologie Coréenne
yDyiji9Ngxs	3	193	7500	730		136	Poséidon et Amphitrite : Le Roi et La Reine des Mers - Version Animée - Mythologie Grecque
jKAVEbbEEvU	3	578	7500	365		136	Le Puissant Dieu Amon - Mythologie Égyptienne
U5gajkZn0Jo	3	270	7500	730		136	Le Supplice de Tantale - Version Animée - Mythologie Grecque
wXZD0Gd6VQo	3	306	7400	730		136	Le Châtiment de Loki - Mythologie Nordique
oJZnk46wqBs	3	4235	7400	365		136	L'Odyssée : Dormez bien en écoutant l'incroyable voyage d'Ulysse
gsNPyy9oF4U	3	536	7400	365		136	Baal – Le Dieu Oublié de la Mythologie Cananéenne
fIeXQM_fuEA	3	536	7300	730		136	La Légende des Huit Immortels – Mythologie Chinoise
oyXc7nzkU8I	3	227	7200	1095		136	L'Incroyable Légende du Redoutable Vampire Irlandais - Abhartach - Folklore Irlandais
kBnpIyNvtmU	3	638	7200	730		136	La Déesse Inanna Descend aux Enfers - Mythologie Sumérienne
1GdUCyFBB_Q	3	195	7100	730		136	La Puissante Déesse Nephtys – L'Épouse du Dieu Seth – Mythologie Égyptienne
o96OIrTMn9k	3	173	7000	730		136	Minerve - La Déesse Romaine de la Sagesse
mbCbMQwGg2U	3	207	7000	1095		136	L'Origine Mythologique du Signe du Bélier - Phrixos, Hellé et le Bélier d'Or - Mythologie Grecque
Ryg_mwifwoM	3	215	7000	730		136	Shinigami - L'Esprit des Morts - Folklore Japonais
0T7q2CQnlbM	3	875	7000	14		136	Les 3 HAÏS des DIEUX : Les châtiments éternels de la mythologie grecque
ACAnnaoLa5U	3	214	6900	730		136	Maât - La Sagesse Divine de la Vérité et de la Justice - Mythologie Égyptienne
4MFihAhB1Vc	3	196	6900	90		136	L'Origine du Signe du Verseau - L'Histoire de Zeus et Ganymède
qRChGufomog	3	180	6800	730		136	VISHNU - L'Incroyable Dieu de la Préservation et Responsable de la Sustentation de l'UNIVERS
CXyyqL97wX4	3	217	6800	730		136	Bellona - La Déesse de la Guerre de l'Ancienne Rome
h87wttsfAtY	3	171	6700	730		136	Anu - Le Roi des Dieux - Mythologie Sumérienne
RbMkr4UKBOM	3	301	6700	1095		136	Poséidon et Athéna - Le différend pour Athènes - Version Animée - Mythologie Grecque
NxQe3RweeOQ	3	482	6700	365		136	Baron Samedi : l’esprit vaudou qui célèbre la mort
FYB8CgFkSXI	3	231	6700	60		136	Apollon et Artémis : Les Enfants de Zeus Poursuivis par Héra
OX5AoXawUgc	3	192	6600	120		136	Qui est Métatron ? L'Ange qui Marche aux Côtés de Dieu
6lZ4pGlPJO8	3	209	6600	730		136	La Légende du Soldat Romain Invulnérable - L'Achille Romain
vhRR5vjMRlI	3	555	6500	730		136	L'Histoire de Thèbes - La Légendaire Cité-État Grecque
WXIw0GKtWys	3	708	6500	5		136	7 Armées, 1 Planète Maudite | La Guerre de Kronus dans Warhammer 40K
csWEkC9FWBM	3	557	6400	730		136	Mi-Go – Les Aliens Fongoïdes et Leurs Sinistres Expériences sur les Humains - Mythes de Cthulhu
Hk7Z6vQGxZc	3	170	6400	730		136	Comment Odin a perdu son œil - Le Puits de la Sagesse - Mythologie Nordique - Version Animée
-al_Wlxl_6w	3	628	6400	365		136	Qu’est-ce qu’un Oni ? - Le Démon Terrifiant de la Mythologie Japonaise
g7Ebi0DWv28	3	239	6300	730		136	La Boîte de Pandora: La Première Femme - Version Animée - Mythologie Grecque
_pyemErkJx8	3	210	6300	90		136	Zeus et Lycaon : L'Origine du Loup-Garou
JzoC9Zv7dK4	3	213	6300	90		136	Romulus et Rémus : La légende de la fondation de Rome
HHlEbVnm_Ps	3	402	6300	730		136	Orphée et Eurydice: Un Amour au-delà de la Vie - Version Animée - Mythologie Grecque
DVpZU_V-nKI	3	1492	6300	7		136	Horus Lupercal | L'Histoire Complète de l'Archi-Traître de Warhammer 40K
wau_JFuCrVs	3	239	6200	730		136	Agni – Le Dieu du Feu – Mythologie Hindoue
gbh9sIEDTsY	3	330	6200	90		136	Hadès et Perséphone : Le Mythe des Saisons
bHxw43q4K4o	3	1010	6100	730		136	Les Brutales Créatures de la Mythologie Philippine
xXRjlVFbCZE	3	608	6000	30		136	Cthulhu : Le dieu endormi qui envahit les rêves — Chroniques de Lovecraft
euhH2DQmTWI	3	244	6000	730		136	Les Effrayants Fils de Loki - Mythologie Nordique - Version Animée - Histoire et Mythologie en BD
c8g4l80s8us	3	594	6000	730		136	Lâche ou Héros ? L'histoire de Pâris – LE COUPABLE de la Guerre de Troie – Mythologie Grecque
jAkmljL97dI	3	304	5800	730		136	Athéna et Arachné: La Fille qui a Défié les Dieux - Version Animée - Mythologie Grecque
1_7H8UUj_OQ	3	352	5800	60		136	Arès et Aphrodite : La Romance Interdite de l'Olympe
ZHsFv2Xiirk	3	487	5700	365		136	Ce qui peut arriver lorsqu’un humain invoque le roi des enfers – Le Démon Paimon
POrpUkmmhbk	3	487	5600	730		136	Ravana – Le Roi-Démon à Dix Têtes de la Mythologie Hindoue
ELzKLpWZ--k	3	269	5600	90		136	L'Étrange Naissance d'Athéna : La Fille la Plus Puissante de Zeus
lbmkTFJHljc	3	227	5500	1095		136	Njord – Le Dieu Nordique des Mers
jUP0qW_vSfk	3	173	5500	730		136	Bouddha – L'Avatar de Vishnou qui a Apporté l'Illumination au Monde – Mythologie Hindoue
g74hiL5FAWs	3	188	5500	90		136	Succubes et Incubes : Les Démons des Rêves
PhFnDKA_RBw	3	181	5500	90		136	Pan : Le Dieu Sauvage de la Mythologie Grecque
nCErknpQ2LQ	3	185	5400	1095		136	Freyr - L'Histoire du Brave Dieu Vanir - Mythologie Nordique
J8GNzPYjUHE	3	174	5400	730		136	Zmeï – Le Terrible Dragon de la Mythologie Slave
8SxiRIUQlyM	3	267	5400	730		136	Jason et le Géant Talos – Épisode 13 – La Saga de Jason et les Argonautes
E2Lio5f3kM8	3	672	5300	90		136	La Mort d'Arthur et la Fin de Camelot — La Chute de Camelot — Ép. 7
iToCAkHpUKk	3	978	5200	150		136	La Vraie Histoire du Héros Persée
eX5iBVfXvxI	3	238	5100	730		136	L'Origine du Monde dans la Mythologie Grecque - Version Animée
bQ-4KN7Vg3s	3	177	5100	60		136	Ganesh : l’origine du dieu à tête d’éléphant
Ssnyv38pxLg	3	330	5100	730		136	La Malédiction des Argonautes – Épisode 12 – La Saga de Jason et les Argonautes
aA_4yHzXADU	3	482	4900	730		136	Cyclopes – Les ÉTONNANTS et BRUTAUX Cyclopes de la Mythologie Grecque
eqt8-d2NLi4	3	211	4800	730		136	Sol Invictus - Le Dieu Puissant Qui Rayonne Sur l’Empire
Qvyr8caC3EM	3	268	4800	60		136	Tantale : le roi qui a servi son propre fils aux dieux
FolJ9DNNyPI	3	503	4800	90		136	Le Trône Perdu : Mordred Vole Camelot à Arthur — La Chute de Camelot — Ép. 6
CIcvHCph004	3	482	4800	240		136	Morgane : Les Origines de la Sorcière d'Avalon
-c91T4evPr8	3	300	4800	365		136	Le Sphinx – La Créature la plus Énigmatique de la Mythologie
4voehUe_1BQ	3	569	4700	730		136	Les Monstres Terrifiants des Sous-Marins - Ceux des Profondeurs – Deep Ones - Mythes de Cthulhu
sBhS_2-Gh6c	3	250	4600	730		136	Loki et la triste fin de Balder: Le plus aimé des dieux - Mythologie Nordique - Version Animée
_7nEJiX56Qs	3	322	4600	90		136	Platon et le Mythe de la Caverne
PJaV6L73HrI	3	700	4600	60		136	Méduse : La prêtresse transformée en monstre
x5WUDmloesA	3	539	4500	365		136	Les Sept Sceaux et les Quatre Cavaliers de l’Apocalypse – L’Arrivée du Jugement Dernier
wVKrf6sNWjs	3	267	4500	730		136	Les Envoûtantes Vierges Vestales - Prêtresses de la Déesse Vesta
iNIlIbHKD4w	3	452	4500	730		136	Kirin - La Plus Majestueuse Créature du Folklore Japonais
IcfCjK9jiTU	3	242	4500	730		136	La Rébellion des Dieux contre Zeus - Version Animée - Mythologie Grecque
E2fzc7oQ87M	3	185	4500	21		136	Titanomachie : La guerre brutale des dieux contre les Titans
pNXGrnAi074	3	268	4400	730		136	Fenrir : La Liaison du Terrible Loup Fils de Loki - Mythologie Nordique - Version Animée
cPJVIPqTghs	3	270	4400	730		136	Empousa - Les Redoutables Entités Vampiriques de la Mythologie Grecque
GZy1JpVBi_E	3	1850	4400	365		136	La FANTASTIQUE Mythologie Coréenne - Dieux, Légendes et Créatures
7yaSXlF-SKQ	3	192	4400	60		136	Poséidon et Amphitrite : l’histoire du mariage du dieu des mers
h6s6VN9EabA	3	1034	4300	90		136	Ragnarok : La Bataille Finale des Dieux Nordiques
J9tpSh1c5k0	3	182	4300	365		136	Les Frères Géants qui Menacèrent l’Olympe – Les Aloades – Mythologie Grecque
on5257O9QuI	3	488	4200	365		136	Hercule contre l’Hydre de Lerne – Les 12 Travaux d’Hercule – Ép 4
liFRjDvTjd4	3	204	4200	730		136	L'origine du Dieu Héphaïstos : Le Dieu des Forges - Version Animée - Mythologie Grecque
cnvNTSt3kCk	3	249	4200	730		136	La Bataille des Dieux Nordiques - Vanir contre Aesir - Mythologie Nordique - Version Animée
VU-AKnxnsYs	3	278	4200	14		136	Loki et la muraille d’Asgard : Le pacte qui faillit coûter Freyja aux dieux
TF4CR5NGoqY	3	377	4200	60		136	Découvrez Ces 4 Incroyables Chats Mythologiques
AVOspp35Eko	3	259	4200	730		136	Thor Essaie d'Attraper le Serpent du Monde - Jormungand - Mythologie Nordique
lb8LIz722jI	3	659	4100	180		136	La Véritable Origine du Minotaure
YHKdI7d0k1A	3	691	4100	21		136	Amaterasu et Susanoo : Le Soleil, la tempête et le dragon
Ia3yqmmLG_U	3	312	4100	365		136	Est-il possible d'échapper à son destin ? - La Curieuse Légende de l'Anneau de Polycrate
wviRV1Zx_Nw	3	710	4000	730		136	Le Spectaculaire Déluge Sumérien - Mythologie Sumérienne
_SdCuyyrKU4	3	764	4000	365		136	Musashi contre Kojirō – Le Duel Légendaire entre les Deux Plus Grands Épéistes du Japon - Ép 9
l6S1AxuyNdM	3	249	3800	730		136	La Naissance d’Hermès - Les Méfaits du Dieu Messager - Version Animée
a7y3PWFWaco	3	933	3800	365		136	Les FABULEUX Dieux de la Mythologie INCA
WxH0sxpjrDw	3	245	3800	30		136	Cronos : Le titan qui dévora ses propres enfants
4J7AK9xxEJo	3	364	3800	730		136	L'Incroyable Légende du Coupeur de Bambou - Mythologie Japonaise
-_HgCjACusg	3	501	3800	365		136	Mithra - Le Dieu Qui a Conquis le Cœur des Légions Romaines
xHDkqydasvI	3	217	3700	30		136	L'Héritier contre l'Usurpateur : La Guerre Divine d'Horus et de Seth
IeEfzG3rcI8	3	181	3700	730		136	Péroun - Le Puissant Dieu du Tonnerre - Mythologie Slave
F-HcchbTzDg	3	326	3700	365		136	Manticore - L'Étrange et Brutale Créature Hybride Mangeuse d'Hommes
yciBirLdxUc	3	527	3600	7		136	Saint Nicolas, Krampus et Ded Moroz : Les légendes derrière les cadeaux
uK4jpcrlGmY	3	484	3600	730		136	Les Robots Peuvent-ils Aimer? L'Étrange Histoire de Pygmalion et Galatée - Mythologie Futuriste - #3
nl39N9qGCug	3	3192	3600	365		136	Dors bien! Les aventures du roi Arthur
jYzmAnDwr5g	3	232	3600	30		136	La création du monde et la première grande trahison de la mythologie grecque
egCmE9LiHtg	3	172	3600	1095		136	Babalu Aye - Le Dieu de la Maladie et de la Guérison - Mythologie Yoruba
L2hQNpYmzF4	3	226	3600	365		136	L'histoire d'amour interdit d'Arabie – La légende d'Antar et Abla
JugYDO-UnXI	3	459	3600	365		136	L’Histoire de Job : Les Terribles Épreuves et le Test de Foi de l’Homme Craignant Dieu
5rxlPvr34wk	3	234	3600	730		136	L'incroyable Origine de Dionysos - Mythologie Grecque - Version Animée
pEPBz9kaDiU	3	1757	3500	365		136	Les INCROYABLES Dieux Māori – Mythologie Polynésienne
u4WlKyuu7bs	3	189	3400	1095		136	Oshossi - L'Orisha de la Chasse - Mythologie Yoruba
igtSfuvrYeE	3	853	3400	30		136	Bellérophon : Le héros qui vainquit la Chimère et défia l’Olympe
_gzQgzMDHRw	3	289	3400	365		136	Le Terrible Destin de Tiamat – Comment la Déesse Dragon a été Vaincue – Mythologie Sumérienne
JdOka_R13QA	3	526	3400	730		136	Shoggoths - Les Serviteurs Rebelles des Elder Things - Mythes de Cthulhu
1FlEdMuVkcY	3	182	3400	730		136	Tangaroa - L'extraordinaire Dieu de la Mer de la Mythologie Maori
VJJQXOYnkPw	3	259	3300	730		136	Meleagro et Atalanta: La Chasse au Sanglier de Calidon - Mythologie Grecque - Version Animée
F8gvH16whW8	3	482	3300	365		136	Dragon, lion ou chèvre ? La Chimère – Le Monstre le plus Étrange de la Mythologie Grecque
2GqhbTWcDqQ	3	608	3300	365		136	Léviathan - Le Terrible Monstre Biblique devenu le Symbole de l’État
0TffJRnuLXQ	3	1675	3300	365		136	Les Cinq Âges du Soleil -Les Multiples Créations et Destructions du Monde dans la Mythologie Aztèque
gLr7_kw3vNA	3	610	3200	28		136	Mythologie Égyptienne : De la Création du Monde à la Guerre des Dieux
WX5pAWLUDMY	3	201	3200	365		136	La Vampire Séduisante Irlandaise - L’Histoire de Dearg Due
QaERLnLdrRY	3	201	3200	365		136	Déimos et Phobos – Les Terrifiants Jumeaux fils du Dieu de la Guerre
CN6plpvHWo4	3	484	3200	730		136	Inanna et Gilgamesh - La Lutte pour l’Arbre Sacré - Mythologie Sumérienne
BfO4-oQ4aFk	3	234	3200	150		136	Charybde - La Créature qui Dévorait l’Océan Lui-même
vQ6UzuiM70k	3	184	3100	730		136	Les Dames Blanches - Les Entités Fantomatiques Fascinantes et DANGEREUSES du Folklore Français
uV-aliGoaeI	3	193	3100	60		136	Odin et Ses Frères : Les Dieux qui ont Façonné le Monde
a5eJKSKxTj8	3	482	3100	365		136	Le Héros qui Blessa les DIEUX – L’Histoire de Diomède
T4J3c3K_XMs	3	757	3100	365		136	L'origine du roi Arthur: Uther Pendragon et Igraine - Légendes de Camelot #01 - Version Animée
MveUUYn5phA	3	369	3100	730		136	Hercules contre Thanatos (Alceste et Admète) - Mythologie Grecque - Version Animée
LkHZRGNL2f0	3	666	3100	365		136	Dionysos et Ariane – L’Apothéose de Dionysos sur l’Olympe – Ép. 7 Les Aventures de Dionysos en Inde
qz_KeGvI9pA	3	236	3000	365		136	Banebdjedet – L’Étrange Dieu à Tête de Bélier – Mythologie Égyptienne
htLorSgahlU	3	183	3000	365		136	Terminus - Le Dieu Romain des Frontières
X6pk_VonXqA	3	526	3000	730		136	L’Incroyable Origine Mythologique du Monde Sumérien
PgUVYbanZYM	3	581	3000	365		136	La Légende de Lilith - Le Sombre Murmure de la Mythologie Sumérienne
LKqkeHgLJ8Q	3	180	3000	30		136	Un Banquet pour Osiris... et un Piège Cruel Tendu par Seth
EhsmMtOqVK8	3	750	3000	30		136	ARÈS : Le Dieu qui Entretient la Guerre | Nouvelle Arcadie
t2v9QjBhIz8	3	245	2900	30		136	Izanagi et Izanami : La création du Japon - Mythologie japonaise - Ép. 1
lweArn5fPfk	3	778	2900	730		136	Les Incroyables Créatures et Légendes de la MYTHOLOGIE PORTUGAISE
fIUV5sPnWTk	3	1009	2900	365		136	Les Créatures Mythiques TERRIFIANTES d’Australie
Sv-B1w7QEqw	3	1746	2900	330		136	Qu'est-ce que le stoïcisme ? La philosophie antique qui a façonné l'esprit moderne Qu'est-ce
LippPHLT6_s	3	210	2900	730		136	Apollon et Asclépios - L'origine du Dieu de la Guérison et de la Médecine - Version Animée
GO41Dm0UTHg	3	194	2900	730		136	Jules César : L'Ascension d'une Légende - Partie 1/6 - Histoire Romaine
Cq9ga2vrfck	3	513	2900	330		136	Anubis : Le dieu égyptien des morts et du Jugement de l'Âme
wWZOwxhfLaY	3	492	2800	730		136	Les INCROYABLES Créatures du Folklore ESPAGNOL
ceEtJgTjAwc	3	205	2800	730		136	Mythologie Japonaise - Le Mythe de la Création Ainu - Folklore Ainu
aFdPs6NYEMM	3	672	2800	240		136	Morgane à Avalon : L'Entraînement de la Puissante Sorcière - Ép. 2
ZQ7heFdzyCA	3	227	2800	30		136	L'Origine du Monde dans la Mythologie Égyptienne
YBlFsD6-S6M	3	198	2800	365		136	Artémis et Actéon - Le Chasseur Maudit - Mythologie Grecque - Version Animée
Qu0ZoF1HSXk	3	202	2800	120		136	Héphaïstos : L'Origine du Dieu Rejeté de l'Olympe
FfxbOk4TvPw	3	226	2800	730		136	Xolotl – Le Dieu des Morts – Mythologie Aztèque
-fS3-u9nnGI	3	671	2800	365		136	Les 7 Incroyables Dieux de la Lune de différents coins du Monde
vAq_bJmYiLM	3	387	2700	730		136	Ninurta et le Vol des Tablettes du Destin - Mythologie Sumérienne
knD0Op42OBw	3	327	2700	365		136	Le Mystère des Têtes Géantes de la Civilisation Olmèque – Première Grande Civilisation de l’Amérique
e7iL_6WT2sM	3	533	2700	365		136	5 puissants TITANS de la mythologie grecque que vous NE CONNAISSEZ PAS
WWqPMxtlJKQ	3	243	2700	365		136	CANIS PASTORALIS – Le légendaire chien de garde de Rome
U4dVg_sFfAA	3	482	2700	365		136	Le Magnifique Temple de Zeus à Olympie – Les 7 Merveilles du Monde Antique
8FRZCYnP6gA	3	210	2700	365		136	Savez-vous qui était l’épouse de Poséidon ? Amphitrite - Reine des Océans dans la Mythologie Grecque
85egMBuxdVU	3	524	2700	365		136	L’Histoire d’Aton – Le Culte du Dieu-Soleil qui mit fin au Polythéisme en Égypte
5x5wIrYxz-4	3	260	2700	730		136	La Légende de Bari – Mythologie Coréenne
0hvH0mD2pvI	3	500	2700	730		136	Balor - Le TERRIBLE Cyclope de la Mythologie Irlandaise
-fM2ukXBr44	3	592	2700	210		136	Ulysse dans la Caverne du Cyclope - L'Odyssée - Ép. 3
ovBq_bSS3t8	3	492	2600	365		136	Hippolyte – L’Amazone qui a Forgé la Légende de Wonder Woman
boKvkduW0Rc	3	269	2600	365		136	Les Envoûtantes Sirènes du Folklore Irlandais - Merrows
ZYOyySJ2Q8A	3	741	2600	150		136	Le Péché du Roi Arthur et l'Origine de Mordred - La Chute de Camelot - Ep. 1
6_-iazyhjpI	3	368	2600	730		136	La Punition de l'Arrogance de Ninurta - Mythologie Sumérienne
rHdUf2HQWSk	3	493	2500	730		136	Tūmatauenga - Le Brutal Dieu Maori de la Guerre
fjNX8k9yPfI	3	484	2500	180		136	Ulysse et les Sirènes - L'Odyssée - Ép. 5
LUpAGgkl7C0	3	206	2500	730		136	Tāne - Le Dieu Qui Sépara le Ciel et la Terre - Mythologie Maori
5_8do6o_MNI	3	909	2500	365		136	Les Incroyables Créatures et Dieux de la Mythologie Arctique (Inuit)
ypl3Twq0p5k	3	172	2400	730		136	Issun Boshi - La Légende du Garçon Pouce - Mythologie Japonaise
yTALFD-i5bI	3	215	2400	730		136	L'histoire du Vacher et de la Tisserande - Folklore Chinois
y-F2o0A2zc0	3	175	2400	730		136	Nuckelavee - Le Terrifiant Centaure sans Peau du Folklore Écossais
XVfNJBd1YJw	3	398	2400	365		136	Excalibur : Comment le roi Arthur acquit son Épée Glorieuse – Légendes de Camelot #5 VERSION ANIMÉE
ts5OEIvfmhM	3	2889	78000	2555		3	Le Titanic n’a pas coulé, et autres complots - Veni Vidi Sensi #13
xLmkdyKN2og	3	2220	191000	1095		2	Rebelle et ambitieuse : Aliénor d'Aquitaine | L'Histoire nous le dira # 231
iP_y7_JEJd4	3	905	170000	1825		2	Franc-maçonnerie et Illuminati au 18e siècle | L'Histoire nous le dira # 138
3z2fvJq9fD8	3	2384	138000	730		2	L’histoire secrète du tatouage… | L'Histoire nous le dira # 102
X2Vt2JwIaig	3	997	136000	730		2	Pourquoi les Hommes ont-ils abandonné les robes ? | L'Histoire nous le dira # 236
dZpH7GnYAaI	3	504	134000	1460		2	Le secret empoisonné des Nazis : l’arme verte | L'Histoire nous le dira # 220
oabqZn-h77M	3	1138	108000	1825		2	La malédiction des tombeaux de momies | L'Histoire nous le dira #127
7-1-ft9nrfU	3	1178	83000	365		2	L’ÉVOLUTION : Une théorie qui cache un lourd secret… 🤯 | HNLD # 289 avec @Toujours Vivants
k6Ee5NK3spo	3	1294	74000	1460		2	La campagne italienne de 1943 à 1945 | L'Histoire nous le dira # 213
-uMuUsDB5uc	3	470	73000	2555		2	Secrets d'Histoire de Montréal | L'Histoire nous le dira # 57
nMJ8bj-qvBc	3	1438	68000	2190		2	E.T., Star Wars, Blade Runner ou Alien ? | L'Histoire nous le dira #105
KVfhCFlo2CA	3	1238	61000	365		2	Un banquet pour des fantômes : Louis II et ses hallucinations | L'Histoire nous le dira # 284
GXHJQOwxxGQ	3	1398	61000	365		2	Secrets d’allaitement : quand la science et les mythes se rencontrent |L'Histoire nous le dira # 271
g0ef0F2K02s	3	1188	51000	1460		2	De roturier à empereur: la légende du roi Bayinnaung ! | L'Histoire nous le dira # 185
FQeTyNqjo0U	3	949	47000	1460		2	Le mystérieux Château dans le ciel | L'Histoire nous le dira # 216 avec @Dead Will
WOd6ZRR2Y6A	3	960	43000	730		2	Exorcismes : ce que l’Église ne vous dit pas ! | L'Histoire nous le dira # 247
BgBUZCh2IIY	3	1000	43000	1460		2	Le petit monde de Kiki la sorcière | L'Histoire nous le dira # 214
pp6gdkd1Oa4	3	543	38000	2555		2	Harry Potter et les monstres médiévaux | HNLD et Actuel Moyen Âge #2
YEDqvrCCjEA	3	369	38000	2555		2	Étranges étrangers au Moyen Âge | HNLD et Actuel Moyen Âge #3
pRDEVjcbZSY	3	600	3700000	4015		27	7 cultes et sectes très étranges
GOy2ziS6aI0	3	912	2600000	3285		27	7 lieux abandonnés sur terre - Partie 2
LM1YXS9upg0	3	632	2500000	3285		27	7 métiers DISPARUS (et heureusement !)
3_LFYsoi0kQ	3	980	2500000	3285		27	7 disparitions inexpliquées
LfQMav9B-6g	3	959	1900000	2555		27	7 MYSTÈRES JAMAIS ÉLUCIDÉS ft DIDI CHANDOUIDOUI
rRmT39ZMpiQ	3	305	1800000	4015		27	7 Lieux Abandonnés sur Terre - Partie 1
BXSVBur8og8	3	2147	1800000	1825		27	77 faits surprenants sur les extraterrestres !
TaLS-La53X4	3	273	1700000	4015		27	7 façons d'offenser quelqu'un à l'étranger
THFNH-LjHPI	3	725	1500000	3285		27	7 légendes africaines qui font froid dans le dos
9Br92KXIdR8	3	2119	1400000	1095		27	77 SECRETS sur les PIRATES ! - Doc Seven
7gv4sQiPCBE	3	685	1400000	4015		27	7 métiers quasiment disparus
sk4Bd3VdcIA	3	2092	1200000	1095		27	77 SECRETS sur les Régions Polaires - Doc Seven
fcv7ljZ8e1w	3	312	1200000	4015		27	7 musées très étranges
5KCRHpUjlI4	3	825	1200000	3285		27	7 idées de business très étranges
jcgrnUmi6FI	3	2084	1100000	730		27	77 Faits SURPRENANTS et SECRETS sur la ROYAUTÉ !
bTPBzUITL8o	3	249	1100000	4015		27	7 Créatures Mythologiques Grecques
8T0iP10_fvg	3	5988	1100000	730		27	197 LIEUX HANTÉS DANS LE MONDE !
kbL2Yu5P-HA	3	1127	1000000	2920		27	LES SECRETS DES RÉGIONS RUSSES - DOC SEVEN - Partie 1
XsbJUtNouIc	3	771	1000000	1825		27	7 disparitions inexplicables de personnes célèbres
EzQkLJZIpzE	3	2126	1000000	1095		27	77 Faits INSOLITES et SECRETS sur DISNEY
6LkbNQWE8ag	3	4781	947000	730		27	197 GOOGLE MAPS ÉTRANGES ET INCROYABLES !
ffO4nvFYkrc	3	792	910000	1825		27	7 MYSTÈRES DU MOYEN-ÂGE ! - DOC SEVEN
llRIiw5fezs	3	2981	858000	730		27	107 lieux MOCHES et très BIZARRES en France !
7PgnWNRrcZI	3	2147	855000	365		27	77 SECRETS SUR LES POISONS LES PLUS TOXIQUES
eaI6a90MlSs	3	1894	813000	730		27	77 SECRETS INCROYABLES sur les PRESIDENTS AMÉRICAINS !
p8LV5ivm5Xc	3	2489	790000	730		27	77 VRAIS GUERRIERS LÉGENDAIRES !!
GwPD52x-d_8	3	1881	788000	730		27	77 Légendes et Mystères des Mers et des Océans
9GqZR91XVoI	3	741	759000	2190		27	7 bêtes et créatures mythiques et effrayantes en France
VmJmHQrXh3s	3	1909	706000	730		27	77 SECRETS sur les MONDES CACHÉS et SOUTERRAINS!
Q0kM5PTv74o	3	1144	684000	1825		27	7 Mystères Terrifiants de Châteaux du Moyen-Âge
2JcYVK-m6x4	3	1272	651000	2555		27	LES SECRETS DES RÉGIONS RUSSES - DOC SEVEN - Partie 2
b7u1wdMxl3I	3	1006	639000	1460		27	7 Sociétés SUPER SECRÈTES...!
XMsRWrdxKaU	3	1770	613000	730		27	77 SECRETS sur les plus GROSSES marques du MONDE !
iMiBkaiWxdg	3	2367	1000000	3285		137	Le Mystère de Jésus Christ - Du Mythe à la Réalité
3pzX4Eyxr_w	3	1221	887000	3285		137	Mythologie des Berbères : Les traditions de l'Afrique du Nord
7ik3ES_GUiw	3	1600	836000	2920		137	Le Mystère des Sumériens - Les Civilisations Antiques
gY1rbiVewDE	3	2041	495000	2190		137	Le livre d'Hénoch : L’énigme ésotérique des textes sacrés
IM7tJvZIrLE	3	825	391000	3285		137	La légende de Ragnar Lodbrok - Histoire des Vikings
4-sHngl_pX4	3	1403	294000	3285		137	Mythologie Hindoue : Du Védisme à l'Hindouisme
18tZdW5_--0	3	2867	269000	2190		137	L'Histoire des Phéniciens - Les Civilisations Antiques
Z8HfrAzb8NA	3	1297	244000	2920		137	Protohistoire, les villes avant Sumer - Les Civilisations perdues
mJQYFGs-ssc	3	3174	224000	2190		137	L'Histoire des Celtes - Les Civilisations Antiques
GS5DpHjWGZs	3	2750	222000	2190		137	Le Royaume des Hébreux - Les Civilisations Antiques
-X3djG-cQGc	3	1801	192000	2920		137	Le Serpentaire : L’énigme du 13ème signe du Zodiaque - Symbolisme et Ésotérisme
bg7CZKt4cdo	3	1971	176000	2920		137	Dieu ou Démiurge : Le mystère des Elohim ? - Symbolisme et Ésotérisme
8qptZgoxJN8	3	1210	163000	3285		137	Mythologie des Sumériens : Les traditions à l'origine de la Bible
ouOGYByWOUI	3	1367	161000	3650		137	Mythologie Celtique : Cosmogonie et Panthéon - Ancienne vidéo/2016
nrhjGnSzPrY	3	4688	159000	2555		137	Prieuré de Sion : L’énigme de Pierre Plantard - Les Sociétés Secrètes
PtCzrT_wVHw	3	2834	158000	3650		137	Les Mystères de l'ordre du Temple - Histoire du Moyen âge
PfV_nK76cZA	3	1802	148000	3285		137	Animisme : culte des esprits et des ancêtres - Histoire des religions
6EIZYWwSZAs	3	1433	144000	2920		137	Göbekli Tepe, un temple 10 000 ans av. J.-C. - Les Civilisations perdues
fEj8cxtFjBU	3	1788	143000	3285		137	La Wicca : le réveil des sorcières - Histoire des religions
Ds4Xk9slTMQ	3	590	143000	2920		137	Thésée : la légende du Minotaure - Mythologie Grecque
PHx0q_NR45g	3	749	139000	3650		137	Héraclès : les Douze Travaux du fils de Zeus - Mythologie grecque
eo5IysONVhI	3	1282	133000	2920		137	Le Mystère des Peuples de la Mer - Les Civilisations Antiques
h7g2706m0aU	3	1362	132000	2920		137	La civilisation mycénienne, les ancêtres des grecs - Les Civilisations Antiques
g9JqIxQOBTk	3	7149	130000	2555		137	Rennes le château : l'énigme de Bérenger Saunière - ITW / Jean Patrick Pourtal
C9OC4ZhZfQ8	3	3005	127000	2190		137	Vaudou Haïtien : une spiritualité africaine - Histoire des religions
YB8uFU46mT0	3	1842	124000	3285		137	Les Druides : la tradition des Celtes - Histoire des religions
8RvxgE1ZMos	3	1191	124000	3650		137	Mythologie Nordique : Cosmogonie et Panthéon - Ancienne vidéo/2016
RqTmmtpYY00	3	609	121000	2920		137	Osiris : dieu de la mort et de la résurrection - Mythologie Égyptienne
Pk4MCPmNGWs	3	2692	118000	2190		137	Le Mystère des Étrusques - Les Civilisations Antiques
nD6KugL4tkM	3	1571	116000	2920		137	Le Mystère d'Ougarit, l'origine des cananéens - Les Civilisations Antiques
s-C4cMiOguo	3	2379	110000	2920		137	Atlantide : L’énigme de Tartessos - Du Mythe à la Réalité
kZZ7YOh3JYk	3	1619	110000	2920		137	Histoire de l'Égypte ancienne - Les Civilisations anciennes
ujZW_9sbkRw	3	581	109000	2920		137	La boite de Pandore : la malédiction de l'humanité - Mythologie Grecque
DoOW6AvAfyM	3	2840	103000	1460		137	L'Histoire des Assyriens - Les Civilisations Antiques
hpYwX7ErinQ	3	1044	102000	2555		137	Gilgamesh : la quête de l'immortalité - Mythologie Sumérienne
vRJ-D1rqkwc	3	2156	101000	2190		137	Le péché originel et l'énigme du Serpent - Cycle de la Gnose épisode 1/3
Wkjugz-LT-0	3	511	101000	2555		137	La sorcière Teryel : la femme insoumise - Mythologie des Berbères
D5i3iTj_NCI	3	774	100000	3285		137	Clovis, roi des Francs et naissance du royaume - Histoire de France épisode 1
m4qQJyEF6CY	3	1323	99000	2920		137	L'empire et la civilisation des Hittites - Les Civilisations Antiques
jUvi25_Oz74	3	2891	97000	2555		137	La Mythologie Grecque : Cosmogonie et Panthéon
hnj0yfUJhrY	3	2677	95000	2555		137	Le Mystère des Hyperboréens - Du Mythe à la Réalité
PrGrRt6u_7g	3	2055	95000	1460		137	La Théorie des anciens astronautes - Histoire et Mythologie
BhGwGv8X5-0	3	1186	95000	2920		137	Le Mystère des Hashashin : La secte des assassins
-kGu4lH09Ug	3	1283	89000	3650		137	Mythologie Égyptienne : Panthéon et Cosmogonie
gCz8FNNsRaQ	3	1349	87000	2190		137	Lycanthropie : le mythe du loup-garou - Légende et folklore
ga6MPWH_7QA	3	556	85000	2920		137	Enki : le dieu protecteur de l’humanité - Mythologie Sumérienne
HKMJyoZcnp4	3	683	84000	2920		137	Orphée : le voyage aux enfers - Mythologie Grecque
CXWDG4kTfCY	3	1893	84000	3650		137	Vampires : les créatures de la nuit - Folklore et Superstition
vnoswlJuoLA	3	2719	83000	2190		137	L'empire de Carthage - Les Civilisations Antiques
3JgkEzuelAk	3	1289	80000	2920		137	Iram la cité aux piliers : l'Atlantide des sables - Les Civilisations oubliées
Se2sgiouYgE	3	1243	79000	2555		137	La première croisade : De l'appel d'Urbain 2 à la bataille de Dorylée - Histoire des Croisades 1/12
ASk1fu79H0I	3	2075	78000	730		137	Yézidisme : les adorateurs du démon ? - Histoire des religions
_aq-8xi1l24	3	2167	77000	3285		137	Le Mystère des Cathédrales - Histoire du Moyen âge
SXLk3vhC0s4	3	531	77000	2555		137	Shiva : dieu de la Destruction et de la Création - Mythologie Hindoue
meC754zd5wI	3	767	75000	1825		137	Le culte des Orishas - Mythologie des Yorubas
UIQAY22lpwk	3	2175	74000	1825		137	L'ère du Verseau et la précession des équinoxes - Histoire et Mythologie
aM2dvg8gHMw	3	745	73000	1460		137	Baal : le dieu qui devint Belzébuth - Mythologie cananéenne
nMkJ-ONXdTg	3	1221	71000	3285		137	Mythologie des Slaves : mythes et légendes d’Europe de l’Est
0WsoK2_u-f0	3	3746	71000	2555		137	Le Martinisme - Histoire de l'ésotérisme
jdvCHyy86os	3	806	66000	2555		137	Thor : le dieu du tonnerre - Mythologie Nordique
mdQFML2IKs4	3	1286	65000	1095		137	Archange Mickael : Celui qui est comme Dieu ? - Histoire des Anges
L9DEvLh2gps	3	879	64000	3285		137	Charlemagne, la naissance de l'empire carolingien - Histoire de France épisode 2
EEk8rIDqCCo	3	1931	64000	1825		137	Histoire de la Magie : la Théurgie ou la Haute Magie
KhPA42wxujI	3	1528	62000	2555		137	Illuminati : la vraie Histoire des Illuminés de Bavière - Les Sociétés Secrètes
Xpxe56MJEew	3	2832	60000	1825		137	Vlad l'Empaleur : la vraie histoire de Dracula - Du Mythe à la Réalité
qg5F2_jxbAg	3	1710	59000	2920		137	Le Mystère de la civilisation Minoenne - Les Civilisations Antiques
bBHVSDbHmoM	3	962	59000	3285		137	Philippe le Bel, prélude aux Rois Maudits - Histoire de France épisode 5
uXBOrd99qmc	3	904	58000	3285		137	Des Carolingiens aux Capétiens - Histoire de France épisode 3
n5aZn0MexEs	3	483	58000	2920		137	Les Amazones : les femmes guerrières - Mythologie Grecque
ZO690Xm9QHY	3	5251	58000	730		137	Préhistoire de l’affaire de Rennes le Château : Magie, Sorcellerie, et Alchimistes de l'Aude
IYz_ufWg_9A	3	531	58000	3650		137	Persée : le fils de Zeus contre Méduse - Mythologie Grecque
vD78nBjyAi8	3	1564	57000	2920		137	Le Mystère des Mégalithes de Malte - Les Civilisations perdues
h-PqDRSz0Zw	3	2680	57000	1825		137	L'Histoire des Phocéens et de Marseille ( Massalia ) - Les Civilisations Antiques
bdsuDMhYjm0	3	600	57000	2920		137	La fiancée d'Anzar : le rituel de la pluie - Mythologie des Berbères
FeuXNLJ37M8	3	630	57000	2920		137	Asclépios : le dieu médecin et le symbole du serpentaire - Mythologie Grecque
zPirdZVUbjM	3	1581	53000	2555		137	Pyrène : La cité perdue des Pyrénées - Les Civilisations oubliées
18sBIV1766I	3	726	53000	1825		137	Thot : dieu des sciences et de la magie - Mythologie Égyptienne
bVpi7cvwjFs	3	639	52000	2920		137	Baba Yaga : sorcière ou déesse d'Europe de l'Est - Mythologie des Slaves
TyGF0wFS82U	3	2981	51000	1095		137	Les Mystères du Saint-Graal - Du Mythe à la Réalité
B3_GHPL-EzM	3	1224	51000	2190		137	Râmâyana : la légende de Rama, avatar de Vishnou - Mythologie hindoue
fy1idDc5-rw	3	2416	50000	1825		137	Mythologie des Aztèques : la légende des cinq soleils
OzVuwG3_sFc	3	985	49000	2555		137	Le déluge qui a inspiré l'arche de Noé - Mythologie Sumérienne
Qvai2MlIa9o	3	1025	48000	3285		137	Jeanne d'Arc entre Mythe et Réalité - Histoire de France épisode 6
6D1rVd8v2_c	3	1004	47000	2190		137	Ishtar : la descente aux enfers de la déesse - Mythologie Mésopotamienne
_Srq4FWdgdc	3	1205	46000	2555		137	Nûr ad-Dîn et l'avènement de Saladin - Histoire des Croisades 5/12
OTbrsg-Aaxo	3	1470	46000	2190		137	Les Temples de Baalbek - Les Civilisations Antiques
FJKHQtegw5M	3	1273	46000	2190		137	La Culture Nuragique en Sardaigne - Les Civilisations perdues
tARhihJOOJw	3	1351	45000	2190		137	Derinkuyu : La cité souterraine de Cappadoce - Les Civilisations oubliées
SWdbSRQ6Gng	3	1217	45000	2555		137	Baudouin, le roi lépreux et la bataille de Montgisard - Histoire des Croisades 6/12
Pk2330qRhq0	3	1626	45000	2555		137	Le culte à Mystères de Dionysos : La quête de l'extase mystique
xpd9ELB7r3k	3	1834	44000	2555		137	Le Culte à Mystères d'Éleusis - Les Traditions ésotériques
MI8TEawGGrc	3	514	1700000	2920		138	La Création du Monde et les débuts des Dieux Grecs (Mythologie Grecque)
E2CwU6viLek	3	214	926000	2920		138	Fenrir, Le Fléau des Dieux (Mythologie Nordique)
soCEvKwSbQs	3	472	626000	1460		138	Mami Wata, La sirène (Mythologie Igbo)
ysUHNBSb8iI	3	254	600000	2920		138	La Légende du Wendigo (Mythologie Amérindienne)
avFJaNmsL00	3	402	585000	2555		138	Anubis, Dieu des morts et de l'embaumement (Mythologie Égyptienne)
3VVulATxI7w	3	1042	546000	2190		138	Les 12 Travaux d'Héraclès (Mythologie Grecque)
fEpphWJ26Bk	3	433	529000	2555		138	Le Mythe D'Eros et Psyché (Mythologie Grecque)
2YlUHX4MkCw	3	520	468000	2555		138	Athéna, Déesse de la guerre et de la Sagesse (Mythologie Grecque)
Z688lRoDMhU	3	282	465000	2920		138	Romulus et remus, Les Fondateurs de Rome (Mythologie Romaine)
ilkuBpW5fmo	3	1129	462000	730		138	Les 7 Princes de l'Enfer : Démons à l'origine des 7 Péchés Capitaux (Mythologie Biblique)
U9sHLkTmitY	3	426	447000	2555		138	Sun Wukong, Le Roi des Singes (Mythologie Chinoise)
7_x269deb4k	3	443	447000	2920		138	Kitsune, Le renard dans le folklore du Japon (Mythologie Japonaise)
5fdonTLTz8k	3	267	443000	2555		138	Phoenix, l'oiseau Immortel (Mythologie Grecque)
4o1Qk8ZKfg4	3	385	436000	2190		138	Zeus, Le roi des dieux (Mythologie Grecque)
hGwmY6gLs4w	3	363	414000	2190		138	Hadès, le dieu du monde souterrain (Mythologie Grecque)
YHimhTz9Ejw	3	391	413000	2555		138	Baba Yaga, la Sorcière cannibale (Mythologie Slave)
zYZLNGftwSo	3	248	390000	2555		138	Échidna, la mère de tout les Monstres (Mythologie Grecque)
SHmilskask4	3	196	390000	2920		138	Le Mythe d'Arachné (Mythologie Grecque)
fT2GNLpczqs	3	388	386000	2190		138	Poséidon, Le dieu de la mer (Mythologie Grecque)
zjaz8ZZPEaU	3	257	382000	2555		138	Kraken, Le Monstre des Abysses (Mythologie Scandinave)
b_yoDUvX7DI	3	284	333000	2555		138	Typhon, le père de tout les Monstres (Mythologie Grecque)
7WM3FhpmwsU	3	604	327000	2555		138	Les origines et l'histoire des Vampires
H8qwyPsSEBQ	3	309	323000	2555		138	Baron Samedi, Le maître des morts (Folklore Haïtien)
2mkjFL2cYpk	3	345	306000	2920		138	Yggdrasil, L' Arbre des Mondes (Mythologie Nordique)
G9-KZFpJYus	3	220	299000	2555		138	Jörmungandr, Le Serpent de Midgard (Mythologie Nordique)
43btnfW_BIY	3	247	289000	2555		138	Hel, La Déesse des Morts (Mythologie Nordique)
zaqPGJwguSQ	3	239	263000	2555		138	Sobek, Dieu du Nil (Mythologie Égyptienne)
pu7aBs7-5Eo	3	264	260000	2555		138	Arès, Le Dieu de la Guerre (Mythologie Grecque)
AAKbJS-4Qm0	3	228	259000	2920		138	Apophis, Le Serpent du Chaos (Mythologie Égyptienne)
XzDbu3MWkSg	3	339	249000	2555		138	Artemis, Déesse de la Chasse (Mythologie Grecque)
W9OxHEB63Sw	3	411	240000	2555		138	Eshu, le Dieu rusé des Yorubas (Mythologie Yoruba)
bSaQHVWdWRs	3	345	233000	2555		138	Dullahan, le cavalier sans tête (Mythologie Celtique)
5Cr4Ghsq9zM	3	460	232000	2920		138	Izanagi, Izanami et la creation des dieux Shinto (Mythologie Japonaise)
zGwDfCYDCCU	3	501	226000	2190		138	Héraclès, le Héros et Demi-dieu (Mythologie Grecque)
DIEosnzr5Dk	3	384	222000	2555		138	Ganesh, Dieu de la sagesse et du succès (Mythologie Hindoue)
lV_Ci4RqWTo	3	257	221000	2555		138	Banshee, La Messagère de l'Autre Monde (Mythologie Celtique)
wNq73deUO8w	3	450	208000	2555		138	Les chiens noirs (Folklore Britannique)
-39-XG4TfT4	3	184	203000	2920		138	Sköll et Hati, Les enfants de Fenrir (Mythologie Nordique)
MW1MQY8K4qw	3	736	188000	2920		138	10 Créatures Mythiques du Folklore Européen (Mythologie)
cAv8iXRTt8w	3	349	185000	2555		138	Profil Historique: Minamoto No Yoshitsune, Le Samouraï de légende (Histoire)
Hl7WFkHyjHA	3	209	184000	2920		138	Les Goules (Mythologie Arabe/Perse)
1jisg0g-M78	3	255	184000	2920		138	Sleipnir, Le Cheval d'Odin (Mythologie Nordique)
0SVPx1Vd4pE	3	277	175000	2920		138	La Mort Tragique de Baldr (Mythologie Nordique)
yqMZHYvf9is	3	207	174000	2920		138	Oni, Le Demon Japonais (Mythologie Japonaise)
1rf2N1I_aMw	3	288	170000	2920		138	L'origine des Jack-O'-Lanterns (Folklore Irlandais)
n1Yhc36GOdY	3	187	166000	2920		138	Les Valkyries (Mythologie Nordique)
24JllVLUhu0	3	365	164000	2190		138	Héra, la déesse du mariage (Mythologie Grecque)
PbhOk5XaRcI	3	202	163000	2555		138	Ymir, le premier géant (Mythologie Nordique)
QSvmQhJj1bc	3	567	159000	1095		138	Les origines mystérieuses et les légendes derrière Lilith, la première femme d'Adam
HtuqOViCYIQ	3	254	155000	2920		138	Bastet, Déesse des Chats (Mythologie Égyptienne)
YdKpA3aFQjE	3	246	154000	2555		138	Les Griffons (Mythologie Grecque)
QCaG8lO0-P4	3	385	152000	2190		138	Loki, le Dieu espiègle (Mythologie Nordique)
6fPOfPR1pL8	3	402	151000	1825		138	Héphaïstos, Dieu du feu et de la forge (Mythologie Grecque)
Rjnx0iKeAtM	3	192	149000	2920		138	Draugrs, Les Revenants Viking (Mythologie Nordique)
C7UA3USYXSg	3	301	149000	2555		138	Kappa, Le Diablotin Aquatique (Mythologie Japonaise)
EXQ8IWr8FF4	3	301	144000	2555		138	Leprechaun, Le Farfadet Irlandais (Folklore Irlandais)
k1si35N2DiE	3	260	138000	2555		138	Týr, Dieu Nordique de la guerre (Mythologie Nordique)
gd-e0uFQpcY	3	304	132000	2190		138	Grand-mère Kalle, La Sorcière (Folklore Réunionnais)
DyBgVI8mC20	3	291	129000	2555		138	Kelpie, L'esprit aquatique (Mythologie Écossaise)
DSelb6h8KpI	3	236	125000	2555		138	Nian et l'origine du Nouvel An Chinois (Mythologie Chinoise)
m4F_nRqBCCU	3	386	124000	2555		138	Tlaloc, Dieu de la pluie (Mythologie Aztèque)
Dw_vuO7LPa4	3	273	124000	2555		138	Umibōzu, Le Bonze Marin (Mythologie Japonaise)
hMv-1H9V9dg	3	566	121000	1095		138	L'histoire de Shiva, Dieu de la destruction (Mythologie Hindoue)
YSoZmzI46bQ	3	295	119000	2920		138	Le Mythe de Dédale et Icare (Mythologie Grecque)
ed7sWLRGo7I	3	352	117000	1825		138	Aphrodite, Déesse de l'amour (Mythologie Grecque)
e5XZSVUKc9Q	3	416	116000	1825		138	Hermès, le messager des dieux (Mythologie Grecque)
vrRjEgntvmw	3	433	114000	2190		138	Anansi, Le Farceur (Mythologie Ashanti)
Ol81nH5NmhY	3	504	113000	1095		138	La création du monde et les débuts des Dieux Égyptiens (Mythologie Égyptienne)
-FkSjx8Wrn4	3	195	109000	2920		138	Ammout, La dévoreuse des morts (Mythologie égyptienne)
8SMqn89ZSg0	3	351	107000	2555		138	Sedna, La Déesse de la Mer (Mythologie Inuit)
oPAKu8bNmLs	3	525	106000	730		138	Leviathan, la créature primordial des abysses expliqué (Mythologie Biblique)
p9Yv3c2tYlg	3	206	105000	2920		138	La Manticore (Mythologie Perse)
hhP1t_5nLqU	3	271	103000	1825		138	Les Harpies (Mythologie Grecque)
9ZMmiegbzvY	3	247	100000	2555		138	Tengus, Démons Aviaires du Japon (Mythologie Japonaise)
IgrXJZfV_8g	3	258	97000	2920		138	Qilin, La Licorne Chinoise (Mythologie Chinoise)
FEz2A4IESHA	3	251	95000	1825		138	Hestia, Déesse du feu sacré et du foyer (Mythologie Grecque)
dYSj9GZlwVw	3	381	94000	1825		138	Apollon, Dieu du Soleil et de la Lumière (Mythologie Grecque)
IzWLS6keJ2o	3	550	92000	730		138	Béhémoth, la créature primordiale de la terre expliqué (Mythologie Biblique)
239dIT1eSmQ	3	251	90000	2555		138	Oiseau-Tonnerre, L'esprit du ciel (Mythologie Amérindienne)
rLifPpZhpA4	3	299	83000	1460		138	Liéchi, l'esprit de la forêt (Mythologie Slave)
PAEeuNkCsxM	3	1058	81000	60		138	Les 10 PIRES Punitions Divines de la Mythologie Grecque
4HWaEeblnqg	3	416	81000	1825		138	Dionysos, Dieu de la vigne et du vin (Mythologie Grecque)
osUzXFWmLCQ	3	181	79000	2920		138	Gurzil, Le Dieu de La Guerre (Mythologie berbère)
-32OJQwe-eM	3	318	78000	1825		138	Déméter, déesse de l'agriculture et des moissons (Myhologie Grecque)
RgzwIjWTc9M	3	990	77000	730		138	15 Monstres terrifiants de la Mythologie Africaine (Mythologie)
HrAMBdCIVJ4	3	359	77000	1460		138	Toutatis, Dieu de la tribu (Mythologie Celtique)
724fvUGFPwI	3	226	73000	2555		138	Baku, le mangeur de rêves (Mythologie Japonaise)
upl8NqVwnJ0	3	545	70000	730		138	Les Quatre Cavaliers de l'Apocalypse: Métaphore Religieuse ou Prophétie Apocalyptique?
nFcJOreqES4	3	233	70000	2555		138	Anzar, Le Dieu de la pluie (Mythologie Berbère)
jEfe5bxxUcM	3	219	69000	2920		138	L'Oiseau Rokh (Mythologie Arabe)
zE0j4vLkz_0	3	674	63000	1095		138	Le mythe des sirènes : Histoire, Origines et Significations (Mythologie)
wfu68hTGt0U	3	616	61000	1095		138	Est-ce que la gorgone Méduse était vraiment un MONSTRE ?
NFuCraCIq0E	3	184	57000	2555		138	Flore, Déesse du Printemps (Mythologie Romaine)
gxjs3EIHA5c	3	402	55000	1825		138	Yuki-onna, la femme des neige (Mythologie Japonaise)
_PD0k5FseMg	3	266	55000	2190		138	Kokyangwuti, La Grand-Mère Araignée (Mythologie Navajo)
BA73bNnw0UQ	3	249	54000	2555		138	Inari Ōkami, Déesse de l'agriculture et de la fertilité (Mythologie Japonaise)
5_hMFJfdhK0	3	203	54000	2555		138	Sirrush, le dragon Mésopotamien (Mythologie Mésopotamienne)
EFw2h3TagUs	3	506	53000	730		138	Baphomet: Figure diabolique, symbole ésotérique ou divinité méconnue? (Démonologie)
VSiNFzz93YI	3	216	52000	2920		138	Amon, Le Dieu Bélier (Mythologie Berbère)
mXUl0BQEU8U	3	194	51000	2555		138	Huma, l'oiseau du Paradis (Mythologie Perse)
VEkQIUQ32_g	3	434	50000	1095		138	Hécate, Déesse de la sorcellerie et de la magie (Mythologie Grecque)
Q7I2HvyKh8o	3	1613	50000	730		138	Qui sont les 10 Plus Grands Héros de la Mythologie Grecque ?
Oh4swp0tRIc	3	901	48000	730		138	SUN WUKONG : Les 7 Secrets de son Immortalité (Mythologie Chinoise)
o67x5b6ISBw	3	1418	47000	365		138	Dieux Grecs vs. Dieux Romains : Quelles Sont les Vraies Différences ?
mp8rBpnbhx0	3	357	47000	1095		138	Papa Legba: Guide des chemins croisés dans le vaudou Haïtien (Mythologie Haïtienne)
kCTE7vW9gGY	3	833	47000	730		138	Maui : Le Demi-Dieu qui a façonné le Monde ! (Mythologie Polynésienne)
Npvjzq-mEU4	3	239	45000	2190		138	Iktomi, l'esprit farceur (Mythologie Lakota)
9s2JM3oE0YA	3	261	44000	1460		138	Adlets, les hybrides sanguinaire (Mythologie Inuit)
_rEk_GWwwjI	3	190	43000	2555		138	Fenghuang, Le Phoenix Chinois (Mythologie Chinoise)
5LHE2eQMQNw	3	1423	38000	365		138	Les ORIGINES des plus grands MONSTRES modernes
ifkbcMOCRWk	3	446	36000	1095		138	Thanatos, le dieu grec de la mort (Mythologie Grecque)
c_bsTj0B2vY	3	404	36000	1095		138	Pégase, l'histoire du cheval ailé de la mythologie Grecque (Mythologie Grecque)
oLU24t2jzSk	3	353	35000	1095		138	Yemoja, Déesse mère et reine des océans (Mythologie Yoruba)
ZgzJHIpoq2U	3	380	32000	1095		138	Les origines de la chimère dans l'histoire et la mythologie (Mythologie Grecque)
LfRYkskELU4	3	348	32000	2190		138	Zaojun, Dieu du fourneau (Mythologie Chinoise)
EZhUQFLSId0	3	593	32000	90		138	Connaissez-vous le Lamassu ? (Mythologie Mésopotamienne)
wU1COfAsqrY	3	354	31000	1095		138	Les Origines des Centaures, les hommes-chevaux [Mythologie Grecque]
P9S_EKnvoLU	3	514	31000	60		138	Connaissez-Vous l’Ankou? (Mythologie Bretonne)
O-zVECrZnlA	3	700	29000	30		138	Pourquoi le vampire chinois saute-t-il ? L’histoire des jiangshi
wQO1o-OH8w8	3	468	28000	1095		138	Nymphes, divinités de la nature (Mythologie Grecque)
vaISZIpRsIw	3	1105	28000	730		138	Vous connaissez la légende de la Dame Blanche?
tt-gTKqB73M	3	561	28000	365		138	La Bête de l'Apocalypse expliquée (Mythologie Biblique)
i0YV15zVEic	3	672	28000	60		138	La Chasse Sauvage : L’Armée Fantôme Qui Terrorisait Toute l'Europe
2osGqdQnD4Y	3	482	28000	730		138	Ziz, la créature primordiale du ciel et roi des oiseaux EXPLIQUÉ (Mythologie Biblique)
qLZgW3I_LFw	3	1370	27000	28		138	Pourquoi TOUTES les mythologies ont un serpent?
nfexC3tC9hE	3	361	27000	1095		138	Némésis, Déesse de la vengeance et du châtiment céleste (Mythologie Grecque)
i5KEsWebh9A	3	426	27000	1095		138	Les 7 pouvoirs de l'Afrique (Mythologie Yoruba)
ZN3hBqVm8TM	3	319	27000	1095		138	Les origines sombres de Nyx, la Déesse Primordiale de la Nuit (Mythologie Grecque)
WIyJQPtDNl4	3	448	27000	1095		138	Quetzalcoatl, le Dieu Serpent à plumes (Mythologie Aztèque)
WN5o1i5J4aQ	3	415	26000	1095		138	L'histoire d'Indra, le roi des dieux et souverain du ciel dans l'hindouisme (Mythologie Hindoue)
9S811aGvHdI	3	1321	26000	365		138	Les 10 Yōkai Incontournables de la Mythologie Japonaise
5aKDDV316XQ	3	220	26000	1460		138	Hippogriffe, la monture hybride (Mythologie Grecque)
x-2eJ6B0bvM	3	483	25000	1095		138	Tiamat, Déesse mère des eaux primordiales (Mythologie Mésopotamienne)
e_vD4Kbf2NQ	3	308	25000	730		138	Jack Frost, l'incarnation de l'hiver et du froid (Folklore Européen)
_4pp4BLZFSA	3	327	25000	1095		138	Songomby, la créature hybride des légendes de Madagascar (Mythologie Malgache)
TMdftSpoQ0w	3	745	25000	730		138	Seth : Le Dieu Égyptien du CHAOS et des TEMPÊTES
MZEi6Unaj-s	3	1074	25000	365		138	Le Paradis de Dante: Face à Dieu
UWa2JduXjZo	3	627	24000	365		138	Pourquoi Zeus trompait-il toujours Héra ?
vYUxewsVEmI	3	356	23000	1095		138	La boîte de Pandore: l'origine de tous les malheurs humains (Mythologie Grecque)
F3yvk907ILU	3	557	23000	1095		138	La légende des cinq soleils: La création du monde selon les aztèques (Mythologie Aztèque)
ZrT2Un_BS_Q	3	2446	949000	180		109	OVNIS, enquêtes inédites | Les secrets du Pentagone | Saison 1 Épisode 1 (épisode complet)
ile1YePCgX0	3	2564	924000	90		109	Ovnis, enquêtes inédites | Des scientifiques à la pointe du progrès (programme complet)
s4Q3urCkVZI	3	238	697000	365		109	Les ratels, des créatures agressives et invincibles
a_FypmvEUCc	3	2663	539000	60		109	Pirates : Au-delà des Légendes | L'histoire de Barbe Noire | Episode complet
enUwtIj6lKs	3	2564	410000	60		109	Ovnis, enquêtes inédites | Les Expérimentateurs (Partie 1) | Episode complet
xT_vw0nBspM	3	2446	397000	120		109	Ovnis enquetes inédites | Ovnis géants au Texas | Episode complet
rvCzBBluM2c	3	237	266000	1095		109	Le gouvernement américain a censuré les témoins d'un étrange événement
cPNkEp_wxiQ	3	2655	236000	180		109	Les Animaux Disparus | Les secrets du méga requin tueur | Épisode complet
y6a3fDaM-7Q	3	2654	198000	210		109	Trésors sous les mers | Plongée en profondeur | Episode complet
IQCNKDhLJd8	3	2560	187000	30		109	Rencontres extraterrestres | Partie 2 : Le mystère des enlèvements | Episode complet
KVqPw8Sj2MQ	3	2443	145000	21		109	Ovnis : Enquêtes Inédites | Contact Nucléaire | Episode complet
2M_6kXIv9YA	3	2674	144000	90		109	Les trésors perdus d’Égypte | La mort des pyramides (Programme complet)
VcstfZpqon8	3	2834	128000	210		109	Les Secrets engloutis | Le passé secret de Londres | Episode complet
-zc-datoqEQ	3	2854	118000	60		109	Trésors sous les mers | Les Cuirassés d'Hitler | Episode complet
sGT9iOZ1kI4	3	2674	115000	60		109	Le Royaume des momies égyptiennes | Le Sarcophage Unique | Episode complet
vBB0BM2VVXk	3	2667	107000	90		109	Sorcières : au cœur du procès | Amérique : chasse et hystérie à Salem (Programme complet)
eRfdlZgKshs	3	224	104000	1095		109	Les secrets de construction du plus long tunnel ferroviaire au monde
myxoDTyF0cg	3	240	101000	1095		109	Un objet non identifié aperçu à l'aéroport O'Hare de Chicago | OVNIS, ENQUÊTES INÉDITES
2y4nubsy470	3	2671	97000	120		109	Les trésors perdus de Rome | La vie et la mort des Romains à Pompéi | Episode entier
Qjr0aeXorYQ	3	2545	94000	210		109	Les cités perdues d'Albert Lin | Les Trésors perdus des Mayas | Programme complet
Xm4Se8DRs0k	3	2376	88000	240		109	Îles Mystérieuses | Épisode 1 : Les îles Fantômes (complet)
4y8np2jVq2w	3	2721	83000	150		109	Au cœur des abysses, les secrets de la mer Méditerranée | Programme complet
XQrrTiFjHSo	3	2675	80000	120		109	Les Animaux disparus | Les secrets du T-Rex | Episode complet
q5BFyZtUaNM	3	243	72000	300		109	La pierre de Dare : une étrange objet datant de 1591
ifAZND4eX9U	3	2545	71000	180		109	Serpents tueurs | Les secrets du venin | Episode complet
7m6dPGfyR7c	3	2654	63000	150		109	Trésors sous les mers | Saison 5 Épisode 1 | Les secrets des morts de Pompéi
2FXVsC7W14w	3	2670	53000	30		109	Trésors sous les mers | Les secrets des dinosaures | Episode complet
31rqgP4AypA	3	231	50000	1095		109	Cet ancien espion a été contacté pour travailler sur les OVNIS
TEcuIZ6LSSA	3	2675	47000	30		109	Les trésors perdus de la Vallée des Rois | Alexandre le Grand | Episode complet
gpgwFTwSFZU	3	2834	42000	180		109	Trésors sous les mers | Épisode 1 Saison 5 | Programme complet
9YcorIWMnEY	3	249	42000	300		109	La pierre du vautour : un étrange monolithe turc
4FNzx5NOa-M	3	277	42000	1460		109	Le tombeau de Toutankhamon a changé l'histoire | LE TOMBEAU MAUDIT DE TOUTANKHAMON
R1pL-5QNTS8	3	2670	41000	30		109	Trésors sous les mers | La chambre d'Ambre | Episode complet
4k0sEtXh11M	3	2670	38000	30		109	Les Trésors perdus de la Vallée des Rois | Toutânkhamon : les dernières révélations |Episode complet
qVMT1QSQtiQ	3	259	33000	1095		109	Harry Reid est à l'origine des études sur les observations d'ovnis | OVNIS, ENQUÊTES INÉDITES
r9bsuTAzfJ4	3	249	32000	240		109	Scanner de la momie d'un général de l'Egypte Antique et analyse du puits d'une pyramide
cbZZLXWj94g	3	2663	30000	60		109	Le Viêtnam sauvage | Le nord mystérieux : les forêts montagneuses | Programme complet
glJ3iHM6L18	3	2675	28000	120		109	Les secrets engloutis | Les sables du temps | Episode complet
dIzKmDiVugg	3	208	28000	1460		109	Cet homme est un chasseur de vampires
kO-iNDFlUlY	3	261	27000	120		109	Le ver Bobbit, monstre invisible des abysses
GZaRsg7Bbdo	3	194	27000	365		109	Pour échapper aux prédateurs, ce poisson a une étrange cachette
J7ROgC8OEpo	3	224	26000	1095		109	Le projet Blue Book, à la recherche d'OVNI
I1oMW5Wez5k	3	2675	25000	60		109	Les secrets du tigre de Tasmanie | Les animaux disparus | Episode complet
W0CsscOLf7Y	3	2382	21000	180		109	Îles Mystérieuses | Saison 1 Épisode 4 | L'île de la déesse Artémis (complet)
Hn71q1yZ2cU	3	592	20000	270		109	Sur les traces du tombeau de la reine Méritamon, découvert puis perdu à nouveau
j78Xdy0lI-A	3	2654	19000	180		109	Les cités perdues d'Albert Lin | Épisode 1 Saison 1 | La forteresse des Templiers
QvU0GaX-VIQ	3	176	19000	1460		109	Sorcières, malédictions et magie noire, voilà ce qui se cache dans les forêts de Roumanie
mcZ4STjvi5I	3	252	18000	1095		109	Découverte de la première oasis avec des palmiers en plein désert | LES CITÉS PERDUES D'ALBERT LIN
PhpISKpO49M	3	2171	18000	365		109	Disparus : à la recherche d'une identité - Épisode 1 / L'Auto-stoppeur
eXStKFrVC7s	3	2674	17000	30		109	Les cités perdues d'Albert Lin | Machu Picchu, la cité des Incas | Episode complet
_E9wiGQEQHc	3	2561	17000	14		109	Requin Marteau | Monstre des mers | Episode entier
MQB9rkg7yNA	3	279	17000	1095		109	Néfertari, l'une des quatre grandes reines de l'histoire de l'Égypte | MYSTÈRE DES CIVILISATIONS
jeOJMnO4n_0	3	2674	16000	14		109	Les Cités Perdues d'Albert Lin | La Cité Fantôme du Pacifique | Episode complet
Ur4CbbOsYZw	3	2669	15000	10		109	Trésors sous les Mers | La Prison d'Alcatraz | Episode complet
5wWA8vT20-A	3	296	15000	730		109	La Doncella : une jeune fille inca sacrifiée | LÉGENDES MACABRES : LES SECRETS DU PASSÉ
sN6IDch6Ndc	3	239	13000	1460		109	Qu'est-il arrivé à ce cargo disparu en pleine tempête ? | AU CŒUR DU DÉSASTRE
eAmIw8XX9kY	3	243	13000	1460		109	La sépulture du premier empereur de Chine | SECRETS DU PASSÉ AVEC ALBERT LIN
pXZUXo5BM-Q	3	274	12000	1460		109	La terrible malédiction du tombeau de Toutankhamon | LE TOMBEAU MAUDIT DE TOUTANKHAMON
_BDTGG00FlM	3	2668	12000	3		109	Trésors sous les mers | Pirates des profondeurs | Episode complet
ID_sjLDt6v8	3	296	12000	730		109	Barbe Noire : La terreur des mers | PIRATES : AU-DELÀ DES LÉGENDES
wlwoNF1PAHo	3	261	11000	300		109	Mexique : le mystère du crâne de crIstal
yaOvt59w2HA	3	617	6600000	3285		139	6 SECRETS TERRIFIANTS CACHÉS SOUS L'OCÉAN
3uF8Q-_JZsk	3	512	5500000	3285		139	6 SECRETS TERRIFIANTS CACHÉS SOUS TERRE
k77O22Bi01E	3	850	5300000	1825		139	Comment tuer ces 6 MONSTRES de Films (Freddy, Jason, Chucky)
hUUBRrZ0h3M	3	688	4500000	2920		139	9 MYSTÈRES NATURELS que la SCIENCE N’EXPLIQUE PAS 👽
1nudR7BI974	3	1154	4400000	1460		139	11 TRÉSORS ANCIENS qu'on ne TROUVERA JAMAIS 👑
0SSu1pRyhgY	3	483	4300000	3650		139	14 PLANÈTES les plus ÉTRANGES de l'UNIVERS
PwAROsBwX6U	3	757	4200000	1460		139	5 ARMES les plus MAUDITES de l'Histoire
1X0gDWX_CbY	3	665	4200000	3650		139	6 SECRETS NON RÉSOLUS de HARRY POTTER
meik4LcQStI	3	791	3900000	2920		139	4 SECRETS des MATHÉMATIQUES ➗
9Y3a8n1QPGU	3	873	3900000	2190		139	9 Secrets de Jeux, des ANNÉES pour les TROUVER 🕹️
b8TuHLrLA20	3	869	3700000	2555		139	5 SECRETS terrifiants en MÉDITERRANÉE 🦈
yWnB4I2tz4s	3	961	3600000	2190		139	9 CHEATS CODES les plus LÉGENDAIRES du JEU VIDÉO
XhTNuDA7_d0	3	925	3600000	2555		139	15 SECRETS du METRO DE PARIS
pileakSsa-Q	3	803	3500000	2920		139	6 SECRETS sur l'HISTOIRE de l'ESPACE 🛸
6xM-tWo_Stg	3	653	3400000	3650		139	9 MONSTRES TERRIFIANTS du CORAN et de la BIBLE
Prdl8mEXEoE	3	994	3300000	1460		139	Le MONSTRE de chaque CONTINENT le plus TERRIFIANT
7HPp-E6MQY8	3	734	3300000	1460		139	9 POISSONS LÉGENDAIRES IMPOSSIBLES à PÊCHER 🐟
kp1civCKVes	3	1004	3100000	1095		139	Ces SECRETS qui se CACHENT sous vos villes
3G0Ed-sBPGE	3	707	3000000	2920		139	6 TRUCS ÉTRANGES en EGYPTE ANCIENNE 🔺
r2gLnXGCqws	3	717	2900000	2555		139	6 SECRETS des RIVALITÉS DE MARQUES
qYwixMGzBxQ	3	1006	2900000	2555		139	4 MYSTÈRES TERRIFIANTS du CORPS HUMAIN
clauJ6iqRoo	3	878	2900000	1825		139	L'OBJET le plus MAUDIT de la SCIENCE 👁️
VysCz-8LkLw	3	742	2900000	3650		139	12 ÉNIGMES TERRIFIANTES d'INTERNET
N-me8UCxuic	3	691	2900000	3650		139	10 OBJETS MAUDITS qui peuvent vous TUER
UIp3QNeCbXM	3	795	2800000	2920		139	6 TRUCS ÉTRANGES en ROME ANTIQUE 🏛️
TilT7QCl_GE	3	1085	2800000	2555		139	6 TRUCS ÉTRANGES en GRÈCE ANTIQUE 🏺
BSM3M2zF0yI	3	499	2800000	3650		139	8 TRUCS POKÉMON BIZARRES
9aeUiw_0LhQ	3	824	2800000	1825		139	Comment survivre à ces 4 Extraterrestres de Films (Alien, Prédator, The Thing, The Ring) 👽
vGLXXYS7Tbo	3	802	2700000	1095		139	18 TRAINS les plus LÉGENDAIRES de l'HISTOIRE 🚄
5RA4v8rhLGA	3	542	2700000	3285		139	À QUOI RESSEMBLENT les EXTRATERRESTRES ? 👽
tScouf-fdm4	3	710	2600000	2555		139	5 SECRETS sur la RADIOACTIVITÉ ☢️
eevpwIFJrtI	3	491	2500000	2920		139	10 SECRETS CACHÉS dans le DÉSERT
5tmq2wr3O1o	3	843	2400000	1825		139	6 SECRETS (sombres) des DOCU' ANIMALIERS 🦁
HfAi2cd_rvk	3	857	2300000	2555		139	6 TRUCS ÉTRANGES en CHINE ANCIENNE 🏮
GYJhosp-_Lk	3	760	2300000	3650		139	ONE PIECE : 7 MYSTÈRES NON RÉSOLUS et THÉORIES
nH4YY_nAahc	3	574	2100000	1460		139	Qui est L'ANCÊTRE des ANIMAUX DE COMPAGNIE (des monstres) 🐶🐱🐔🐎
T33TbVAt0NU	3	869	2100000	1825		139	5 RECETTES SECRÈTES de GRANDES MARQUES 🥤
M2Vd6oQCx-w	3	1060	2100000	1460		139	5 persos MYSTÉRIEUX EXPLIQUÉS du Jeu-vidéo
0JysFfPT4bU	3	717	2100000	1095		139	15 TRÉSORS ANCIENS qu'on ne TROUVERA JAMAIS 2 👑
bb7HDqqjQ6Y	3	675	2000000	2555		139	6 TRUCS ÉTRANGES en AMÉRIQUE DU SUD 🗿
_EK4HlVWviQ	3	668	2000000	2920		139	6 SECRETS des FRUITS ET LÉGUMES 🍆
u8lL9pY0chk	3	899	1900000	2190		139	Nos ancêtres étaient-ils Extraterrestres ?
ncx0ZhOXY-E	3	785	1900000	1460		139	Comment SURVIVRE à ces 5 INVASIONS ALIENS ? (Blob, Edge of Tomorrow, Starship Troopers ...)
kD_B2Pbk2cA	3	610	1900000	3285		139	7 ÉLÉMENTS CHIMIQUES les plus ÉTRANGES
bUNT2cthFyM	3	531	1800000	3650		139	6 SECRETS pour DEVENIR IMMORTEL
DMr38W9Df88	3	466	1800000	3285		139	7 CRÉATURES TERRIFIANTES de la NUIT
B0yyDEw_SlY	3	774	1700000	3285		139	6 SOCIÉTÉS SECRÈTES les plus MYSTÉRIEUSES
AFyFWYE5Z-c	3	830	1700000	1460		139	L'origine BIZARRE des NOMS DE PAYS 🗺️
uLWiK9H9A6E	3	1065	1600000	2555		139	10 SECRETS sur JOJO'S BIZARRE ADVENTURE
TYRIG994rCI	3	669	44000	1460		110	La légende de Tristan et Iseult 💔
M2cxra5bceU	3	548	32000	1460		110	Les MYSTÈRES du Cimetière du Père Lachaise 🪦
um1sSpj9pXc	3	296	27000	2190		110	La MYSTÉRIEUSE Maison Winchester 👀
_Nha5wGXB9A	3	451	17000	2190		110	Grock : L'Incroyable Histoire d'un CLOWN de Légende 🤡
w1SlXcwvdBo	3	776	12000	730		110	Le plus grand MYSTÈRE des États-Unis : La Colonie DISPARUE de Roanoke 🌳
BEGCxg1WZqY	3	493	10000	1460		110	Mythologie Française : La Fée Mélusine 🧚🏻
yQCzRfJIX9A	3	527	8600	1825		110	Nicolas Flamel : Les Mystères de la Pierre Philosophale ⚗️
vOtkSj384Vo	3	464	8600	2190		110	Ce que vous ne savez pas sur les Gaulois (Folklore, Mythologie, Inventions...) 👊🏻
Z3nxjDBy0cQ	3	416	8100	1460		110	Héloïse et Abélard : La légende des amants MAUDITS ❤️
ULk360a-pcI	3	1081	7300	730		110	Qui était Jack l'Éventreur ? : Un MONSTRE dans les rues de Londres 🩸
VlduE4jMCH8	3	777	6700	365		110	La Légende de Perceval le Gallois et le Mystère du Graal ⚔️
QtzWHQV6jGg	3	347	6300	365		110	Le Monstre du Loch Ness : Mythe ou Réalité ? 🦕
fVpGv5F0rEI	3	803	5600	1825		110	Le livre le plus MYSTÉRIEUX de l'Histoire : Le Manuscrit de Voynich 📖
vC4XuGIU5ko	3	404	5500	1825		110	Les Rois Maudits : La Saga qui a inspiré Game of Thrones 🤴🏻
rOsm7kedhR0	3	556	5500	2190		110	Le Baron de Münchhausen : Les Fabuleuses Aventures d'un MYTHOMANE 🤥
_FReCPpyCz0	3	364	5300	1825		110	Mythologie Celtique : Naissance et Jeunesse de Merlin l'Enchanteur 🧙🏻‍♂️
jCwOQ_-tb9U	3	366	5100	2190		110	5 Créatures du Folklore Français 🐉
zAidiCTVmx4	3	338	5000	2555		110	La Vampire de Barcelone : L'histoire macabre d'Enriqueta Martí 🧛🏻‍♀️
vb3yUAegqiw	3	457	4900	2190		110	Les Légendes de l'Ouest : Belle Starr 💰
YNbtFak9o6A	3	463	4600	1460		110	Mythologie Française : Le Géant Gargantua 🤤
op3jhJfg7EU	3	668	4300	730		110	Mythologie Grecque : La Guerre des Dieux contre les Titans ⚡
DNcCIYBliMM	3	449	4000	1460		110	Mes Lectures : Le Roi Singe, la bande dessinée qui explore la MYTHOLOGIE Chinoise 🐒
qzu8Sl4Q090	3	497	3700	1825		110	Les Légendes de l'Ouest : Black Bart, le Poète des Hors-la-loi 📝
OvwN-7Bvw7Y	3	424	3700	1825		110	Nosferatu le Vampire : Le tout premier film d’HORREUR de l'Histoire du Cinéma ? 🧛🏻‍♂️
WOgLRqMZXI0	3	774	3600	1825		110	La série Kaamelott VS La Légende Arthurienne ⚖️
VIndhUDGvTw	3	1084	3400	1460		110	L'affaire des DISPARUS de Yuba City : Un MYSTÈRE qui défie toute logique ! 🥶
KOdCz0_yW3s	3	1212	3200	365		110	L'Affaire Dominici : Un TRIPLE MEURTRE Mystérieux qui a CHOQUÉ la France 🩸
dToE7jnrv7M	3	731	3100	1095		110	Les Légendes de l’Ouest : La Véritable Histoire de Billy The Kid 🤠
suQ9TptCKIc	3	481	3000	1825		110	Les Légendes de l'Ouest : Le Pony Express 🐎
Zp2VPgYFhH0	3	362	2900	330		110	La Légende du Golem de Prague ✡️
AEqHQVs6lWI	3	315	2700	1095		110	La Découverte de Sigiriya, un MYSTÉRIEUX palais au milieu de la Jungle 🌳
jO-JQmtPNk0	3	457	2500	1460		110	Les Légendes de l’Ouest : « Wild Bill » Hickock, l’As de la gâchette 🎯
kCepBMRtSIE	3	431	2400	730		110	Le Droit du Cuissage, le plus grand MYTHE du Moyen Âge ? 🦵
PqjPKKUyyvg	3	467	2400	730		110	Le Baron Rouge : La Légende du plus grand AVIATEUR de l'Histoire ✈️
6FOvivspdRQ	3	454	2300	1825		110	Les Légendes de l'Ouest : Roy Bean, Juge et Barman 🍺
3yUR5pd5jVM	3	709	2200	1460		110	Les Légendes de l'Ouest : Joshua Norton, Empereur des États-Unis 🤴🏼
gR7jTdALYyA	3	884	2100	1460		110	Les Mystères de Jeanne d'Arc ⚜️
LNH9FRQo_Ug	3	560	2100	1825		110	Mythologie Nordique : Les Ruses de Loki, Dieu nordique de la Malice ❄️
e7lrwNHNCnY	3	552	2000	1095		110	Mythologie Nordique : Les aventures de THOR, le Dieu du Tonnerre ⚡️
xWHlyxiWj9s	3	962	1900	365		110	Le Mythe d'Al-Andalus : La Coexistence entre Musulmans, Juifs et Chrétiens est-elle possible ? ☪️
MHoHTqOM0wg	3	923	1900	365		110	Mythologie Égyptienne : Le Duel des Dieux (Osiris - Seth - Horus) 𓋹
BbNIN9fIBNk	3	580	1900	1460		110	Mythologie Inca : Le Riche et le Pauvre 🔅
yO359rvdhh4	3	447	1800	1460		110	Les Légendes de l'Ouest : Jesse James, ennemi public numéro 1 👊🏻
dFF_WTNixMo	3	459	24000	1825		112	La création du monde selon la cosmogonie d’HÉLIOPOLIS (Mythologie égyptienne)
eWN8quexlG8	3	656	20000	1825		112	10 divinités POPULAIRES de la mythologie égyptienne
vDCAPj1sDpM	3	806	13000	1825		112	Les 3 grands mythes de la CRÉATION DU MONDE en Égypte ancienne
rp0j0vwLa3c	3	462	11000	1825		112	Qui es-tu ? Le dieu funéraire OSIRIS | #1 (Mythologie égyptienne)
iJmKyBucH3E	3	491	9600	1460		112	Qui es-tu ? La déesse des chats BASTET | #8 (Mythologie égyptienne)
BbPJslDqXBg	3	177	8400	1460		112	AMON - Dieu de Thèbes | (en 2 minutes)
IK2lLNlYgPs	3	1012	5500	1825		112	10 divinités MÉCONNUES de la mythologie égyptienne
pfh6ne85sI8	3	181	5400	1460		112	THOT - Dieu de la sagesse | (en 2 minutes)
ZL2J9pPttPY	3	536	5100	1095		112	Le temple d'HORUS à Edfou
qYUnwz3tXRo	3	185	4400	1460		112	ISIS - Protectrice des mères et des enfants | (en 2 minutes)
XxGmCj1yXIU	3	686	4300	1460		112	Qui es-tu ? Le dieu crocodile SOBEK | #9 (Mythologie égyptienne)
JYTtggrSrh8	3	274	4100	1095		112	Le voyage du dieu soleil RÊ | Mythe du jour et de la nuit des anciens égyptiens
dcs1lp9LNio	3	183	3900	1460		112	GEB - Dieu de la terre | (en 2 minutes)
bc6kmfyokxI	3	170	3500	1460		112	PTAH - Dieu des artisans et des architectes | (en 2 minutes)
mMMkBvbmW_Y	3	181	2600	730		112	OSIRIS - Souverain du royaume des morts (en 2 minutes)
cV6W6iHjmoE	3	5540	14000000	1460		113	Hitler, les secrets de l'ascension d'un monstre
rinX0bzpLWs	3	5498	13000000	1095		113	Egypte : trésors, trafics et aventures au pays des pharaons
2PjjeNbb6sI	3	3227	10000000	2555		113	Légion étrangère française: 1 mois dans la forêt tropicale
xZUzCahl5x0	3	3168	5800000	1095		113	Les derniers secrets d'Hitler
SiOY46kq440	3	2889	5200000	2555		113	Légion étrangère française : les secrets d'une sélection - EP1
3FaIItBh45w	3	6083	5200000	2555		113	Au coeur de la Légion étrangère
lax3RrQwuL0	3	2991	4300000	2555		113	L'élite de la Légion étrangère dans jungle hostile
HukfEOF9S1o	3	3164	3400000	1095		113	Les routes secrètes des oiseaux migrateurs
py_aj27EuTY	3	3273	3100000	1095		113	Hermann Göring, le secret du maréchal d'Hitler
6HJCkbG--I4	3	3115	3100000	730		113	Civilisation de l'indus : une énigme de 5000 ans
rz-eh1Pv67I	3	2711	2900000	2555		113	Légion étrangère française : Les secrets d'une sélection - EP2
oRHqWb2Y41U	3	6014	2700000	180		113	Corée du Nord | Les secrets de la Dynastie Kim
7H4hlMAY9_A	3	3144	2500000	2190		113	Légion Étrangère: Ils ont un mois pour parcourir les 600km de la Mission profonde
xVlKp4KCiM4	3	3064	2400000	1095		113	Les mystères de la mort de Yasser Arafat | Documentaire
m4_0Htv5Q28	3	3090	2200000	2555		113	Légion étrangère : ils s’entrainent en Amazonie
-rSygIOD7IU	3	1302	2200000	1460		113	L’ouverture du tombeau du Christ
uKifDSi7WNA	3	3310	1900000	330		113	Immersion en Corée du Nord : 3 semaines dans le pays le plus secret du monde
sqDjIqlHC5I	3	3259	1900000	1095		113	Le mystère des dragons à plumes | Les Mondes Perdus
Amn20xFMpTo	3	3092	1700000	3285		113	Cachalots, les secrets du grand noir | Documentaire animalier
_3Ta2w5l344	3	3153	1300000	730		113	1940, les secrets de l'armistice - Le piège d'Hitler (Seconde Guerre mondiale)
I1PcjlpNKWg	3	2943	1300000	730		113	Afrique Australe, les secrets de la vie sauvage
3sQAddwrrBA	3	3081	1300000	730		113	La Montagne Brune, la résidence secrète d'Hitler
kIdTmnXEjw8	3	3212	1200000	730		113	1940, les secrets de l'armistice - Les enregistrements cachés
dLp5V7wksY8	3	1536	1200000	180		113	Le monde des Mohana : la culture secrète d'Asie
Z8pdqsfuZeg	3	3055	1000000	365		113	Le royaume des Nabatéens : les fouilles de la nécropole
I_p2wNK2Onc	3	5809	923000	2920		113	L'Égypte antique au-delà des pyramides - Les Momies & les Cryptes Ep1
RsaMnHegkAc	3	3242	849000	7		113	Dans le secret des bases nucléaires russes de l'Arctique
RmjHd9rVhI4	3	3033	789000	365		113	Les derniers traqueurs australiens
JjFwY3R34N4	3	3074	709000	730		113	Hammamet, les 1000 tombes de la nécropole romaine
od6Ac3Vp1Sk	3	5774	651000	2920		113	L'Égypte antique au-delà des pyramides - Les Momies & les Cryptes Ep2
nbcj08sUTyc	3	5068	633000	365		113	Paris, secrets d'espions
1T-Pp88cnzI	3	2702	627000	2555		113	Notre Dame de Paris : Une cathédrale de légendes
OeFeZvEHXPk	3	5419	589000	1095		113	Les Trésors du Château de Versailles
-plS3zN3Wfg	3	3138	587000	730		113	Inde : la malédiction d'être une femme
VoY5iwZDkC4	3	2893	562000	2920		113	L'Égypte antique au-delà des pyramides - Le Secret des Pyramides Ep1
nSMJz4Jb9VA	3	3090	558000	730		113	La France sauvage - La Corse, les trésors des fonds marins
f_Auiv35ZOM	3	3060	557000	60		113	LE PLUS GRAND TRÉSOR OUBLIÉ D'ÉGYPTE ! 𓂀 Les pharaons perdus de Tanis
LRonj3KmFqE	3	3011	533000	1825		113	Connors vs McEnroe : La rivalité légendaire du tennis
QBCnVOtDa6M	3	4583	434000	365		113	Le monde secret du Vatican
WQ-sAUzvkw8	3	3241	414000	730		113	L'affaire de Suez - Le pacte secret
nHf6nXtVSQQ	3	4939	373000	90		113	L’ascension de Jeffrey Epstein : pouvoir et réseau secret
L7BnSurevAM	3	1873	369000	365		113	Amazonie | A la recherche de Païtiti, la Cité Perdue Inca
pMMRCI_jM9U	3	3060	365000	1460		113	Les Secrets de l'extinction des insectes géants
wL_WYt3Tffs	3	3035	361000	1825		113	Louis VII et Aliénor d'Aquitaine
GI0zp5MOkY0	3	1492	361000	150		113	Le peuple Minang : la vie secrète des moissonneurs du ciel
v43bcmdyRVQ	3	1037	357000	2190		113	Le secret derrière le succès des buralistes Chinois en France
jnWu8-AGORM	3	3140	352000	730		113	Marie-Antoinette, les derniers secrets d'une reine
04o19LdiJTA	3	3655	321000	90		113	Mohamed VI : les secrets du Roi pour contrôler le Maroc
QQMyVjLMM0w	3	1397	307000	1825		113	Mystères Maritimes : Les Bateaux Fantômes du Monde
pTvDXiAKOCI	3	2797	297000	2920		113	L'Égypte antique au-delà des pyramides - Le Secret des Pyramides Ep2
ga7thl2VOiI	3	3188	276000	2920		113	L'Égypte antique au-delà des pyramides - Les plus grands pharaons Ep1
8MgxKKreYpg	3	3043	265000	2555		113	Les Mystères du Buste de Néfertiti
40it4WBRh94	3	5458	258000	1095		113	Les trésors de la joaillerie française
lvpWaO9SY7A	3	5449	252000	1095		113	Les trésors de la haute couture
9O-g0U1gyh0	3	3066	239000	365		113	Les Vosges, la forêt mystérieuse de France
-jJnyf8d_6I	3	2560	211000	2920		113	L'Égypte antique au-delà des pyramides - Les plus grands pharaons Ep2
pq_Dw5pY-1E	3	2868	197000	2920		113	L'Égypte antique au-delà des pyramides - Le Secret des Pyramides Ep3
PMrxiQgDoJ0	3	200	189000	1095		113	Visite d'une étrange pyramide interdite au public
oS97uAcvSWg	3	3078	171000	730		113	LE SECRET DES PHARAONS UNIVERSELS ! 🏺 L'Égypte, 3000 ans de prospérité
LEHlRVnSQuk	3	3133	168000	365		113	Égypte | L'étrange désert du Sinaï
jFKc6JWHZRc	3	3154	159000	365		113	Les Secrets engloutis du Lac Titicaca
J6bJV1zmKfE	3	2759	149000	2920		113	L'Égypte antique au-delà des pyramides - Les plus grands pharaons Ep4
LPC9rahZD9w	3	3517	138000	365		113	Le rapport secret de Staline qui dévoile Hitler
-8nVMsjxD30	3	2994	138000	2920		113	L'Égypte antique au-delà des pyramides - Les plus grands pharaons Ep3
dGERpdAm8Fw	3	3656	136000	2920		113	La Corse Mystérieuse - Documentaire
AHm9ut44Yh4	3	3168	135000	365		113	Affaire Farewell : le plus grand mystère de la Guerre Froide
jkGJXAmtQ_g	3	3257	124000	365		113	11 septembre : enquête sur les théories du complot
2Wro3z0HFYk	3	3147	122000	1825		113	Le mystère des centenaires
xJws-asTXBo	3	3295	120000	730		113	Sri Lanka, les Fantômes de la Guerre
KxZCmzbJlMM	3	3089	120000	365		113	Burkina Faso | Les devins et sorciers Bagba
918D4XMQUcQ	3	4387	118000	365		113	Le Mystère Merkel
t_P1KmTX_5U	3	5405	116000	730		113	Les trésors sacrés de la France
9eoD90zg5HA	3	5441	115000	365		113	Le 36 Quai des Orfèvres : Archives secrètes
qsI4Bo2fsFg	3	4263	111000	1825		113	Brocéliande : Histoire ou légendes ?
l6v-jjm4L1A	3	3148	101000	365		113	Pétroglyphe : Le mystère des gravures du désert Libyen
tGvBNeZ4VVk	3	3120	100000	730		113	Marly, le château disparu du Roi-Soleil
b-OhIJeF1xE	3	5425	100000	1095		113	Les secrets des châteaux de la Loire
SFVhOA8BqNM	3	3072	98000	365		113	Gaston Defferre : la fin mystérieuse de l'ancien résistant
jH0jsDxXco4	3	3098	91000	2920		113	Quelle Aventure ! le mystère des Templiers
zyJQq7YUPdw	3	5383	85000	365		113	Du golfe au Kurdistan, des hommes abandonnés de Dieu
Qvs4dWVOUcA	3	2746	84000	1095		113	La Malédiction du Pharaon | Documentaire
mLQJhhl4NaY	3	5380	82000	1095		113	Les trésors du mobilier national : dans les secrets du patrimoine français
1WyScgvdZoI	3	5381	81000	730		113	La légende des aigles | Documentaire animalier
S03WJDv8WTw	3	2722	76000	1095		113	Sur les traces du Big Foot - Créatures de Légendes
Z22wU2Rscz8	3	4778	75000	330		113	Paris, l’histoire secrète des plus grands monuments
AgdQhZ9ceQA	3	3047	71000	1825		113	Trésors cachés de Guadeloupe
jdHzWWfaptg	3	3265	69000	270		113	Les secrets des forteresses imprenables du Moyen Âge
h2QlYD2DCTQ	3	3338	63000	365		113	Dans les secrets de Mein Kampf
sbKh_dNLHkY	3	3858	57000	180		113	Marcel Cerdan, une légende française
Ij8EQ0gxuPM	3	1455	52000	365		113	Irak : les enfants maudits de la Guerre
QYzdjeNaOr4	3	1188	51000	1460		113	Ouragan Florence, au coeur du monstre
vF_E-xp3yUQ	3	6796	49000	330		113	François Mitterrand | Le Secret du Sphinx
hjOUvLA9zvE	3	5428	49000	730		113	Les mystérieux reptiles des Galápagos
CFb3rcAMOHM	3	1840	48000	1460		113	A la découverte des secrets de l’Andalousie
-ImGbUtxqzY	3	3176	48000	30		113	Le Diamant Maudit de Louis XIV : le mystère du Hope Diamond
vKyJghomfBs	3	3008	46000	730		113	La mémoire perdue de l'Île de Pâques
tO3RGqbZsS0	3	3181	46000	365		113	Angkor, les secrets de l'Empire Khmer
OBx2HWxKztM	3	1570	45000	365		113	Saint-Malo | Découverte d'un trésor Corsaire
LQ2e6gsmRlw	3	5440	45000	365		113	Fleurs : l'énigme qui a défié Darwin
SJ9mde2HHA8	3	3558	44000	240		113	Les secrets du RN pour gagner l'Elysée
8Dk6N5sgU08	3	3048	44000	730		113	Chine : Le Tombeau aux 8 000 Guerriers - L'Armée Immobile du Premier Empereur !
ZQfzOwatAy8	3	3905	43000	5		113	Barack Obama : Le secret de son ascension impossible
wn6qH5Ju0Ow	4	427	2200000	2920		42	Un autre mentaliste lit mes pensées - Viktor Vincent
jSASvL3jsCs	4	359	2200000	3650		42	Comment une Conversation peut être Manipulée pour avoir Raison (Astuce de Fabien Olicard)
Shpk7o31GKQ	4	603	2000000	2555		42	Comment Bigflo a pu deviner le prénom d'un inconnu - Effet Dorian Gray
flRn4DcjrwI	4	1169	1700000	2555		42	Déduire la vie de 6 personnes #1 - Mentalisme
rSGAO6Kz00o	4	985	1600000	2190		42	Je vous débloque une compétence dans le cerveau #3 Les rêves Lucides
PQ0oLl20Aoo	4	823	1600000	2920		42	MENTALISME DANS LA RUE #1 PARIS
bVJ48ZqjMFw	4	364	1400000	3650		42	Un Tricheur me montre ses Techniques
3gvi7IaqBAc	4	516	1300000	3285		42	Comment Multiplier n'Importe Quel Nombre Mentalement et Facilement (Fabien Olicard)
soes7bIa-YY	4	1258	1200000	2555		42	Déduire la vie de 6 personnes #2 - Mentalisme
p-1R-HPjCCc	4	427	1000000	3285		42	Comment contourner un mot de passe avec MiCode (Astuce de Fabien Olicard)
7cu_uzgBuuM	4	381	1000000	3285		42	13 Astuces Psychologiques (Astuce de Fabien Olicard)
1b9kiAWkTR8	4	281	1000000	3650		42	Comment se concentrer en 2mns (Astuce de Fabien Olicard)
iOmZIPZo524	4	868	975000	2190		42	Comment ils ont rentré ça dans la bouteille ? (Casse-tête du cigare)
geItvoCasXA	4	1795	933000	2190		42	MG #4 Les pires intuitions de votre cerveau - avec Pierre Croce
ZD-gVPTBIIk	4	1667	918000	2555		42	MG #1 Le cerveau est un gros mytho - avec Benjamin Verrecchia
ky16ABiZL5E	4	614	839000	2555		42	Il faut trouver comment ouvrir cette boite avec ce gros ressort (titre non putaclic au possible)
GoirWo9oSgg	4	505	806000	2920		42	Tricheur de casino VS Mentaliste
ASMnr_DF9v0	4	400	804000	2920		42	Votre cerveau peut-il résister au Paradoxe du Triangle ?
OuvFl0CP0bg	4	867	716000	2555		42	Je forme JOYCA au Mentalisme à la RedBox
CE4XD9ke8wY	4	559	700000	3285		42	La Technique du Calendrier Perpétuel avec Amixem (Astuce de Fabien Olicard)
9ILhcYNr948	4	1173	657000	2555		42	ANALYSE D'UNE CONVERSATION OÙ L'ON MANIPULE L'AUTRE PERSONNE
oatc3JsAQd0	4	784	654000	2555		42	MENTALISME DANS LA RUE #2 LILLE
T4JQ4WNqfpY	4	581	646000	2920		42	POURQUOI ET COMMENT MENT CETTE PERSONNE ?
erPOK4kZ5Mc	4	1054	637000	2555		42	5 GROSSES ASTUCES POUR TOUT NEGOCIER (mais des trucs cool sans manipulation négative)
3hAJr5jTxC0	4	732	628000	2920		42	La NOUVELLE méthode pour TOUT apprendre !
Zys91omKoww	4	1504	598000	1095		42	Celle dont le Cerveau ne sait Pas Oublier I Ana Godefroy - ITW3
QYHdQkrvbzA	4	962	595000	365		42	Tu Perds ton Temps ? Voici comment le reprendre en 60 min/jour
xwsh_uuXsPA	4	1807	562000	2190		42	MG #5 Votre cerveau vous biaise - avec Simon Astier
YzHgNiHA62o	4	1758	548000	1825		42	MG #6 L'enfer de prendre une décision - avec Tibo Inshape
NAgFSpV-yMU	4	1106	544000	2555		42	10 sites qui vont vous retourner le cerveau (et qui sont souvent utiles !)
RaBRhx05dN8	4	735	530000	2190		42	6 expériences stylées faites sur le cerveau #1
PN0YPICyIXc	4	328	519000	2920		42	7 conseils importants pour réussir vos examens Oraux
NDPy_pWIQaU	4	807	514000	2920		42	Mentaliste VS Akinator VS Alexa Echo Siphano (Beaucoup de VS quoi...)
3_Cl6gL1r-s	4	978	479000	2555		42	COMMENT AMÉLIORER SON SOMMEIL ?
21QsKmFwI9c	4	1259	447000	2190		42	Les 3 problèmes du cerveau méconnus
avSq-DdP3Zs	4	1070	426000	2190		42	Déduire la vie de 6 personnes #3 - Mentalisme
M-clH67zRwg	4	531	426000	2920		42	5 astuces de mentaliste pour se synchroniser sur une personne - Fabien Olicard
KGevHQ0LDwQ	4	1534	426000	210		42	Frédéric Bourdin, Comment a-t-il pu Tromper le FBI pendant des Mois - Old Thread
ESlWQwrF2HM	4	1092	422000	2190		42	3 personnes devenues des génies... par accident ! (Et comment faire comme eux...)
n11Hoc8t0tI	4	2064	410000	1460		42	Le cerveau d'Amixem fait-il des cuts ?- MG#14
LhfEINNXAO0	4	872	407000	2190		42	Comment ouvrir 3 Casse-Têtes SHERLOCK HOLMES
TzEA5lR7Xws	4	812	403000	1460		42	8 des syndromes les plus bizarres du cerveau (épisode 2)
ufyUyDInhSU	4	1002	395000	2190		42	6 expériences stylées faites sur le cerveau #2
7gWQQyh_DGY	4	1138	389000	2190		42	6 expériences stylées faites sur le cerveau #3
3g9gSJIvWG0	4	754	389000	2190		42	Des extra-terrestres intelligents arrivent-ils sur terre ?
j7OH2zeZR-M	4	741	366000	2555		42	La Vérité sur le Mentalisme !- Définition d'un mentaliste
LYRZC5Mp7t0	4	981	365000	2190		42	Dans le cerveau #1... de PIERRE CROCE
sHTyLljGbSE	4	1781	362000	1825		42	MG #7 Le cerveau cache des Supers Pouvoirs ! - avec Juju Fitcats
nvUW0rNRO4o	4	724	349000	1825		42	6 BUGS DU CERVEAU BIEN RELOUS (Du genre : le 5ème va vous surprendre)
t2vt7kzgHiw	4	883	343000	2190		42	JE VOUS DEBLOQUE UNE COMPETENCE DANS LE CERVEAU ! #4 Les drapeaux
wLUruwDXexE	4	880	340000	2555		42	MENTALISME DANS LA RUE #3 LA ROCHELLE
eT_G9uGeN3s	4	559	323000	2555		42	19 fun facts sur le cerveau (récentes !)
4r8Jc6sGGJw	4	811	323000	1825		42	Analyse des 3 cerveaux les plus légendaires (Einstein, Le cerveau manquant et O'brien)
gBRAYG3aDrU	4	1798	320000	1825		42	MG#8 Pourquoi notre cerveau aime les Fake News ? - Avec @emyltr
dpPBYeldBe4	4	892	317000	2555		42	Comment garder le contrôle...
mipVa7Ne8WM	4	983	308000	365		42	Les Techniques des Nazis pour Manipuler (Analyse des discours de Nuremberg)
Hi66_wIaE84	4	817	303000	1095		42	Comment faire des rêves lucides pour les contrôler
07UhEMd0w0E	4	638	302000	1095		42	Un casse-tête beaucoup trop intelligent !
1wOetm3mcKQ	4	1388	301000	1825		42	2 techniques de mentalisme lors d'une rencontre
sBJZJL8iPPE	4	2145	298000	1460		42	La Mémoire - Un Mot #3
DBwE5l6oOZw	4	692	288000	2190		42	JE VOUS DEBLOQUE UNE COMPETENCE DANS LE CERVEAU ! Avec Poisson Fécond
6tVHjQi2FvM	4	872	278000	1825		42	Comment marchent-ils sur des braises ? (Résister à la douleur)
qwHDnwU3rME	4	1036	273000	1460		42	Le PLUS INTELLIGENT des casse-têtes immersif ! (Angry Walter va dominer le monde)
bTX_-9eKA6U	4	628	268000	2920		42	5 astuces pour parler rapidement en Anglais
F4N15Vr-D8A	4	861	264000	2190		42	JE VOUS DEBLOQUE UNE COMPETENCE DANS LE CERVEAU #2 ! Le morse
vrDyW90Euog	4	1746	258000	1460		42	Déduire la vie de l'Agent Secret Benjamin Verrecchia #4 - Mentalisme
5qWVhc-EbSQ	4	652	258000	2190		42	Définition du Mentalisme - Viktor Vincent, Luc Langevin, Clément Freze Rémi Larrousse
Dt9vDF1qE70	4	551	248000	2920		42	Comment un Français a bluffé les Etats-Unis
vfS_I_H6sUo	4	1935	246000	1825		42	MG#9 Débloquez des skills dans votre cerveau ! PART 1 - Avec @Romain Lanéry
HmybG3pQ6ec	4	592	243000	1095		42	Comment juger les tueurs qui ont un profil de victimes ? (Avec l'histoire des Menendez) - Ep4
smfqNH1Erm4	4	941	242000	1825		42	Les syndromes étranges (et pas si rares) de notre cerveau
TutzLuSZtpk	4	626	240000	1825		42	Comment Léonard de Vinci a inventé le futur (notre présent quoi...) avec 6 inventions ?
CWKvYHNl4Q8	4	486	3000000	2920		46	Vidéo de motivation - Je vais tout donner !
DIxjewEpjYU	4	321	2800000	3285		46	La décision qui va changer votre vie - vidéo d'inspiration
luwBu6e1ULg	4	428	2500000	3285		46	La vérité sur le bonheur
_NN_42egK08	4	449	1400000	4380		46	Devenez extraordinaire - video de motivation en français
MK1S5VLFG9Y	4	822	1400000	3650		46	Loi d'attraction - technique avancée - #WUC 160
tEYjJm6tXBs	4	1157	1200000	2555		46	Les 6 HABITUDES quotidiennes des personnes qui RÉUSSISSENT ! - WUC #229
LJu02cmK31o	4	507	1200000	3650		46	Comment trouver sa mission de vie en moins de 3 minutes - WUC #153
jOHfjBpcr-0	4	282	1000000	2190		46	3 comportements INCONSCIENTS qui DÉTRUISENT ta vie à coup sûr !
3i-bRRVyrX8	4	1098	1000000	4380		46	Devenez INARRETABLE - video de motivation en français
3xWRM4N4qgo	4	931	971000	3650		46	Comment ne plus avoir peur en 8 étapes - #WUC 154
2OZAEzECp3w	4	3226	906000	1825		46	COMMENT tirer profit de ton ENFANCE pour donner un SENS à ta VIE? - BORIS CYRULNIK - Résilience
254oqyk-rT4	4	1083	759000	2555		46	Comment avoir de la MOTIVATION en 10 minutes ? - WUC #225
9WU8YM6tBto	4	1594	719000	4380		46	Les caractéristiques de l'entrepreneur qui réussit - Oussama Ammar
yE3SCVp5tOs	4	1742	716000	3285		46	"Osez vivre la vie qui vous inspire" Conférence avec David Laroche
S3pvYJ0bXyk	4	1245	659000	4380		46	Comment utiliser la physique quantique et la loi d'attraction pour réussir - WUC #100
En6U7GvsIyc	4	1287	555000	2555		46	Il déchire son chèque de 25 millions, son conseil pour une vie de dingue - Marc Simoncini - Meetic
gcRXpPSOSeI	4	302	538000	2190		46	La MEILLEURE vidéo de MOTIVATION 2023 en français ! (à regarder tous les matins)
x4mGARL3w2Q	4	267	506000	5110		46	Vaincre sa timidité en 8 clés
LTP8fgEUYMA	4	1055	480000	2920		46	Les 3 uniques MOYENS d'avoir une VIE DE DINGUE ! - Comment vous créer une vie extraordinaire
KChZ4a9g1bs	4	431	447000	4745		46	3 secrets pour réussir sa vie - Olivier Seban
wESUMm3Mbs4	4	590	410000	3650		46	Retrouver et renforcer l'estime de soi - #WUC 170
DfsA9_05pU4	4	343	356000	4745		46	Secrets de la motivation - WakeUpCalls #4
DzaPuaTlKGQ	4	657	340000	4015		46	DEVENEZ UN HÉROS ! - Vidéo de motivation en français
8zqpWu8FuDU	4	3071	334000	365		46	Parler mieux que 99% des gens - 5 techniques pour exceller en communication
flnb0uzP0KY	4	1791	314000	730		46	3 règles stoïques qui vont IMMÉDIATEMENT changer ta vie
KKdaJC4aIp8	4	326	302000	4380		46	C'est possible ! - vidéo de motivation en français
0UuzLTbqbR0	4	1452	287000	4745		46	Les 6 points communs des leaders
CZWvTOKHlRc	4	353	281000	4745		46	Exercices pour développer sa confiance en soi - WakeUpCalls #41
QWCqNdD7MlE	4	3831	277000	1095		46	Les Techniques de Patrick MOURATOGLOU, coach de légendes
gTyGK9YOMYo	4	2630	267000	2190		46	Accueillir les CONFLITS de la VIE ?! des résultats ÉTONNANTS ! - Thomas D’Ansembourg
FOT8imeq2RQ	4	860	267000	2920		46	Comment retrouver L'ESTIME DE SOI en 7 étapes - WUC #199
Q4C2CfSnlBg	4	629	258000	4745		46	heureuse en amour, comment faire ?
8xASSBClwrA	4	2818	249000	3650		46	Lise Bourbeau - Etre bien avec soi et avec la vie
HkvJgvG1-Q4	4	258	244000	2190		46	Ma méthode EXACTE pour RÉUSSIR et devenir EXCELLENT !
N6SA9HNUqek	4	408	240000	2555		46	Un seul mot compte pour changer ta vie
kwFoUs_4Ofg	4	1078	239000	4745		46	Comment développer sa confiance en soi ?
DI2WsQcQ1Ps	4	244	237000	5110		46	Comment avoir confiance en soi ?
rAvpvpHxQJE	4	4078	235000	3650		46	Vous avez l'immense pouvoir de changer votre vie - Chantal Rialland
ST6ZkdheoiE	4	1847	231000	365		46	Comment j'ai trompé mon cerveau pour qu'il aime faire des choses difficiles (Dopamine)
5CGWWvkBvQY	4	295	227000	4745		46	Baisse de moral, quoi faire ? - WakeUpCalls #54
gnm-6vQZ_NI	4	616	222000	4745		46	Apprendre à lacher prise en 7 étapes - Hexalto
KFK-Q6bBgWY	4	728	222000	2920		46	Les 3 LEVIERS quand la vie est DURE ! - Comment transformer un moment difficile
z9hnA6wu4uA	4	1211	217000	2555		46	Comment gérer vos ÉMOTIONS ? - WUC #222
vvtQJRh1R0E	4	296	210000	5110		46	Regagner confiance en soi - clé 2 - Gérer ses émotions
ZasNXJK0YeA	4	373	210000	4015		46	Libérez votre détermination - cette vidéo va vous motiver MAINTENANT !
Ng-9PgSv-cg	4	736	210000	3650		46	Comment faire pour être heureux en 8 clés - #WUC 161
PcER4fcI594	4	874	205000	2555		46	Comment LÂCHER PRISE ?! - WUC #217
SigviOpW9rw	4	881	203000	2920		46	Comment développer une BONNE COMMUNICATION avec ces 8 stratégies - WUC #209
KvXkGOR3H7Y	4	747	200000	3650		46	L'état d'esprit des personnes qui réussissent - #WUC 155
A_cXlpm1NKI	4	1392	190000	2555		46	Comment RÉUSSIR un entretien d'embauche ?! - WUC #220
IPiaeTzW_7M	4	1134	189000	2555		46	Comment avoir CONFIANCE EN SOI ?! - WUC #211
lltlRkgpOYM	4	3585	186000	730		46	5 clés pour réussir dans n'importe quel domaine (Conférence L'Oréal)
BY9JU7_oZmI	4	262	184000	3650		46	Programmer son esprit pour réussir et être heureux
69UVxjSV_Oc	4	514	184000	4380		46	Comment connaitre sa MISSION DE VIE avec Lilou Macé et David Laroche
NpYbTnD4E7A	4	454	182000	3650		46	Comment pratiquer la gratitude - #WUC 174
X1XRmk0hZKo	4	969	179000	1095		46	Peut-on vraiment changer sa vie ? La découverte qui a tout changé.
pwD86lD-vTM	4	407	176000	3650		46	Comment surmonter les difficultés de la vie - #WUC 163
r3q64l4QFEk	4	277	173000	2190		46	Comment CONVAINCRE facilement et obtenir "OUI" comme réponse ?
Gf7HEKoWLdE	4	527	167000	3650		46	Comment surmonter le manque de motivation - #WUC 169
gWVXqLI9b4U	4	244	166000	3285		46	Motivation - Vous êtes libres !
xs70ASbpjr4	4	441	165000	3650		46	Comment transformer toute votre vie - Aujourd'hui - #WUC 168
ylo92TJBZ6U	4	490	162000	3650		46	Comment clarifier et atteindre tous vos objectifs - #WUC 151 - 1er WUC de la saison 2
7v8yMbhsGM0	4	195	158000	4745		46	Nouvelle série : WakeUpCalls - Les objectifs
15fzNSWfL-E	4	4022	156000	2190		46	Comment RÉUSSIR malgré les ÉCHECS et les DIFFICULTÉS ? La Méthode ACCESSIBLE À TOUS de Franck Ropers
f3vtMv1Eykk	4	196	153000	3285		46	Il suffit d'une décision!
O2hKADt4n7Q	4	4122	152000	730		46	Comment je me suis auto-conditionné pour réussir (conférence)
CxVjrOTXMdk	4	279	150000	4745		46	Comment définir son objectif ? - WakeUpCalls #2
N0b4s1r9mIs	4	287	147000	2555		46	Perte de MOTIVATION ? Regarde cette vidéo !
_TCepqCm46M	4	188	146000	5110		46	Vous manquez d'énergie, quoi faire ? - David Laroche
JZUYJb6uHt4	4	555	146000	4015		46	10 erreurs qui vous empêchent d'atteindre vos objectifs - #WUC 136
vIBT59h-IS4	4	262	137000	4745		46	Les erreurs qui créent le manque d'estime de soi - WakeUpCalls #32
jM9qTW7hwLs	4	4322	134000	4015		46	Conférence : "Les 6 facteurs clés de réussite et d'excellence"
-Wi4x2CzskI	4	1063	130000	2555		46	Comment AMÉLIORER votre gestion du TEMPS ?! - WUC #223
BYgxLHuuIrM	4	590	129000	4015		46	6 pouvoirs créateurs de confiance - #WUC 138
EjVRVcUlc80	4	1201	128000	365		46	Stoicisme : 3 leçons pour gérer ses émotions, ses attentes, et rester SEREIN dans le CHAOS
xQyFM3R-rog	4	202	126000	3285		46	J'ai un rêve, et vous ?
RkUbD3Su5LY	4	652	125000	2555		46	5 clés pour CROIRE EN SOI ! - WUC #227
xk9M0rWpUuo	4	544	120000	2920		46	6 techniques pour prendre une BONNE DÉCISION - WUC #188
cmL3LqUvrxo	4	422	120000	4745		46	5 clés pour prendre confiance en soi - WakeUpCalls #37
NzgDbCwl0Fk	4	262	119000	4745		46	La peur du regard des autres - WakeUpCalls #87
ApB_W7x6FWY	4	5137	118000	3285		46	Oser se créer une vie inspirante ça commence maintenant - Conférence de David Laroche
PuFIEdj-0tE	4	326	117000	2920		46	Je suis prêt à parier ma vie que ça marche
rC2tkyvTlkA	4	251	116000	4745		46	Comment être heureux au quotidien - WakeUpCalls #51
_oObpT_EJL0	4	288	114000	3650		46	Comment arrêter de remettre au lendemain - STOP Procrastination - #WUC 173
Z3Ba8_50DUE	4	275	114000	4745		46	Comment atteindre ses objectifs ? - WakeUpCalls #3
eflFA_OL6hw	4	508	112000	3650		46	Les 8 caractéristiques des personnes qui réussissent - #WUC 175
QKxVTLc7l7g	4	225	110000	5110		46	Exercice confiance en soi - VIDEO3
BfCl_Obv9b8	4	3429	110000	3650		46	REVIVRE ! - Guy Corneau - Un homme passionnant
zZHLezJQQt4	4	291	109000	2555		46	Agissez malgré LA PEUR !
pLAuIT0zcQE	4	795	108000	2920		46	Comment être PLUS EFFICACE au travail avec ces 6 stratégies - WUC #189
7SC-CFtl0ak	4	416	108000	2555		46	Comment prendre une DÉCISION ?! - Prouvé scientifiquement
8UNuF8NxiIQ	4	653	107000	2920		46	7 piliers pour devenir un LEADER CHARISMATIQUE - WUC #198
KSJBDMsA5R4	4	509	106000	1460		46	Comment mettre fin à ton INSTABILITÉ ÉMOTIONNELLE ?
PBkvel1KLjw	4	3012	103000	730		46	Tu procrastines 80% de ton temps (voilà comment j'ai résolu ce problème)
iI-ri9b-tNo	4	772	101000	2555		46	7 Manières d'AUTOSABOTER sa réussite ! - MINI DOCUMENTAIRE #1
ZUP-UdRepyw	4	881	99000	1825		46	Impossible de COMMUNIQUER ENSEMBLE ? Cet OUTIL change TOUT
M0b3TR5iKe0	4	330	96000	3285		46	Comment trouver le courage de se dépasser ? - QDV#02
GXUDI05YEi8	4	636	96000	1825		46	Comment faire FONCTIONNER un COUPLE dans la DURÉE ? Voici mes CONSEILS
ffimVkhmksk	4	342	94000	3650		46	L'histoire des 2 jumeaux pourrait changer votre vie
UcW4ITmBVuY	4	806	94000	2920		46	Comment surmonter LA CRITIQUE avec ces 5 techniques - WUC #197
NufzTQ_dfIc	4	779	94000	3285		46	Comment surmonter une difficulté ? Reprenez le pouvoir de votre vie !
F12Mbutb-LE	4	386	93000	3285		46	Comment avoir une vie magique - QDV#03
AybccsWjDzc	4	488	93000	3650		46	Secrets de la réussite - applicable maintenant ! - #WUC 167
QXiy9vt70jA	4	1038	92000	4745		46	Les secrets de la maîtrise - Quel type de leader êtes-vous ?
VjGbb1CD79U	4	1167	91000	2920		46	Être extraordinaire est un CHOIX ! - Donnez tout pour vivre la vie qui vous inspire
0NVtFagb4cw	4	670	89000	1825		46	Tu PROCRASTINES ? C'est GÉNIAL ! Et je t'explique pourquoi...
yFb8-mcF36E	4	264	86000	1825		46	Si tu veux que 2021 soit TON ANNÉE, j'ai un message POUR TOI - DLF#4
LzT-Ywrgffs	4	221	85000	2555		46	Le risque qui a changé ma vie - DLF#1
cODzGYCISYQ	4	298	84000	2555		46	Voici pourquoi DISCIPLINE = SUCCÈS ! - Comment atteindre ses objectifs facilement
4jaq_xu4ABw	4	196	84000	4745		46	Augmenter vos chances de succès - WakeUpCalls #5
vT3o2R-dPQw	4	1511	83000	4015		46	Video COACHING - Comment ENFIN atteindre ses OBJECTIFS?
1_pahlY5Z_0	4	352	82000	2190		46	Supprime ces 2 POISONS qui t’empêchent de RÉUSSIR !
1YqE0HE3X98	4	1131	81000	4015		46	Les 7 piliers pour réussir financièrement et professionnellement
9DaJH35q5aI	4	327	78000	2190		46	🚀 3 clés pour développer sa CONFIANCE en soi... POUR DE BON ! 🚀
5E_uuDI6M58	4	336	78000	4745		46	La peur de l'échec - WakeUpCalls #45
2Q914s5yJdk	4	183	78000	4745		46	Je suis flou dans mes objectifs - WakeUpCalls #6
-BjnJgaTmJ8	4	259	78000	4745		46	Transformer la peur en pouvoir - WakeUpCalls #63
kk5B9GyYwiU	4	346	77000	3650		46	L'histoire des abeilles qui pourrait CHANGER votre vie !
5wB0BlbYc3s	4	455	77000	4015		46	7 erreurs de communication - WakeUpCalls #104
WnPry1h-IVY	4	2146	75000	3650		46	Comment améliorer sa mémoire - Devenir champion de France de mémoire - Sébastien Martinez
PUvrTHInUDE	4	539	75000	1825		46	ARRÊTE de TE COMPARER aux autres : la définition de RÉUSSIR SA VIE
8t72napmSFc	4	680	75000	3650		46	6 techniques avancées de motivation - WUC #158
bWk1a02Vl98	4	326	74000	4745		46	4 clés pour augmenter son estime de soi - WakeUpCalls #31
RzZYDEo_6hk	4	245	72000	4745		46	4 principes pour développer son estime de soi - WakeUpCalls #30
xk7RArV72JU	4	3126	71000	1095		46	RÉUSSIR grâce à la préparation mentale : Alain Bernard te partage ses CLÉS de champion Olympique
xm2nJu8eNNc	4	706	70000	1825		46	Des PROBLÈMES DE MOTIVATION ? Je t'explique comment les résoudre de manière SIMPLE et EFFICACE !
Y8ckCCIq6ik	4	596	70000	1825		46	COMMENT ne plus avoir PEUR de la PEUR - Mon expérience
Mt1-JxOQT6g	4	1175	69000	2920		46	Les 2 modes de vie ! - Bébé ou LEADER ?
CuEdsIrjYDk	4	634	69000	2920		46	8 choses que les personnes qui RÉUSSISSENT ne feront PLUS JAMAIS - WUC #185
6mH5zm-roBc	4	885	69000	2555		46	Comment ne plus être TIMIDE ?! - WUC #218
v17jwaf0HzI	4	1005	66000	2920		46	9 règles pour être en BONNE SANTÉ - WUC #186
ss0yeICLuYg	4	268	66000	4015		46	Voilà pourquoi je suis certain de réussir
XnwRsYMY0fI	4	327	66000	2555		46	L'échec N'EXISTE PAS !
OpsWyKr0WMM	4	1550	66000	730		46	8 CITATIONS QUI ONT TRANSFORMÉ SA VIE ft. Hugo Philip
8SjjXAo8cdY	4	636	66000	4745		46	Conseils pour être heureux - Thierry Janssen David Laroche
JU2-BjnFsZg	4	579	65000	2190		46	Ce qui est EN TOI pourrait CHANGER TA VIE !
DPQ63u3Z2B0	4	429	65000	2190		46	Anxieux face à L’AVENIR ? Regarde absolument cette vidéo ! [HISTOIRE POUR CHANGER DE VIE]
VNIZ5cyB_Nc	4	436	64000	4745		46	La Perséverance - WakeUpCalls #67
jvof7s5vdzc	4	377	63000	2190		46	3 clés pour avoir CONFIANCE EN TOI malgré la peur !
ycERyb_5rNg	4	304	62000	2920		46	Comment VIVRE et AGIR en fonction de soi ?
nET6fYxPhtI	4	290	61000	4015		46	4 facteurs pour des relations de qualité - #WUC 142
e9QkW4UDGnY	4	1804	61000	4380		46	Le pouvoir du mentalisme - Giorgio le Mentaliste
_zI9KFNO65g	4	318	60000	4745		46	Les 4 raisons de la procrastination WakeUpCalls #24
EwS2xzHjcG4	4	493	60000	1460		46	Comment ARRÊTER de FANTASMER tes RELATIONS ?
z9RObdHokRc	4	363	59000	4745		46	Quelle est votre mission de vie - WakeUpCalls #12
j60dtl9nm3E	4	630	59000	2920		46	Comment devenir ACTEUR DE SA VIE en 7 clés - WUC #207
i9u1_d5n5L8	4	628	59000	1460		46	Comment tes PERCEPTIONS INFLUENCENT ta vie et tes ÉMOTIONS ?
bNW78mYULD4	4	3301	59000	730		46	J'arrête les vidéos de Motivation (conférence)
qkmM5DTG_XM	4	276	58000	3285		46	Distorsion de réalité - Comment vos perceptions changent votre vie
jmZ4Yvye9sM	4	215	58000	4745		46	Se libérer du stress - WakeUpCalls #59
cZ5Xw__ljik	4	640	58000	2920		46	8 ingrédients d'une BONNE VIE - WUC #181
9Qrq3Ewix5E	4	430	58000	1460		46	CONNAIS-TU la différence entre CONFIANCE EN SOI et CHARISME ?
5niugTLA8p8	4	953	58000	2555		46	Comment SURMONTER et TRANSFORMER l'échec ? - WUC #214
XkTR9EPqswo	4	421	57000	4015		46	Le pouvoir de l'énergie - #WUC 141
X_i1Lm48Yc4	4	389	57000	3650		46	Cracker le code de la réussite en 4 points - #WUC 156
5Vat_21_utI	4	373	57000	2920		46	Je ne suis pas À LA HAUTEUR ! - Comment retrouver l'estime de soi
wPdAStzJmZU	4	264	56000	4745		46	Le conseil indispensable pour votre communication - WakeUpCalls #19
s2quGXMy7Bk	4	716	56000	1460		46	Si tu es PARALYSÉ par tes PEURS, regarde cette vidéo !
4LfVOB7ecHs	4	787	56000	2555		46	Comment j'ai tué LA PROCRASTINATION ! - WUC #221
RggzCtQ4MSw	4	406	55000	4015		46	Gestion des émotions - #WUC 127
JLRX3iEfp0I	4	518	55000	2920		46	4 décisions pour RÉUSSIR ! - Changez votre vie et soyez heureux
mVmmfagCZro	4	584	54000	2920		46	Comment réaliser UN RÊVE en 11 étapes simples - WUC #201
oGViXVg198w	4	197	53000	4745		46	Créer la vie de vos rêves - WakeUpCalls #10
bGHvlIGtJyk	4	283	53000	2190		46	3 HABITUDES qui t'empêchent d'AVANCER !
6xaKb2NSmhI	4	541	53000	1825		46	Mieux communiquer : MA STRATÉGIE PARADOXALE !
JXarkqoEIiE	4	396	52000	1460		46	Comment se DÉTACHER de l'HISTOIRE créée par mon ÉMOTION ? - Mieux GÉRER ses ÉMOTIONS
ovlVAt4sAO0	4	176	50000	4745		46	Le langage du corps pour mieux communiquer - WakeUpCalls #16
Y8tAhoX-jAU	4	385	50000	4745		46	La Communication - WakeUpCalls #71
eQtB5EpvV8E	4	250	49000	4745		46	UTP19 - Surmontez les échecs et dépassez le rejet
Hc-TJTpned0	4	1634	49000	1095		46	Les facteurs de réussite des personnes épanouies : avec Louise Aubery
77dypUB7lzs	4	4000	49000	3650		46	L'attitude du succès - Sylvain Boudreau - Son interview complète
EFTG_aU9zBU	4	485	48000	2190		46	Tout lâcher pour sa VIE IDÉALE ? 4 clés pour trouver sa VOCATION
Au0a7RJ3RlI	4	1346	48000	1825		46	Devenir plus PRODUCTIF & consacrer plus de temps à vos RÊVES - La méthode Jean de la ROCHEBROCHARD
3wJO7gbRRV0	4	714	48000	1825		46	Ta vie de RÊVE est un FANTASME ! Découvre POURQUOI !
dVWEgCB3z50	4	722	47000	1825		46	Pourquoi je ne suis PAS HEUREUX malgré ma RÉUSSITE ??
QtpG-9dea10	4	1756	47000	365		46	Chercher Le Confort Te Rend Malheureux.
yDZAT2fzD3A	4	543	46000	1825		46	Pourquoi la CLÉ de la RÉUSSITE n’est pas la volonté ? - Mes conseils pour réussir
vyqYyM_SHFA	4	1141	46000	2190		46	L’échec qui révéla LE CHAMPION en lui ! - Serge Betsen (interview)
YsK5w5mM3DU	4	1415	1100000	180		43	5 Techniques pour Dormir Vite et Bien (Même Si Votre Cerveau Bouillonne)
IpSDix2BEiQ	4	1236	619000	730		43	Pourquoi vous DEVEZ vous ennuyer (et que vous n’y arriverez pas)
xwbqBlSO9iw	4	1151	359000	240		43	Mes 5 Meilleurs Hacks de Cerveau pour Réviser (et Qui Fonctionnent Vraiment)
cd_pVwG6LlI	4	1123	228000	365		43	Le SEUL outil (maison) pour TOUT retenir : le Carnet de Culture #1
6SeC3X5mfgQ	4	984	220000	365		43	Pourquoi le temps passe-t-il trop vite (ou trop lentement) ?
FsmwZADifXY	4	1383	209000	1825		43	JOYCA ENTEND DES VOIX (et donc nous pas tellement)
acbiofTQ9Rc	4	731	197000	300		43	L'Addiction : Pourquoi la VOLONTÉ ne suffit PAS
4FVGveo0Feo	4	1166	191000	1095		43	Le problème de la motivation...
kRS37rwPeSM	4	997	176000	730		43	COMMENT ANALYSER des DÉBATS
HJ5_64CfpOA	4	745	152000	1095		43	Activez cette option pour CONTRÔLER votre téléphone (au lieu de l’inverse)
Np0eDH9XOIU	4	1205	131000	1095		43	Comment (bien) Rater sa vie ?
pCpIEb3Nigc	4	3012	107000	730		43	Le TDA/H avec le Docteur Jonathan Moussa - CQS#2
QCnrcIn9lCg	4	5030	107000	730		43	L'HISTOIRE DE MANO SOLO - ET VIVE LA RÉVOLUTION
65qdc6GQn_c	4	278	100000	2555		43	11 SECONDES POUR PRENDRE UNE DECISION
N5pNig8Bags	4	1026	85000	1460		43	Parlons de la notoriété
rz4L0Lj0Vo8	4	779	74000	2555		43	EPIC PERPLEXUS - CASSE-TÊTE
KsfDYxBTt9I	4	1792	69000	730		43	On Répond à Notre Capsule Temporelle (3 ans plus tard)
1ZnqnSjeCzI	4	945	66000	1460		43	Les réseaux sont devenus nos pires patrons
OnSGPS9H7OQ	4	1208	12000	150		140	Méditation guidée de 20 minutes avec Christophe André
bhl_Q3lRYvM	4	2829	11000	90		140	Sortir du doute, de la procrastination et reprendre confiance avec Christophe André
TxXWXEKJM4k	4	1266	11000	150		140	Se poser, respirer, ressentir : Méditation guidée avec Christophe André
zqGZmGzwK-g	4	1919	2200	120		140	Christophe André : Comment ralentir dans un monde qui s'emballe
DuWJkdPVJd0	4	1206	2100	60		140	Désamorcer le stress en temps réel, avec Christophe André
W94D3hufo7g	4	218	35000	2555		33	Principe 1 : Activer les neurones liés à l'apprentissage visé
jyD_kzbJB_I	4	285	32000	2555		33	Éviter les sources de distraction : le téléphone
wOIeQNkZg-k	4	772	29000	2190		33	Le cerveau est comme une forêt
79zaozBwY5k	4	543	28000	2555		33	Éviter d'utiliser fréquemment des approches passives
Dj-n1qA7f9E	4	292	25000	2555		33	À quoi servent les connexions neuronales ?
BIOnsABalOk	4	434	23000	1460		33	La pire stratégie d'étude
-gXcM_11i4w	4	473	18000	1825		33	Le meilleur exercice pour consolider les connexions neuronales
a_4T-YNhp5I	4	301	16000	2555		33	Peut-on perdre ses connexions neuronales ?
O2ZBq4SZYzk	4	434	16000	2555		33	Utiliser fréquemment des approches actives
58KD-X3s8gU	4	578	16000	2190		33	Synthèse du principe d'activation
KS6RTZcwVqM	4	262	15000	2555		33	Une classe trop décorée peut-elle nuire à l'apprentissage ?
3XaE5dCQvNM	4	367	15000	1825		33	Activer son hippocampe pour mieux apprendre
kX8rEb3fURU	4	222	14000	2555		33	Combien de temps faut-il pour transformer son cerveau ?
PdCX8AGcNH8	4	516	14000	2190		33	Diminuer la charge du cortex préfrontal
974LkpuBnF8	4	425	13000	2190		33	La répétition favorise-t-elle l’apprentissage ?
v0uBYY6-C2o	4	235	12000	2555		33	Éviter les sources de distraction : l’ordinateur et le multitâche
fcRphhQ0XMw	4	876	12000	1095		33	Synthèse du principe de récupération en mémoire
SfBZWgu0Gws	4	595	12000	1825		33	S’entraîner à récupérer en mémoire : est-ce vraiment efficace ?
97-GqdtzIjg	4	457	12000	2555		33	Un environnement bruyant peut-il nuire à l'apprentissage ?
q2OK7-5GHC4	4	476	11000	1825		33	Est-ce vrai que notre capacité d’attention est limitée à 15 minutes ?
Z9-VpeOydKQ	4	443	11000	2190		33	Éviter d'activer des idées ou des stratégies inappropriées
U7iaptZTs9E	4	550	11000	1825		33	Synthèse du principe d'activation répétée
WF7oiFiTnac	4	507	10000	2190		33	Planifier plusieurs moments d'activation
A-OyXMqQHhI	4	517	10000	1095		33	Établir des liens pour mieux apprendre
GIwiKBnmnkc	4	455	9900	1460		33	Comment aider un apprenant à récupérer en mémoire ?
QzDDMyE2Xlk	4	519	9200	2190		33	Pourquoi le transfert est-il si difficile ?
C4SIESEOABk	4	548	8700	1095		33	Élaborer des explications, est-ce vraiment efficace ?
xLworUBs5wE	4	3816	8600	2190		33	3 grandes découvertes sur le cerveau et l'éducation
o_HMl9Hhz6Y	4	520	8300	1095		33	Que se produit-il dans le cerveau lorsqu’on élabore des explications ?
VFId2imlITk	4	381	8200	2190		33	L'apprentissage n'est pas une dichotomie
ERoNWRaAGi8	4	2589	7600	2190		33	Clés de lecture du livre Activer ses neurones
b5g_shoyrHo	4	899	7300	1460		33	Faire fréquemment des tests, est-ce une bonne idée ?
5OAZD9tDsTA	4	395	7100	1825		33	Pourquoi faut-il viser un surapprentissage ?
evTYbZQUHnU	4	1925	6800	730		33	Clés de lecture du livre Développer des compétences
hG4bmc3U7vU	4	349	5900	2190		33	Quel est le rôle du cortex cingulaire antérieur en éducation ?
ZV0SknJYPwc	4	4354	5100	2190		33	Interview avec Steve Masson au sujet de son livre « Activer ses neurones »
6J2lm5-gi40	4	283	4900	2190		33	À quoi ça sert d'étudier ?
DsUpabQMvYY	4	5968	1400000	1095		141	Samah Karaki, Docteure en Neurosciences - Apprendre à maîtriser son cerveau
zNyeaF7KaNY	4	1815	424000	150		141	Le repos ne suffit pas : ce dont notre cerveau a vraiment besoin avec Albert Moukheiber
HqArN_EZ3V4	4	1234	242000	60		141	Votre cerveau est épuisé, et ce n’est pas à cause de ce que vous pensez
OXgxb0BtZeg	4	5710	196000	365		141	Les secrets d'un cerveau en bonne santé, avec le psychiatre Michel Lejoyeux
VdbYxu2CKFs	4	5377	186000	365		141	Pourquoi notre cerveau n’arrive plus à se reposer ? avec le psychiatre Christophe André
NnZW0tMz3Wk	4	4442	158000	730		141	Vaincre les peurs et les croyances limitantes : l'enseignement philosophique de Laurent Gounelle
7wkikU1Z7I4	4	3695	151000	1825		141	Charles Pépin, Philosophe - Aie confiance en tout ce qui n'est pas toi
kvIxQ69sgPA	4	4866	109000	90		141	Avoir confiance en soi ne suffit pas : ce qui vous fait vraiment avancer, avec Caroline Vigneaux
sksPqA6qF6E	4	5014	104000	300		141	Changez ce geste dans votre routine et débloquez vos émotions, avec Thomas d’Ansembourg
nz7SoCV57dY	4	6282	73000	365		141	Maîtriser son cerveau à tout âge, avec le docteur en psychologie Grégoire Borst
C97iHP_9RZ8	4	5039	71000	1095		141	Adèle Van Reeth, Philosophe et Directrice de France Inter - Dépasser la peur de la mort
WTmm7saAg6Y	4	1695	61000	730		141	Yseult, chanteuse - Réussir là où personne ne vous attend
ha6QOffCUDY	4	3842	58000	1460		141	Anne-Hélène Clair, Docteure en Neurosciences - Prenez le pouvoir de votre cerveau
Kq_xRDmPwWM	4	4910	51000	300		141	Se reconstruire après une relation toxique : comment Gabriella Papadakis a réussi à s’en sortir
XD3b3THicaQ	4	5065	48000	365		141	La masculinité et les émotions, avec l'humoriste Paul de Saint Sernin
NKYHzU7HPkU	4	6759	45000	330		141	Un neuroscientifique brise les mythes du sommeil
pOnGmChXP6A	4	4227	36000	60		141	Le mode d’emploi de la confiance en soi, avec la rappeuse Juste Shani
o9FWg7ljDoI	4	4638	31000	365		141	Les 3 habitudes d’Anne Ghesquière pour mieux vivre
CSfpVxVWR3s	4	4609	31000	730		141	Apprendre à se faire confiance : l'histoire du chanteur Nuit Incolore
DXryul66JQI	4	1120	10000	90		142	La mort du minimalisme
NrxNNURzbFk	4	903	8700	90		142	20 habitudes efficaces pour doubler vos revenus
mGdIZwQrLqg	4	1449	6400	90		142	Le mouvement « ne rien acheter » prend de l’ampleur… Il est temps que ça change
vpJwg_zIA5w	4	990	5200	30		142	J'en ai fini avec la société de consommation
p1-IxHo3vDI	4	1082	5200	120		142	On n’achète plus vos conneries
99KGPviB6o8	4	1515	4800	90		142	8 habitudes minimalistes que j’applique aujourd’hui
uYe3cdYTzO4	4	629	4000	300		142	17 objets inutiles à éliminer de chez vous
KVNgWy79psQ	4	601	3500	90		142	Visite réaliste de notre maison minimaliste
JaH5vyliif4	4	803	3500	300		142	Je t’en supplie, débarrasse-toi de ton bazar !
d4xYOPEkP9I	4	602	2900	300		142	6 habitudes minimalistes pour une vie plus simple
2kbl7gcGGWw	4	528	2900	120		142	7 règles qui vont transformer ta vie en 6 mois
DwrdUliJHXI	4	651	2800	150		142	La face cachée du minimalisme dont personne ne parle
9vPN1luVXsI	4	997	2800	30		142	La triste vérité sur le Black Friday
FmgO6Fpm5Lg	4	940	2500	300		142	20 Leçons tirées de l'essentielisme qui ont changé ma vie
JXU18mjIYSA	4	818	2300	90		142	J'ai arrêté ces 7 habitudes quotidiennes et ma vie s'est améliorée
6KjLwefpngU	4	686	2000	270		142	8 habitudes bibliques qui ont transformé ma vie
6p6FxEjD6bs	4	957	1800	210		142	Comment vraiment transformer sa vie en 90 jours
CrxSYfjW0_g	4	728	1700	120		142	9 astuces étonnantes pour mener une vie frugale (et ça marche vraiment !)
80yLl_5koes	4	532	1700	240		142	6 secrets à ne jamais révéler pour préserver ta tranquillité
2ZLFv80Poe0	4	680	1500	28		142	8 leçons tirées de 7 ans de minimalisme
goN3kBqHbzw	4	1293	1400	60		142	La révolte du « n’achetez rien » : comment ils ont détruit notre alimentation
Vs-JhDQ7fJY	4	265	72000	3285		143	12 astuces pour mieux réviser vos cours ! 💡
SENwr6IsADM	4	292	35000	3285		143	Comment bien mémoriser : la méthode du SEL
JHDGLAqgVWs	4	3866	15000	1825		143	25e en médecine en créant 11 545 flashcards (PASS, L.AS)
KYHjLFz_SwU	4	370	4700	2555		143	MYTHE Faut-il oublier 7 fois pour apprendre son cours ? - La Méthode Martinez
fAgW9RTsQAc	4	271	4300	2190		143	Sébastien Martinez - Les figures de l'Express
8-Whay4WQN8	4	1983	2800	1460		143	MEMO Talks #1 : La puissance des images mentales
kG2SoL23QbI	4	2037	2300	1460		143	MEMO Talks #2 : L'entraînement par récupération, la méthode la plus efficace pour apprendre !
sPU7EFTsVy4	4	3331	1900	1095		143	1ère en PASS et sportive de haut niveau la même année, témoignage ultra motivant !
cyJDHYZPdbk	4	2155	1900	1460		143	Le pouvoir des exemples concrets pour mémoriser des notions abstraites - MEMO Talks #4
LGRoadkAEec	4	3193	1900	1460		143	Isaline, Grand Admissible, sa méthode pour réussir médecine (PASS).
JQnrPDvTgPs	4	2819	1900	1460		143	Ne plus oublier avec les révisions espacées ! MEMO Talks #3
U4-OiB-KhFw	4	3002	1800	1095		143	Techniques de mémorisation pour enfants - MEMO Talks #7
sRzrXWTV1LM	4	2770	1600	1460		143	Elle se lève à 5h pour finir 37e en médecine ! P1 Memories #8
9c-aAkGXyN0	4	2745	1600	1460		143	"apprendre à apprendre" en CM1 - Interview enseignant
OeH6LTvlmVs	4	2954	1500	1460		143	Apprendre facilement du vocabulaire - MEMO Talks #5
Kx89hfSGiu8	4	2800	1500	1095		143	Lecture rapide, mythe ou réalité ? MEMO Talks #6
U-LclXLlXW0	4	2428	1400	1460		143	La méthode de Mathilde (26ème à Bordeaux) pour réussir ses études de médecine.
nrHK7bIHwXc	4	2378	1300	1460		143	De dernier de la classe à élève avocat !
kOmpVNjd5oo	4	2838	1300	730		143	30 min de concentration et 9e en PASS
AwCLVkxw3HQ	4	247	389000	3285		144	COMMENT GARDER SA MAISON PROPRE ET RANGÉE | Une Vie Simple et Zen
iJTQnyuNeHQ	4	693	300000	2555		144	8 HABITUDES POUR GARDER SA MAISON ÉPURÉE
A3cylXftaUI	4	928	210000	1095		144	20 CHOSES À JETER TOUT DE SUITE | DÉSENCOMBREMENT
mStVQg1ew9k	4	749	166000	1460		144	20 CHOSES À JETER TOUT DE SUITE | MINIMALISME
6Dsac_pBk_I	4	372	137000	2920		144	5 CHOSES QUE JE N’ACHÈTE PLUS | MINIMALISME
zTsKBw2O_zk	4	543	127000	2190		144	6 CHOSES QUE J’AURAIS AIMÉ SAVOIR AVANT DE DEVENIR MINIMALISTE
pfYJzhSuOQM	4	520	126000	730		144	8 IDÉES ORIGINALES POUR DÉSENCOMBRER SA MAISON FACILEMENT
x5VigEcGRmA	4	460	123000	1095		144	7 HABITUDES DE MOINS D'UNE MINUTE POUR GARDER SA MAISON RANGÉE
f0yMrn8ughI	4	1215	115000	730		144	20 CHOSES QUE JE N'ACHÈTE PLUS | MINIMALISME
EAX6UMePerY	4	873	114000	730		144	10 CHOSES À FAIRE POUR NE PLUS ÊTRE ESCLAVE DE SA MAISON | MINIMALISME
z81HoHqjh6s	4	425	101000	210		144	8 HABITUDES JAPONAISES POUR AVOIR UNE MAISON RANGÉE ET AGRÉABLE À VIVRE
Mo-1AY26eqc	4	609	95000	2190		144	9 ANS DE MINIMALISME | CE QUE J’AI APPRIS
fFYGRfp988Y	4	461	94000	3285		144	COMMENT ENFIN ARRIVER À JETER | Une Vie Simple et Zen
k9ix596RopA	4	275	92000	2555		144	LE BONHEUR DES CHOSES SIMPLES | MINIMALISME
DR0xn_RFO5c	4	469	92000	1825		144	7 ASTUCES POUR DÉSENCOMBRER SA MAISON PLUS RAPIDEMENT
rviGL18chn4	4	1142	87000	730		144	8 PRISES DE CONSCIENCE ESSENTIELLES POUR ACCÉLÉRER SON DÉSENCOMBREMENT
8h4VEFXGbD8	4	355	84000	3285		144	6 ASTUCES FUN DE DÉSENCOMBREMENT | MINIMALISME
XB0cY6TEFUs	4	953	78000	730		144	POURQUOI AVOIR UNE MAISON ENCOMBRÉE PEUT VOUS RENDRE MALADE ?
zwE9irAFeXk	4	688	77000	1460		144	6 ASTUCES POUR RÉDUIRE L’ENCOMBREMENT VISUEL | MINIMALISME
Jjb1nwvfRd4	4	1244	72000	730		144	10 RÈGLES SIMPLES À SUIVRE POUR POSSÉDER MOINS | MINIMALISME
tfmsv1tiZ38	4	716	71000	365		144	DÉSENCOMBREMENT EXPRESS | 12 ASTUCES POUR LES PERSONNES QUI MANQUENT DE TEMPS
qdR-jYDOH9s	4	434	71000	2190		144	DÉSENCOMBREMENT | 5 CHOSES À NE SURTOUT PAS FAIRE
e1y0tezZUAw	4	1248	71000	730		144	10 CHOSES À ENLEVER DE VOTRE VIE (CE NE SONT PAS DES OBJETS) | MINIMALISME
qtOfB-q43Wk	4	366	67000	2190		144	COMMENT RÉDUIRE SA CHARGE MENTALE | MINIMALISME
DgM1Q1pD1ik	4	797	64000	365		144	10 ASTUCES POUR TRIER UN ESPACE TRÈS ENCOMBRÉ (SANS PANIQUER) | DÉSENCOMBREMENT
t8TZsxRaewc	4	459	62000	1825		144	6 MAUVAISES HABITUDES QUI VOUS EMPÊCHENT D’AVOIR UNE MAISON MINIMALISTE
t0UnmnfWG18	4	812	62000	730		144	15 SIGNES QU’ON A FINI DE DÉSENCOMBRER SA MAISON
uP6AkOWejyY	4	663	61000	1095		144	7 ÉTAPES SIMPLES POUR SORTIR DE LA SURCONSOMMATION
i-dIzeYP9qk	4	429	60000	2555		144	L’ESSENTIEL ET RIEN D’AUTRE | LES 5 MEILLEURS CONSEILS DE FUMIO SASAKI
K9hWoKm_TtA	4	921	60000	1095		144	8 SIGNES QUE VOUS POSSÉDEZ TROP DE CHOSES | MINIMALISME
s6qo7G5xIIA	4	794	54000	730		144	6 AVANTAGES À VIVRE DANS UNE PLUS PETITE MAISON | MINIMALISME
aZnIM7KmygI	4	637	54000	2920		144	POURQUOI J’AI DÉCIDÉ DE DEVENIR MINIMALISTE ?
COZkYIssNIU	4	594	53000	730		144	8 HABITUDES DE MOINS D'UNE MINUTE POUR GARDER SA MAISON PROPRE ET RANGÉE
mkafEHOecKc	4	1081	51000	365		144	6 PIÈGES À ÉVITER POUR DÉSENCOMBRER PLUS FACILEMENT
51qg9sWeLlY	4	701	47000	1095		144	6 ÉTAPES SIMPLES POUR DÉSENCOMBRER SA MAISON
aEDXDqYX9q0	4	718	46000	1460		144	MINIMALISME = UNE THÉRAPIE PAR LE VIDE ?
Xng-Lx1cvb0	4	779	46000	730		144	COMMENT DÉSENCOMBRER SA MAISON PLUS FACILEMENT GRÂCE AU WABI-SABI ?
NQJjC7OJEmQ	4	598	46000	2190		144	DOMINIQUE LOREAU | LES 5 MEILLEURS CONSEILS DE L’ART DE L'ESSENTIEL
eT29afz29BM	4	1143	45000	730		144	7 MENSONGES QUI VOUS ONT CONDUIT À AVOIR UNE MAISON ENCOMBRÉE
W91DMDryCTI	4	1464	44000	60		144	DÉFI DÉSENCOMBREMENT | 31 CHOSES À JETER EN OCTOBRE
REfbjnpZvaE	4	194	44000	3285		144	COMMENT DÉSENCOMBRER SA MAISON | Une Vie Simple et Zen
6G-3IZuixaA	4	461	44000	3285		144	COMMENT DEVENIR MINIMALISTE | Une Vie Simple et Zen
Xxj4wquGIm8	4	392	43000	2920		144	LES 4 ERREURS À NE SURTOUT PAS FAIRE | MINIMALISME
DaqeXAtuOAE	4	413	43000	2555		144	LES 4 RAISONS QUI VOUS EMPÊCHENT DE JETER | MINIMALISME
G_Ha04WLhM0	4	1143	40000	730		144	10 CHOSES QUE VOUS REGRETTEREZ PLUS TARD SI VOUS N'ARRÊTEZ PAS MAINTENANT | MINIMALISME
YMxfT2aHYsI	4	634	39000	1825		144	LE BONHEUR EST DANS LE PEU | LES 5 MEILLEURS CONSEILS DE FRANCINE JAY
WXaz8ga4b2U	4	572	39000	1825		144	MINIMALISME | 5 BIENFAITS QUI VONT CHANGER VOTRE VIE
aiKRFOIrpOE	4	320	38000	2555		144	5 ASTUCES POUR AVOIR UNE CHAMBRE ÉPURÉE
1hxeJQfU-yc	4	638	38000	2190		144	L'ART DE LA SIMPLICITÉ | LES 5 MEILLEURS CONSEILS DE DOMINIQUE LOREAU
zxYlqHHLjHA	4	552	37000	2190		144	COMMENT LE MINIMALISME PEUT VOUS LIBÉRER DES PULSIONS ALIMENTAIRES
d4Yzv9n9AYQ	4	587	37000	1825		144	EFFET DIDEROT | POURQUOI ON EST DANS LA SURCONSOMMATION ET COMMENT EN SORTIR ?
YsrLkZnOaHM	4	1063	37000	365		144	DÉFI DÉSENCOMBREMENT | 30 CHOSES À JETER EN NOVEMBRE
sT1DimZQ_88	4	1448	36000	1460		144	COMMENT ARRÊTER DE VIVRE DANS LE PASSÉ GRÂCE AU MINIMALISME ?
kdS0s0jKs1Q	4	1102	36000	365		144	CES 10 PROBLÈMES COURANTS RÉSOLUS FACILEMENT GRÂCE AU MINIMALISME
WisB7Q7o_YQ	4	1279	35000	365		144	CES 13 CHOSES QUE VOUS DEVEZ ABSOLUMENT ARRÊTER D'ACHETER | MINIMALISME
Jv-47brjgVc	4	1698	34000	240		144	12 CHOSES QUI ONT CHANGÉ DANS MA VIE QUAND J'AI RÉDUIT MA CONSOMMATION | MINIMALISME
5RayMHkua4M	4	364	34000	2555		144	5 FAÇONS DONT RANGER VA CHANGER VOTRE VIE | MARIE KONDO
qIeqhnAf9Do	4	519	33000	1825		144	DÉSENCOMBREMENT | POURQUOI FAIRE LE TRI AVANT DE MOURIR EST IMPORTANT ?
YthGrx0fzwk	4	441	33000	2190		144	4 CONSEILS POUR FAIRE DU TRI AVANT UN DÉMÉNAGEMENT
QIMeCiNp56c	4	1167	33000	120		144	5 LOIS « SECRÈTES » POUR DÉSENCOMBRER SA MAISON PLUS FACILEMENT
wAiUritGKaI	4	870	32000	365		144	DÉSENCOMBREMENT : 6 VÉRITÉS DIFFICILES QUE VOUS DEVEZ ABSOLUMENT CONNAÎTRE !
h3ht59xP6aE	4	856	32000	1460		144	DÉSENCOMBREMENT | COMMENT FAIRE LES BONS CHOIX ?
bLcwZFcqawg	4	1477	32000	90		144	10 OBJETS TENDANCE EN 2026 QUE JE N'ACHÈTERAI PAS | MINIMALISME
S7I_n_6-VUQ	4	1299	32000	730		144	10 BONNES RAISONS DE RÉDUIRE SA CONSOMMATION | MINIMALISME
x_QvtuHH7d0	4	1120	31000	1095		144	DOMINIQUE LOREAU | LES 10 MEILLEURS CONSEILS DE L’ÉLOGE DE LA LÉGÈRETÉ
wKzwPk30LEA	4	963	31000	730		144	DÉSENCOMBRER SES SOUVENIRS = METTRE SON PASSÉ À LA POUBELLE ?
sXGNdekywKA	4	1176	31000	730		144	10 DÉFIS À SURMONTER POUR DEVENIR MINIMALISTE
o4R8Vf93dpU	4	903	31000	365		144	12 OBJETS QUE JE NE POSSÈDE QU'EN UN SEUL EXEMPLAIRE | MINIMALISME
VPCdAE8eI18	4	208	31000	3285		144	COMMENT ARRETER LES ACHATS COMPULSIFS | Une Vie Simple et Zen
SF2Lz6u5NeY	4	909	31000	365		144	CES 3 CHOSES QUE VOUS DEVEZ ARRÊTER DE PORTER (À TOUT ÂGE) | MINIMALISME
k_0hkMX7d2M	4	929	30000	1095		144	COMMENT CRÉER UNE VIE DONT VOUS N'AVEZ PAS BESOIN DE VOUS ÉCHAPPER ?
ZTsFl8fL_68	4	963	30000	300		144	26 CHOSES À JETER EN 2026 | DÉSENCOMBREMENT
08KIyP16g4c	4	1671	30000	90		144	BIENTÔT 40 ANS : 7 CHOSES QUE J'AURAIS AIMÉ COMPRENDRE PLUS TÔT | UNE VIE SIMPLE ET ZEN
y53NFABvfmQ	4	1133	27000	30		144	BIENTÔT 40 ANS : 7 CHOSES QUE J'AURAIS AIMÉ COMPRENDRE PLUS TÔT (PARTIE 2) | UNE VIE SIMPLE ET ZEN
X_6FB8k6VRY	4	725	27000	1460		144	5 LIVRES QUI ONT CHANGÉ MA VIE
IO9bIE6BSBE	4	540	27000	2920		144	4 LIVRES SUR LE MINIMALISME À LIRE ABSOLUMENT !
AvNtZGsDv3U	4	995	27000	270		144	7 PLAISIRS AUXQUELS J'AI RENONCÉ POUR SIMPLIFIER MA VIE | MINIMALISME
VklgsbJcYIY	4	546	26000	2190		144	LES POINTS NÉGATIFS DU MINIMALISME | MON AVIS
y4V6PioRWAo	4	1050	25000	365		144	12 HABITUDES QUI VOUS STRESSENT SANS QUE VOUS VOUS EN RENDIEZ COMPTE | MINIMALISME
qvdn8AGHbbQ	4	699	25000	730		144	EFFET DE DOTATION | POURQUOI ON A TANT DE MAL À DÉSENCOMBRER SA MAISON ?
iIHeUsmnWLs	4	1027	25000	730		144	CONSOMMATION : 8 PIÈGES COURANTS QUI VOUS EMPÊCHENT DE VIVRE MIEUX AVEC MOINS
81t_675xIPs	4	998	25000	730		144	COMMENT SE PROTÉGER DE LA VIOLENCE DE NOTRE ÉPOQUE | MINIMALISME
WgUQfnh-c6Q	4	1166	24000	730		144	5 CONSEILS POUR ALLÉGER SA CHARGE MENTALE | ORGANISATION
SLqwOfzcfV8	4	297	23000	2920		144	LES OBJETS QUE JE GARDE | DÉSENCOMBREMENT
5_c2l-ioeFU	4	442	22000	3285		144	J’ai lu | LA MAGIE DU RANGEMENT DE MARIE KONDO | Une Vie Simple et Zen
o3EuTGiUCo8	4	346	21000	2920		144	COMMENT GAGNER DU TEMPS GRÂCE AU MINIMALISME
aknKHOA2FB4	4	1130	21000	1095		144	COMMENT SE LIBÉRER DES PULSIONS D'ACHAT GRÂCE AU MINIMALISME
KAJ1UX37vXo	4	523	21000	2555		144	5 RAISONS DE REGARDER L’ART DU RANGEMENT AVEC MARIE KONDO | NETFLIX
1UGqY5Wwhnk	4	486	21000	2920		144	COMMENT LE MINIMALISME A CHANGÉ MA VIE
-yZ3v_iKB7c	4	901	21000	1095		144	LE MINIMALISME EST-IL FAIT POUR TOUT LE MONDE ?
J7T87IRKPFs	4	1188	20000	365		144	IL S'EST DÉBARRASSÉ DE TOUS SES OBJETS EN 1 AN | L'HISTOIRE INSPIRANTE DU MINIMALISTE FUMIO SASAKI
utuMWKx8vEU	4	349	19000	1825		144	5 SIGNES PLUTÔT SURPRENANTS QUI MONTRENT QUE VOUS ÊTES BIEN MINIMALISTE
sBYrhsk2H7g	4	308	19000	2190		144	MINIMALISME | PAR OÙ COMMENCER ?
jzSja8Sjzmk	4	473	19000	2555		144	QUE FAIRE DES OBJETS DONT ON NE SE SERT PLUS ? | DÉSENCOMBREMENT
XZ7PljAleI4	4	377	19000	3285		144	COMMENT FAIRE LE TRI DANS SES RELATIONS | MINIMALISME
VkbYqU2l0KY	4	403	19000	2555		144	MINIMALISME : COMMENT SAVOIR SI ON VA TROP LOIN ?
O9Oma-m75c0	4	802	19000	365		144	COMMENT DÉSENCOMBRER SA MAISON PLUS FACILEMENT GRÂCE À L'OOSOUJI ?
CtS3jLUV14g	4	318	19000	2555		144	MA ROUTINE BEAUTÉ MINIMALISTE
CdZXiajuEgo	4	613	19000	300		144	8 CHALLENGES MINIMALISTES POUR ALLÉGER SA MAISON (ET SON ESPRIT) | DÉSENCOMBREMENT
BCTtk-DNvzA	4	389	19000	2190		144	POURQUOI LES MINIMALISTES SONT-ILS PLUS HEUREUX ? | MINIMALISME
SFOHXRlUydw	4	579	18000	730		144	8 LEÇONS DE STOÏCISME POUR SE DÉTACHER FACILEMENT DES OBJETS | MINIMALISME
LrKWDN-RbrE	4	851	18000	120		144	15 ANS DE DÉSENCOMBREMENT : SI JE RECOMMENÇAIS À ZÉRO, VOICI CE QUE JE FERAIS
I24eaLPomfo	4	612	18000	1825		144	MINIMALISME | 5 CHOSES À RETENIR DU LIVRE DE THE MINIMALISTS + MON AVIS
VP91x440Rmw	4	8325	2300000	2190		145	Conférence intégrale : "la sagesse toltèque" avec Gabin Bellet
_HYfGDE_qeI	4	7077	589000	3285		145	Conférence intégrale : le changement - Gabin Bellet
Z2kkC3Bc9Qg	4	455	377000	2190		145	Comment sortir des conflits et mieux vivre nos relations ? Thomas d'Ansembourg
AFA3JYbszxs	4	8081	312000	1825		145	Découverte de l'Ennéagramme avec Gabin Bellet & Stéphane Damour
usiZcRzIlyQ	4	401	249000	2190		145	Le chacal et la girafe en Communication Non Violente - Thomas d'Ansembourg
GcbuDiPcywE	4	7763	229000	3285		145	Conférence intégrale : "organisation et gestion du temps" - Gabin Bellet
hEpz-3057Ok	4	7904	212000	3650		145	Conférence intégrale : l'intelligence émotionnelle - Gabin Bellet
mMxt0YGP7Fs	4	227	188000	2190		145	Comment sortir de la mécanique de la violence ? Thomas d'Ansembourg
tTMNpXBLmy4	4	393	187000	2190		145	Savons-nous écouter ? Thomas d'Ansembourg
W8t5-tW_FaM	4	367	169000	2190		145	Comment se libérer des "il faut, je dois" ? Thomas d'Ansembourg
4ohH7q2JLAU	4	340	159000	2190		145	Comment se libérer d'une croyance limitante ? Thomas d'Ansembourg
m81GG7TN4wM	4	199	113000	2190		145	Comment reconnaître vos besoins pour aller vers la vie que vous souhaitez ? Thomas d'Ansembourg
G4FSD1rpELE	4	414	91000	2190		145	Comment se relier à nos sentiments (et ce qui nous en empêche) ? Thomas d'Ansembourg
-tjnw43IgDk	4	4258	89000	1460		145	Couple, Amour & Relations avec Thomas d'Ansembourg et Gabin Bellet
ceOCaA-r70k	4	6026	85000	1095		145	Apprendre à faire des choix pour vivre la vie qui nous inspire - Thomas d'Ansembourg et Gabin Bellet
MrEg67_traY	4	267	82000	2190		145	La relation d'abord, le résultat ensuite - Thomas d'Ansembourg
qRi4X8NGGrs	4	230	76000	2190		145	Mieux comprendre vos émotions - Thomas d'Ansembourg
H51cAXjJ8p8	4	399	71000	2190		145	Suivre votre fil rouge et votre élan de vie - Thomas d'Ansembourg
VWN_lwkeMaE	4	180	63000	2190		145	Mise en garde à l'utilisation du langage CNV - Thomas d'Ansembourg
KSyysFdlZuQ	4	368	56000	2190		145	Les clés d'une demande en CNV - Thomas d'Ansembourg
ELcvduDvIM0	4	271	56000	2190		145	Observer sans juger - Thomas d'Ansembourg
4WS7Cu-99N0	4	6871	50000	1095		145	Apprendre à se ressourcer - Thomas d'Ansembourg et Gabin Bellet
PLN2VADy3MU	4	4017	47000	3285		145	"Les super-pouvoirs de l'optimisme" - Conférence intégrale en entreprise - Gabin Bellet
cQZsNt2NjzM	4	401	31000	2190		145	"Que votre parole soit impeccable" - Le 1er accord toltèque expliqué - Gabin Bellet
mRnRyu3qbxA	4	6855	30000	730		145	Oser vivre pleinement sa vie avec Thomas d'Ansembourg et Gabin Bellet
Q1A9Ttceatk	4	6180	29000	730		145	De la confrontation à la connexion : résoudre les conflits sans violence - Thomas d'Ansembourg
0pdiUursNZA	4	5497	28000	1460		145	Découverte de la CNV avec Thomas d'Ansembourg et Gabin Bellet
jOFH-e9RL0U	4	7947	27000	1095		145	Se transformer pour transformer le monde avec Thomas d'Ansembourg, Isabelle Desplats et Gabin Bellet
rJfHfXG6CR4	4	6494	26000	365		145	Trouver ce qui nous rend vraiment heureux - Thomas d'Ansembourg et Gabin Bellet
X8iMb81OHCc	4	6658	25000	1095		145	Limites, pièges et illusions dans la pratique de la CNV - Thomas d'Ansembourg et Gabin Bellet
TU9FyCwon_Q	4	620	25000	2190		145	"Ne pas prendre les choses personnellement" - Le 2e accord toltèque expliqué - Gabin Bellet
_EnW3f82AhE	4	1888	22000	2555		145	Échange avec Olivier Clerc : La guérison des blessures du coeur
Zbq6RV98qeQ	4	983	21000	3285		145	Les 5 mots magiques du changement - Gabin Bellet
Y-i3TVIgXOo	4	5848	20000	1095		145	Gérer les tensions et les conflits sans violence - Échange avec Thomas d'Ansembourg et Gabin Bellet
mbHu5qOVqAc	4	277	17000	3285		145	L'histoire des gros cailloux
xQqPIoTE3G0	4	7144	16000	365		145	"Notre vie a-t-elle du sens, nous fait-elle envie ?" avec Thomas d'Ansembourg et Gabin Bellet
BDBPygE8iYU	4	599	16000	2190		145	"Ne faites pas de suppositions " - Le 3e accord toltèque expliqué - Gabin Bellet
HoXwRpj_t3c	4	5417	15000	1460		145	CNV & Éducation avec Thomas d'Ansembourg et Gabin Bellet - Soirée d'échange
QWqffXQbiR0	4	635	14000	2190		145	Le pardon au cœur de la sagesse toltèque - Gabin Bellet
vu9AFzaE4cE	4	523	12000	4015		145	Comment pratiquer la méditation de pleine conscience ?
56B0eDCUbZk	4	6403	12000	730		145	Découverte de l'IFS (Internal Family Systems) avec Isabelle Desplats et Gabin Bellet
Ixub47mjzzk	4	7971	11000	365		145	Le pouvoir du Pardon : traverser les émotions difficiles - Olivier Clerc et Gabin Bellet
wYhA9VziW7k	4	6140	10000	730		145	Réenchanter le monde avec Thomas d'Ansembourg et Gabin BELLET
8XiBOQd5tZ4	4	6697	9600	150		145	Pourquoi est-ce si difficile de ralentir ? Thomas d'Ansembourg & Gabin Bellet - Soirée d'échange
c3Jl6wX04rk	4	237	9500	2190		145	"Soyez sceptique, mais apprenez à écouter" - Le 5e accord toltèque expliqué - Gabin Bellet
sCaJYLzYRy8	4	184	9100	2190		145	"Faites de votre mieux" - Le 4e accord toltèque expliqué - Gabin Bellet
ZJmAZQiCrn8	4	2559	7500	4015		145	La méditation et la pleine conscience par Gabin BELLET - Emission complète
xXo8r1AMavM	4	2812	6900	2190		145	Échange avec Gregory Mutombo : Mort, maladie et instinct de survie
mX1tZ9gsDmw	4	523	5500	2555		145	Les bienfaits du pardon - Olivier Clerc
QUUF5TjrvaA	4	940	5100	3285		145	Les voleurs de temps - Gabin Bellet
SrwR581gvrA	4	7726	4700	180		145	"Le Pardon à Soi : en finir avec nos guerres intérieures" - Olivier Clerc et Gabin Bellet
-n7YFgAPleY	4	393	4000	3285		145	1 - La loi de Pareto - Gabin Bellet
pBRjUgn21x8	4	281	3700	3285		145	Les 2 ingrédients secrets de l'optimisme - Gabin Bellet
OfkkcZzsF5Y	4	765	3700	3285		145	Les 5 mots magiques de l'efficacité - Gabin Bellet
svHD64ZX9pE	4	342	3600	4015		145	Les bienfaits de la méditation de pleine conscience
FZIZlUeRwPM	4	223	3100	4015		145	Les 3 formes de pratique de la pleine conscience
_FuBR8zD91o	4	413	2700	3650		145	La peur - Intelligence émotionnelle - Gabin Bellet
JCZICvtiX3U	4	1303	1300000	1095		39	Comment Maîtriser l'Art du Leadership | 7 Qualités de Leadership à Avoir - Brian Tracy en Français
28W6I5N2BGI	4	1240	903000	1095		39	RESTE CONCENTRÉ. - Profond Discours de Motivation en Français
6Tct2mVwTLk	4	1196	880000	365		39	Le Système Japonais qui Détruit N’importe Quelle Mauvaise Habitude (Philosophie Kaizen)
qzPlutqbn90	4	1157	863000	1460		39	3 Étapes vers le (vrai) Développement Personnel - Jim Rohn en Français (Motivation)
9b36m9Rqxhs	4	634	841000	1825		39	Le Discours Qui Vous Rendra DUR - La meilleure vidéo de motivation de tous les temps ! Dan Pena
epcE3OLqVyo	4	772	812000	1460		39	Marc Aurèle - Comment Construire l'Autodiscipline (10 leçons importantes du Stoïcisme)
WjjJ75_I7pI	4	1336	636000	1095		39	Les 7 Secrets de la DISCIPLINE pour RÉUSSIR selon Brian Tracy en Français
s8tOj43JC-o	4	969	613000	1460		39	Comment Maîtriser l'Art de la Gestion du Temps - Jim Rohn en Français
TQQ9ff63tss	4	2845	570000	330		39	Forcez-vous à ORGANISER votre VIE 🧠 | Brian Tracy Français
BzzDzTIlVko	4	1297	567000	1095		39	Détruisez vos Pensées Négatives - RÉVEILLEZ-VOUS POSITIF - Motivation du Matin
h4yeslL7NRQ	4	545	516000	1460		39	Citations Légendaires de Madara Uchiha - Révélations sur la Philosophie de Vie dans Naruto (VF)
hsvaC9Hx3SY	4	1525	511000	210		39	Elle a appliqué cette règle ancestrale en silence… et finit par amasser une fortune
CI55DJ8yqYk	4	1056	509000	1460		39	Maîtriser l'Art de la Discipline - Le DÉCLIC d'une VIE | Vidéo de Motivation Jim Rohn en Français
7-nFL84GfUA	4	642	500000	1460		39	7 Habitudes SUBTILES qui vous Rendent Mentalement Fort
9aKB3ljmXVI	4	819	472000	1460		39	Cette Astuce Simple vous Rendra Motivé Tous les Jours (Infaillible)
oXVAtXvmfoA	4	835	387000	270		39	Comment ne plus se sentir constamment fatigué : La méthode énergétique Musashi
2Pb0zRgt9w8	4	1889	377000	330		39	Comment Réussir quand Personne ne Croit en Toi - Brian Tracy en Français
a3VYQIe-5_8	4	1246	359000	1460		39	Ne Soyez pas Victime de votre Propre Esprit ! - Vidéo de Motivation de Jim Rohn en Français
v3Uaivuq6MA	4	629	355000	1825		39	REGARDEZ ÇA TOUS LES JOURS - Discours de Motivation d'Oprah Winfrey en Français (VOUS DEVEZ LE VOIR)
zDk8iGBeg8g	4	815	347000	1095		39	ÉCOUTEZ CECI TOUS LES MATINS POUR CONQUÉRIR VOTRE JOURNÉE ! - Vidéo Motivation du Matin Positive
CVlBoaQMjaU	4	764	334000	1460		39	Utilisez la Paresse à votre Avantage - La Règle des 20 secondes
2lTB177x8L4	4	809	329000	330		39	8 Petites Habitudes Japonaises qui font une Énorme Différence
c814eWsvnfM	4	656	322000	1460		39	10 Habitudes pour Développer une Confiance en soi Inébranlable
5ywwMprx3WE	4	1022	320000	1460		39	L'objectif de la vie est d'Agir - Discours Légendaire de Jim Rohn en Français
Mbd3rNVoB74	4	1349	305000	1460		39	Soyez un Étudiant, Pas un Suiveur - Jim Rohn Développement Personnel en Français (Incroyable Leçon)
LPC6Xi4y5NM	4	2159	297000	1095		39	Comment Développer la DISCIPLINE (pour de bon) - Jim Rohn en Français (comment être discipliné)
nA2BybWfBSo	4	1406	288000	1095		39	Comment Reprogrammer votre Esprit pour Réussir (Selon 9 Lois Mentales Découvertes) Brian Tracy
XSvJQYZKvio	4	868	285000	1095		39	Pourquoi Vous DEVEZ Garder vos Objectifs SECRETS ! (+4 clés pour fixer un objectif par Brian Tracy)
opMHheGvmdE	4	586	282000	1460		39	Le Pouvoir du Silence : Pourquoi les Gens Silencieux Réussissent
KceGo5_u0vw	4	916	280000	1460		39	5 Étapes pour Passer de la Moyenne à l'EXTRAORDINAIRE ! - Vidéo de motivation Jim Rohn en Français
DGbeiXxlBRE	4	570	279000	1460		39	54 Citations Peaky Blinders de Confiance en soi & Philosophique pour les Vainqueurs (en Français VF)
r5qOiyYNw1w	4	593	270000	1825		39	Pour Ceux qui Avancent Seuls - MOTIVATION LOUP SOLITAIRE EN FRANÇAIS
dSMrrB3C6U4	4	617	264000	1825		39	Napoleon Hill : Les 10 Règles de l'Auto-Discipline (A VOIR ABSOLUMENT !) en Français
pgcr9GQ7U8M	4	1051	263000	1095		39	L'ÉTAT D'ESPRIT DE L'ENTREPRENEUR - Meilleure Vidéo de Motivation Entrepreneur Français
mmk-tqn5xkI	4	1250	253000	1460		39	Le Changement de Vie Commence par l'Éducation, Pas par l'Inspiration - Jim Rohn en Français Motivati
c6gCTdKQmMQ	4	1295	250000	1460		39	10 Leçons de Vie de Friedrich Nietzsche (Existentialisme)
Zey9guhby6M	4	993	240000	365		39	Le niveau de force mentale et physique le plus terrifiant (Miyamoto Musashi)
lbhj0-AETnQ	4	1207	231000	1825		39	10 Compétences Difficiles à Apprendre mais RENTABLES pour TOUJOURS
Fx1keTZ7fRc	4	3490	226000	240		39	Ruinée à 58 ans, elle n’avait RIEN : La règle du 1% qui a sauvé sa vie
SGSXtsQelbA	4	654	222000	1460		39	Contrôlez vos Émotions - Ces 4 Émotions Vont Transformer Votre Vie | Jim Rohn Motivation en Français
tYI4D0d14xA	4	984	214000	1460		39	Sénèque - 10 Façons pour Gérer son Temps (Stoïcisme)
nR5BZbOHw9E	4	955	211000	1460		39	12 Habitudes Choquantes des Personnes qui Réussissent
np_r_HKgLP8	4	1637	206000	1095		39	Confiance en Soi Immédiate : Vous Ressortirez Transformé de Cette Vidéo - Motivation Estime de Soi
BjhoAEt_5Gs	4	1230	203000	1460		39	15 Conseils pour Gérer son Temps - Jim Rohn en Français
R11X7udkPOY	4	986	201000	365		39	La Technique Japonaise qui Élimine Toutes les Distractions – Ichigo Zamay
RcSiwU1CF_s	4	1162	195000	1460		39	Comment Réaliser votre Plein Potentiel dans la Vie - Philosophie Jungienne (Carl Jung en Français)
sKWBfniugUQ	4	739	192000	1825		39	"Posséder ces Actifs et Vous Ne Travaillerez Plus Jamais" - Robert Kiyosaki en Français
m-JhkMfzIDQ	4	765	189000	300		39	La vie expliquée en 12 minutes
aHRT8hMmz7w	4	849	182000	1460		39	L'AMOUR DE SOI - ÉCOUTEZ ÇA TOUS LES JOURS ! - Motivation Positive du Matin en Français
IkeyZXvvbGw	4	1227	162000	1095		39	JE N'ABANDONNERAI PAS ! - Motivation à TOUTE ÉPREUVE Discours en Français
ztHF_7vBKpc	4	2156	157000	270		39	9 Habitudes Japonaises pour Bâtir une Richesse Tranquille (sans chance, sans stress)
UejLt8xR5-o	4	703	152000	1825		39	Les 7 Habitudes des Personnes TRÈS Efficaces (voici comment être productif pour de bon !)
v6BXCdZXgm4	4	1141	151000	1460		39	Comment Nourrir Votre Esprit pour le Succès - Jim Rohn en Français Développement Personnel
fT6LfZDMKwY	4	1512	150000	1095		39	Personne Ne Le Fera Pour Vous ! - David Goggins en Français Motivation
gfk_pgWdf4g	4	1064	149000	1460		39	Socrate - Comment Développer la Maîtrise de Soi (Scepticisme Socratique)
HpprdQsmyr8	4	3985	147000	180		39	25 Petites Habitudes Japonaises qui Nettoient ton Corps, ton Esprit et ta Vie
HB2nB_dUcc0	4	1117	147000	1095		39	L'Art d'une Communication Efficace | Maitriser Cette Redoutable Compétence - Brian Tracy en Français
7XKffFHZ1fU	4	863	147000	1460		39	3 Choses que Vous Devez Faire Tous les Jours - Jim Rohn Motivation en Français
kbv__iAev34	4	1222	142000	1095		39	Si Cela Ne Vous Motive Pas, Rien Ne Le Fera - Meilleure Vidéo Motivation, Oprah Winfrey en Français
CGnyxUdLHUQ	4	827	142000	365		39	Le niveau de discipline le plus extrême que vous ayez jamais vu
WrV5g_tX-mA	4	1088	139000	1460		39	Friedrich Nietzsche - Comment se trouver soi-même (Existentialisme) en Français
0FvdbWdPVtE	4	406	139000	365		39	Pourquoi certains dorment 5h et se réveillent pleins d’ÉNERGIE (et pas toi)
V_kDqyRjnl8	4	1151	138000	1095		39	20 Minutes pour les 20 Prochaines Années de Votre VIE - Vidéo Inspirante & de Motivation en Français
7YT6eBV0EEA	4	781	130000	1460		39	Ces citations de Jim Rohn changent la vie ! (Vidéo de motivation Jim Rohn en Français)
CMcIbutZxhY	4	1082	127000	1460		39	Comment Éliminer le Doute de Soi pour Toujours & Le Pouvoir de Votre Esprit Inconscient - Peter Sage
PpTgx1xEqU0	4	1018	122000	1460		39	Augmenter la Concentration et la Productivité - Leçon & Puissante Motivation de Jim Rohn en Français
eyno05B_QSQ	4	849	119000	1825		39	Après avoir regardé ceci, votre cerveau ne sera plus le même - Dr. Lara Boyd en Français
BAdw1hXJaUg	4	2384	117000	180		39	Ruiné à 60 ans, il a appliqué cette règle japonaise… et tout a changé
_EEl7fGAQy8	4	620	116000	730		39	8 Habitudes Japonaises Simples qui Rendront votre Vie Bien Meilleure !
SQN69g8qgoc	4	1228	113000	1095		39	Construire la Confiance en Soi est une Compétence - Jim Rohn Autodiscipline en Français
3XDfPf7osX4	4	1240	106000	1460		39	12 Leçons de Stoïcisme qui vont Immédiatement Changer Votre Vie - Ryan Holiday en Français
z1nW3kQgFQc	4	2050	105000	365		39	Maîtrisez-vous et vous maîtriserez votre vie. (Philosophie de Miyamoto Musashi)
r4YGGUJbMEY	4	660	105000	240		39	La Méthode Japonaise pour Développer un Cerveau Performant dès le Plus Jeune Âge (Validée)
Y_E2RlCNvBE	4	1504	105000	730		39	Cette Habitude (peu connue) vous Permettra d'Atteindre vos Objectifs à 100%| Bob Proctor en Français
8vJbb7xZLoE	4	1411	105000	240		39	10 Règles Financières que tu ignores (et qui te RUINENT)
V8DXvIhMdtE	4	1067	102000	270		39	N’importe quel PARESSEUX qui fait ça devient DISCIPLINÉ en 30 jours
GEyn-nzqiNo	4	1089	102000	1095		39	LEVEZ-VOUS ET FAITES-LE ! - Vidéo de Motivation en Français (Discours Motivation Français)
Q1nhb7wbmH0	4	437	101000	1095		39	SACRIFICE = SUCCÈS - Vidéo de Motivation en Français
ja0tyqj342k	4	671	100000	1460		39	AUTODISCIPLINE CONSTANTE - Un Puissant Discours de motivation par Jim Rohn en Français
hPmIsa7d1KE	4	407	100000	365		39	Le SEUL Choix qui Déterminera vos 5 Prochaines Années
ZBvfa1DMdlw	4	632	99000	1460		39	20 Principes à Suivre pour Obtenir Tout ce que Vous Voulez dans la Vie ! - MAÎTRISEZ CECI !
OEWWh8iPNvU	4	623	98000	1825		39	10 Choses Qui Vont Immédiatement Changer Votre Vie - Jim Kwik en Français
evcjRfjHyAM	4	1342	94000	1460		39	10 Leçons de Vie du Bouddha en Français (Bouddhisme)
VkL_NhBCtl0	4	679	94000	1095		39	LEVE-TOI ET BOUGE LES CHOSES MAINTENANT. - Discours de Motivation en Français
z2zyUjd9vwA	4	1478	93000	1095		39	Prenez la Décision de Savoir QUI vous Deviendrez dans la Vie - Jim Rohn en Français (Motivation FR)
ozwPRzsMNyU	4	985	88000	730		39	La SEULE Façon pour se Fixer et Atteindre un Objectif à COUP SUR ! - Jim Rohn Motivation en Français
T5k4GwoAdNI	4	604	88000	1825		39	Comprenez ceci et vous réussirez tout ce que vous voulez ! - MANTAK CHIA en Français
VzRjRS37DhA	4	1017	87000	330		39	Le secret japonais ancien pour apprendre n’importe quoi 10X plus vite (Shuhari)
rCZ0o4SEKJ8	4	759	85000	365		39	La vie est courte... (Voici comment la vivre intelligemment)
oA82tbx9CaA	4	420	85000	240		39	9 Habitudes que les Japonais Font en Silence pour Rester Minces (Sans Gym)
CPy7qZSqIDI	4	1078	83000	1095		39	Ces Conseils de Vie par Brian Tracy Changeront Votre Vie à Jamais ! - Discours Bluffant en Français
z8JOtkRS4KM	4	677	80000	1825		39	Le Conseil ULTIME de Jack Ma pour les Étudiants et les Jeunes - COMMENT RÉUSSIR DANS LA VIE
rgy_VgmLfrU	4	1698	79000	1095		39	Surmonter les Difficultés de la Vie : La Méthode Efficace - Tony Robbins Motivation en Francais
D-xkzC3gkE0	4	669	79000	1460		39	7 Astuces Psychologiques pour Construire une Confiance Inarrêtable
85RDSIBuKeE	4	672	79000	1825		39	QUI VOULEZ VOUS ÊTRE ? - Meilleure Vidéo de Motivation pour les Étudiants et la Réussite dans la Vie
OFLN50WWeyw	4	639	78000	1460		39	10 Habitudes pour Devenir Mentalement plus Fort (Résultats Incroyables !)
FWttx3vZNC0	4	1135	78000	1095		39	18 Minutes qui Vont Changer Radicalement Ta Vie pour TOUJOURS ! - Earl Nightingale en Français
OxctAiqD8WA	4	435	77000	1460		39	Si vous faites cela tous les jours, ce n'est qu'une question de temps avant que vous ne réussissiez
HPu5xXTZnp4	4	614	77000	1095		39	Sortir de sa Zone de Confort AUJOURD'HUI avec Ce Discours DUR ! - Motivation Dan Pena en Français
5azmSbwdbOo	4	1247	75000	1460		39	Comment Transformer un RIEN en Quelque Chose - Discours de Motivation de Jim Rohn en Français
n71at1Sipck	4	766	74000	1095		39	La SEULE vidéo à Regarder pour Réussir en 2024 - Jim Rohn en Français Développement Personnel
3uy4lRUE4Kk	4	1216	73000	1460		39	7 Choses à Faire le Soir (Routine du Soir du Stoïcisme) - Marc Aurèle en Français
tIAjQiLQXb8	4	1066	72000	730		39	Il est temps de préparer vos 10 prochaines années - Jim Rohn Motivation Français
PnzlQBERvvc	4	869	72000	300		39	La méthode japonaise qui transforme la paresse en productivité
onRWBwy97wY	4	507	70000	1095		39	TRAVAILLE PLUS DUR QUE TOUT LE MONDE - Vidéo de Motivation en Français
nS_j6PsvCks	4	967	70000	1095		39	Attirer Tout Ce Que Vous Voulez (Résultats Époustouflants !) - Jim Rohn Autodiscipline en Français
77qZ1BVyBJM	4	922	70000	1460		39	Le Secret pour Devenir Mentalement Fort | Amy Morin en Français
1e1z64iOV-w	4	1075	67000	365		39	Pourquoi Ton Cerveau Déteste la Discipline (et comment changer ça)
uyp4pf9c2fE	4	1003	66000	270		39	30 habitudes qui ont (discrètement) transformé ma vie
JF_aNEtt0AA	4	482	66000	1095		39	NE GASPILLEZ PAS VOTRE TEMPS ! - Meilleure Vidéo de Motivation pour Réussir (en Français)
E3mrii2Ya8s	4	767	66000	1825		39	Pour changer votre vie, vous devez d'abord apprendre ceci ! - Révélation de Joe Dispenza en Français
-D0I421OqBY	4	554	66000	1095		39	5 Règles à Suivre qui Vont Changer votre Avenir - Simon Sinek en Français
rrVYEZjBB0I	4	1114	65000	1460		39	La CLÉ pour la Transformation de Soi - Robert Greene en Français
rQ4yctVmJWI	4	914	64000	1095		39	Ces Paroles Vous Mèneront au Succès en Quelques Mois Seulement ! - Jim Rohn Motivation en Français
mB3xq7hNHpQ	4	484	63000	1460		39	12 Principes que la Plupart des Gens Mettent une vie ENTIÈRE à Apprendre
x0kITeVJCbQ	4	529	62000	730		39	Comment être Discipliné comme un Chef Militaire - Discipline = Liberté Résumé Français Jocko Willink
DG7pqytVGuk	4	370	62000	1095		39	TU DOIS REPRENDRE LE CONTRÔLE DE TA VIE ET ​​DEVENIR SÉRIEUX CETTE FOIS - Motivation en Français
7zgqIGRXS5o	4	814	62000	1460		39	Il n'y a RIEN de plus Puissant qu'un Être Humain qui a un BUT ! (Vidéo de Motivation en Français)
oedTcNKxmpA	4	589	58000	1460		39	10 Signes qui Prouvent que vous Êtes Mentalement Fort
76ZVYJUVY8A	4	625	58000	1460		39	DETOX de DOPAMINE : Comment Réinitialiser votre Cerveau pour Réussir
yDP7Vc29ovY	4	541	57000	365		39	Construis un mental si fort qu’il fera peur aux gens
ZM_3f97Ii-w	4	647	57000	1095		39	Brian Tracy Explique Comment N'importe Qui Peut Réussir en Programmant son Esprit (en Français)
6l32kCEe3Ps	4	965	57000	1460		39	Marc Aurèle - Comment Développer votre Confiance en Vous (Stoïcisme)
ujnIkJymejs	4	543	56000	270		39	Cette ASTUCE MILITAIRE vous fait DORMIR en 120 SECONDES (essayez-la aujourd’hui)
6zb2Qx9q2qY	4	507	56000	1460		39	Vivre une vie simple et tranquille - La philosophie d'Henry David Thoreau
d71agmqxzmY	4	886	55000	1460		39	Soyez Constant dans vos Disciplines - Vidéo de motivation de Jim Rohn, Brian Tracy et Simon Sinek
P3tVuCcXha4	4	748	55000	1825		39	Le Stress vous TUE. Voici pourquoi et ce que vous pouvez faire (Dr. Joe Dispenza en Français)
N272qaemt2k	4	2103	275000	30		146	J’ai classé les 7 meilleurs orateurs politiques français
eJdBqsMvZpQ	4	1803	211000	1460		146	Formation prise de parole en public gratuite : comment bien parler en public sans stress
dVht5KrqEvA	4	2115	168000	1460		146	Conférence n°1 - L'art de la prise de parole en public
CuAzcd5d6Ek	4	1810	133000	240		146	Les 8 types d'orateurs (et lequel tu es vraiment)
x8h9QheNUts	4	1160	83000	60		146	Tu pars dans tous les sens quand tu parles ? Essaie ça.
f6RKyGyxQGQ	4	4782	58000	365		146	Conférence Prise de parole en public à Sciences Po : 3 clés pour parler en public avec confiance
_iPVscOxPcY	4	1883	54000	30		146	Idriss Aberkane : comment donner l’impression d’avoir toujours raison
mTR9-jVYOxg	4	2032	53000	730		146	Les bases ultimes de la prise de parole en public
dnOXuK7ak4g	4	277	53000	1460		146	Naïm vs Rédouane Bougheraba : l’analyse oratoire
gSebSNFn58Y	4	535	42000	270		146	Comment parler à N'IMPORTE QUI (grâce à la théorie des couleurs)
LITbpQpjb6o	4	1539	39000	14		146	Comment parler avec autant de charisme qu’Obama
sSjQ94IUgEE	4	1602	23000	1460		146	Conférence n°2 - L'art oratoire du leader
_xmeag4lY6A	4	3569	20000	2190		146	Art oratoire cours gratuit avec un coach en art oratoire
bBuENCznA48	4	204	17000	1095		146	4 exercices très importants pour travailler le premier pilier de l'art oratoire #20
ReC6Bs-cUQM	4	5882	16000	270		146	Cette députée dévoile ses meilleurs secrets pour devenir éloquent
-JDXPRNTUd8	4	582	15000	240		146	L'astuce secrète pour parler plus clairement
WAawWNSppB0	4	203	14000	1095		146	Parler en public sans stress #1
L_UJ4JhiRa8	4	924	14000	240		146	Pourquoi tu n'arrives pas à improviser
o4PGb7UVNcY	4	2075	13000	730		146	Ces 12 erreurs qui détruisent tes prises de parole en public
rvVP-qGC2bI	4	5703	12000	365		146	Maitre Seydi BA : COMMENT DEVENIR ELOQUENT ?
cSDXIS8cI6Q	4	1883	12000	9		146	Vous pensiez savoir ce qu’était un grand orateur ?
Ia7R6PhjqdM	4	2105	12000	730		146	CONVAINCRE et PERSUADER pour parler en public
g0Lh9Y0edOk	4	930	10000	1095		146	Conférence n°3 : L'art du storytelling en prise de parole en public
B0wvAOQmaDk	4	778	10000	120		146	9 techniques pour parler plus clairement (que j'aurais aimé connaitre plus tôt)
amgjkJ7zmjE	4	5376	9500	30		146	Parler de sa foi sans avoir peur du regard des autres avec @Sois Toi-Même by Crescence
WDuB74q8oHM	4	1005	9300	120		146	Parle 10X mieux en faisant ces 4 exercices chaque semaine
26L6ROD2F4Y	4	1326	9300	300		146	Les 10 déclics pour devenir le ROI de la prise de parole en public
YwG9kkdGkp8	4	376	8700	1095		146	Voix qui tremble à cause du stress : quoi faire ? #2
IsGhp62SSr0	4	872	7800	300		146	Comment parler moins vite ?
BKckEsHF6nQ	4	4572	7400	240		146	Ancienne timide : Ses meilleurs conseils pour parler en public
Ayu_cwwu-Ts	4	214	7300	2190		146	Gestuelle et prise de parole : les 6 gestes à faire
lrqfiA6Bpmw	4	1486	6700	365		146	La méthode pour ne plus JAMAIS avoir peur de parler en public en 2025
3d066TqDWp0	4	179	6400	365		146	LA STRUCTURE SECRÈTE DES ORATEURS QUI IMPROVISENT AVEC BRIO
mq5_OXvIvZ8	4	239	6000	2190		146	La solution pour parler moins vite et bien articuler lors de vos prises de parole
JS2cUO_ONz4	4	883	5900	150		146	Comment mieux réfléchir et parler plus vite ?
9WZNGHOeru0	4	6162	5700	270		146	Cette vendeuse d'élite dévoile ses meilleurs secrets pour convaincre n'importe qui
4K2MpyWsdtk	4	299	5200	1095		146	9 techniques pour avoir de la répartie avec Laurent Baffie
gX-QOqqG4tg	4	703	4900	210		146	Comment parler comme un PDG du top 1%
A5TUn6gd_OQ	4	1199	4800	90		146	Comment vaincre la peur de parler en public ?
DTj8E-ATHr4	4	972	4500	210		146	10 principes pour parler comme un PDG du top 1%
89vodCtpbd8	4	677	4400	180		146	Arrête de bégayer : 5 Techniques pour une Élocution Parfaite
K_P1RA1eXAQ	4	4965	4200	365		146	Comment ne plus avoir peur de la prise de parole en public ? Cyril de Sousa Cardoso x Nicolas Mel
87mAEhMCWGg	4	1008	3900	180		146	Ces erreurs que vous faites tous les jours (sans le savoir)
kO0zhggvgPY	4	188	3800	1095		146	Comment conclure un discours ? #35
cuu_btsa9Fc	4	751	3700	240		146	12 minutes pour devenir plus éloquent que 90% des gens
PraMdFcaius	4	811	3700	1460		146	Comment prendre la parole en public ?
RECrbyhRjfw	4	5928	3600	365		146	CONFÉRENCE ÉLOQUENCE & PRISE DE PAROLE : LES 3 SECRETS POUR S’EXPRIMER AVEC CONFIANCE ET IMPACT
1iFBAH-NSuM	4	1046	3600	300		146	COMMENT DEVENIR CHARISMATIQUE ?
cgvoFwGhAiE	4	285	3500	1095		146	Exemple de prise de parole en public #37
BpkOjcVZUKk	4	5120	3500	365		146	Se former à la prise de parole en public pour animer des formations Marine Dumoulin x Nicolas Mel
xlRcAg94jBE	4	5757	3400	365		146	Dépersonnaliser la prise de parole, une clé pour parler sans peur : Amina Zakhnouf x Nicolas Mel
dEh2E6H1B0c	4	189	3400	730		146	Exercice pour prendre la parole en public n°7 #218
0JeCb8rJJG4	4	925	3300	120		146	Apprendre à improviser sans perdre le fil de sa pensée
EohCLg3dqeI	4	246	3200	1095		146	Prise de parole en public exercices : la posture #22
yBQwMAiH6Zk	4	5205	2900	60		146	De timide à maire de la ville du Port Marly : la folle histoire de Cédric Pemba Marine
CYmID3V0QmU	4	4909	2900	365		146	AVOCAT À 25 ANS : COMMENT L’ÉLOQUENCE A SAUVÉ MA VIE (Petit, racisme, ..) (Du Silence à l'Éloquence)
zbLTG2VoLXg	4	305	2700	730		146	Animer une réunion : les techniques #184
48fz1risvaQ	4	215	2500	1095		146	Parler avec les mains #24
2I2sV9BliZM	4	227	2500	1095		146	Comment commencer un discours ? #34
6DcdZDsJ-bw	4	205	2400	1095		146	Multiplier son impact à l'oral par 10 avec la prosodie #26
a3xKmavvSQg	4	1191	2300	300		146	Le vrai problème (que personne n’ose te dire) avec l’accent
fjwctfkfJAk	4	1907	2200	60		146	Quel est ton niveau d'orateur ?
eqThAtMzoTM	4	213	2200	1095		146	Cours d'art oratoire #14
eeUQk1cHBSU	4	295	2200	1095		146	Cours d'éloquence : la structure des grands orateurs #36
-ipPaKY2G2s	4	1097	2200	210		146	Les secrets derrière l’éloquence de Guillaume Pley
H44GjHwMKT0	4	208	2000	2190		146	Comment parler plus fort quand il faut prendre la parole ?
8tPXofyhwhg	4	240	2000	1095		146	Art oratoire : formation #4
4e3a0goq2Go	4	392	2000	1095		146	Technique surpuissante pour faire disparaitre la peur du regard des autres en prise de parole #6
O2_zp1tk6N4	4	188	1900	1095		146	Exemple de pitch qui marche vraiment #41
DiKah2gc9AA	4	875	1900	180		146	Ces 5 techniques de communication que personne ne t'a jamais appris (et qui changent tout)
bu7j_pfgFXE	4	390	1800	1460		146	Paul Mirabel vs Roman Frayssinet
U1q_wWSfSug	4	1280	1800	730		146	Formation sur la Prise de Parole en Public
dQHQgidrAb8	4	4816	1700	30		146	Je buvais de la vodka pour oser parler en public
VMXvO6zd6OA	4	225	1700	730		146	Media training : les techniques #146
zvhqQq4Kz0E	4	745	1600	90		146	Les 5 pièges qui détruisent ta communication (je tombe encore dedans aujourd'hui)
fCR5oWdRBC0	4	1079	1600	330		146	18 MINUTES POUR SUPPRIMER TA PEUR DU REGARD DES AUTRES
asoxghmGFh4	4	4556	1600	365		146	CFO À 35 ANS : COMMENT UNE MAIN QUI TREMBLE A DÉCLENCHÉ SA RÉVOLUTION INTÉRIEURE (Podcast)
LX6AmYspp68	4	235	1600	1095		146	Comment se comporter avec un collègue toxique ? #57
9_PGguaOFwk	4	240	1600	730		146	Commencer une réunion #181
4Bb0cnVo1Jg	4	6691	1600	365		146	Se former à la prise de parole en public pour animer des conférences : Côme Girschig X Nicolas Mel
2BwjXbP53iU	4	1075	1600	150		146	Comment faire une incroyable première impression ?
21nT07TXnUM	4	241	1600	1095		146	Préparer un discours en 5 minutes #32
tGoW0sQOf9w	4	5012	1500	365		146	TU NE SERAS JAMAIS LÉGITIME SI TU NE FAIS PAS ÇA (Podcast – Du Silence à l'Éloquence)
rxQWrhnvkOk	4	1815	1500	60		146	Pourquoi tu perds tes moyens quand tu es regardé
mDoHp0JT_ns	4	277	1500	1095		146	Mon exemple de storytelling #39
igcRIuoa5eU	4	170	1500	730		146	Écoute active et reformulation #176
VzGl7GaSh8o	4	324	1500	1095		146	Technique de gestion du stress spécial art oratoire #5
RSppaxKCil0	4	259	1500	1095		146	Comment bien parler en public ? #21
Omj7b2EjTdQ	4	345	1500	1460		146	Jonathan Cohen vs Pierre Niney : l'analyse oratoire
NbD3edrOxXY	4	1023	1500	180		146	Ces 5 habitudes qui tuent ta carrière (sans que tu t'en rendes compte)
GJtsG7Q8Hug	4	193	1500	730		146	Prise de parole en public exercice n°1 #211
hKm_CirbkrY	4	242	1300	1095		146	Parler en public sans trembler #19
FdA3PAPZLzY	4	308	1300	1095		146	Comment faire un storytelling #38
nC-ZEe2HLwg	4	230	1200	730		146	Comment être charismatique #157
jzhMXzVU1IE	4	4750	1200	365		146	Manager, prenez la parole : Pierre Boullier x Nicolas Mel
TKLFztDRIY8	4	208	1200	1095		146	Les causes du manque de confiance en soi #16
ELtobCJ4KMM	4	186	1200	730		146	Parler en public en retirant les euuuuuuh #213
6wzOf6Gw61g	4	538	1200	365		146	La révolution de la formation en prise de parole en public en 2026
qe067v4wYuQ	4	216	1100	330		146	L'ART DU STORYTELLING (LA STRUCTURE SECRÈTE)
cLmxL8Ksfz0	4	224	1100	1095		146	Comment ne plus avoir peur du regard des autres #8
ZGpYC0wuoaA	4	170	1100	730		146	Faites ça la prochaine fois qu'on vous critique #161
YNlflWnnOc4	4	3223	1100	365		146	Parler en public sans stress pour être entendu et écouté : Claire Pétrault x Nicolas Mel
QcuFNXT9KUg	4	334	1100	730		146	Parler en public de façon naturelle #194
8_eTAvKiMUs	4	344	1100	1460		146	Dites leur adieu et devenez une légende avec Roger Federer
DWo1y93rdAc	4	180	1000	730		146	Animer une réunion : exercices #185
5LcLqCPNmpY	4	214	1000	1095		146	En finir avec la peur de parler en public #3
-kAlS3Cg0lc	4	645	1000	365		146	IL N'A PLUS PEUR DE PARLER EN PUBLIC
BxCCiK_gXug	4	315	994	1095		146	Coaching prise de parole en public #9
5YTcZi6yPeA	4	268	990	730		146	Comment gagner un débat #186
iDtU03XZL7o	4	361	968	1095		146	Comment vaincre la peur de parler en public #7
thuLVGZzrZw	4	1507	959	210		146	Comment vous faire respecter instantanément par n'importe qui
E-qseJYJL30	4	216	958	730		146	Faire face à une personne dominante #203
_uxR8DVuL58	4	377	956	1460		146	L’hypocrisie cachée de la rhétorique
Tjg3kF6HEXg	4	208	952	730		146	Convaincre et persuader n'importe qui #187
57V7D12XUAw	4	244	951	1095		146	Comment imposer le respect ? #12
xzdPEO9XqVY	4	434	908	1460		146	David Laroche vs David Le François : l'analyse oratoire
E3jSsP4npnE	4	237	887	730		146	Comment garder son calme en toutes circonstances #163
EABBDOaFMFo	4	181	879	2190		146	Comment améliorer sa voix ? Exercices vocaux pour améliorer sa voix
b3yBs0D3yRI	4	378	851	1460		146	Tous inconnus
HzDqi6IOdbU	4	454	847	1460		146	Comment développer son charisme ?
KM-6MhjRrms	4	312	832	730		146	Confiance en soi et estime de soi #137
8-TCZeNKhAs	4	262	803	730		146	Parler en public de façon authentique #195
4DfGdXYJqN0	4	172	783	1095		146	Comment parler devant un public ? #30
inULxZcTd_8	4	186	768	730		146	Comment recadrer un collaborateur ? #202
mBNszdV3XQ0	4	239	764	365		146	GESTES PARASITES : POURQUOI TES MAINS TE TRAHISSENT À CHAQUE PRISE DE PAROLE
lHkilcFRXxw	4	383	726	730		146	Prendre la parole en réunion #183
A5UBIgOJSt0	4	487	716	365		146	IL A TROUVÉ LE REMÈDE CONTRE LE STRESS EN PUBLIC
VIJoYFnQOkE	4	176	710	730		146	Comment améliorer son éloquence #169
e__DBadV8sI	4	1007	1600000	1460		147	Comment étudier MOINS, mais apprendre PLUS ? 5 conseils - Marty Lobdell
NzqhdLunA-A	4	2822	1200000	1460		147	LES LOIS DE LA NATURE HUMAINE (comprendre cela changera votre vie) - Robert Greene//résumé du livre
8cc7k1rPA8E	4	721	1100000	730		147	Les négociateurs de HARVARD expliquent : Comment obtenir ce que vous voulez à chaque fois
7nzWvjXCZRM	4	814	858000	1825		147	Ne Faites Jamais Trop CONFIANCE À VOS AMIS ! - 48 Lois du Pouvoir / Robert Greene
BEtkRAwyHVk	4	1185	807000	1460		147	Comment Mémoriser Rapidement Et Se Souvenir De Ce Que Vous Apprenez - MÉMOIRE ILLIMITÉE
n1a_6raRBBA	4	848	693000	1460		147	REPROGRAMMER Son Cerveau(Cela ne prend que 7 jours) - Dr. Joe Dispenza
cyk9ohCBQp8	4	1118	607000	1460		147	6 Astuces De Manipulation Non Éthiques Qui Devraient Être Illégales ! - Robert Cialdini
aCehQezMv9g	4	1098	546000	365		147	Comment apprendre TOUT plus vite et se souvenir plus longtemps
6BXZQzTvqNE	4	1821	421000	1825		147	16 conseils - Triomphez de vos soucis : vivez que diable ! /Dale Carnegie
4z1iSpJKljY	4	1274	382000	1095		147	3 HABITUDES QUOTIDIENNES (*Faites plus en 1 JOUR que les autres en 5)
Iad08B6FgHA	4	807	326000	1460		147	Comment avoir une MOTIVATION sans fin? Un neuroscientifique explique
VM3qlUeNrRE	4	2862	317000	1095		147	21 habitudes quotidiennes pour mettre fin à la procrastination - Brain Tracy
l9W2aDGnh64	4	1085	306000	1095		147	7 leçons stoïques quotidiennes pour développer l'autodiscipline pour les jours difficiles
_MoXYLDRy3c	4	1470	268000	1825		147	J'aurais Aimé Savoir ça Plus Tôt. LA PUISSANCE DE VOTRE SUBCONSCIENT - 6 CONSEILS
GQ-aua4tZgQ	4	846	250000	730		147	SURPASSER 99 % des gens: 5 stratégies pour changer la vie.
9wN5pm4UjiQ	4	706	192000	1825		147	Dangereux mensonges sur le sommeil : POURQUOI DORT-ON - M. Walker (résumé du livre)
zTRyA4bz0to	4	996	185000	1825		147	Les 7 Habitudes des Personnes qui RÉUSSISSENT
-eIdrdLPus0	4	1761	183000	730		147	Construisez une entreprise qui fonctionne sans vous : 14 conseils
aI5aL-tpY3Q	4	969	181000	1825		147	Ceux qui ne font pas ça auront des difficultés dans la vie ! - Qui a piqué mon fromage ?
6H66sa_0DO4	4	1009	179000	1460		147	Comment reprogrammer votre cerveau pour réussir - Dr Maxwell. M - Psychocybernétique
zrUSCm7FJPA	4	826	178000	730		147	Je détestais les livres, j'en ai lu 350 depuis, grâce à la règle des deux minutes.
NFADNshwgQ8	4	2125	174000	1460		147	12 Astuces Pour Avoir Plus d'ÉNERGIE Et De TEMPS Pendant La Journée
CFcNTrW6Ex8	4	1901	172000	1460		147	4 Astuces Psychologiques Qui Fonctionnent sur TOUT LE MONDE - La Science de la Persuasion
J36zjXe04g4	4	1529	168000	1825		147	12 règles pour la vie - Jordan Peterson
bCTZecD0wuI	4	991	134000	1825		147	Le LIVRE NUMÉRO #1 Que Tout INVESTISSEUR Devrait Lire
PDIUK0mdE-U	4	1415	125000	1460		147	Comment Arrêter De Se Sentir PARESSEUX Et FATIGUÉ En Permanence ? EN FINIR AVEC LA PROCRASTINATION
-9IYuPIi5Ew	4	1396	117000	1460		147	Comment arrêter de PENSER et de S'INQUIÉTER tout le temps //Eckhart Tolle - Nouvelle Terre
dF0E_PM_YtQ	4	1071	104000	1460		147	Comment se préparer à l'INFLATION - 11 conseils (hyperinflation du Zimbabwe)
YWRXC0lfZtI	4	928	101000	730		147	Comment atteindre TOUS vos objectifs rapidement en 2025 (Système éprouvé)
mg_r8dUWcro	4	1435	96000	1460		147	Vous N'êtes Pas Paresseux Ou Pas Motivé ! Vous Vous Y Prenez Mal, C'est Tout !
IDGXt58WhUA	4	1169	96000	730		147	Si vous ignorez ceci, vous ne maîtriserez jamais aucune compétence.
YYjMCzHUQyI	4	1218	87000	730		147	Réaliser plus en 1 SEMAINE que d'autres en 1 MOIS /Formule pour atteindre de grands objectifs
i6Fte559n0Q	4	951	86000	1460		147	Pourquoi Est-Ce Que Je Suis FATIGUÉE Et DORS Tout Le Temps? 3 Conseils
MWmxeg1tVr4	4	758	86000	1460		147	6 Leçons Qui Feront De Vous Une Personne Meilleure Et Plus Forte - David Goggins !
OCP2pTgo9yI	4	1401	84000	365		147	Le négociateur de HARVARD explique : Comment négocier avec des personnes DIFFICILES et gagner
Kd5Nw8uhxgc	4	560	84000	1825		147	Faites ceci si VOUS voulez RÉUSSIR ! Robert Kiyosaki
EDzG3XjBMTk	4	1398	81000	730		147	Comment avoir une motivation et une énergie sans fin : Les experts de la PERFORMANCE expliquent
lFVYBHTmvwI	4	1566	78000	730		147	Un psychologue explique: Garder la maîtrise de soi du matin au soir.
xExXY61snH0	4	188	995000	2190		148	3 minutes de Méditation Guidée avec Petit BamBou 🧘
_oI2YYwKOIE	4	215	756000	2920		148	Méditation du soir avec Petit BamBou 🌙 3 minutes pour soi
kvb7LTOWe2I	4	740	273000	730		148	Trouver la juste estime de soi avec Christophe André | FOCUS
kpHPElkvZ2U	4	803	182000	1460		148	Méditation guidée pour la Confiance en Soi | 12 min
tHh1-Xbv-ow	4	678	60000	730		148	Pourquoi sommes-nous si souvent fatigués ? | FOCUS avec le Dr Marine Colombel
p-alKqqOQmg	4	333	59000	3285		148	Méditer pour travailler sa motivation sportive 🌺 - une méditation guidée de Petit BamBou
uXgenlfvF28	4	274	57000	3285		148	Méditer pour se préparer au sport 🌺 - une méditation guidée de Petit BamBou
fxVy7RoP6uc	4	637	47000	2920		148	Méditation guidée 🌺"Méditer et s'engager" - séance 1 - par Sébastien Henry
77AEYVU7sWQ	4	1877	44000	1825		148	Les HappyJamas - Laissez-vous guider vers le sommeil par la Méditation & l'ASMR (Vidéo)
cNol1VEg7HY	4	354	40000	1460		148	Trouver son rythme avec la cohérence cardiaque | Petit BamBou & Justine Hutteau | FOCUS
gX-g3MVEdOo	4	687	30000	1095		148	Comment apprendre à mieux gérer la colère ? | Vincent Trybou & Petit BamBou | FOCUS
yZ-1Np0lI0Q	4	531	28000	730		148	Auto-compassion et bienveillance à soi | FOCUS avec Christophe Fraefel
NwJh4sj7YeU	4	522	28000	2190		148	Les petits yogis 1 - Méditation guidée pour les enfants
-RDKrIWRPjU	4	2956	28000	365		148	Peur, anxiété, colère, ours et cinéma | FOCUS autour de la maison des émotions de Giacomo di Falco
NkjrckI3sQw	4	587	27000	730		148	Améliorer sa santé et son humeur grâce à la respiration ? Focus avec Stéphanie Brillant
MepHhXGMhN0	4	444	26000	730		148	Besoin de contrôle ? Privilégier acceptation et lâcher-prise avec Mathilde Farcy Mossard | FOCUS
xBpdACuKq4g	4	548	25000	1460		148	Comprendre et entraîner son attention | Jean-Philippe Lachaux & Petit BamBou | FOCUS
NuL1ERwrGrw	4	2401	21000	2190		148	Méditation du matin - Petit BamBou - 23 Novembre 2020 - Eugenio Correnti
tNxPoBcItus	4	332	20000	1460		148	Méditer en poésie, l'art du haïku | Pascale Senk & Petit BamBou | FOCUS
qCuWvcxyVGM	4	283	19000	730		148	5 min de méditation pour célébrer le printemps | Pascale Senk
7VAgya-ddr0	4	320	19000	1460		148	FOCUS | (Ré)apprendre à RESPIRER | Petit BamBou & Yves-Vincent Davroux
nO3Q981HDeE	4	674	17000	1095		148	« De me priver de respirer, j’ai appris à respirer » | Alice Modolo & Petit BamBou | RÉCIT
1ksXGTymaGQ	4	613	17000	365		148	La honte et l’amour de soi ǀ FOCUS avec Christophe Fraefel
y0BFHp713DY	4	280	15000	1460		148	Comment vivre avec nos FRAGILITÉS ? | Petit BamBou & Camille Sfez | FOCUS
a4pUKd73yc8	4	606	14000	1095		148	Vivre le moment présent et ouvrir l'espace des possibles | FOCUS avec Alexis Desouches
QTVMm83YXhI	4	647	14000	2190		148	Méditation guidée - "Méditer et s'engager" Séance 1 par Sébastien Henry (version codée en LfPC)
oXiXxNnFVXw	4	508	13000	730		148	Bien vivre son quotidien d’adolescent | FOCUS avec Elena Lucciarini, enseignante et chercheuse
aLYjbo3qU34	4	627	13000	365		148	Comment rester stable quand tout change constamment autour de nous ? | FOCUS avec Nicolas Engelstein
A_f54pUNUn0	4	540	13000	1095		148	Apprivoiser la douleur par la méditation | Nicolas Guillot & Petit BamBou | RÉCIT
35dAvf6vYjQ	4	419	12000	1095		148	Éco-anxieté, de l'inquiétude à l'action | Laurent Motte & Petit BamBou | FOCUS
zfk80jdD6EM	4	696	11000	90		148	Respiration, cohérence cardiaque & système nerveux autonome | FOCUS avec le Dr David O'Hare
LVVavoIhxuA	4	879	11000	60		148	Mouvement & santé : Ce qu’on ne nous dit jamais | FOCUS avec Major Mouvement
BFvP_TB0jT8	4	463	11000	1095		148	Mieux dormir : qu'est-ce que ça veut dire ? | Jean-Christophe Seznec & Petit BamBou | FOCUS
0gFBvlOLkcU	4	865	11000	365		148	Comprendre sa charge mentale et alléger son esprit | FOCUS avec Laurence Thomas
qI3LA1JyIuw	4	385	10000	1095		148	Les poèmes présents de Cyril Dion x Petit BamBou | FOCUS
B922Bpeu13U	4	628	10000	2920		148	Méditation guidée 🌺"Méditer et s'engager"- séance 2 - par Sébastien Henry
AnXUhE4E9Ns	4	508	10000	365		148	Les bases de la sophrologie avec Gaëlle Piton | FOCUS
YfkBdYPZNOU	4	3131	9300	2190		148	Méditation du matin - Petit BamBou - 15 juin 2020 - Laurence Bibas
1fOCP08SoqQ	4	234	9100	1460		148	FOCUS | Bienfaits de la méditation en entreprise | Petit BamBou & Christophe André
Muns_FB5oMc	4	777	8800	365		148	À la rencontre de votre hypersensibilité avec Charlotte Wils | FOCUS
TO5XwbbWze4	4	509	8500	365		148	Plongez dans l’univers des sons binauraux | FOCUS avec Jean-Claude Menghi
XNWvNT_gV78	4	385	8300	1460		148	Comprendre & gérer les addictions | Jean-Philippe Lachaux & Petit BamBou | FOCUS
R_uGU4q7Qns	4	315	8200	1460		148	Pourquoi réapprendre à respirer ? | Laury Thilleman & Petit BamBou | FOCUS
XY4IOaRXuXc	4	2516	8000	1825		148	Les clés du sommeil serein avec le Pr. Pierre Philip
XTIu0VdCbdo	4	314	121000	150		36	Tu vas GÂCHER TON ADOLESCENCE si tu ignores ces 5 leçons (et personne ne te le dit)
YEPw3rVi16U	4	227	34000	14		36	Faire Ces 10 Choses Seul Va Changer Ta Vie (C’est prouvé)
HnvADXXqTSA	4	180	33000	7		36	J'ai REMIS toute ma vie en ordre en 1 nuit, apprends comment en 180 secondes
4ZLNJjJfpWM	4	330	11000	30		36	Ton futur toi prie pour que tu voies cette vidéo.
JKdTJdyg7ZI	4	283	7200	0		36	Fais Ça Pendant 30 Jours et Ta Vie Va Changer
kYzI3CrLuZE	4	202	4700	14		36	DÉSEXUALISE ton CERVEAU avant qu'il soit TROP TARD (pour de bon)
LMIKcp9yV-o	4	429	3400	21		36	comment Vraiment devenir discipliné en 7 minutes.
2_lje2ltmnU	4	302	2400	14		36	Comment CONSTRUIRE ton STYLE VESTIMENTAIRE (sans dépenser une fortune)
Fzq4p8xf9A4	4	179	1900	9		36	Comment forcer ton cerveau à aimer faire les choses difficiles
qzE2JOoTNbg	4	666	1100000	60		149	Comment retenir presque tout ce que vous lisez (sans notes, sans relire et sans techniques)
4h1f-_GMkP8	4	750	610000	90		149	Si je devais apprendre une langue de zéro, voici ma stratégie
ZkvyauNjBHM	4	722	380000	120		149	J’ai étudié la mémoire pendant 10 ans : voici comment apprendre n'importe quoi rapidement
8rciQowBFBE	4	573	223000	120		149	Pourquoi certaines personnes apprennent si vite (et ce n’est pas une question d’intelligence)
U-XnUQsZrX8	4	533	136000	60		149	L'exercice le plus simple du monde pour améliorer votre mémoire
Udk_BWSA3JY	4	774	114000	90		149	Si je devais recommencer mes études, je ferais exactement ça
4fPqA6chIbY	4	690	100000	270		149	7 habitudes qui détruisent ta mémoire (sans que tu t’en rendes compte)
4ytaQw6vPus	4	535	88000	30		149	Donnez-moi 8 minutes et vous retiendrez n'importe quoi
kBjfJi81tlI	4	705	69000	21		149	Mémoire : l'habitude que j'aurais dû commencer plus tôt
AZxh8Gfm2VM	4	738	36000	1825		149	COMMENT LIRE ET MEMORISER UN LIVRE EN 1 HEURE ? (sans lecture rapide)
Aan6PmLr9Ig	4	754	35000	28		149	Voici comment j'ai (presque) arrêté de réviser
33Q_j1MrB18	4	692	28000	150		149	Comment developper son intelligence ?
4hXDqg1aP_U	4	1019	25000	90		149	Si j'étais étudiante, voici le process que j'utiliserais (rappels espacés, concentration, etc...)
ecbI60rNpqQ	4	767	21000	1825		149	7 Conseils Pour Mieux Mémoriser (sans techniques de mémorisation !)
vOpAb_RVXm8	4	667	20000	14		149	Comprendre vs Expliquer : pourquoi tu bloques (et comment corriger)
sFORvtdpowM	4	625	19000	4		149	Apprendre n'importe quoi de zéro : ma méthode en 1 page
_GT84ntTfSc	4	519	19000	1095		149	Mémoriser ses livres sans prendre de notes, c'est possible ?
fXg0P_0UzIo	4	478	18000	1095		149	Tête en l'air ? Cette méthode a sauvé ma vie !
8KmdWbeZbSk	4	665	16000	60		149	Arrêtez d'attendre la motivation pour étudier (faites plutôt ça)
-lBI3n-6UDw	4	641	16000	120		149	Pourquoi votre cerveau choisit d’oublier ce que vous apprenez
ZChiC6IVBlc	4	758	15000	1095		149	Le Guide ULTIME du Palais de Mémoire
x_oa3PgnVfA	4	773	14000	270		149	30 Jours pour reprendre le Contrôle de son Cerveau
smVgUlz-Y9c	4	637	12000	60		149	La méthode que j'utilise pour entrer en concentration profonde
nc3bWVwEYRA	4	661	12000	365		149	Quand devient-on "trop vieux" pour apprendre ?
s1fKts5daVM	4	937	11000	1095		149	Lire plus de livres en 2026 : la méthode que personne ne t'a montrée
igPX0o3Aqvg	4	718	8900	30		149	J’ai crée l’app PARFAITE pour apprendre une langue (avec Atoms)
ZKnQp7iXqHE	4	732	8700	30		149	J'ai re-programmé mon cerveau en 21 jours (grâce au neurofeedback)
0cLPSXV5oag	4	1082	851000	730		47	Comment devenir une nouvelle version de toi-même
ZM5lbZabfQ4	4	693	316000	365		47	Si tu veux devenir discipliné, écoute ça
EyYuNhKhwc8	4	938	159000	1095		47	Fais-toi confiance et arrête de chercher à tout contrôler | EP46 avec Maryam Gadery
zEr6ZD9yZ68	4	1575	130000	365		47	Rend N’importe Qui OBSÉDÉ Par Toi En 3 Étapes
EyOFzTwgbUw	4	6896	116000	1095		47	David Laroche : dépasse tes peurs et accomplis tes rêves en 2024 | EP63
1xPV1gEHvBw	4	1028	113000	365		47	Le secret pour devenir discipliné
k8y4Dfqd0Gw	4	951	112000	365		47	Cette vidéo va changer ta vie
xR_Qfs_VZ28	4	841	111000	730		47	Sois imparfaitement toi-même et libère ton potentiel | Ep81
cW-rl87X_5A	4	1858	101000	365		47	3 Manières Dont La Gentillesse Détruit Ta Vie (& Comment Te Faire Respecter !)
N5LXrh5AatI	4	1502	91000	730		47	Deviens charismatique dans tes relations sociales | EP93
DhiaPHQsWn0	4	810	86000	365		47	Arrête de douter de toi
DP5mmSyClR4	4	961	84000	365		47	Comment Te Faire Respecter dans Tes Relations (5 Règles d'Or)
7QMousIFNmk	4	6495	77000	365		47	La Vérité Brutale que Tu Dois Savoir Sur Les Relations Amoureuses
ezQJ5y4lE5E	4	2290	76000	365		47	7 Règles Du Stoïcisme Pour Devenir INVINCIBLE & Transformer Le Rejet en Force
OhFCMXdFuR4	4	1030	74000	730		47	Comment créer une vie qui t’inspire | EP85
pIfh6SoUnPg	4	825	73000	365		47	Comment devenir charismatique et influent
ihV7OoD0af4	4	1015	71000	730		47	Si tu veux réussir, sois égoïste
CS__szFGeVk	4	5391	71000	365		47	Le Secret Pour Devenir Un Speaker INOUBLIABLE (Ce N'est Pas La Confiance En Soi !)
h3bYYrOvS7M	4	620	70000	1095		47	Deviens ton allié et apprend l'amour de soi avec Maryam Gadery | EP39
9cNL56VVszw	4	1656	62000	365		47	Comment Te Faire des Amis et Influencer Les Autres de Dale Carnegie (7 Leçons)
Sm1XSDW720g	4	1416	61000	730		47	Comment te faire des amis et construire des relations authentiques | EP91
0YVfrY2z08Y	4	1473	58000	1095		47	Le meilleur moment pour changer ta vie c'est maintenant | EP59
oBbZhdF7Pdg	4	5804	57000	730		47	Chloé Bloom : ose être toi-même et rayonner | EP71
is-nzrFyrCM	4	4368	55000	1095		47	Maud Ankaoua : Trouve ta voie et ose repartir de zéro | EP58
e3_DZh7UMIQ	4	1025	54000	365		47	Comment protéger ton énergie
NngUTJcuS9o	4	4376	45000	365		47	Comment Tourner La Page & GUÉRIR D'une Relation TOXIQUE | Astrid Deballon
UmYlgT4drqU	4	1107	41000	1095		47	Fais taire la voix dans ta tête avec Maryam Gadery | EP40
dZs2JqMvEow	4	791	39000	730		47	3 habitudes simples qui vont transformer ta vie | EP69
9GZGulh31Yg	4	892	38000	365		47	Comment créer une nouvelle version de toi-même
W0pQGdKG-WY	4	830	36000	365		47	Comment créer la vie de tes rêves
RglICGBzBcg	4	967	34000	730		47	Être égoïste est une des meilleures décisions que j’ai prises | EP97
ibPBAcBFlZI	4	872	32000	365		47	10 Vérités Que Personne Ne Te Dira (Ces Leçons Vont TRANSFORMER Ta Vie !)
Rin2kAcp5jw	4	1016	31000	365		47	La Raison Pour Laquelle 99% des Gens Stagnent ! (Deviens Discipliné)
64gOJIuaNEs	4	821	31000	365		47	Comment prendre confiance en toi
k89OE9vg8Ww	4	1372	30000	1095		47	3 astuces pour transformer tes obstacles en opportunités | EP53 avec Maryam Gadery
r30vc0Z_MFw	4	916	29000	1095		47	Comment fixer et atteindre tes objectifs | EP44 avec Maryam Gadery
tKMRBgLF1b4	4	1299	27000	730		47	3 clés pour réussir ce que t'entreprends | EP75
r32EhUj4zZ0	4	966	26000	730		47	Deviens plus productif en travaillant moins | EP79
DPo_ECjdqQU	4	707	26000	365		47	Comment arrêter de souffrir dans tes relations
6nhEfJxuO_Q	4	552	26000	365		47	Si tu as perdu confiance en toi, écoute ça
weieL8JOwOI	4	3810	23000	365		47	Comment Aimer La Solitude (& Quitter Les Relations TOXIQUES !)
X-OQ8IFiRC4	4	828	23000	365		47	Cette habitude détruit ta confiance en toi
7uHoKoXZfw8	4	702	22000	365		47	Comment RÉELLEMENT Atteindre Tes Objectifs (5 Règles)
D6C59fWMv4c	4	5785	21000	365		47	Entraîne Ton Cerveau à DEVENIR ILLIMITÉ & Accomplir TOUS TES OBJECTIFS | Guillaume Moubeche
mOVqO0wUXRM	4	1263	20000	730		47	Si tu veux réussir, ne te laisse pas de plan B. | EP70
91aDgxvxQrA	4	5014	20000	730		47	Betty Kelbel : la psychogénéalogie pour transformer ta vie | EP67
5RSn4a_rYc4	4	5490	20000	730		47	Julien Musy : Comment trouver ta voie et vivre de ta passion | EP84
w_z6nFcwNOc	4	871	19000	365		47	Comment réussir ton année 2025
HxakHHoHijo	4	402	18000	365		47	Comment te faire respecter dans tes relations
ctgil0vdg8w	4	508	16000	365		47	Affirmations positives pour lâcher prise et se libérer du stress
2rgdlu21Awg	4	273	911000	2920		150	Réussir l'oral du brevet - méthodo
86JkM39wgj0	4	279	889000	2920		150	Réviser au dernier moment - Méthodo - Tous niveaux
Jq-xC_6nr6o	4	261	717000	3285		150	La prise de notes - méthodo - tous niveaux
rF8UnBuGhU4	4	380	557000	2190		150	L'explication linéaire - Oral de français - 1ère
GaC-F2b5C00	4	555	507000	2920		150	L'oral de français - Français - Première
7Sch7dMPgmA	4	307	339000	2920		150	Dernière semaine avant le brevet - Méthodo - Brevet
ItpCrUAjGnw	4	562	246000	1825		150	RÉUSSIR SON GRAND ORAL (ft. Eddy Moniot)
bTj5YQawWV8	4	269	231000	2920		150	Apprendre par coeur - méthodo - tous niveaux
IiDybHUTeMo	4	399	624000	2190		151	La Prise de Parole en Public pour les Débutants
9zRL5wLHTeA	4	407	394000	1825		151	Comment commencer un DISCOURS ?
i6dx4CwPyvk	4	476	382000	2190		151	"PRÉSENTEZ-VOUS": 3 Conseils pour Impressionner les Recruteurs en Entretien d’embauche
lqpZ9Gh500Q	4	621	204000	2190		151	Comment se Créer un PLAN d'ACTION efficace (dans n'importe quel domaine)
M5GBYR_lQNk	4	527	193000	1825		151	7 questions d’entretien pour un poste de Manager
7_2IpvX3148	4	1055	164000	2920		151	Les 3 postures d'un Management d'excellence.
QCzpSSjTHSM	4	351	156000	1825		151	Comment Parler Comme un LEADER
KmgGj2Pg1xo	4	515	125000	1095		151	Les Théories Classiques du Management : Taylor, Fayol, Weber, Ford
TpPzFt-DTxg	4	485	123000	1460		151	Nouveau Manager : 5 choses essentielles pour bien débuter dans vos fonctions
qfTEtSpnYrk	4	452	119000	1825		151	MANAGEMENT: Comment Recadrer un Collaborateur
0cEiSfh430o	4	506	119000	1460		151	Générations X, Y et Z : Quelles Différences au Travail ?
Tib5lmxb7GI	4	557	109000	1825		151	7 astuces pour surmonter votre PEUR de parler en PUBLIC
89md1NYH2mo	4	471	104000	2190		151	Pourquoi VOUS et pas un Autre ? (Réussir son Entretien d'Embauche)
mNMJqGqu4GA	4	665	99000	1825		151	5 Astuces pour Gérer les Personnalités Difficiles ou Toxiques
RcqnMlxO7GI	4	435	83000	1825		151	Le seul VRAI rôle du MANAGER
p3rFLVd6lHY	4	359	79000	1095		151	Vos collègues ne sont pas vos amis !
7E0ts-lJnQU	4	500	70000	1460		151	10 Habitudes des Meilleurs Managers
BfqMEIo7pMw	4	427	68000	1825		151	7 Différences entre un MANAGER et un LEADER
_6Qy74izEmo	4	381	67000	2555		151	Les 7 Clés pour Négocier son AUGMENTATION de SALAIRE
ViBDMGiVddo	4	386	65000	1095		151	5 signes que vous devriez DÉMISSIONNER
K7jJnf2sP1E	4	478	64000	1825		151	Les 3 erreurs graves que font tous les managers
PJovtSrDJZg	4	318	58000	2190		151	Apprendre à Déléguer Comme un Pro
ku9AQB4jpNE	4	358	56000	1095		151	Rupture Conventionnelle : ce qui change au 1er Septembre 2023
MuTuS9Yxtk0	4	646	52000	1095		151	12 Secrets pour Captiver votre Audience : Techniques de Prise de Parole en Public
5eG8pN2TXzk	4	396	52000	1460		151	Qu'est-ce que la Communication ?
3AH7kNDGENw	4	415	52000	2920		151	Quel est le style de management le plus efficace ?
Zfa8IQ11afo	4	618	49000	1825		151	COMMENT SE FAIRE RESPECTER quand on est trop gentil ?
gb9Ob-ooPWk	4	274	48000	2190		151	Comment se faire Respecter par son Manager ?
Be7rnd-mH44	4	494	46000	1825		151	GESTION DE CONFLIT : et si les conflits étaient une bonne chose ?
qi4w1euJo9A	4	470	41000	1460		151	MANAGEMENT: Comment Mener des Entretiens d'Embauche Efficaces
NXwGsK9V1kk	4	629	41000	1095		151	Histoire du MANAGEMENT : Les 14 Principes d’Henri FAYOL
dp8UhFxt0ck	4	420	40000	2190		151	L’art d’Écouter Vraiment : L'écoute active
fg32mblFiVA	4	524	37000	1825		151	La méthode Japonaise du succès : le KAIZEN
wOAWERVd-GM	4	705	36000	1460		151	AMÉLIORER son ÉLOQUENCE : l’ingrédient secret des grands orateurs
Eu57fjqAKQs	4	615	36000	1825		151	Les difficultés des Hauts Potentiels dans le Monde du Travail
HAl3bxnNYCA	4	226	34000	2555		151	L'Effet Pygmalion - Ne Tombez Pas dans ce Piège
2wzQQGRZlXk	4	335	34000	1460		151	Pourquoi les INTROVERTIS ont plus de CHARISME qu’ils ne le pensent ?
fSmUSbYPuDg	4	551	30000	1095		151	Les Fondamentaux de l'Analyse Transactionnelle (1/2) : États du Moi & Transactions
3jkkQ63Naqs	4	584	29000	1460		151	MANAGEMENT : Mener un Entretien Annuel d’Évaluation Motivant
Pet2nP1DmUE	4	459	27000	1825		151	7 Étapes pour Résoudre tous vos Problèmes
ZquW8GrSgLs	4	461	26000	2920		151	Les pièges de l'assertivité !
MBnLOLZOq8A	4	680	25000	1825		151	GESTION DU TEMPS : les 12 Lois de la Productivité
8QMqnIPBjBI	4	369	25000	1825		151	Comment rendre vos Réunions Virtuelles plus « Réelles» ?
7ZtlZnFch6Y	4	1146	25000	2190		151	Trouver sa Voie en 17 Minutes | Méditation Guidée
wnh2SqCh7FA	4	319	24000	1825		151	Pourquoi les incompétents se croient excellents : L’effet Dunning-Kruger
m4zpCCn8Tl8	4	396	24000	1460		151	Clarifier vos OBJECTIFS : cet exercice m’a bluffé !
XT959lF2QJk	4	399	24000	2190		151	Pourquoi les Bons Employés Démissionnent ?
JeUc89DoWtE	4	394	23000	1825		151	Comment parler à n'importe qui facilement et avec confiance ?
N2V4iJWZrOs	4	409	22000	1460		151	Comment Construire un DISCOURS CONVAINCANT ?
MOnJUP7bXOs	4	977	22000	1825		151	On vous manipule tous les jours... et c'est facile !
oX1WE6sqhu8	4	371	21000	2190		151	Management : Gérer une Situation de Crise
mo30wm2CGdM	4	496	21000	1460		151	Les 3 Ingrédients du Charisme Naturel
ND30-B1rNEQ	4	615	21000	1095		151	Planifier Efficacement sa Semaine : 5 Étapes du Flemmard Intelligent
v4b6hHod0_s	4	408	20000	1825		151	Les 5 Clés de la CULTURE D'ENTREPRISE
hbX-Z5F9yb0	4	535	20000	2555		151	Gestion du Temps et des Priorités : Comment Planifier nos Actions
_eulr6svLpI	4	486	20000	1825		151	Management : comment Accompagner le Changement ?
TzTuB95baeI	4	335	20000	2920		151	Cohésion d'équipe : 6 clés pour y parvenir
D1SHwBeuR00	4	355	20000	2190		151	5 Astuces pour des Réunions Efficaces
xpM4N6J5p0U	4	437	19000	1460		151	Emails Professionnels : 5 Astuces pour de Meilleures Pratiques en Entreprise
xWVHdlGs0Ok	4	397	19000	2190		151	Le Vrai LEADERSHIP c'est...
WPJopb5ZAEY	4	571	19000	2190		151	7 Choses que les Personnes Organisées Font que Vous ne Faites (probablement) Pas
53fAtl3EqYk	4	455	19000	1825		151	Quelles sont vos Prétentions Salariales ? | Répondre en entretien d’embauche
0lV1H-vs18I	4	620	19000	1095		151	Comment Gérer la Pression au Travail ?
RFfbV5fZVvs	4	408	17000	1460		151	Améliorerez Rapidement vos Compétences en Écoute Active
GFcQtbTf0JU	4	423	17000	1460		151	Comment les incompétents obtiennent une promotion : kakistocratie et principe de Peter
gsQD82v0UPc	4	418	16000	1460		151	Prise de parole en public : 5 astuces de communication non verbale
JzeprS_bK6I	4	546	16000	1460		151	La Psychologie de la MOTIVATION
CHvR_M5YCac	4	810	16000	1095		151	Les Fondamentaux de l'Analyse Transactionnelle (2/2) : Positions de Vie et Signes de Reconnaissance
0uNHcbQKT2M	4	391	16000	1095		151	Maîtriser l'art du feedback : 5 règles d'or
q2SrqzGI6GE	4	461	15000	1095		151	L'art de poser les BONNES QUESTIONS ?
itpkywHhK90	4	636	15000	1460		151	5 astuces pour réduire sa CHARGE MENTALE
hD9U1y_3nhg	4	289	15000	1460		151	COHÉSION d'ÉQUIPE : 5 Clés pour Mieux Réussir Ensemble
_RLKuIOXGaE	4	322	14000	1825		151	Créez un PLAN D'ACTION Managérial Efficace en 5 Étapes
ZDwE12-u--0	4	1532	14000	1460		151	Les 7 Règles d'Or de la Réunion Parfaite
RZ5ujG7XlS4	4	601	14000	1460		151	Comment Gérer sa Colère ?
BjqMyF3eETs	4	451	13000	1825		151	Pensée positive : ne faites pas cette erreur !
RcX3XlG7uZM	4	394	12000	2555		151	Management : Comment définir des OBJECTIFS MOTIVANTS ?
RUt9BXANOTk	4	263	12000	2920		151	MANAGEMENT : fixer un CADRE DE FONCTIONNEMENT efficace
Nl0ZBUuz5xo	4	626	12000	2190		151	Comment Manager le Stress de nos Equipes (grâce au Process Communication Model)
CyeboBF3r4k	4	459	12000	1095		151	La Qualité n°1 des Meilleurs Managers : Vous n'y Aviez pas Pensé !
vB374WL2e1Q	4	618	11000	2190		151	Comment Négocier Comme un Expert du FBI ?
koVgQTBglno	4	668	11000	1825		151	Comment construire l'autodiscipline ?
cYd40_pMXLI	4	495	11000	1460		151	Comment CONNECTER avec n'importe qui ?
SAYWegMgTDs	4	355	11000	1825		151	Ces 5 astuces te rendront CHARISMATIQUE !
FrPMzHFGqWg	4	493	11000	2920		151	Qu'est ce que le Process Communication Model ?
FYK_wJ86TUE	4	381	11000	1095		151	Pyramide des Besoins de Maslow : entre Motivation et Qualité de Vie au Travail
4thrZBoyrd8	4	1381	11000	2920		151	Conférence "Réussir en se faisant plaisir" (JDA 2018)
3wdVh_y6fOo	4	299	11000	2555		151	Management : le triangle de Karpman... Sortir du jeu psychologique victime, persécuteur, sauveur.
y7LsZAOB3HQ	4	451	10000	1825		151	Pas d'accord avec son patron : comment faire ?
ug3kRhlHvUU	4	450	10000	1095		151	Nouveau Manager : devenir le chef de ses anciens collègues
lw4Gj4s1cDM	4	308	10000	2190		151	Être efficace en TÉLÉTRAVAIL : ne faîtes pas ce 3 choses !
jPKhJv6yjY4	4	468	10000	1460		151	MANAGEMENT: gérer le licenciement d'un collaborateur
fi5fsMI_ixI	4	405	10000	1460		151	Vous pensez voir la réalité ? Le piège des perceptions
b61uixXZ8HI	4	430	10000	1095		151	Prise de Parole en Public : 3 Secrets des Grands Orateurs
b3P1HZ_IJI4	4	416	10000	1095		151	Traiter les objections : 3 étapes pour convaincre
LOs3rAC6LH0	4	1341	10000	730		151	Comment gérer un collègue toxique ? (avec @Patrick Collignon )
7PigiA3hZY4	4	456	10000	1825		151	La méthode ultime pour briller en entretien d'embauche !
HpP_9ZRdoSU	4	571	9800	1095		151	Les 7 habitudes des meilleurs
2nkwmP-UyBc	4	555	9800	1460		151	Intelligence Collective au Travail : 7 erreurs à éviter
ST3p21Eskm8	4	399	9600	1460		151	12 Clés pour Réussir l'Intégration d'un Nouveau Salarié
KW0mwIulFSA	4	534	9600	2190		151	Harcèlement et Manipulation au Travail
J_f0Z4nyvAo	4	268	9200	2555		151	Les sous-entendus et les non-dits vous empoisonnent la vie
EHyzv_l1dM0	4	377	9100	2190		151	Manager à Distance : le Remède anti "Petit Chef" ?
pD_rVyDAx0A	4	380	8600	2190		151	Ces 5 comportements vous rendent détestables !
-4arDfyFPUM	4	599	8600	2920		151	Comment Faire un Feedback : l’art de la Critique Constructive
QwPd3JWxC_g	4	481	8500	1460		151	Équilibre Vie Professionnelle et Personnelle : Évitez ces 3 Erreurs
sJHzcjqLg00	4	481	8200	365		151	L’art du silence en management : l’importance de ce que vous ne dites pas
mQXArWLCOJw	4	497	8000	2190		151	Découvre ta zone de génie en 3 minutes !
z_R315dL7rc	4	303	7900	1460		151	"Bon Manager, Mode d'Emploi" : le livre que les mauvais managers vont détester !
tkhfXqN8cOc	4	2855	7800	2190		151	Les Gentils Méritent-ils de Réussir ? Entrevue avec Yannick ALAIN
tn0ecDZIoC0	4	508	7700	2920		151	" Mauvais Managers " : faites-vous la même Erreur ?
y2oPD5Tbcbw	4	491	7600	365		151	Management : Ces KPIs ESSENTIELS que vous ne suivez pas (et qui changent tout !)
d6W2WAiNAUY	4	444	7600	2190		151	L' Intelligence Émotionnelle : comment l'améliorer ?
q0Bn4aVnRoo	4	481	7500	730		151	Improvisation en public : le guide pour garder le contrôle en toute situation
T6eaGsP9K-A	4	771	97000	2555		152	Les 7 habitudes de ceux qui réalisent tout ce qu'... Stephen Covey
yBHEj0g1joU	4	757	11000	2555		152	Comment se faire des amis - Dale Carnegie
H25WOXa7TvY	4	689	6300	2555		152	L'Élément quand trouver sa voie... Ken Robinson
ttGrI6Mbe0M	4	898	635000	365		153	10 Leçons de Vie du Roi de la Discipline – David Goggins
X_vex-d3qJ4	4	1527	349000	365		153	Ces 4 Règles ont Sauvé ma Santé Mentale - Résumé Les 4 Accords Toltèques
LGC9hI6QrJc	4	627	253000	365		153	Le Déclic Mental qui peut Tout Changer pour Toi
PJXYgS8BU-Q	4	713	240000	365		153	La Pire Erreur qui t'Empêche d'être Discipliné
2uZfySlFYc4	4	1372	230000	365		153	Oublie tes Objectifs, Concentre Toi plutôt sur Ça (10 Leçons - Atomic Habits)
FJOvnxMUvFc	4	1335	217000	365		153	La Stratégie Cachée Derrière les Grands Résultats (10 Leçons - L'Effet Cumulé)
raQEfkRU-ac	4	608	210000	365		153	Ton Futur Toi Prie pour que tu vois Cette Vidéo
stXHcnwEgRM	4	1677	204000	120		153	Le Secret des Gens que Tout le Monde Adore (10 leçons du livre)
Ii64icN2vW4	4	2199	194000	365		153	Le Manuel le plus Complet sur la Réussite (10 leçons du livre)
w8tLwNqpFkU	4	1650	181000	365		153	Comment Avoir un Mental que plus rien n’arrête (Mindset - 7 Leçons)
1E-q8ZTMbpw	4	888	173000	365		153	Le Mindset qui a (immédiatement) changé ma vie
mxJ-HnyE_ic	4	846	159000	365		153	Le Concept qui a Révolutionné ma Confiance en Moi
ScxlNrHTuZM	4	786	112000	365		153	J'ai Lu 100 Livres pour Améliorer ma Vie. Voici ce que j'ai Appris...
J1Cf3yoKGkc	4	838	112000	365		153	Comment la Surstimulation est en train de Ruiner Ta Vie
4bcoOWNcZ6o	4	661	95000	730		153	Ce Mindset est en Train de Changer Ma Vie
lNGJ9XAVlz8	4	792	92000	365		153	10 Leçons de Vie du Nouveau Goat d'Internet - Alex Hormozi
MBuEaIWTJpw	4	1167	84000	365		153	Construis Un Mental Si Fort qu'il Effraie les Gens
0MwXxwqrMLo	4	687	79000	210		153	Comment Redevenir Si Discipliné que ça en Deviendra Injuste
aj6PEhPyMlk	4	277	74000	7		153	Donne-moi 4 minutes et je te rendrai 87% plus heureux
Or_Y4p1D4-E	4	2406	69000	365		153	Fini Les Distractions (10 Leçons - Imperturbable)
aaeTmXWc4qA	4	745	65000	210		153	Le Déclic qui a Tout Changé dans ma Discipline
gb9eCoMWE00	4	1380	63000	300		153	La Compétence Sociale Qui Change Tout (10 leçons)
qrAw1hziksM	4	833	55000	365		153	Ces 6 Habitudes Sont en Train de Changer ma Vie
iUVwtnYpwbE	4	1058	54000	330		153	10 Habitudes Pour Sauver Ton Année 2026
Iy4Iims_eI8	4	1018	53000	365		153	Cette Habitude Va Sortir Ta Vie du Chaos Instantanément
VtX9xkAH1LY	4	2048	47000	365		153	Tu ne rateras plus aucune habitude après cette vidéo
0KGr7rPQv4g	4	1201	46000	365		153	27 Petites Stratégies Pour Réduire Ton Temps d'Écran de 80%
pJqlYe7uxHQ	4	1319	43000	365		153	7 Erreurs Qui Ruinent Secrètement Ta Discipline
Y8UV6bX88EE	4	1267	41000	365		153	Comprendre la Dopamine Va Immédiatement Régler ta Motivation
fm_rXpsBQmg	4	864	40000	365		153	Ce Principe Stoïcien est en train de changer ma vie
1IuXX_brYTk	4	830	39000	365		153	Vouloir Tout Faire t'Empêche de Réussir Quoi que ce Soit
kQbLrFoVF1E	4	413	37000	21		153	Ton âme te supplie de prendre cette décision que tu repousses depuis longtemps
UYQ4EBWD5Qs	4	716	37000	150		153	Tu n'es pas Déprimé, Tu as un Mode de vie Déprimant
Z8dw-zE55ZY	4	726	36000	365		153	Le Remède Contre la Procrastination que t'as pas envie d'entendre
6bIB-aO9kpQ	4	561	35000	365		153	Le Mindset que 99% des gens ignorent
EETpRS5Djag	4	989	34000	365		153	10 Nouvelles Leçons de Vie du Goat d’Internet - Alex Hormozi
YkjjJEcWkjo	4	673	32000	365		153	Tu Ne Verras Plus Tes Objectifs de la Même Façon après ça
94qhBBlrKGM	4	993	32000	365		153	La Compétence La Plus Importante de notre Époque
lOB4X1XnPiI	4	725	31000	300		153	Tu Utilises une Motivation Toxique sans le Savoir
a3s_ek6pEE8	4	1249	30000	365		153	La Chose La Plus Productive à faire en Fin d’Année
wHbL7xFQl3Q	4	770	24000	365		153	La Pire Habitude pour ta Santé Mentale
i57NCyJLwT8	4	799	24000	365		153	Ces 5 Livres sont en Train de Changer Ma Vie
L3D7oEYE9Hc	4	924	259000	2555		154	5 BONNES HABITUDES POUR DÉVELOPPER LA CONFIANCE EN SOI
kn7VaqhJ4Mw	4	1909	117000	2190		154	OÙ SE TROUVE (VRAIMENT) LA CLÉ DE LA CONFIANCE EN SOI ?
_BB6zrYNYeE	4	1397	31000	1460		154	5 TECHNIQUES INFAILLIBLES POUR RETROUVER CONFIANCE EN SOI
txnsVuSW_hA	4	917	21000	1825		154	LA MÉTHODE LA PLUS EFFICACE POUR GAGNER EN CONFIANCE EN SOI (3 ÉTAPES IMPORTANTES)
j0NPjijlGMs	4	258	19000	1825		154	3 HABITUDES POUR SORTIR RAPIDEMENT DE LA DÉPRESSION SANS MÉDICAMENTS
YMYWcFY8vT4	4	1968	19000	2190		154	DEPRESSION AMOUREUSE : 10 CONSEILS POUR RETROUVER CONFIANCE EN SOI
3tUVcau824w	4	393	19000	1825		154	COMMENT PRENDRE LA BONNE DÉCISION ?
hfPYG7xafl0	4	1805	16000	2190		154	LES 4 NIVEAUX CLINIQUES DE LA CONFIANCE EN SOI
j1A95trqz7o	4	1185	14000	1825		154	L’IRM #1 : LA CONFIANCE EN SOI, ÇA RESSEMBLE À QUOI ?!
uzwD1g7rJ_Q	4	266	13000	2555		154	TEST EXPRESS : AVEZ-VOUS CONFIANCE EN VOUS ?
89Fin81u8GE	4	1630	13000	1825		154	5 SIGNES MÉCONNUS D'UN MANQUE DE CONFIANCE EN SOI
2syAp7uKOs0	4	1314	12000	2190		154	3 OUTILS POUR NE PLUS SUBIR LE STRESS AU TRAVAIL
hRGOGIOeJfQ	4	566	11000	2920		154	RETROUVER confiance en soi après un Burn Out !
RjYU06B8GPA	4	242	10000	1825		154	3 TECHNIQUES POUR GAGNER CONFIANCE EN SOI
mo48IeiZJx0	5	1426	3400000	730		70	Charles Villa a rencontré le chef de gang Jimmy Chérizier qui sème le chaos en Haïti (épisode 3)
H7sUcCg1IOM	5	1146	2700000	365		70	L'affaire Otto Warmbier : l'étudiant américain prisonnier de la Corée du Nord
tQ8sRMhaEw0	5	1516	1800000	730		70	L'enfer du fentanyl, la drogue qui ravage les États-Unis
kvPHWYo3z9A	5	851	1600000	730		70	Salvador : la guerre de Nayib Bukele contre les gangs
eF2ZzaKFqKE	5	2146	1600000	730		70	La réalité des actrices X : Céline Tran et Chloé Chevalier témoignent
wF6926yp3NI	5	879	1500000	730		70	Elle voulait délivrer ses enfants du diable : l'affaire Ruby Franke
nVT_1tVA1RM	5	943	1500000	1095		70	En France, 42 000 enfants sont SDF
_JDYSMRh2A0	5	1567	1500000	365		70	Michel est le dernier à habiter ce village depuis la mort de son père
5AP1eq_ogJ4	5	2215	1400000	365		70	Immersion dans la base hyper-sécurisée des sous-marins nucléaires français
qSzVqlbW3v0	5	1013	1300000	730		70	Dans l'enfer des camps de Kim Jong-un en Corée du Nord
Pc-LaGW5sLE	5	571	1300000	210		70	Son métier : ingénieur nucléaire
R-YYdwoBwdI	5	759	1200000	730		70	Haïti : comment le pays a sombré dans la violence des bandes criminelles
tFoL6dG2dyA	5	292	1100000	1095		70	Ils fossilisent les déchets : l'idée de génie de cette entreprise du Maine-et-Loire
Aw-hJkJXyMM	5	907	1100000	730		70	Cartel de Sinaloa : la terrible guerre de succession
wNGylLKqdk0	5	1410	1000000	1095		70	Urgences psy : en immersion avec des ados
1VRMDGqSrWk	5	2003	1000000	365		70	Retour sur le procès Pelicot, une affaire historique.
dqrpBCnu_Rc	5	676	998000	730		70	Mentore de Pablo Escobar, elle est devenue "la reine de la cocaïne"
BrBZFcPMusM	5	1159	949000	730		70	La violence se déchaîne – Skinhead, épisode 2
Kx-YGhbXvSA	5	885	931000	270		70	L’histoire du plus puissant cartel du Mexique
eTQQ2UsOwzU	5	2807	925000	90		70	L'usine la plus polluante de France ? Immersion dans les hauts-fourneaux d'ArcelorMittal
gWVwQnfd-9g	5	3491	912000	365		70	Il a dirigé l'armée française, il raconte la guerre
B91LohrkfeQ	5	486	904000	730		70	Pollution fécale : carte de France des pires plages
nkHRlkFEXW8	5	481	834000	730		70	Ils déménagent en urgence une femme victime de violences avant que son conjoint revienne
ONbyyagQt5I	5	1701	816000	1095		70	L’idylle se transforme en cauchemar : l'affaire Lydie Drame — Emprise(s)
LtUYwj2qTjY	5	1337	774000	365		70	Aum Shinrikyō : la secte qui a marqué le Japon à jamais
zQSdAy_3kGs	5	2275	757000	365		70	Comment la 'Ndrangheta est devenue l'une des mafias les plus puissantes du monde
5iIGJwgbRYE	5	744	741000	1095		70	Pourquoi les fermes d'élevage intensif de pieuvres inquiètent
cHHKqCj1ZvE	5	3897	713000	365		70	Florence Cassez raconte le cauchemar des prisons mexicaines
6pPqMlnqCR8	5	1619	678000	180		70	Pourquoi le chef du "super cartel" a-t-il (enfin) été arrêté
S4xiyK1oPTk	5	1734	665000	1095		70	L'affaire Ghylaine Bouchait — Emprise(s)
PeQqrKD7ZKM	5	1998	663000	270		70	Ces soldats français dorment en igloo et combattent par -15°C
bvOMBt17AGI	5	589	602000	1095		70	Gabby Petito : le féminicide qui a bouleversé les États-Unis
OtuafaAwLDs	5	1055	597000	730		70	Charles Villa a rencontré un ex enfant soldat
4Iwaxt0scYw	5	1023	589000	730		70	Inondations, sécheresse… Quels pays seront épargnés ?
fNgKW2zjPVg	5	2914	549000	1095		70	Quand le métro de Paris déclarait la guerre aux graffeurs
1Cq6uF7DX0Q	5	505	546000	1095		70	Ses enfants le croyaient mort : l'incroyable arnaque de John Darwin, le "Canoe Man"
gE6H8p6aaMY	5	990	540000	730		70	Trafic de drogue, racket et tueurs à gages : quand les gangs sèment la terreur
g4MEmjaw4xY	5	1067	536000	1095		70	À quoi ressemblerait notre planète sans animaux d'élevage
vmKEHr6qa1s	5	2229	525000	365		70	Mayeul, ex-soldat français, a survécu à une embuscade des talibans en Afghanistan. Il raconte tout.
f_ZNahXIxMc	5	274	521000	1095		70	Cette entreprise bretonne repeint les toits en blanc pour s'adapter aux canicules
lfWJdpMqmAc	5	602	515000	1095		70	L'histoire de Rédoine Faïd, le détenu le plus surveillé de France
RUyU-hfc8FM	5	1694	513000	365		70	Manipuler la météo : même la France le fait
ZFbieeFQA0Y	5	762	506000	90		70	Dette française : est-ce qu'une crise financière nous menace ?
Ge-PL5Dah1g	5	2921	488000	365		70	La guerre dans l'espace a-t-elle déjà commencé ?
L4XWhiO_Pmw	5	1215	474000	1095		70	"C'est pas une prison, le foyer" - 24h dans un foyer pour enfants
l5tb2UFA074	5	3575	471000	30		70	Nucléaire, IA, électrification : quel est le plan de Jean-Marc Jancovici ?
2WYS2qbtRD4	5	2905	467000	90		70	Survivant du 11-Septembre, il raconte l'enfer
0R7c0vpEPiU	5	909	463000	1095		70	Depuis 15 mois, il marche avec ses animaux à travers la France
3gYt7q-Be5c	5	1972	461000	365		70	Cette ancienne base nucléaire secrète est devenu un laboratoire unique en Europe
uTws2tLGp-k	5	844	456000	730		70	Dans l'enfer des prisons syriennes
KaJ6HvXl3GA	5	510	455000	730		70	Après 8 inondations en 4 mois, ils ont trouvé des solutions simples
Tzq4DIal-_Q	5	1844	450000	365		70	Les plus grosses affaires d'un négociateur au GIGN
jjKw3PWj0Z8	5	576	441000	120		70	Son chantier hors-norme : une future centrale nucléaire
1adXROIlDN4	5	2033	439000	330		70	J’ai rencontré des passeurs de cocaïne en Guyane
8tpyA36LijU	5	1230	424000	1095		70	Mayotte : notre reporter Camille Courcy est allée à la rencontre des enfants perdus
8Uj87OEQ0Gk	5	2394	422000	365		70	Roberto Saviano : La France et la mafia
hfCpn7M4B9E	5	1711	394000	30		70	Josef Mengele : le criminel nazi qui a échappé à la traque pendant 30 ans (La Fuite des nazis 2/3)
kH9g43o25d0	5	772	391000	210		70	"Je retrouve leur maman" : Luce identifie ses harceleurs et les dénonce à leur famille
i-xsyrx1AW0	5	820	370000	365		70	600km sous -50°, l'exploit de Mathieu Blanchard
2J2k69IfXYg	5	1829	368000	30		70	Klaus Barbie : comment a-t-il échappé aux autorités françaises (La Fuite des nazis 3/3)
5DA9ha1L3nU	5	640	364000	730		70	Reine de la kétamine, médecins crapuleux… Les révélations de l'enquête sur la mort de Matthew Perry
vVqWooRBYxc	5	765	360000	240		70	Il parcourt la France pour rencontrer ceux qui agissent face aux enjeux climatiques
M9JNVp7aKQQ	5	308	359000	365		70	Acculés par les dettes ce couple a dû fuir avec leurs filles de 4 et 6 ans
0smPXTeLBYc	5	1668	333000	13		70	Tueur du Zodiaque, “Napoléon”, Enigma… l’IA craque des milliers de messages secrets ?
5I_mRlV1qPo	5	959	331000	730		70	Philippines : quand la guerre des clans dégénère en menace de mort
UFhbwVmfMOY	5	1006	324000	365		70	Que se cache-t-il dans ces endroits fermés au public ?
kCSDJRTB1wg	5	926	322000	1095		70	Pourquoi ce pays est en guerre contre les chevaux
yXCVGE0ap38	5	568	317000	1095		70	Frère et sœur, ils ont terrorisé l'Italie : l'histoire des Cutolo racontée par Roberto Saviano
VY9q0c94GBk	5	679	309000	365		70	Un patron surveille son salarié en arrêt depuis 3 ans
8NzXN6RwHDc	5	490	302000	1095		70	Ces gangs nigérians aux croyances occultes qui prospèrent en Europe
bzRS6yGHeHI	5	433	298000	365		70	Immersion dans un sous-marin nucléaire lanceur d'engins
sIUUCUt4tgc	5	733	297000	1095		70	Le témoignage fort de Cécile Giornelli, l'ex-compagne de Fernand Lopez
AKDhYcUglKE	5	300	292000	1095		70	On est descendu dans les nappes phréatiques pour voir l'impact de la sécheresse
1y6WQN-MbkE	5	1636	290000	30		70	Comment le Mossad a CAPTURÉ Adolf Eichmann ? (La fuite des nazis 1/3)
vfYp_C71-EI	5	1949	289000	1095		70	Elle a vécu l'enfer à Londres : l'affaire Sophie Lionnet — Emprise(s)
W6kc-zNTibc	5	542	289000	90		70	Retour, minute par minute, sur l'attentat du 11-septembre 2001
nG5N9uLXzoc	5	960	287000	150		70	Les vraies solutions d'un ingénieur face aux canicules
rPiJiYWkZLw	5	336	280000	1095		70	Laura a créé une maison de retraite chez elle
xsXaOKq5gxc	5	672	272000	1095		70	Quand la CIA tentait de manipuler les cerveaux : le projet MK-Ultra
t4D720e0slw	5	185	271000	1460		70	Les emballages jetables dans les fast-food, c’est bientôt terminé !
-RSlEuHJ-fM	5	630	267000	1095		70	L'incroyable destin de Jonah Lomu, le joueur parfait mort à seulement 40 ans
WyIPv6gIuZE	5	636	265000	1095		70	Les derniers jours du sous-marin nucléaire Koursk
D7BU2x2rYkk	5	245	264000	1095		70	On a ramassé des déchets sur une plage avec Jean Dujardin
klH5_3N_hLE	5	584	262000	1095		70	Ariège : un écovillage où les enfants ne vont pas à l’école
FAG1OMFmMQI	5	899	258000	730		70	Le destin tragique de Yann Piat : la députée qui a payé de sa vie son combat contre la mafia
VfNBvxayuLo	5	2109	245000	240		70	Il a hacké Microsoft et a été emprisonné aux États-Unis
ZI944FN7ihw	5	875	239000	150		70	Les contrôleurs ont-ils le droit de nous retenir ?
qk34iZXGpp0	5	1433	234000	365		70	Dette de sommeil, mortalité précoce, inégalités sociales… tout savoir sur le sommeil
N6Thgwh8nR0	5	654	234000	1095		70	Edwy Plenel raconte l'affaire du Rainbow Warrior
fkfYpTCDqQU	5	307	232000	1095		70	"Ils ne pensent qu'à ça…" : quand l'addiction aux écrans retarde l'apprentissage des enfants
5EhehSsC0Rg	5	1176	231000	365		70	Elle s’est échappée d’une secte… elle nous raconte tout.
lIGQw2PJKPU	5	365	229000	730		70	L'enfant du ghetto devenu une icône : l'histoire de Bob Marley
DadQNHo-77k	5	287	229000	365		70	Elle a créé "l'EhpadCat", un lieu pour offrir une belle fin de vie aux chats
08LoI-1R6kA	5	1291	226000	240		70	Manuel Noriega : le dictateur panaméen au service de la CIA
fFXSwlkafIM	5	505	224000	730		70	Ils veulent recréer cet oiseau mythique devenu le symbole de l'extinction des espèces
-FnwIy1I6jQ	5	481	216000	730		70	Quand la triche derrière les photos d'animaux va (beaucoup) trop loin…
LpiYEOK_okk	5	584	210000	365		70	Les Apaches, le premier gang parisien de l'histoire
ALCDvVvvAOI	5	3370	201000	365		70	Un policier scientifique raconte ses plus grandes affaires
81bxX9RWv58	5	337	201000	365		70	Sonia, une héroïne du 13 novembre contrainte de vivre dans l’ombre
ADzMYAkzRqU	5	1516	195000	180		70	La "giga-usine" française censée concurrencer la Chine… (CARBON)
erc9xDqvNqs	5	877	190000	1095		70	Du foyer pour enfants à l'Opéra de Paris
hwKZ9y2m234	5	341	189000	1460		70	Atteinte du syndrome de Moebius, elle raconte son harcèlement
b0Z-Of0exSE	5	1644	177000	730		70	Racisme, santé mentale, 3e mi-temps : Romain Ntamack et son père Emile Ntamack se parlent de rugby
0AtGKB6JzSI	5	245	176000	365		70	Crash Air India : qui est le seul survivant ?
B4PhiUCCGzo	5	807	174000	1095		70	L'histoire des rescapés des Andes
5oZWmkSbCvM	5	1336	172000	730		70	Quand les animaux sauvages se réapproprient la ville
-QIgsOKnJoI	5	585	171000	365		70	Amélie Nothomb se livre pour la première fois sur la mort de sa mère
qYzAEWmnqUQ	5	619	169000	120		70	Le jour où les talibans ont repris le pouvoir en Afghanistan
a3dpwXDnTc0	5	2136	165000	21		70	Comment la justice française s’attaque au crime organisé
pZ-BDIPr3NI	5	1166	164000	210		70	À 19 ans, il a survécu à l’incendie de Crans-Montana
EwtgJptj6Xg	5	228	164000	1095		70	"J'ai du sang sur les mains" : l'histoire du père de la bombe atomique, Robert Oppenheimer
5jJ2ycSrlJc	5	2009	163000	1095		70	Kidnappée… puis complice de ses ravisseurs : l'incroyable affaire Patricia Hearst — Emprise(s)
a9VvCoJf5_M	5	805	162000	730		70	Comment ce minuscule insecte bouleverse toute une savane
q3flOTzQLZA	5	296	160000	730		70	À Marseille, on est allé manger dans la prison des Baumettes
Ky-kNvXWyF4	5	369	160000	1095		70	Le quotidien d'une médecin dans un désert médical
vHuNHWpYpao	5	310	154000	60		70	Le scandale qui secoue une université américaine
IwugccYpER8	5	493	154000	730		70	Ce chien aide les mineurs victimes de violences à libérer leur parole
VmzzlkYa0F0	5	355	151000	730		70	Chèvres, chiens, chats, ânes… Elle recueille les animaux laissés de côté
FLmAnA6q8b4	5	3360	151000	30		70	Albert Dupontel : son projet avec Tom Cruise, la galère Bernie, l'IA, Il faut brûler Maman...
ZPVlSPH9Ccg	5	990	150000	730		70	Humour, cinéma et handicap : on en parle avec Artus et Marie Colin
ScyjMfkDdxM	5	3711	150000	7		70	Immersion au cœur des DÉCHETS NUCLÉAIRES à 500 m de profondeur !
6l1ukbbP8vs	5	2290	149000	150		70	Canicules, incendies, nos dirigeants savaient… qu’ont-ils fait depuis 30 ans ?
gr-fWNdaPd0	5	851	147000	300		70	Et si l’effet Tchernobyl n'existait pas ?
FuY0S19_-E0	5	900	147000	365		70	Affaire Ben Barka : les secrets d’un scandale d’État
CYx7L_VZwS8	5	1776	147000	730		70	Lobby, harcèlement, écologie : la vraie vie de l’activiste Camille Etienne
nVqzRI13eOY	5	2491	145000	365		70	Manipulations génétiques, virus créés par l’IA, bactéries miroirs : quelles limites à la recherche ?
MNc7lmafMws	5	508	145000	730		70	Ingénieure, elle a classé les aliments qui ont le pire impact sur le climat
4zf-f9ujULo	5	743	144000	240		70	L'erreur qui a irradié la planète — Tchernobyl, 26 avril 1986
Y5uaP8-aDHU	5	649	143000	60		70	La peine de mort fait-elle son retour dans le monde ?
EEwxzoYOkw8	5	208	143000	1460		70	Ils transforment des combinaisons de plongée en tapis pour les SDF
7s9nSJGvJho	5	1145	143000	365		70	Un ancien élève de Bétharram raconte des années de violences.
n9gTnDKgFFM	5	362	133000	730		70	On a pu pénétrer dans l'usine de la Monnaie de Paris à Pessac, près de Bordeaux
ToyeXG43AMQ	5	1968	133000	730		70	13-Novembre, Charlie Hebdo, Zyed et Bouna : François Molins raconte tout à Charles Villa
73SvM6hEOxk	5	2502	133000	30		70	Adoptée à 15 mois au Vietnam, cette photo était la seule trace de sa famille biologique
D6Oe4JvWJnA	5	349	132000	300		70	Ce qu’il faut retenir des nouveaux dossiers de l’affaire Jeffrey Epstein
c4qjj37PZrI	5	2011	129000	365		70	Victime d'un trafic d'enfants, Thomas part à la recherche de sa mère biologique
RzGuD4pMjH0	5	318	129000	730		70	Natoo, Seb et Mister V racontent le dur retour en France après leur mission auprès des Rohingyas
auY52z8G6-8	5	638	127000	60		70	Triathlète de haut niveau avant de basculer dans le trafic de drogue : l'histoire de Nessim Kerkouri
Nq1NU79jU7o	5	551	125000	730		70	Syndrome de Noé : quand le sauvetage d'animaux va trop loin
lNbcD5mn8zw	5	980	124000	730		70	Jusqu’où peuvent aller les "tsunamis de boue" au Brésil ?
_OLF153rsFU	5	505	121000	330		70	Ces exilés produisent 95 % des fruits et légumes de Guyane
MvLe4-1EUiY	5	400	121000	1095		70	Goran le permaculteur donne ses astuces pour protéger votre jardin face à la sécheresse
c6PJ9-5l_zo	5	628	120000	1095		70	Dans ce camp aux États-Unis, ces anciens addicts font face à leurs démons, ensemble
RjXnHfZOSVs	5	3747	117000	300		70	Le quotidien d’Amine Kessaci, sous protection policière depuis l’assassinat de son frère
xKaeCEW2-PA	5	583	116000	730		70	Affaire Théo : on vous raconte toute l'histoire
T3Oi5bK-Ufs	5	555	116000	365		70	Immersion dans un groupe de parole regroupant des auteurs de violences conjugales
J2v9a4kUHZI	5	484	116000	150		70	Le Paraguay n'a pas joué au football mais la France a gagné la guerre
lvFSSPhnubI	5	522	111000	730		70	Sur les traces d'une survivante : la loutre
C0fdb1FZ9b0	5	4074	110000	90		70	Affaire Epstein : les ramifications françaises
LLQG5VC_14k	5	1050	106000	730		70	Tempêtes, risques d’incendies : à quoi s’attendre dans nos régions ?!
7AghC16uqBk	5	911	105000	1460		70	Cette Miss arménienne prend les armes pour défendre son pays
FkJ2HC4rzds	5	235	102000	365		70	Le récap' : Mort d'Inès : chronologie d'un féminicide glaçant
DkH251G1vIo	5	819	102000	365		70	La mystérieuse "maladie des pêcheurs"
1xEtCgn3fgs	5	2291	102000	730		70	Il est le dernier condamné pour homosexualité en France : il raconte.
_XUipIcuwWc	5	455	101000	365		70	Joséphine Japy et Mélanie Laurent : "Raconter la réalité des familles qui traversent le handicap"
Y8ypFogfuQk	5	387	101000	365		70	Canicule : pire que prévu ?
XS_gJf6D5VI	5	779	101000	365		70	Affaire Pelicot : Marion Dubreuil raconte comment elle a vécu le procès de l'intérieur
c1oh1KOK-tA	5	450	100000	365		70	Une journée dans un hôpital psychiatrique
joQWj7pWD4U	5	699	98000	365		70	13 novembre : retour minute par minute sur les attaques terroristes à Paris et à Saint-Denis
glJ5fUJQWnY	5	339	94000	730		70	Ils crient quand c'est une maladie gênante ?! La vérité sur les pharmacies
oBPDJu4kBUc	5	354	89000	1095		70	Elle veut sauver les hérissons de l’extinction
ghphtTbWbdo	5	777	88000	365		70	La peste noire, la maladie qui a décimé l’Europe — SAGAS
9z1RXPDWUS8	5	1145	86000	1095		70	Il n'en resterait que 6 : la course pour sauver les vaquitas des braconniers
imWdmq2Au_k	5	2263	85000	120		70	Une semaine dans le chaos des incendies du Sud-Ouest
U3oy1hX6dfY	5	502	84000	1095		70	Forcées à transporter de la cocaïne ? L'histoire des "Peru Two"
nGJ7fsYjxX0	5	417	82000	365		70	Attaque du Bataclan : Aurélie Silvestre raconte comment elle a abordé ce sujet avec ses enfants
XE8LUqdx4TI	5	1456	81000	60		70	Comment une voiture électrique moins chère pourrait sauver l’industrie locale et le climat ?
YxSfTJKOcuc	5	388	80000	1460		70	À 17 ans, elle monte un orphelinat pour les enfants à la rue
inXxmBKlSnc	5	590	78000	365		70	Guerre en RDC : Le combat d’Angelina Jolie et le Docteur Denis Mukwege
5hRVtAI2c8Y	5	1845	77000	30		70	Catastrophes glaciaires : un Népal français est-il possible ?
KNHKHRF_0dU	5	3124	74000	21		70	Leïla Bekhti : préparer un rôle, Jonathan Cohen, l’IA, Changer l’eau des fleurs…
LNgAv4EMndE	5	1090	73000	730		70	Cette pratique avec des bébés animaux fait débat
txxZMe80MYs	5	596	72000	1095		70	J’ai filmé les « renards monstres » des élevages à fourrure finlandais
mXpvnGsJLDo	5	204	72000	1460		70	Gang de Paris : Black Dragon
hxZLKt1HIAM	5	3389	68000	180		70	La guerre menace-t-elle vraiment la France ?
NHT4niWaDX8	5	262	68000	1460		70	Débordé par les abandons d'animaux, ce refuge est en danger
EiiGlhfcoco	5	214	62000	1095		70	Il a créé une application pour motiver les gens à ramasser les déchets
cnV3aRCuEzM	5	349	61000	1095		70	Le sanctuaire des Douages, un havre de paix pour les animaux de la ferme
NxHWL2ckngc	5	232	61000	365		70	Voici tout ce que l’on sait sur la disparition de Maddie McCann
IeBEnm_pBLE	5	434	59000	365		70	MÉTIER DE L'EXTRÊME - Il s'occupe de la sécurité de deux réacteurs nucléaires
1e69MZAC6_0	5	569	57000	330		70	Pourquoi la France ne fait plus d'enfants ?
6FXDG_lEJgw	5	3835	56000	270		70	Michel Houellebecq : sa méthode, ses débuts, Soumission, ses poèmes, l’IA…
nsph8Zaa6yE	5	553	54000	90		70	Menacé par Daesh, réfugié, UFC : l'incroyable histoire de Michael Aljarouj
i8xWTFs7lLA	5	445	54000	1095		70	Températures extrêmes : avec l'expédition Deep Climate dans le désert d'Arabie Saoudite
ZRxNFLcf-gA	5	198	52000	365		70	Aux Philippines, la jeunesse dans la rue contre “le plus grand scandale de corruption de l’histoire”
N4pDpDc1sPY	5	625	52000	14		70	ESPIONNAGE économique : ce que révèle l’affaire Jensen Huang des VRAIS risques
PiJfDt1ZyJ4	5	193	50000	1095		70	Au stade avec le Blue Wall, les ultras de la Karmine Corp
96zionHkd4s	5	492	50000	365		70	Le combat de Paul-Guy, 94 ans… son exploitation n'est plus menacée par un projet de technopôle
Ao30CImvlSE	5	246	49000	1095		70	À bord de l'Adamant, un hôpital psychiatrique pas comme les autres
Ze4_g5hqyF8	5	1226	48000	1460		70	Grief Camp : ils ont l'été pour se reconstruire après un deuil
S8P60lQzKRI	5	6777	47000	30		70	Marguerite, Helena, Mosimann.. En concert contre la maladie de Charcot
5U_oO4c-jpk	5	200	46000	1095		70	Le refuge GroinGroin offre une deuxième vie aux animaux de la ferme
qrDk4puMCQk	5	444	45000	1095		70	Penser l'intelligence artificielle, avec Asma Mhalla – Brut Philo
o7h09v2jN2w	5	269	45000	1095		70	Romane, étudiante et aidante de sa mère atteinte d'un cancer
bEjvSgVVkjc	5	906	44000	60		70	Affaire Lyanna, protection de l'enfance : un magistrat prend la parole
p-jKkj5_UL8	5	388	43000	365		70	Minute par minute : la fuite des terroristes du 13 novembre
GdvwzkudJxU	5	501	41000	180		70	Pourquoi la jeunesse américaine a peur de l'arrivée de l’IA ?
18WL0fADKYw	5	317	41000	1095		70	Traverser un océan et gravir El Capitan : ils racontent leur défi fou
dV84J49VeoM	5	174	40000	1095		70	3 idées reçues sur le tri des déchets
Epg-huiqRlM	5	328	40000	365		70	"Les évaporés du Japon", enquête sur les disparitions volontaires
rf17PiLSbFY	5	1176	39000	365		70	Cette caméra capture plein d'animaux derrière chez moi... elle m'explique leurs secrets
JjNSuWUkFuU	5	255	39000	365		70	Tout ce qu'il faut savoir sur l’affaire du petit Grégory Villemin
DThUNrz7Hrg	5	307	39000	330		70	Guyane : l'histoire des esclaves qui se sont réfugiés en forêt
RU1Y78JRK-U	5	469	38000	365		70	Enquête : Le comté est-il vraiment trop polluant ?
nfT9tHV4voQ	5	333	36000	270		70	À l'intérieur du sous-marin de défense nucléaire
tA1RktWvF6g	5	399	35000	1095		70	"Un bar PMU, c'est là où j'ai mes premiers souvenirs avec mon père" : Olivia témoigne
ToBBaUysQok	5	1956	35000	270		70	Narcotrafic, prison puis opéra : l’histoire folle de Nabil Rachdi
94F8yhx1zU8	5	248	35000	365		70	ChatGPT vs Psy : l'IA pour nous soigner ?
tIVQjr5JAf4	5	889	34000	90		70	Léon Marchand et Enfant Sauvage (The Blaze) nous racontent les secrets de leur son
VG5g81bYbJM	5	944	34000	210		70	Tourner avec Guillaume Canet, vieillir et mourir au cinéma… l'interview Cannes de Marion Cotillard
S7uZbqV3Iqo	5	507	34000	1095		70	Comment une usine française veut révolutionner le cycle de l'eau potable
n3emLV-Gmw4	5	274	33000	365		70	Immersion dans un laboratoire de recherche contre le cancer
ISo4Kfd8YZo	5	246	33000	365		70	Zyed Benna et Bouna Traoré, morts dans un transformateur EDF, il y a 20 ans
9fgyWbB1aFs	5	325	33000	730		70	De Basic Instinct à la lutte contre le sida : l'histoire de Sharon Stone
vmoUuJu-zo8	5	1921	31000	7		70	David Fincher : l'interview (très) technique (Social Network, Seven, Cliff Booth, Alien 3, l'IA...)
wAiaW-KHD1Q	5	722	30000	1095		70	Mathieu a promis à sa mère mourante de s'occuper des sans-abri
bCEY6QTBPeI	5	366	30000	365		70	Les microplastiques, des ennemis invisibles
qQPLjAjLykc	5	3535	2500000	730		79	13 novembre 2015 : elle a défendu le terr0riste Salah Abdeslam. Olivia Ronen répond à mes questions
kyGsFQP032s	5	1155	2200000	1460		79	Des espions révèlent leurs secrets à la CIA et au KGB (manipulation, gadgets, paranoïa)
oVKvANwNlbU	5	1439	1900000	1825		79	AUSCHWITZ : Esther Senot a survécu à l'horreur, elle raconte comment
UXt6RBdH-nQ	5	1158	1600000	240		79	3 504 951 920 329€ de dette... c'est ok ?
dqTxcTI98_A	5	1517	1500000	60		79	Ce que j'ai vu dans le pays qui se prépare à la guerre
Hlh9eZZkuck	5	1779	1400000	1095		79	L'histoire secrète de la guerre entre Coca et Pepsi
uDh7-S0UNWQ	5	4418	1200000	365		79	Elle a grandi avec un terroriste chez elle. Fatma me raconte son histoire.
ZuNR-3Ke_6U	5	1659	1200000	365		79	Non, Hitler n'est pas arrivé au pouvoir comme vous le pensez
7CxMOIL3AgQ	5	3729	1200000	365		79	Attentats du 13 novembre 2015 : ils racontent ce qu’ils ont vécu
pYchsT5fmQA	5	1282	1100000	730		79	Le pays qui ne veut plus d’enfants
CkLly08rRjc	5	1617	970000	150		79	La guerre de l'eau vient de débuter, je suis allé sur place
YJX44RNKFM0	5	2368	879000	30		79	Que vous ayez des enfants ou non, regardez cette vidéo
AFhcObXOiQU	5	4067	786000	365		79	Elle est rescapée de l'horreur d'Auschwitz, Judith Elkan-Hervé me raconte son histoire
SFdSjjojppk	5	1094	774000	2555		79	J’ai réuni victimes et acteurs de harcèlement scolaire - Hexagone
2pCmgKC0Oz0	5	1007	681000	730		79	Cette région a disparu - Le conflit entre l'Arménie et l'Azerbaïdjan
XvM20KSFYo0	5	4623	624000	365		79	L’IA va bouleverser votre vie. Voici comment. L'opinion du CEO de Mistral AI, Arthur Mensch.
2JL0QjLleXc	5	4005	499000	730		79	Le système français qui maltraite les enfants (révélations de Victor Castanet)
s57u6RDxq8w	5	847	478000	1825		79	24h dans la traque d’un sous-marin nucléaire (Reportage)
RhtF_QZgLL0	5	816	301000	180		79	Je dois vous parler du scandale des marchés prédictifs.
KYDHnVrLukU	5	768	288000	2190		79	Crime et pauvreté : immersion dans les bidonvilles de Rio
Vbw-DdzvMHw	5	1015	78000	1825		79	Afghanistan: l’appel à l’aide de Rahman, réfugié en France
Iv9icf-0wJ4	5	3019	1000000	730		155	La face cachée du recyclage (Intégrale) - Sur le front avec Hugo Clément
hwr_yC90Z8c	5	3106	777000	60		155	La voiture à hydrogène peut-elle nous sauver ? (Intégrale) - Sur le front avec Hugo Clément
-gVOh-mkRM0	5	7520	672000	730		155	Sur le front des océans avec Hugo Clément (Intégrale)
dW5eEpRklu8	5	3128	576000	365		155	Médicaments : la bombe à retardement (Intégrale) - Sur le front avec Hugo Clément
Yv4QzANImcM	5	538	456000	365		155	Ce scandale des lentilles est complétement fou ! - Sur le front avec Hugo Clément
_z2LPa0ddZo	5	1070	436000	210		155	Et si les traînées blanches des avions n’étaient pas de la vapeur d’eau ? - Sur le front
1xbATNUOHSA	5	1078	355000	150		155	D’où viennent les galets de Nice ? - Sur le front avec Hugo Clément
f5rnM-XbhCs	5	3078	322000	240		155	Pourquoi le train est-il toujours plus cher ? (Intégrale) - Sur le front avec Hugo Clément
HB9ddLJuSV0	5	3087	312000	365		155	Biocarburants, biogaz : le grand enfumage ? (Intégrale) - Sur le front avec Hugo Clément
SSw_G3we7WI	5	1044	301000	210		155	Un cargo poubelle français retrouvé au large du Sénégal - Sur le front avec Hugo Clément
qLeHVY-aatM	5	482	300000	365		155	Canicule : il existe des alternatives à la climatisation - Sur le front avec Hugo Clément
a5M7hjo3iWs	5	3028	287000	210		155	Cargos géants : comment voyagent nos achats (Intégrale) - Sur le front avec Hugo Clément
imLsDDk8KiM	5	3150	279000	365		155	Plus économiques, plus écolo : comment transformer nos maisons ? (Intégrale) - Sur le front
z-Wnk70aEmg	5	547	276000	365		155	Recyclage : pourquoi la consigne ne fonctionne pas en France ? - Sur le front avec Hugo Clément
i2UdGEYop2A	5	3122	272000	300		155	Les petits secrets de nos téléphones portables (Intégrale) - Sur le front avec Hugo Clément
grvFDuKlBc0	5	697	267000	365		155	Fonte des glaciers : un village rayé de la carte ! - Sur le front avec Hugo Clément 17 février 2025
ldt-lAr2948	5	505	253000	730		155	INEDIT ! Frelon asiatique : rencontre avec le Français qui l'a importé… Sur le front 4 novembre 2024
9-mtY0xXtMw	5	3152	242000	730		155	La guerre de l'eau en France (Intégrale) - Sur le front avec Hugo Clément
DyhLtgNn6BM	5	362	240000	365		155	Crozon : une plage disparait pour éviter le surtourisme - Sur le front avec Hugo Clément
zWuUF1kVcwY	5	672	231000	365		155	Tignes : un lac glaciaire sous haute surveillance ! - Sur le front avec Hugo Clément 17 février 2025
AfFT2PkXN3Y	5	3107	219000	330		155	La vérité sur le saumon (Intégrale) - Sur le front avec Hugo Clément
r6wTRM6obq0	5	3097	208000	60		155	Plages en France : d'où vient tout ce sable ? (Intégrale) - Sur le front avec Hugo Clément
zJsinHE0J0Y	5	5785	205000	730		155	Animaux menacés : tout pour les sauver (Intégrale)
8N_FvMbDcso	5	3128	200000	365		155	Alerte rouge sur le vin (Intégrale) - Sur le front avec Hugo Clément
U_yOBlI0_W0	5	3137	199000	365		155	Quand le désert approche (Intégrale) - Sur le front avec Hugo Clément
H1CoqXaX5_8	5	706	190000	365		155	Les arbres en ville : meilleur moyen de se protéger de la canicule - Sur le front avec Hugo Clément
TOiCIS_SD-Y	5	1350	184000	330		155	Forêts françaises : quand l’énergie dite “verte” met les arbres en péril - Sur le front
T753L_rvNAE	5	3117	182000	90		155	Qui se fait du blé avec nos aliments ? (Intégrale) - Sur le front avec Hugo Clément
W3gRNv1LxPk	5	1175	176000	60		155	Agriculture : entretien exclusif avec l’inventeur du HVE - Sur le front avec Hugo Clément
A11O6g-OTZ4	5	3125	163000	730		155	Menace sur nos forêts françaises (Intégrale) - Sur le front avec Hugo Clément
QVZV1Denshw	5	536	158000	90		155	Nos chênes partent par bateau… en Chine ! - Sur le front avec Hugo Clément
5mmXYxx5SBs	5	3045	151000	365		155	Nos plantes en voie de disparition (Intégrale) - Sur le front avec Hugo Clément
-wwf7SqbcJE	5	3084	143000	365		155	Nucléaire, éoliennes : des voisins encombrants ! (Intégrale) - Sur le front avec Hugo Clément
BPngBf49eu0	5	1254	140000	180		155	Canicule : comment garder nos villes habitables ? - Sur le front avec Hugo Clément
dD7fSbAoTJM	5	525	138000	240		155	Inventaire officiel du sous-sol français : immersion avec des géologues
sxQNPFlOTro	5	1088	129000	270		155	Ils plantent des millions d’arbres pour retarder l'avancée du désert ! - Sur le front
nM0XbueVayk	5	494	128000	120		155	Les Maldives créent des îles artificielles pour les touristes - Sur le front avec Hugo Clément
_IzjjOqR3f8	5	870	127000	28		155	L'arnaque de la consigne : vos bouteilles ne sont pas réutilisées ! - Sur le front avec Hugo Clément
Wvmf5B1aBt0	5	1277	124000	270		155	La disparition inquiétante des oiseaux : que se passe-t-il vraiment ? - Sur le front
4oZx1rdDi_w	5	3134	124000	90		155	Sur le front du Pôle Nord (Intégrale) - Sur le front avec Hugo Clément
TG0CB7crmq0	5	3087	120000	180		155	Parcs naturels : la grande mascarade (Intégrale) - Sur le front avec Hugo Clément
TFksnoVf8ho	5	489	120000	21		155	D’où vient le jambon Fleury Michon bio ? - Sur le front avec Hugo Clément
kLVkQQEbT_U	5	3113	116000	9		155	Verre, plastique : qui bloque le retour de la consigne ? (Intégrale) - Sur le front
17w_sus7yfs	5	594	115000	730		155	Le GIGN face à la mafia de l'or en Guyane - #SurLeFront de l'Amazonie avec
ysU5-A9HeS8	5	3143	114000	365		155	Libre-échange : c’est notre nourriture qui trinque (Intégrale) - Sur le front avec Hugo Clément
kj-yHA_R8M0	5	971	113000	180		155	Les égouts de Marseille se déversent au cœur des Calanques - Sur le front avec Hugo Clément
SJASkt-D1X8	5	546	112000	365		155	Incroyable trafic ! Qui veut la peau de nos anguilles ? - Sur le front avec Hugo Clément
6rLudg3Rj5I	5	3123	112000	365		155	Voiture, frigo, conserve : d'où vient notre acier ? (Intégrale) - Sur le front avec Hugo Clément
6rBiCjrnRgw	5	1311	112000	180		155	Opération secrète contre une méga-mine de charbon en Australie - Sur le front avec Hugo Clément
kObLGL29iyQ	5	3110	111000	365		155	Parfum : que cachent nos flacons ? (Intégrale) - Sur le front avec Hugo Clément
BGeZeSdnRrc	5	3129	109000	730		155	Sur le front des dauphins avec Hugo Clément (Intégrale) - Sur le front avec Hugo Clément
ob2g5jf4h1U	5	939	107000	180		155	780 bovins abattus après un aller-retour à Alger - Sur le front avec Hugo Clément
f_JZMixNbf8	5	3133	107000	30		155	Orages, inondations : sommes-nous prêts ? (Intégrale) - Sur le front avec Hugo Clément
eYDnJEHshTM	5	3080	105000	365		155	Où sont passés nos oiseaux ? (Intégrale) - Sur le front avec Hugo Clément
roIDAkqIK8k	5	601	103000	90		155	"Des glaciers grossissent !" : d’où vient cette rumeur ? - Sur le front avec Hugo Clément
HyG_aN7pDGk	5	1470	101000	365		155	100m sous la glace, une exploration qui révèle la catastrophe – Sur le front, avec Hugo Clément [4K]
sJ6BS2ijU9Y	5	489	99000	730		155	L'eau en bouteille est-elle vraiment plus pure que l'eau du robinet ? -Sur le front 25 novembre 2024
j-pyxouLc2M	5	239	96000	365		155	Coca : vous ne verrez plus ces sodas de la même manière ! - Sur le front avec Hugo Clément
UF_Q0TbHj-w	5	505	96000	30		155	Les laveurs de fumée empoisonnent la Méditerranée - Sur le front avec Hugo Clément
BeDAz5P0rTY	5	1494	95000	730		155	Trafic d’ailerons de requins au Costa Rica - Sur le front avec Hugo Clément Clément
x-EjF0_PhGM	5	3075	94000	365		155	Saint-Valentin : que cachent nos bouquets de fleurs ? (Intégrale) - Sur le front avec Hugo Clément
IVrN203a8Jg	5	3085	89000	21		155	Diamants : que cachent nos bagues de fiançailles ? (Intégrale) - Sur le front avec Hugo Clément
17m0P0ty078	5	568	87000	365		155	Canicule : revégétaliser les centres-villes - Sur le front avec Hugo Clément
V8h1fsMgQxs	5	571	83000	730		155	Du "saumon sauvage d'Alaska", vraiment sauvage ?! - Sur le front avec Hugo Clément 16 décembre 2024
NWbouQ_OgnE	5	557	81000	365		155	D'où viennent les noisettes des pâtes à tartiner ? - Sur le front avec Hugo Clément
Lybk8m7ASqQ	5	572	80000	210		155	Des foreuses explorent discrètement le sous-sol français - Sur le front
wC_oWpSBiGA	5	690	79000	300		155	Hallucinant ! 😮Ces vieux ordinateurs exportés illégalement au Ghana - Sur le front avec Hugo Clément
Fj-A3cFL3IY	5	3071	78000	30		155	"HVE" : le label qui tue le bio ? (Intégrale) - Sur le front avec Hugo Clément
BSJs8alrnaU	5	1330	77000	365		155	Recyclage : le grand mensonge qui pollue la planète – Sur le front avec Hugo Clément
0X-zmQfRDCE	5	2385	77000	730		155	Peut-on sauver la grande barrière de corail ?
D0YsD0MiX5s	5	3124	76000	730		155	Sur le front des glaciers avec Hugo Clément (Intégrale) - Sur le front avec Hugo Clément
rrtAWP2BrvQ	5	1328	75000	330		155	La guerre de l’eau : enquête sur le partage de l’eau en France — Sur le front avec Hugo Clément
QPMBetyZiv4	5	577	75000	365		155	Gaspillage alimentaire : la face cachée d'un méthaniseur - Sur le front avec Hugo Clément
Lld_uYZfkPA	5	3119	75000	90		155	Sur le front de l'Amazonie avec Hugo Clément
FM7fg-qepAc	5	1473	73000	60		155	Quelles solutions contre les inondations ? - Sur le front avec Hugo Clément
kz1RN_vOBRw	5	533	72000	365		155	Ce village du Lot-et-Garonne est constamment inondé ! - Sur le front avec Hugo Clément
_YwCHHk88ac	5	540	72000	365		155	Acier vert : comment la SNCF fabrique les nouveaux rails ? - Sur le front avec Hugo Clément
wWmlWcukShM	5	3150	68000	30		155	La folie des croisières (Intégrale) - Sur le front avec Hugo Clément
FUEHI1CuscQ	5	320	67000	365		155	Moins polluer : La + grande brasserie de France équipée d'une gare ! -Sur le front avec Hugo Clément
pxxbyTXW-Zk	5	1457	66000	365		155	Requins menacés : enquête sur un commerce qui met l’espèce en danger – Sur le front [4K]
jjsqI23OXt4	5	507	66000	60		155	L’incroyable aller-retour des colis en Belgique pour éviter de payer une taxe - Sur le front
1q3Xs70u2zw	5	604	66000	365		155	Ces camions passent par la France pour éviter l'écotaxe allemande 😡 - Sur le front avec Hugo Clément
R-GEBstg5no	5	526	65000	365		155	La laine des moutons français finit à la poubelle 😮 - Sur le front avec Hugo Clément 15/09/2025
McrNOQDQmzo	5	1417	64000	365		155	Mona : le lynx sauvé par l'homme - Sur le front avec Hugo Clément
T6arPmDDBr0	5	1143	63000	180		155	L’hydrogène vert est-il vraiment l'énergie de demain ? - Sur le front avec Hugo Clément
oLOUZiBD0UE	5	3122	62000	730		155	Qui menace nos sanctuaires sauvages ? (Intégrale) - Sur le front avec Hugo Clément
WWVNJ_U40U4	5	1103	62000	30		155	Diamants de synthèse : une alternative écologique ? - Sur le front avec Hugo Clément
rpU77yNvkaI	5	509	59000	60		155	Des salariés allemands surveillés par caméra depuis la Chine - Sur le front avec Hugo Clément
bZcxoC6mleA	5	562	58000	365		155	🔴 Bougies parfumées : attention DANGER ! - Sur le front avec Hugo Clément
4g7O3dKML70	5	3159	58000	730		155	Cartons, sacs en papier : la fausse bonne idée ? (Intégrale) - Sur le front 16 septembre 2024
vyPj82y83tQ	5	578	55000	730		155	L’incroyable industrie du thon rouge en Espagne - Sur le front avec Hugo Clément 16 décembre 2024
mWpjCUpl9U4	5	536	53000	270		155	Quels métaux précieux avons-nous sous nos pieds en France ? - Sur le front avec Hugo Clément
jVUC3A6h6rs	5	1005	53000	270		155	Biocarburants : l’envers du décor écologique - Sur le front avec Hugo Clément
hLC_boCfG-4	5	3113	53000	1095		155	Verre, plastique : qui bloque le retour de la consigne ? -Sur le front avec Hugo Clément 27 nov 2023
lAa2ntp-dXc	5	941	51000	60		155	Moutons mutants en Australie : jusqu’où ira la course à la laine ? - Sur le front avec Hugo Clément
mF4IsublYis	5	3019	50000	150		155	La face cachée du recyclage - Sur le front
crSoZfSfmss	5	223	50000	730		155	Hyperloop: le train du futur pour se déplacer aussi vite qu'en avion - #SurLeFront avec Hugo Clément
SbERzn5vIJg	5	1294	50000	240		155	Le scandale caché des sacs en papier - Sur le front avec Hugo Clément
us34MnHsy5o	5	497	48000	210		155	Elle découvre des hydrocarbures dans son jardin - Sur le front avec Hugo Clément
kIJeeZKGjFQ	5	948	48000	14		155	Au cœur du plus grand incinérateur d’Europe - Sur le front avec Hugo Clément
J4lLIrYLCZg	5	3152	48000	730		155	Surtourisme: Les réseaux sociaux vont-ils tuer le tourisme? -Sur le front avec Hugo Clément 13/05/24
qAXUTO5GjCo	5	3120	47000	1095		155	Diamants : que cachent nos bagues de fiançailles ? - Sur le front avec Hugo Clément 18 décembre 2023
m4CPmPBdDiY	5	510	47000	365		155	Nos pots de yaourts : vraiment recyclés ? - Sur le front avec Hugo Clément
hj4cze6m3CE	5	527	47000	365		155	Diamants de synthèse : visite de la plus grande usine du monde ! - Sur le front avec Hugo Clément
7sDXonhpjvY	5	1076	47000	365		155	L'Amazonie en flammes : animaux brûlés, villages menacés, un peuple en lutte – Sur le front [4K]
WWyQyydkqQA	5	527	46000	300		155	Que font ces truites venues des États-Unis dans nos lacs ? - Sur le front avec Hugo Clément
P5Nc0zoww-I	5	500	46000	150		155	Où enterrent-ils nos poubelles ? - Sur le front avec Hugo Clément
f21495XzswU	5	3143	45000	1095		155	La voiture à hydrogène peut-elle nous sauver ?-Sur le front avec Hugo Clément 22/05/2023 [Intégrale]
RB42WnBV3Mk	5	3125	42000	120		155	Sur le front des forêts françaises avec Hugo Clément
OtJgcOayybw	5	525	42000	365		155	Légumes : ce gaspillage dû aux normes imposées aux agriculteurs ! - Sur le front avec Hugo Clément
FbDKKPo4st4	5	1237	42000	300		155	Saint-Valentin : ce que cachent vraiment nos bouquets de fleurs - Sur le front avec Hugo Clément
aaJDFuPYj4o	5	602	41000	365		155	D’où viennent nos sacs en papier ? - Sur le front 16 septembre 2024
JoWV8SSyhBI	5	519	41000	30		155	Zara et "la mode avion" : les secrets du modèle Inditex - Sur le front avec Hugo Clément
70-U-rBULWs	5	534	41000	730		155	😱 Eau polluée aux PFAS : qui pollue notre eau du robinet ? - Sur le front 25 novembre 2024
5mbeYe6OeZ8	5	494	41000	30		155	Le bateau de croisière est un paradis… fiscal ! - Sur le front avec Hugo Clément
pIOjPSghcjg	5	544	40000	730		155	Où finissent ces cartons qu'on met au recyclage ? - Sur le front 16 septembre 2024
s3qkwZhRmyw	5	358	39000	1095		155	Diamants : Botswana, la plus grande mine du monde - Sur le front avec Hugo Clément 18 décembre 2023
zMR9OWLEv5w	5	3016	38000	90		155	Des animaux menacés : tout pour les sauver (Intégrale) - Sur le front avec Hugo Clément
tC28I3O64kU	5	1134	38000	150		155	Forêts françaises : le combat contre les coupes rases - Sur le front avec Hugo Clément
giQOdxt-fAY	5	1251	38000	330		155	Des plantes menacées ramenées à la vie : au cœur de la conservation végétale - Sur le front
LU0rY0dUkpA	5	561	38000	150		155	Ils traquent les poches d’eau sous le glacier de Tête Rousse - Sur le front avec Hugo Clément
GBmFiD_xCck	5	3119	38000	730		155	Gaspillage alimentaire : qui est vraiment responsable ? -Sur le front avec Hugo Clément 10 juin 2024
DHLnvYj-upU	5	3124	38000	120		155	Sur le front de nos glaciers avec Hugo Clément
ek00tBthPeY	5	1206	37000	240		155	Construire des maisons sans polluer : est-ce possible ? - Sur le front
WAJO-Ik0HAk	5	744	36000	730		155	Peut-on vraiment recycler le plastique ? - Sur le front avec Hugo Clément
SGLAc5RZAzw	5	1365	36000	270		155	Alerte rouge : le vin à l’épreuve du climat - Sur le front
xSVOv6rc4uU	5	526	35000	14		155	La vérité choquante sur les bananes bio des Antilles - Sur le front avec Hugo Clément
ca7zP1sblns	5	503	35000	120		155	Pourquoi faut-il éviter le fromage de chèvre en hiver ? - Sur le front avec Hugo Clément
fzh2Q5gj0kE	5	3119	34000	730		155	Sur le front de l'Amazonie avec Hugo Clément (Intégrale) - Sur le front avec Hugo Clément
bJy1o9t4SBA	5	506	34000	365		155	Algues vertes : le fléau sur nos côtes en Bretagne - Sur le front
X2q1mSPABDI	5	504	34000	730		155	Gobelets en carton ? La fausse bonne idée... - Sur le front 16 septembre 2024
FGP1kIWr2ew	5	861	34000	30		155	Pourquoi les trains français sont-ils si chers ? - Sur le front
X1O3wCVxvUo	5	3118	33000	90		155	Comment échapper à la canicule en ville ? (Intégrale) - Sur le front avec Hugo Clément
R9I40_W3zPg	5	1512	33000	365		155	Océans en danger : tortues, baleines et poissons menacés ! - Sur le front avec Hugo Clément
yDHKM-q8jXs	5	527	32000	730		155	Tortues de Floride : pourquoi il ne faut pas en acheter ! - Sur le front 4 novembre 2024
g49xyQukoVE	5	3160	32000	730		155	Qui pollue notre eau du robinet ? (Intégrale) - Sur le front 25 novembre 2024
ulAXig3Kphs	5	1468	31000	2		155	Peut-on se passer des herbicides ? - Sur le front avec Hugo Clément
frjffNG21Z4	5	584	31000	365		155	Les dangers de la pêche intensive - Sur le front avec Hugo Clément
wre-z5J7ZPI	5	659	30000	150		155	Guadeloupe : les stations d’épuration défaillantes menacent les coraux - Sur le front
DRBJ5lzGCoQ	5	573	30000	30		155	Les compagnies de croisière s’achètent des îles privées - Sur le front avec Hugo Clément
vTyx5gatpAE	5	1156	28000	300		155	Déchets nucléaires : une bombe à retardement sous nos pieds - Sur le front avec Hugo Clément
grxEgm7Hbns	5	3133	28000	1095		155	Plages en France: d'où vient tout ce sable ?-Sur le front avec Hugo Clément 26 juin 2023 [Intégrale]
w5NYI6v3D-M	5	500	27000	730		155	Brûler des arbres à la place du charbon, est-ce vraiment meilleur ?
VtDE1udy8Hc	5	3118	27000	730		155	Enquête sur la terre qui nous nourrit - Sur le front avec Hugo Clément 18 mars 2024
4qGI8Lsvrkw	5	3107	27000	365		155	Coton, laine : la face cachée de nos matières naturelles (Intégrale) -Sur le front avec Hugo Clément
bNGHyq_3kUA	5	3125	26000	300		155	Eaux usées : ça déborde de partout (Intégrale) - Sur le front avec Hugo Clément
aJn7odlwS4Q	5	3117	26000	300		155	Métaux rares : les ressources cachées de la France (Intégrale) - Sur le front avec Hugo Clément
79dE1pofhEw	5	3168	26000	365		155	Camions, quel trafic ! (Intégrale) - Sur le front avec Hugo Clément 20 janvier 2025
YEMIZ7-dPyA	5	3101	25000	730		155	Quels poissons acheter pour ne pas vider les océans ? (Intégrale) - Sur le front 16 décembre 2024
7h8luH2rJSo	5	236	25000	1095		155	Des chevaux envoyés vivants au Japon pour finir... en sushis ! - Sur le front 24 avril 2023
61xBIDS1qLg	5	3128	24000	730		155	Où enterrent-ils nos poubelles ? - Sur le front avec Hugo Clément 22 janvier 2024
-KWo6qUHfqQ	5	553	24000	210		155	Des collégiens malades à cause d’un chantier de dépollution - Sur le front avec Hugo Clément
__MHrAMFiIw	5	3161	23000	1095		155	Orages, inondations : sommes-nous prêts ?-Sur le front avec Hugo Clément 6 novembre 2023 [Intégrale]
7DLU2-g62Kw	5	1344	23000	365		155	100 000 dauphins morts en mer : enquête sur le massacre des côtes françaises – Sur le front
4O3QKZf20vU	5	3124	23000	730		155	Ces animaux envahissent la France : qui les a importés ? (Intégrale) - Sur le front 4 novembre 2024
x19EW7SIo6c	5	331	22000	1095		155	Les dunes de Biscarosse : l'envers du décor - Sur le front avec Hugo Clément 26 juin 2023
llYAn1TNDTU	5	569	22000	365		155	😮 Le maïs devient du gaz ou du carburant !!! - Sur le front avec Hugo Clément 16 juin 2025
IHtylOJZ2J4	5	483	22000	180		155	Le maïs irrigué du Sud-Ouest rejoint… un port industriel - Sur le front avec Hugo Clément
EKhpdfw0rUE	5	506	22000	120		155	Bali : la face cachée de l’île paradisiaque "écolo" - Sur le front avec Hugo Clément
RBS0EO2B3Ng	5	490	21000	365		155	Eau courante polluée : pas traitée, seulement diluée ? - Sur le front avec Hugo Clément
OX6afK80Vyo	5	618	21000	240		155	Pesticides : des agriculteurs malades alertent les générations futures - Sur le front
WChfdTpiPh0	5	521	20000	240		155	Exclusif : 89 % des sols agricoles français sont dégradés - Sur le front avec Hugo Clément
Ipo3Tq3p2-s	5	3143	20000	365		155	Que fait-on de tout ce maïs ? (Intégrale) - Sur le front avec Hugo Clément 16 juin 2025
bkwLAcS1h6I	5	574	19000	120		155	Où sont passés nos vers de terre ? - Sur le front avec Hugo Clément
_trq-rbGmKk	5	689	19000	240		155	Immersion exceptionnelle dans un élevage intensif de lapins - Sur le front avec Hugo Clément
UervfaQ6zME	5	358	19000	1095		155	Des tomates en hiver - HVE: le label qui tue le bio ?-Sur le front avec Hugo Clément 3 juillet 2023
utbVyUAWwA8	5	3062	18000	120		155	Sur le front des coraux avec Hugo Clément
fB3RDmpGtbQ	5	3130	18000	240		155	Que se passe-t-il dans nos champs ? (Intégrale) - Sur le front avec Hugo Clément
TDbH_s0vvkI	5	3107	18000	1095		155	"HVE" : le label qui tue le bio ? - Sur le front avec Hugo Clément 3 juillet 2023 [Intégrale]
KfuJKKziQ-4	5	571	18000	365		155	Immersion exceptionnelle à l'intérieur d'un enclos de chasse - Sur le front
QG2nL-TKcas	5	752	1100000	60		62	Asie - Afrique : forces et faiblesses | Le dessous des cartes - ARTE
nquRt2S8MwE	5	213	554000	90		62	Pourquoi nous allons manquer d'eau douce | L'Essentiel du Dessous des cartes | ARTE
7wbTWumOuQU	5	753	470000	90		62	L'Europe et les États-Unis : quelle dépendance ? | Le Dessous des cartes - ARTE
lYlxqL3OdSY	5	729	375000	90		62	Shanghai : la vitrine d'une Chine puissante | Le dessous des cartes - ARTE
2BRi__uvROQ	5	751	312000	60		62	Médicaments : un marché mondial | Le Dessous des cartes - ARTE
d14JAcPC9KE	5	766	289000	30		62	États baltes : se tenir prêts - Estonie (3/3) | Le dessous des cartes - ARTE
KN8NzMN6hbw	5	213	260000	60		62	Pourquoi plusieurs pays d'Europe semblent vivre les mêmes crises sociales ? | ARTE
aT1eSWbVyCo	5	769	258000	30		62	États baltes : se tenir prêts - Lituanie (1/3) | Le dessous des cartes - ARTE
ReieVCjOkto	5	756	258000	30		62	Émirats - Arabie saoudite : convergences et divergences | Le Dessous des cartes - ARTE
M6kxkcUcq9c	5	213	249000	10		62	Les Européens et la dette : quelle histoire ? | L'Essentiel du Dessous des cartes | ARTE
6rUHusLziFw	5	930	247000	28		62	La Chine est-elle devenue incontournable ? | Une leçon de géopolitique | ARTE
vcyIfoOcotI	5	969	234000	180		62	Climat : où en serons-nous en 2055 ? | Une leçon de géopolitique | ARTE
mDb9FOS9X5c	5	750	216000	90		62	L'or, valeur refuge : une longue histoire | Le Dessous des cartes - ARTE
4miuiWtfECc	5	211	201000	11		62	Serbie : explosions et suspicions | L'Essentiel du Dessous des cartes | ARTE
zl2vHl6f3y4	5	213	194000	12		62	Les Européens au G20 : quelles cartes en main ? | L'Essentiel du Dessous des cartes | ARTE
lKoCpkcoUn4	5	213	187000	90		62	Peut-on se mettre d'accord sur les cartes ? | L'Essentiel du Dessous des cartes | ARTE
2zj1wihiNmI	5	213	174000	30		62	Pays les moins avancés : comment en sortir ? | L'Essentiel du Dessous des cartes | ARTE
-qSvFVJCjxU	5	213	166000	60		62	Pourquoi la Suisse met des limites à sa neutralité | L'Essentiel du Dessous des cartes | ARTE
bDvSVbSUD4U	5	213	159000	21		62	L'Espagne : un tournant radical ? | L'Essentiel du Dessous des cartes | ARTE
xmCK5vQ3znQ	5	213	155000	60		62	Espagne : les cartes de Pedro Sanchez | L'Essentiel du Dessous des cartes | ARTE
09RB61UMbr4	5	821	155000	90		62	Canada : le plus européen des pays non-européens ? | Une leçon de géopolitique - ARTE
Q5JX665lsuc	5	213	144000	30		62	OTAN contre Donbass : le deal impossible ? | L'Essentiel du Dessous des cartes | ARTE
X-fdYB-XVDc	5	213	140000	90		62	Ormuz et Bab el-Mandeb : deux détroits stratégiques sous tension ? | Le Dessous des cartes - ARTE
3G69LaJZijc	5	211	139000	60		62	Brésil : Lula à contre-courant de l'Amérique latine ?
GDNWYRVQc4g	5	213	129000	60		62	Yémen : un nouveau front au Moyen-Orient ? | L'Essentiel du Dessous des cartes | ARTE
qfgnibgU_G8	5	213	128000	9		62	2026 : une année contrastée | L'Essentiel du Dessous des cartes | ARTE
shkeBSn3zFo	5	213	126000	90		62	Rentrée politique de l'UE : la carte canadienne | L'Essentiel du Dessous des cartes | ARTE
00bmE-erlRM	5	213	124000	60		62	Arabie saoudite : le temps des guerres | L'Essentiel du Dessous des cartes | ARTE
ALNqtD5qNSE	5	213	115000	30		62	Serbie : quelle transition après Vucic ? | L'Essentiel du Dessous des cartes | ARTE
NyfRoUgsSw4	5	213	113000	30		62	Sommet de l'APEC : ces pays de l'Asie qui ont le vent en poupe | L'Essentiel du Dessous des cartes
k9gfuyCAJwU	5	213	112000	60		62	Maroc : entre modernité et inégalités | L'Essentiel du Dessous des cartes | ARTE
ysKWq4XRWrc	5	213	102000	30		62	Shenzhen : un sommet très observé | L'Essentiel du Dessous des cartes | ARTE
ZClgyCFzZgw	5	213	98000	30		62	Robots : les nouveaux soldats ? | L'Essentiel du Dessous des cartes | ARTE
zodVqO0BIIQ	5	213	95000	30		62	Le Commonwealth peut-il réparer l'esclavage ? | L'Essentiel du Dessous des cartes | ARTE
3R5XsReRBCc	5	213	89000	150		62	Pourquoi les États ont-ils des réserves d'or ? | L'Essentiel du Dessous des cartes
7bZWGTLVWF4	5	213	87000	30		62	Britanniques et Européens: les retrouvailles à petits pas | L'Essentiel du Dessous des cartes | ARTE
EIH3_CbQzjQ	5	213	84000	90		62	Fleuves d'Europe : les conséquences de la sécheresse | L'Essentiel du Dessous des cartes | ARTE
Pr2D5e-vKaI	5	213	83000	30		62	Espionnage chinois : un enjeu mondial | L'Essentiel du Dessous des cartes | ARTE
xzCEbPY5nJU	5	810	81000	60		62	Brésil : flux et reflux de la tentation autoritaire | Une leçon de géopolitique - ARTE
0ccutcLi4A0	5	213	80000	30		62	Génocide des Rohingyas : un arrêt historique et géopolitique | L'Essentiel du Dessous des cartes
z7PM8N39LN4	5	6759	94000	730		65	Témoignage de Renée Eskenazi, déportée de France au camp d’Auschwitz-Birkenau
GJI7xPCMUGg	5	6102	82000	730		65	Témoignage de Rosette Lévy, déportée de France au camp d’Auschwitz-Birkenau
xXyoQ0DIp2c	5	4914	70000	730		65	Témoignage de Bertrand Herz, déporté de France au camp de Buchenwald
8DInk7Nn4yg	5	5366	68000	730		65	Témoignage de Victor Perahia, déporté de France au camp de Bergen-Belsen
WTwEF96EnYs	5	4672	63000	730		65	Témoignage d'André Berkover, déporté de France au camp d’Auschwitz-Birkenau
RHCmmmBlut4	5	8693	60000	730		65	Témoignage de Violette Jacquet, déportée de Belgique au camp d’Auschwitz-Birkenau
DrVtk5YKkEo	5	4909	53000	730		65	Le nazisme vu de l’intérieur
ArBhZqivdzs	5	5691	47000	730		65	Témoignage de Richard Strauss, déporté de Varsovie (Pologne) au camp de Ravensbrück
AM8ekTJ6PY0	5	8231	42000	730		65	Témoignage d'Yvette Lévy, déportée de France au camp d’Auschwitz-Birkenau
KI7w8aIv5JA	5	6199	41000	730		65	Témoignage d'Ida Grinspan, déportée de France au camp d’Auschwitz-Birkenau
Iaos_zKzmCw	5	6199	40000	730		65	Témoignage de Mendel Feldman, déporté du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
Hx1g1zyIqMk	5	4498	40000	60		65	L’histoire de la lettre de Hersz-Herman Strasfogel, retrouvée enterrée à Auschwitz-Birkenau
4eXeSvJrVM4	5	5653	39000	730		65	Témoignage de Raphaël Feigelson, déporté de France au camp d’Auschwitz-Birkenau
-oZ7MTebsJI	5	8431	36000	730		65	Témoignage d'Addy Fuchs, déporté de France au camp d’Eichtal
PIvsDr_VfKs	5	5627	31000	730		65	Témoignage d'Albert Bigielman, déporté de France au camp de Bergen-Belsen
7KhVsO8Pyw8	5	8507	29000	730		65	Témoignage d'Henri Borlant, déporté de France au camp d’Auschwitz-Birkenau
mJ17yjdIYxc	5	4551	26000	730		65	Témoignage de Maxi Librati, déporté de France au camp d’Auschwitz-Birkenau
PwlknXW2G6E	5	4478	22000	730		65	Témoignage de Paul Schaffer, déporté de France au camp d’Auschwitz-Birkenau
NJdO0roWPSU	5	5812	22000	330		65	Témoignages de Evelyn Askolovitch et Lili Leignel Rosenberg, rescapées des camps
71ttD7S2W7g	5	4380	22000	730		65	Témoignage de Léon Placek, déporté de France au camp de Bergen-Belsen
Nge_pXLPi6o	5	6125	21000	730		65	Témoignage de Samuel Pisar, déporté du ghetto de Bialystok (Pologne) au camp de Majdanek
qa5-7ud3x1E	5	977	20000	365		65	“La haine a créé Auschwitz” : témoignage de Ginette Kolinka avec Nadir | Les Immortels épisode 1
XpNyXezvCnI	5	8616	20000	730		65	Témoignage de Shelomo Selinger, déporté du ghetto de Chrzanow(Pologne) au camp de Faulbrück(Pologne)
S-tJMKUgOOI	5	8322	20000	365		65	Rencontre avec les dernières survivantes d’Auschwitz-Birkenau : Esther Sénot et Ginette Kolinka
qqygwyr5KUk	5	8528	19000	730		65	Témoignage d'Irène Hajos, déportée de Nagykanizsa (Hongrie) au camp d’Auschwitz-Birkenau
gOYmt8AQTgk	5	4989	19000	730		65	7 octobre 1944. Révolte du Sonderkommando d’Auschwitz-Birkenau
o0pvjjZ5APE	5	3968	17000	90		65	"Les évadés du convoi 53" de Benjamin Fogel | Rencontre
61NzieCNOI0	5	4620	17000	730		65	Témoignage d'Henri Zajdenwerger, déporté de France à Tallinn (Estonie)
qTeUXCv50Xg	5	2964	13000	180		65	Yvonne Buhikare, rescapée du génocide des Tutsi au Rwanda | Témoignage
iseAQMEhYZU	5	4367	12000	60		65	"Presque juive" de Laure Adler | Rencontre
vVWe8EaZ6xw	5	6977	11000	730		65	Témoignage d'Elie Buzyn, déporté du ghetto de Lodz (Pologne) au camp d’Auschwitz-Birkenau
vv26fUy0GiY	5	3012	9100	60		65	"Auschwitz, une histoire de femmes" de Johanna Lehr | Rencontre
-SsiSgmq9BY	5	8208	8700	150		65	Témoignage d'Edmond Richemond, enfant caché
7eGR3luBslU	5	4314	8500	730		65	"Le Barman du Ritz" de Philippe Collin
zCm7_W1As0Y	5	7004	7800	365		65	L’aryanisation des biens juifs en Algérie
Pm6ZqKZW7RI	5	5476	7600	365		65	Les cahiers d’Alter Fajnzylberg. Témoignage inédit d’un Sonderkommando d’Auschwitz-Birkenau
Jqppof_uf8M	5	5024	7500	365		65	Ian Kershaw, historien pionnier du nazisme et biographe d’Hitler
R4hsl9sHWHU	5	5798	7200	300		65	Témoignage de Charlotte Barillet, enfant cachée
n4HY5gZYeds	5	943	6800	365		65	“On mourrait de faim dans le ghetto”: témoignage de Larissa Cain avec Anna | Les Immortels épisode 3
50Ge_ornpW8	5	957	6500	365		65	“Il faut s'ouvrir au monde” : témoignage de Judith Elkan-Hervé avec Ervin | Les Immortels épisode 2
C5Py57gaobw	5	3550	6400	60		65	"Rester malgré la Shoah. Les Juifs allemands en France après 1945" de Dorothea Bohnekamp | Rencontre
baKCSWZwlco	5	1083	5700	365		65	“J’ai vu les yeux de la mort” : témoignage de Léon Placek avec Camille | Les Immortels épisode 5
d-Bz1dmPlbE	5	4162	4900	60		65	"Le fabuleux piano" de Sonia Devillers | Rencontre
5w83-A2_CPo	5	767	4800	365		65	“Toutes les religions sont respectables” : témoignage d’Yvette Lévy avec Tara | Les Immortels ép 4
YyS_yMeztYU	5	3828	4500	365		65	Vie et mort des Juifs d’Odessa | Rencontre
Ookzqu2b9HQ	5	6521	3800	365		65	Arlette Testyler, rescapée de la rafle du Vel d’Hiv
5OnOap6_Agw	5	6955	3600	365		65	80e anniversaire de la libération du camp d'Auschwitz-Birkenau
G8puI58oNME	5	6387	3500	365		65	Tharcisse Sinzi, un résistant Tutsi.
Zk-2qIGjk3k	5	4766	3400	365		65	Auschwitz : Sonderkommando Partie 1
ysEt2Y-Sg0A	5	8102	3200	365		65	Témoignages de Francine Christophe, Yvonne Salamon et Denise Schuhmann...
Syu__MZ853g	5	4636	3200	730		65	"Jacaranda" de Gaël Faye
yHU4D6riNsg	5	5539	3100	30		65	Raul Hilberg, un historien et son siècle : l’écriture de l’histoire de la Shoah, hier et aujourd’hui
hnyAi84pb84	5	3154	3000	365		65	Auschwitz et la figure du Sonderkommando
MPZ4X631PMY	5	4200	2900	300		65	Comment regarder les images des crimes nazis ? | Conférence
2VggyURN4Lc	5	932	2800	365		65	Rencontre avec les dernières survivantes d’Auschwitz : Yvette Lévy et Judith Elkán-Hervé
wZ2GOyqR6IM	5	6669	2600	365		65	S’engager, survivre et résister : les Juifs de Tunisie à l’heure des périls
MuWvz9SzpYA	5	3735	2400	365		65	Vichy et les Juifs : généalogie d’une prise de conscience
EdR1_pU2xX0	5	3845	2200	60		65	Variations autour des "Cahiers d’Alter" : témoignage d’un Sonderkommando d’Auschwitz-Birkenau
YKHPq67kpAQ	5	7023	2100	14		65	Hommage à Hélène Mouchard-Zay (1940‑2026)
R_nIDrRS7fc	5	6726	2000	365		65	Auschwitz, coeur du système concentrationnaire SS
NpAr0isvq4Q	5	5893	2000	365		65	"Arbeitsjuden" et "brigades de la mort
G4AyK4BkDjU	5	4713	1900	365		65	"Les Mémoires de la Shoah"
6LN3lbQGa1E	5	3955	1900	90		65	"La disparition des choses" d’Olivia Elkaim | Rencontre
y0I_GMEiFDY	5	6064	1800	365		65	Faire l’histoire de mon immeuble
MVFsdm_se0E	5	4067	1800	365		65	Une spoliation oubliée : le sort des locataires juifs à Paris
gSHa6hveJm8	5	3572	1700	365		65	Auschwitz : Sonderkommando Partie 2
GV9bAWjjjKQ	5	6119	1700	150		65	Travailler sur les archives : mode d’emploi | Rencontre
C9GC2uL8F7k	5	204	1700	365		65	Comment expliquer la Shoah aux enfants?
LghA_5nrG4Y	5	5904	1600	210		65	Conférences inaugurales de l'exposition "Images de la rafle du « billet vert »" | Rencontre
0SJBCmCCpNw	5	4909	1600	300		65	Denise Vernay, née Jacob, et Germaine Tillion. Portraits croisés
HvmsrpNIJM4	5	6937	1500	365		65	Boris Zabarko, rescapé et historien de la Shoah
xZKJJveZeOk	5	4074	1400	270		65	L’affaire Petiot sous la plume de Tobie Nathan
oeDEAzaQGlI	5	4358	1400	365		65	Dire et montrer la destruction des Juifs
JNM0EYip3cU	5	5494	1400	365		65	Décrypter les images de la Shoah
DCi36oKptoE	5	2756	1400	270		65	"Shoah", après Lanzmann - Partie 1
2S-ah1k5I6Y	5	3819	1400	330		65	Mémoires des fusillades massives des Juifs en Europe de l’Est et dans les pays Baltes | Conférence
t7WSvKOg0Ag	5	4427	1300	730		65	Simone Veil s’adresse à la jeunesse
XrXl6aJgIwg	5	2537	1300	60		65	"Mémoires sans mémoire" d’Élise Marienstras | Rencontre
74Kz1kkED5M	5	2343	1300	730		65	Hazkarah 2024
FgC0CLdEpW8	5	3296	1200	365		65	Lutter contre la haine en ligne
YpQERRSthLw	5	4096	1100	180		65	Le génocide des Arméniens : connaissance, reconnaissance, négationnisme | Rencontre
1OtYx3pUYkY	5	5384	1100	60		65	Penser l’histoire et la mémoire de la Shoah à l’ère de l’intelligence artificielle | part 1
0ccrWrX0-lk	5	5393	1100	365		65	Conférence - Il y a 50 ans, la chute de Phnom Penh et l’ascension des Khmers rouges
lfdQOPhYjfc	5	4525	1000	365		65	Cartographier la déportation des Juifs de France
bhGWjpHiiU4	5	4418	1000	730		65	Kafka. Une vie, une œuvre
_DA8p6Rbp-4	5	316	1000	365		65	Les témoins de la rafle de l'été 1942 - Témoignage de Joseph Schwartz
LCNESHZV3c4	5	4124	1000	60		65	Penser l’histoire et la mémoire de la Shoah à l’ère de l’intelligence artificielle | part 2
DWECexdcxp4	5	5681	1000	730		65	Permanence ou nouvelles formes de l’antisémitisme ?
5cZjLeN1jmo	5	4672	1000	210		65	Tony Molho, enfant caché dans la Grèce occupée | Témoignage
O6PPD5oNiXw	5	5379	970	730		65	Rencontre autour d'Ananda Devi, de József Debreczeni et d'Isabelle Cohen
iWZbokU5btc	5	4945	936	365		65	Le retour des pianos volés par les nazis
vi690nlgYAs	5	5357	926	365		65	Rencontre avec Piotr M.A. Cywiński, directeur du Musée d’Auschwitz
bByOhdl2QGM	5	4621	916	365		65	Louna. Une voix juive de Salonique, invisible de l’Histoire
6amIvzSfsrQ	5	4114	905	270		65	"Shoah", après Lanzmann - Partie 2
G9qUlEdnz-M	5	4402	899	28		65	L’Intelligence artificielle face à l’Humain : regards croisés de visionnaires
lcZGkIPId38	5	2897	844	210		65	L’Histoire pour combattre les préjugés antisémites | Rencontre
iBS3Duh0jQo	5	4984	819	30		65	La Shoah au théâtre - partie 2
uuntKC9NIHs	5	3338	798	300		65	Hommage à Henri Borlant, rescapé d'Auschwitz-Birkenau
YTaUjAiuoqY	5	3547	777	240		65	Le genre et la Shoah - Partie 2
YmUmz57s9OE	5	3930	764	210		65	Salomon Buch, un jeune bundiste sous l’Occupation | Rencontre
N1Ti8X-N170	5	4044	756	365		65	3e génération : peut-on guérir de la Shoah ?
rVWBYXdw5z4	5	3090	755	210		65	Simone Veil et Gisèle Halimi : être une mentsch | Rencontre
_OsVF2HA8Ys	5	6410	738	730		65	Le tournant dans l’histoire du sauvetage et les politiques mémorielles de la Shoah
EtXzB6IqwFs	5	4367	738	730		65	Gabriel Ersler, Juif polonais communiste, à la tête d’un réseau de renseignement
8FDfKcGpG3o	5	4838	732	150		65	Des judéités plurielles dans les Brigades internationales | Rencontre
rM31DqM8NDY	5	299	715	365		65	Rencontre nationale des ambassadeurs de la Mémoire (25 27 janvier 2025)
TwN7J22w4yg	5	1758	688	365		65	Joseph Schwartz, le meilleur ami de Serge Klarsfeld de Claude Bochurberg et Michel Rosenthal.
InjFW7mafGk	5	6288	684	30		65	La Shoah au théâtre - partie 1
WxIYmFNcyVw	5	2016	677	365		65	Conférence inaugurale de l'exposition "Shoah" de Claude Lanzmann, les enregistrements inédits
HXl1bn1zxNI	5	4744	659	365		65	Une histoire de l’art après Auschwitz
jfpDLanZNY4	5	5564	642	240		65	Le genre et la Shoah - Partie 1
e1zHznms8Ds	5	3174	637	300		65	Conférence inaugurale : l’intimité d’une mémoire
JVLsZ5o0oFI	5	3875	634	150		65	Spoliations antisémites des biens de Marc Bloch | Rencontre
-vhGR1idYm4	5	3797	633	730		65	Sara, Mathilde et Neama. Voix juives de Salonique.
y0Gho_Mf-Dk	5	205	621	60		65	Il y a 73 ans, le 17 mai 1953 : pose de la première pierre du Tombeau du Martyr Juif Inconnu
37h1lRrtGRY	5	5044	611	365		65	Témoignages - Il y a 50 ans, la chute de Phnom Penh et l’ascension des Khmers rouges
h8kw7QI1ZVE	5	5205	605	365		65	Conférence "Journaux intimes"
jj_0mv9o2rw	5	2438	601	300		65	Discours inaugural de l'exposition "Simone Veil. Mes Soeurs et moi"
xUDDd2hf3bY	5	5104	593	365		65	Itinérances
DWh3heQ8X0E	5	2353	559	300		65	Georges Perec et Robert Bober, une amitié cinéphile et littéraire
IA2NObhVKgk	5	3238	536	150		65	Marc Bloch : une vie, une œuvre | Rencontre
KS-z1qm_7sA	5	4525	512	365		65	Les mémoires de la rafle du Vel d’Hiv
6osc9ZcHp-0	5	4409	504	330		65	Nuremberg et son héritage, 1945-2025 (Partie 2) | Conférence
zVBihRMKkis	5	4675	498	240		65	Commémoration du soulèvement du ghetto de Varsovie - 2026
mTQrDNwq73s	5	238	478	30		65	L'histoire du Mémorial du Martyr Juif Inconnu : interview d'Olivier Lalieu
trdCdCvmvEM	5	4369	433	365		65	De la France occupée à la Pampa
nMOCWzkbXkU	5	213	427	365		65	Une journée au Mémorial de la Shoah de Drancy dans la peau d'un médiateur
rM-RGEyLhgE	5	1219	408	330		65	Nuremberg et son héritage, 1945-2025 (Partie 1) | Conférence
k_B5OCkL90Q	5	4283	376	365		65	Conférence sur le thème de l’intelligence artificielle dans l’éducation et dans l’enseignement
YaLYU540D0Q	5	191	337	30		65	Le Mémorial de la Shoah, 70 ans après
ANIkfQkt954	5	4244	326	240		65	Luttes LGBT+ : les archives comme puissance de mobilisation contre les discriminations
HrEdrwpKMkY	5	6644	323	330		65	Les Soudanais du Darfour | Conférence
9R9GuKnQalU	5	2791	314	365		65	Hazkarah 2025
e7DF8aoKjiU	5	549	266	300		65	Discours de Jacques Fredj à l'UNESCO
D8ROmWJcFR8	5	4703	137	365		65	Allocutions lors de la pose de la première pierre du futur musée du Mémorial de la Shoah à Nice
lQknXJqjb6s	5	1236	3100000	2190		156	1961 : Les Français sont-ils racistes ? | Archive INA
MzYGqsxW3qM	5	237	1100000	4745		156	Canicule: quand la télé conseillait de boire 1,5 litre de bière par jour | Archive INA
jrVewWqcyl4	5	2337	850000	240		156	1995 : Condamnés à vivre ensemble... à perpétuité ⛓️ 🗝️ | INA Société
XcruPDCkbCk	5	600	750000	2190		156	1974 : Que pensent les Français de l'avortement ? | Archive INA
GKNennlBIm8	5	755	739000	1095		156	1966 : Les jeunes Algériens en France | INA Société
m5HlLgXhbFg	5	491	632000	1095		156	On a retrouvé Sarah, harcelée à l'école en 1989 | INA
LjGrrcOlDKE	5	1357	501000	1095		156	1972 : la vie des Algériens de Nanterre | Archive INA
ok6tTSinqRw	5	463	475000	2555		156	1975 : Les enfants face au racisme | Archive INA
K7muTMMDmW8	5	397	452000	2555		156	1979 : Être pauvre et vivre dans le bidonville de Reims | Archive INA
fxX2BTo6LqY	5	701	447000	2920		156	1969 : Les enfants imaginent l'an 2000 | Archive INA
-qbEOLtIC1A	5	814	438000	365		156	1989 : l'arrivée du crack à Paris | INA Société x CAPA
ewNByyAUboc	5	334	422000	1460		156	1974 : Elle répond à une femme anti-avortement | Archive INA
l97MiBmoPI8	5	204	414000	2920		156	1971 : L'avis des enfants sur la fessée | Archive INA
3NShLx_6aCs	5	1292	341000	2190		156	1967 : Micheline, 30 ans et six enfants | Archive INA
ex3pPzISPmk	5	2587	338000	1825		156	1981 : L'enfer de la drogue chez les jeunes | Archive INA
Qci-nKeZ468	5	1235	294000	1095		156	Être un ouvrier noir en 1964 | INA Société
QoPdpWD3ySs	5	203	276000	1460		156	2013 : Jonathan Destin raconte son harcèlement scolaire | Archive INA
EzNOlviki48	5	845	271000	2190		156	1979 : Vivre avec le racisme | Archive INA
W8Rrxspw0yc	5	6893	265000	2920		156	L'affaire Patrick Dils, de la condamnation à l'acquittement | Archive INA
owgMpu_KxQY	5	1036	262000	1825		156	1973 : L'homosexualité est-elle une maladie ? | Archive INA
XotsQitB9IQ	5	1726	256000	2920		156	1972 : Les enfants parlent des parents et des adultes | Archive INA
QZlMpEKv_fc	5	251	252000	1825		156	2001 : Avant Squid Game, ces jeux d'enfants qui tournaient mal | Archive INA
dDQBh7bMbZE	5	200	250000	2555		156	1964 : Des enfants parlent de leur maman | Archive INA
JGcHN-eW9iI	5	1897	248000	2190		156	1965 : Les enfants placés en foyer | Archive INA
gq2lSkrlyC8	5	1143	214000	3650		156	19 minutes pour comprendre l'affaire Dutroux | Archive INA
eyrHwGgNSP8	5	1141	212000	1825		156	1969 : Les ravages de la drogue chez les jeunes à Marseille | Archive INA
DwGs893x97k	5	1790	202000	3285		156	Corée Du Nord : derrière les frontières | Archive INA
vMxfMfOGWdQ	5	1257	186000	1825		156	Jeannot, enfant trisomique de 55 ans | Archive INA
J6GMwPyCkNU	5	1908	175000	3650		156	21 septembre 2001 : explosion de l'usine AZF à Toulouse | Archive INA
eM0c7PB7fRo	5	1437	170000	3285		156	Juin 2016, inondations records en France | Archive INA
gThzVdkyUgQ	5	607	163000	2190		156	1976 : Les enfants des caves de Stains | Archive INA
ALWDy3faICA	5	190	160000	5110		156	Un enseignant français en Corée du Nord | Archive INA
BrFIhm1zkSo	5	1444	159000	2190		156	1980 : Vivre la solitude quand on est agriculteur | Archive INA
Ind7ESjQcIU	5	3048	158000	365		156	1979 : les Français sont-ils racistes ? | INA Société
SiPzUQ05ek8	5	840	149000	365		156	👨‍👩‍👧‍👦 Famille XXL : les difficultés du quotidien avec 16 enfants à élever | INA Société
zhHiZtf1pOw	5	395	148000	1460		156	1986 : Le raï libère la jeunesse Algérienne | Archive INA
syJHHweNQRQ	5	2006	146000	3285		156	L'affaire Grégory, 30 ans de mystères | Archive INA
SAjyfQMlL9k	5	229	134000	2190		156	1975 : Les Français face aux violences policières | Archive
0f5t6ic0_X0	5	1480	128000	270		156	1973 : la vie des travailleurs algériens en France | INA Socitété
F-iBPrN1RHc	5	911	126000	1095		156	Le harcèlement au collège vu en 1989 | Archive INA
iuI57JnyZMY	5	620	125000	1825		156	1975 : Moi, mère de dix enfants | Archive INA
UIhooaYlxwU	5	980	121000	1460		156	1972 : Rester agriculteur ou aller à l'usine ? | Archive INA
GAExCYGyqdM	5	776	115000	1095		156	1976 : Elles choisissent de ne pas avoir d'enfant | Archive INA
dPUr6_yD31I	5	423	112000	2190		156	1972 : Les enfants parlent de leurs lectures | Archive INA
v2fBJzl0HEo	5	237	108000	2555		156	1966 : Quand la mini-jupe fait scandale | Archive INA
KoUgjPInebo	5	170	104000	2190		156	1985 : Quel est le plat préféré des enfants ? | Archive INA
-Tckk-RRWvs	5	294	103000	2190		156	1987 : L'avis des enfants sur le divorce | Archive INA
ptGGg6wK_uE	5	1051	98000	365		156	Les Enfants à la Clé : Quand Grandir Va Trop Vite 👶🔑 | INA Société
P6x7k1EoI3U	5	781	97000	2190		156	1970 : Les Français face à la peine de mort | Archive INA
q_F3KPgUh_M	5	959	96000	1095		156	1966 : la solitude des personnes âgées | INA Société
q12qp1m9FEk	5	4140	96000	3650		156	L'affaire Omar Raddad | Archive INA
tiYuaVO7EIo	5	2889	91000	3285		156	Le Juge Lambert et l'affaire Grégory | Archive INA
Ija5Ufj-j2c	5	931	90000	365		156	🔥 Canicule : Les conseils les plus insolites de la télé pour survivre à la chaleur | INA Société
kxOTG3rNLS8	5	1397	82000	365		156	Les violences en France en 1989 💥 | INA Société
v6V7N3AQVg8	5	216	81000	2190		156	1972 : Gisèle Halimi défend l'avortement | Archive INA
2oiHGAKPdo8	5	749	81000	240		156	1966 : la misère des bidonvilles aux portes de Paris | INA Société
ORFECAteclE	5	773	73000	1460		156	1991 : La vie des détenus de la prison de Fresnes | Archive INA
srpsYuHOSHU	5	962	72000	150		156	1995 : quelle vie après la toxicomanie ? 💊 | INA Société
hQnvR-EpHV4	5	203	71000	2920		156	1963 : Le bidonville de Nanterre | Archive INA
9XNRsQuSA3A	5	384	67000	3650		156	Garde à vous : Témoignages d'appelés au service militaire | Archive INA
oYA-O2tFibo	5	252	66000	5110		156	Charlie Hebdo et les caricatures de Mahomet | Archive INA
J8bmRczst5Y	5	606	65000	2555		156	1985 : Dur d'être un enfant star ? | Archive INA
gCodjrWbmBc	5	1688	61000	1460		156	1976 : Ces jeunes qui rejoignent des sectes | Archive INA
Sh0Lf8u6Lco	5	1593	59000	730		156	1964 : la vie des adolescentes qui vont à l’usine, dans le Nord 🏭🙋‍♀️ | INA Société
AqShhlXcbdM	5	1207	59000	150		156	Être un ouvrier à l'usine en 1970 🏭 | INA Société
4sQ-cCeub6c	5	547	59000	2555		156	1972 : Les enfants du pensionnat | Archive INA
X17zw7Drj4Y	5	254	51000	2190		156	1977 : Les hommes et les femmes selon les enfants | Archive INA
0qflMopuO3o	5	216	51000	2920		156	1977 : Les enfants s'ennuient à La Courneuve | Archive INA
4nQQ7G0PkwE	5	816	50000	1460		156	Vivre le racisme quand on a 12 ans | Archive INA
2qkRIp9tnis	5	180	49000	1460		156	1975 : Les enfants aiment-ils manger à la cantine ? | Archive INA
nlB5FJ2SrDU	5	615	45000	2920		156	27 juin 1988, catastrophe ferroviaire Gare de Lyon | Archive INA
uCrzeR3onw0	5	816	44000	365		156	Ados de banlieue : une réalité entre violence et espoirs dans les cités françaises | INA Société
DtW0e5Sphb0	5	181	44000	3285		156	Les voisins de Jacques Mesrine témoignent | Archive INA
y2sBzboX7fE	5	246	43000	2190		156	1990 : Ces femmes qui ne veulent pas d'enfant | Archive INA
7HF-nrBBg50	5	645	40000	2920		156	1983 : Les nouveaux pauvres | Archive INA
AItsISx3nKY	5	613	39000	330		156	👴🏼 Comment vivaient les personnes âgées en maison de retraite dans les années 60 ? | INA Société
dzvEV-yNFxk	5	4359	38000	2920		156	L'affaire Claude Erignac | Archive INA
FDwzrjfWkqU	5	564	38000	2555		156	1956 : Le nucléaire, c'est l'avenir | Archive INA
y7nB1iEQXbQ	5	905	37000	1825		156	1992 : Racket et harcélement à l'école | Archive INA
A-4RYedHqv8	5	1060	37000	1460		156	Un père de 7 enfants au chômage | Archive INA
5OUQ1rCYRTo	5	553	34000	365		156	Solitude : les Français souffrent en silence en 1989 | INA Société
0lp7KlMyyjw	5	3221	34000	3285		156	L'affaire Patrick Henry | Archive INA
m3LWW76vG7g	5	410	32000	2555		156	1976 : Préférer les animaux aux humains ? | Archive INA
_8vh42LOXYE	5	1658	31000	1460		156	1975 : Sommes-nous condamnés à gaspiller ? 🤑 | Archive INA
0fJyv8AVUp4	5	911	31000	1095		156	1978 : Ils imaginaient les IA d'aujourd'hui ! 🦾 | Archive INA
UwIM6bSQrv8	5	544	29000	2190		156	1972 : C'est quoi des enfants gâtés ? | Archive INA
_G0ZESRLo4M	5	883	27000	730		156	1961 : ces enfants en situation de handicap rêvent d'aller à d'école | INA Société
ymV3d65jiqw	5	2332	26000	730		156	1977 : les Français ont-ils peur de vieillir ? ⌛ | INA Société
X_1_zl6pzLg	5	866	26000	2920		156	1985 : Qui sont les SDF ? | Archive INA
V3jteJNkR54	5	491	24000	210		156	Secte, gourou et l'art de manipuler ​⛓️​ | INA Société
MPi9i2MuNPQ	5	1328	24000	3285		156	06/02/1973 Incendie du Collège Pailleron à Paris | Archive INA
Ll31lryeJnU	5	1124	24000	3650		156	L'affaire Christian Ranucci | Archive INA
ZmbQ2jyfueQ	5	824	23000	1460		156	1984 : Avoir le cancer quand on est adolescent | Archive INA
DYjzZT-1W0M	5	486	23000	300		156	1977 : deux témoignages trans rares à la télévision française | INA Société
59d2v4YRUzc	5	567	23000	300		156	👶 Enfants en souffrance : quand la violence détruit l’enfance | INA Société
h-kHkR4WxY8	5	1086	22000	2190		156	1982 : Pourquoi une journée des droits des femmes ? | Archive INA
qI81nxGZvPg	5	435	21000	1460		156	1986 : L'avis des enfants sur la politique | Archive INA
ewKhrDSoLYY	5	655	21000	2190		156	1976 : Les enfants des montagnes | Archive INA
WXKETJ1rnf8	5	299	19000	2920		156	1983 : Être pauvre en Île-de-France | Archive INA
SDTKf87sRFw	5	718	19000	1095		156	1971 : Une esthéticienne à l'hôpital psychiatrique 💅 | Archive INA
LcUKNtjvYxs	5	1191	19000	2920		156	1984 : Les nouveaux pauvres de Montpellier | Archive INA
Kh4WWM4WDxU	5	618	19000	2190		156	1980 : Vivre la solitude quand on est infirmière | Archive INA
F57F9Tv9Vy4	5	414	18000	730		156	Bernard Bousset, condamné pour délit d'homosexualité en 1965 | INA Société
yyEBDTTn4VQ	5	307	17000	2555		156	1979 : L'Union européenne vue par les enfants | Archive INA
yVxN6sfYp6o	5	1090	17000	365		156	Enfants placés en 1973 : une jeunesse comme une autre ? | INA Société
CO721KpVQkM	5	3211	17000	1460		156	1995 : Être militant, du FN à Lutte Ouvrière | Archive INA
3yw5FJJJqIs	5	1094	17000	2920		156	1973 : Plastiques, les dangers des déchets pour l'an 2000 | Archive INA
v_oCoz5fcBM	5	223	16000	2555		156	1978 : Violences antisémites à Dijon | Archive INA
jCzz-7q7Q-s	5	204	16000	2920		156	1985 : La détresse des SDF face àla vague de froid | Archive INA
mH2oiJDA78A	5	1349	15000	365		156	Vidéosurveillance : souriez, vous êtes filmés en 1999 📼 🎥 | INA Société
Wsrw-KcYVIg	5	560	15000	2190		156	1977 : La non-violence est-elle possible ? | Archive INA
nTA_Si-GRO8	5	724	14000	365		156	🩺 Journal d’un médecin de campagne : vie, consultations et urgences en Lozère | INA Société
mFhIRnvujDs	5	200	14000	5110		156	Les aveux du Général Aussaresses sur les assassinats et la torture - Archive vidéo INA
fhMllDIWCE4	5	420	14000	3285		156	1987 : le Grand Bornand, catastrophe au camping | Archive INA
TqZ4Ha6RlIQ	5	198	14000	5110		156	Enquête sur la mort de Lady Di | Archive INA
qAqny30bwx0	5	815	13000	730		156	1973 : la retraite au soleil, mode d'emploi 😎🍹 | INA Société
rxvAZPqEH2I	5	622	12000	365		156	🎒 Politesse, gros mots et éducation : ce que disaient les enfants en 1993 | INA Société
pocLAW5zsck	5	653	12000	300		156	👨‍🦽 Ces enfants handicapés qui défient la douleur et le regard des autres | INA Société
RcySxuO_zfU	5	1519	12000	150		156	Violences conjugales : ces femmes vivent avec un monstre en 1999 | INA Société
Bf-qhGcQlsI	5	568	12000	1460		156	1987 : Ces Français accros à leurs animaux 🐶 | Archive INA
jJWcMqvz2Ks	5	603	11000	365		156	Passer son réveillon aux urgences en 1987 🚑 🥳 | INA Société
hQ2CXHB2YKo	5	210	11000	3285		156	Inondations 2016 : Moret-sur-Loing évacuée | Archive INA
UpIE-YyusB0	5	275	11000	2920		156	1978 : Les ouvriers spécialisés de l'an 2000 | Archive INA
cyi1-KcJdNM	5	682	10000	120		156	7 enfants à la maison : immersion dans une famille hors du commun ! | INA Société
VMQtgJqGi0Q	5	1538	10000	365		156	Vivre, aimer et s'épanouir avec un handicap en 1998 🙌 | INA Société
5CPtlOCuEnY	5	713	9600	270		156	Femmes de détenus : une vie suspendue entre attente et espoir en 1983 ⛓️👮‍♂️ | INA Société
TtG32liY1so	5	324	9200	1095		156	Le harcèlement scolaire vu en 1989 | @SamuelEtienneVOD 🤝 INA
b-KN1f6Vgwo	5	1057	8600	2555		156	1973 : Les pollueurs face à la justice ? | Archive INA
Yf3MVI-Vtcc	5	1559	8600	240		156	“On n’a plus de place pour eux” : le scandale des personnes âgées abandonnées | INA Société
Er4Q-zCSWqQ	5	239	8100	3285		156	Insolite : quand le gros lot du Loto fait 3 morts | Archive INA
rYH8AYaz5aQ	5	1845	8199999	1460		96	La véritable histoire de Ben Laden
gneTprRhXfM	5	1681	3800000	1460		96	La véritable histoire de Michael Jackson
1eqlTc1UGRg	5	1758	3800000	1460		96	La véritable histoire de Barack Obama
s6f5LPG3xtg	5	1488	2500000	1095		96	L’étrange disparition du vol Malaysia Airlines
J4869KOzsng	5	1482	2500000	730		96	L'Affaire Omar m'a tuer
2_RiIJpAq00	5	1996	2200000	1095		96	La véritable histoire de Cyril Hanouna
wznkRjQfDGI	5	1844	2000000	1460		96	L’Affaire Lady Diana
Vtl-CeU_Xo0	5	1499	2000000	1095		96	La véritable histoire de Pablo Escobar
kw7bpnrDblM	5	1423	1300000	1460		96	La véritable histoire de Jeff Bezos
WTFiODrUCLQ	5	1962	1300000	1460		96	La véritable histoire de Jacques Chirac
0t130YdUzX0	5	1599	1100000	1095		96	La véritable histoire de Xi Jinping
ySsfK78OlWI	5	1395	1000000	1095		96	La véritable histoire de Bill Gates
ERMljQlJss0	5	1460	1000000	1460		96	La véritable histoire du Concorde
0V0uKALr5YU	5	1662	1000000	1095		96	La véritable histoire de Charlie Hebdo
Ay5C5b1_7yw	5	2222	980000	365		96	La véritable histoire du féminisme
BeL5GQ-sHXQ	5	1711	966000	730		96	La véritable histoire de Walt Disney
5v91gLsTASA	5	2457	946000	1095		96	Le scandale d'État qui a empoisonné les Antilles
hYdy8yPYmGI	5	1837	923000	1095		96	La véritable histoire de Bernard Tapie
w5ppSctAVTQ	5	1850	902000	120		96	Les dessous de l'affaire Epstein
YlFFkl39nEI	5	1132	877000	365		96	L'étrange plan de la Chine pour le climat
BhB5r2nXoKU	5	1736	858000	1095		96	La véritable histoire de Beyoncé
k-iNxYmCMyY	5	1720	825000	1460		96	La véritable histoire de la Téléréalité
FbwwEPhrUAE	5	1844	765000	1460		96	La véritable histoire de Simone Veil
VEudfP02kpM	5	1589	714000	1095		96	La véritable histoire de Steven Spielberg
Sl1Pzpu__GU	5	2407	656000	365		96	Le scandale des 150 000 enfants volés au Canada
rkFF_nZAtdY	5	1898	420000	1095		96	La véritable histoire de Hillary Clinton
ZvvAOxJNTBk	5	1057	289000	1460		96	La véritable histoire de Valérie Pécresse
lkKcMSL8rZU	5	1697	1500000	1095		60	Du cartel mexicain aux rues de New York #Narcobusiness Ep 2/3
kGI2Oo6CZpg	5	977	1500000	365		60	Nuremberg : les images qui ont condamné les nazis
CBOPzyZlIWM	5	570	1300000	730		60	Trafic de cocaïne : enquête sur un gang d'importateurs de drogue en France
XP2c7gsxfdc	5	962	1000000	1095		60	Comment blanchir l'argent du cartel à Dubaï #NarcoBusiness Ep 3/3
yjxz7nz2lp0	5	648	910000	365		60	Adolf Hitler n’a pas complètement disparu, voici ce qu’il reste
Mh9ZnICO4Co	5	552	818000	730		60	Gladiator, le film qui ressuscite les morts et détruit le cinéma
Vo24EqPJ7Z8	5	999	678000	210		60	Narcotrafic : les 4 méthodes des trafiquants pour blanchir l’argent
8yhl-DphsIg	5	360	634000	270		60	Comment Dubaï tente de préserver son image malgré la guerre
5onL3R-IAlM	5	183	513000	730		60	Mort d’Yahya Sinouar : ce que les images montrent
XOY2MYoAAVg	5	789	505000	120		60	Pourquoi le Sénégal est submergé par les drogues
mmxkntumN5U	5	510	475000	1095		60	Canicule : le phénomène El Niño va-t-il aggraver le réchauffement climatique ?
pP7u6GG3V3s	5	217	459000	1095		60	Libye : que s’est-il passé à Derna, où les inondations ont fait 11 000 morts ?
q1m_P9Z6QRo	5	1141	457000	1095		60	Dans les labos de fentanyl du cartel de Sinaloa - #NarcoBusiness Ep 1/3
CJiwvsKxIac	5	597	426000	365		60	Ce que montrent (et cachent) les photos d’Auschwitz
HRAFv0EGRkI	5	487	383000	1095		60	Comment Wagner a aggravé la violence au Mali, un an après Barkhane
Rq37DP7Q038	5	185	372000	365		60	Attentat en Australie : une vidéo filme quasiment l'intégralité de l'attaque
JQDRb7jE9qQ	5	597	372000	730		60	Climat : les riches polluent plus que les pauvres ? (ft. Le Réveilleur)
4v5_hCzmu6w	5	183	333000	1095		60	Ce résistant de 98 ans témoigne de l’exécution de 47 soldats allemands en juin 1944
rSJO38R2kc0	5	747	327000	240		60	Tchernobyl: que s’est-il passé dans le réacteur nucléaire ?
2063Cs-xL5k	5	188	316000	120		60	Colombie : six morts dans la première opération militaire du nouveau président
FNSOWtzTV0g	5	1053	304000	120		60	Tiananmen : ces images inédites révèlent comment le régime chinois a basculé dans la violence
g2xgeqt44Fg	5	277	291000	120		60	Guillaume Pley : un nouveau témoignage met en cause le fondateur de « Legend »
SKpFVE9UV2E	5	603	291000	1095		60	Qui sont les poseurs de « bombes climatiques » ?
IVc1TKitGoU	5	269	271000	300		60	Mort de Quentin Deranque : ce que montrent les vidéos des faits
1xfkh6m3zZ8	5	207	259000	60		60	Christa Pike : son exécution ratée ravive le débat sur la peine de mort aux Etats-Unis
i9A_U_oTHPE	5	706	233000	300		60	Cocaïne : la mafia des Balkans monte en puissance
Ek1o6dYrJo0	5	293	226000	365		60	Mort de Jimmy Carter : ce qu’il faut retenir de l’ancien président américain
s6NbXoYjhkg	5	183	223000	730		60	Violences des gangs : que se passe-t-il en Haïti ?
hxsplC0xPlY	5	577	219000	1095		60	Enquête : comment les banques françaises financent le plus gros pollueur du monde
JKh2BTNJ8dE	5	696	217000	730		60	Les esclaves nord-coréens des usines chinoises (Enquête)
0iV_M10mg00	5	705	208000	365		60	Enquête sur l'enfer de milliers d'Africains abandonnés en plein désert
yJk5bGaEb00	5	180	198000	240		60	Il passe de "soldat le plus décoré" à "inculpé pour crimes de guerre"
vkmHhLPdIzw	5	3421	168000	60		60	Faut-il taxer les ultra-riches pour sauver le climat ? Avec Gabriel Zucman
iGVh_ewWrJ4	5	192	165000	150		60	Pourquoi l'incendie de Fontainebleau est d'une "ampleur exceptionnelle"
oA8UVm6he_A	5	184	163000	21		60	Affaire Nvidia : Jensen Huang bousculé par les sénateurs américains
lRMEG4xyc1M	5	500	158000	365		60	ENQUÊTE : Comment Total a financé des soldats coupables d'exactions au Mozambique
erN3ITCbe-o	5	343	157000	730		60	Mort d’Alain Delon : une star piégée par son personnage ?
KRCA-oGzOwo	5	435	156000	60		60	Blessés par une grenade le 17 octobre, des journalistes livrent leurs témoignages au « Monde »
fWsOuFsqFLY	5	358	155000	120		60	Une maladie autrefois éliminée est en train de faire son retour aux Etats-Unis
x8w1kIAnmYo	5	210	145000	730		60	Quand Robert Badinter demandait l'abolition de la peine de mort
RwGeRkdaujw	5	301	144000	365		60	Cette guerre que vous ne connaissez probablement pas
5lysAcin5eI	5	446	137000	270		60	Violences policières à Noisiel : ce que les images révèlent
DyHvU64ntsE	5	438	135000	120		60	Incendie en Gironde : la gestion des pompiers remise en cause sur place
b3XZBKx8EZE	5	280	133000	180		60	Le masculinisme représente une menace terroriste en France
Zuf2bK2DkiQ	5	185	106000	365		60	Incendie à Marseille : comment la ville s’est retrouvée menacée par les flammes
wJ4_AmWszuk	5	183	105000	365		60	Attentat à La Nouvelle-Orléans : ce que l'on sait de l'attaque
1SyMSlwYmw4	5	308	105000	730		60	Pouvait-on anticiper les inondations dans le Pas-de-Calais ?
K4ZSsogC5I4	5	795	104000	150		60	La solution à la canicule dont personne ne veut
aRcq-YdJPUQ	5	2952	103000	365		60	Comment expliquer efficacement le climat ? (avec Jean-Marc Jancovici) | CHALEUR HUMAINE S.5 E.10
c5PpYzwDLzg	5	329	93000	30		60	Des blessés du mouvement social témoignent | ENQUÊTE
SsvZ0QDzsdw	5	307	91000	365		60	Rugby : un ancien pro témoigne d'un « mal profond » dans ce sport
qZWnQXw1_fQ	5	351	90000	730		60	La méthode Paul Watson : INTERVIEW depuis sa prison
j039TfPSZnQ	5	796	88000	365		60	Cocaïne, cannabis, MDMA : les consommateurs de drogue racontent leur addiction
XklCdtqtwL4	5	302	88000	330		60	Mort de Brigitte Bardot : l'histoire d'une icône
HaJJ8rlsGLw	5	220	77000	150		60	Séismes au Venezuela : "c'est la pire tragédie", raconte la journaliste du "Monde" sur place
hgn_5U3cyxg	5	792	76000	150		60	Attentat de Nice : elle a perdu sa soeur jumelle sur la Promenade des Anglais, le 14-Juillet 2016
aNLEJJ_PBtE	5	288	69000	1095		60	COP 28 : les trois sujets qui vont crisper les débats sur climat et l'environnement
aMzGFw_gliQ	5	401	68000	210		60	Affaire KTM : comment une marque de moto contourne massivement les normes anti-pollution
2iAaBaoIvjA	5	205	66000	730		60	À Rafah, le quotidien d'un million de réfugiés qui manquent de tout
hPvQnCAy7As	5	198	65000	120		60	Sur une île à côté de Bali, il y a encore des esclaves
txG2CeTQE7A	5	183	64000	270		60	Comment l'arrêt du trafic au détroit d'Ormuz affecte l'économie mondiale
nktSqcu9Q5Y	5	346	61000	365		60	Climat : un immense poumon de la planète est en danger de mort - Pillage en haute mer 1/3
HsDunCdLqrQ	5	178	57000	3		60	Mort de Clint Eastwood : 5 films qui racontent sa vie
9fK4LiOcMO4	5	402	53000	730		60	Migrants dans la Manche : comment la police essaie de les arrêter
XPWScmE0MX4	5	205	52000	180		60	La Chine de Xi Jinping reçu en grande pompe en Corée du Nord par Kim Jong-un
8mfHsPVKhq4	5	302	51000	730		60	Transphobie : « Tous les jours on m'appelait mademoiselle », témoigne l’activiste Morgan N. Lucas
dfWW7UFFEJo	5	224	48000	730		60	Mort de Robert Badinter, un homme de combats
iWb8WRQLFaE	5	181	43000	365		60	Wagner en Afrique : enquête sur les prisons secrètes au Mali
xoNJ4MJ4_UY	5	179	42000	210		60	Ce qu'il faut savoir de l'inculpation de l’ex-président cubain par la justice américaine
2jHO5_U2hPE	5	263	40000	11		60	Comment la parole raciste s’est banalisée en France
Gl7eDbvIpPI	5	301	39000	365		60	L’assassinat de Charlie Kirk ébranle la démocratie américaine
M7EX7AzoD64	5	2705	37000	365		60	Guillaume Meurice répond à « Chaleur humaine » : peut-on rire du changement climatique ?
Rtx50Ujhjzs	5	394	32000	365		60	Quand l'avortement était interdit en France : elles racontent
ldxRekFFrio	5	336	29000	210		60	Mayotte : une vidéo inédite montre la violence d’une interception par la police
goppqPjyN98	5	2371	25000	365		60	Climat : L'hydrogène, une réponse viable pour l'avenir ? | CHALEUR HUMAINE S.5 E.5
ex_WDQDIpqs	5	181	24000	365		60	Canicules : pourquoi l’agriculture française doit se réinventer
3qTE8JuWrDE	5	416	24000	300		60	Dakar : un mort, des dizaines de blessés... enquête sur les violences policières à l'université
X0ovX50Gcaw	5	2415	23000	1095		60	Faut-il faire moins d'enfants pour sauver la planète ? CHALEUR HUMAINE S.2 E.1
YJPKyYoS3uI	5	271	22000	365		60	Le massacre des requins dans l'océan Indien - Pillage en haute mer 2/3
sGQpfrY8rHI	5	2740	20000	1095		60	La technologie peut-elle nous sauver de la catastrophe climatique ? | CHALEUR HUMAINE S.2 E.6
VFp2brI9NLY	5	175	20000	365		60	Affaire de Bétharram : il témoigne des violences dans l'établissement scolaire
HXP2NOFSgPI	5	784	20000	240		60	Cette rescapée raconte ce qu'elle a vu à Tchernobyl
FHCbUPYfPFw	5	3427	20000	21		60	Faut-il donner des droits au vivant ? Avec Marine Calmet
B5Dghe7UM9U	5	213	20000	1095		60	Harcèlement scolaire : que faire si un enfant en est victime ?
brV56e0QBtQ	5	2803	18000	730		60	Croissance : faut-il décroitre pour préserver le climat ? | CHALEUR HUMAINE S.4 E.1
HQjEar-4nPU	5	178	17000	300		60	Nancy Guthrie : la disparition qui tient en haleine les Etats-Unis
BfFeK5sCnWo	5	390	15000	365		60	Disparition en mer : la mystérieuse noyade d'un pêcheur en haute mer - Pillage en haute mer 3/3
56WW8QfM9VA	5	2668	15000	1095		60	Comment parler du climat de manière simple et efficace | CHALEUR HUMAINE S.2 E.5
-GDirrJLdvs	5	224	15000	730		60	Une championne d'escrime algérienne est conseillère municipale dans le 93
EtT9Yn9FOIg	5	1349	1100000	365		157	Yakuzas : dans l'intimité de la mafia japonaise en 1990 | INA Reportages
G8Gg7mEdoHs	5	842	643000	270		157	Reportage dans un groupe de skinheads français en 1995 | INA Reportages
81njuD1irjE	5	1482	370000	240		157	Côte d’Ivoire : un pays sous tension après la guerre | INA Reportages x CAPA
iz87hbCWBp4	5	1440	289000	365		157	La Réunion : isolement et misère des descendants de colons en 1989 | INA Reportages
pMB3TSmWQfA	5	1876	263000	30		157	2004 : Quitter l’Afrique pour les USA, le destin d’une famille | INA Reportages x CAPA
YYfeOSwDkg0	5	870	145000	365		157	Ils ont choisi de vivre comme avant, au milieu des Pyrénées 😲 | INA Reportages
30vOZx3VmwE	5	6402	139000	120		157	Antiquités : ces trouvailles qui valent une fortune | INA Reportages x CAPA
bFpQ5zxb8lY	5	437	136000	210		157	1990 : la loi gitane face aux dealers 🇪🇸 | INA Reportages x CAPA
kIRCQl0GWe8	5	1433	130000	90		157	1998 : vieillir et mourir en prison aux États-Unis | INA Reportages x CAPA
NLjQdpZR3QA	5	1410	122000	365		157	1972 : New York, une ville sous tension | INA Reportages
GeR7Z-6NbWI	5	753	119000	270		157	🪨 La mine fermée : les souvenirs bouleversants des anciens mineurs | INA Reportages
sgLzeprvck0	5	462	105000	365		157	1989 : la drogue au quotidien, paroles sans filtre | INA Reportages x CAPA
2q2gVf09Oyc	5	432	103000	90		157	1990 : Après le mur, la fin brutale du système est-allemand | INA Reportages x CAPA
S0Uv9EOLS1w	5	992	96000	180		157	Enlevé à sa mère pendant 11 ans : elle le retrouve au Canada | INA Reportages
yrAKHrEnnEU	5	1706	94000	300		157	1996 : ce couple de SDF vit dans le parc du château de Versailles | INA Reportages
r7LyTztOBBE	5	365	93000	21		157	1990 : À 14 ans, ils roulent à 120 km/h en mobylette | INA Reportages x CAPA
4_jIAJ8wWuM	5	923	84000	180		157	À quoi ressemble la vie de château en 1991 ? | INA Reportages
olSEKyF5X2o	5	3152	77000	180		157	Gennevilliers 1990 : vivre à la cité du Luth | INA Reportages x CAPA
-S2nAfxRvbA	5	655	76000	30		157	La vie dans les maisons closes du Nevada | INA Reportages
7MuGl4sRWS0	5	1753	64000	365		157	Ces américains polygames au nom de Dieu 🙏​ | INA Reportages x CAPA
dLzLxzaXE04	5	927	62000	365		157	1990 : le retour du Ku Klux Klan et des néonazis aux États-Unis | INA Reportages
teVS0h2rY-g	5	1559	61000	365		157	"Lolitas" : l'enfance volée par la mode en 1991 | INA Reportages x CAPA
6aqEvqLDNjA	5	1338	59000	365		157	Vietnam : les enfants de la honte | INA Reportages
3YJxfgJAT5Q	5	2034	59000	365		157	Le Népal, épicentre du trafic d'enfants | INA Reportages x CAPA
yNGhNQ01GvA	5	576	51000	300		157	2003 : ces jeunes adultes qui habitent encore chez leurs parents | INA Reportages
vJiEOcegx-A	5	1845	50000	210		157	1995 : ces hommes qui choisissent la Légion étrangère 🪖 | INA Reportages
dX_OGCwxV7A	5	2170	48000	210		157	Baumettes 2000 : quand la prison devient asile 🏥 | INA Reportages x CAPA
bzweujNQxMk	5	2865	43000	365		157	1982 : immersion en Corée du Nord, un pays à la gloire de son leader | INA Reportages
06Uyu-w5z4c	5	5494	42000	180		157	1999 : la guerre du Kosovo et l’exode massif | INA Reportages x CAPA
u40T3Ac_y58	5	1534	37000	60		157	2000 : Des bébés robots pour éviter les grossesses ados | INA Reportages x CAPA
tzm06DcjFyg	5	884	37000	365		157	Les "Marines français" de Djibouti 🪖 | INA Reportages x CAPA
icHcD8-Qh3c	5	1449	37000	240		157	Rwanda : retrouver sa famille après le génocide 🇷🇼 | INA Histoire x CAPA
FYxQ8HX35jo	5	1287	37000	90		157	Mormon et polygame : il a épousé 9 femmes | INA Reportages
2smQO4FZ4g4	5	564	31000	300		157	Les Allemands de l'Ouest découvrent "l'autre Allemagne" | INA Reportages x CAPA
S6O0xyk-OGo	5	1005	30000	365		157	À la rencontre des hommes geisha du Japon en 1993 🇯🇵 💄 | INA Reportages
vkKuvHKNkCQ	5	1865	29000	150		157	1999 : comment lutter contre la délinquance dans les transports ? 🚇 | INA Reportages
anLcK7nLJr4	5	1399	28000	365		157	URSS : les paysans abandonnés du système | INA Reportages x CAPA #histoire
CRFFfbXb76A	5	1398	27000	365		157	1999 : le monde fermé des mormons polygames aux État-Unis | INA Reportages
539GTMGTbCY	5	1106	26000	365		157	Sectes : quand les enfants tombent sous influence 🧠 | INA Reportages
OZ4OE36FSmw	5	1593	23000	30		157	1997 : Apprendre sans école, le choix radical de ces familles | INA Reportages x CAPA
v9ThXCumlCw	5	775	22000	150		157	1994 : qui sont les clientes des joailliers de la Place Vendôme ? | INA Reportages
s_1rmZwCDyg	5	928	22000	365		157	Qui sont les populations blanches d'Afrique du Sud ? | INA Reportages
EBu6ukplcL4	5	729	22000	300		157	🚨 La chasse aux ripoux : au cœur de la police des polices au Mexique | INA Reportages
kWMrbs5UP-0	5	1000	19000	150		157	Génocide des Tutsi : ils ont refusé de fuir (1994) | INA Reportages x CAPA
jTw8Oqcxb-w	5	1410	16000	365		157	Femmes en prison aux USA : une invivable réalité 👮🏻‍♂️ | INA Reportages
0pVREKau0CE	5	452	16000	240		157	1990 : le cirque brutal des punks saltimbanques | INA Reportages x CAPA
bZHqU0oQCZM	5	1603	15000	90		157	1999 : Front National : trahisons et guerre interne à Toulon | INA Reportages x CAPA
L49Uefe_yQU	5	1612	15000	365		157	Enfants-stars aux USA, la dure réalité | INA Reportages x CAPA
dwmWdh_4zRY	5	772	14000	365		157	Routiers du Grand Nord : L'aventure au cœur du Québec | INA Reportages
ZmyOq3WRF90	5	632	14000	30		157	1991 : Trois familles, trois visions de l’éducation | INA Reportages x CAPA
6Mes8Ebp1PM	5	861	14000	210		157	Profs au bord de la rupture ? Le cri d’alarme des enseignants en 1992 | INA Reportages
RR8XW2wtD6s	5	1744	13000	365		157	Métier à risques : le courage des femmes routières en 1997 🚚 🙋‍♀️ | INA Reportages
r2K1qAP6Hio	5	807	12000	365		157	Kurdistan : la révolte et l’exode d’un peuple 🇹🇯 | INA Reportages x CAPA #histoire
kbm4vy6J9Pc	5	585	12000	365		157	1989 : San Francisco face au SIDA | INA Reportages
hrT79JOb6e0	5	1890	12000	180		157	Quand le passage à l'an 2000 faisait trembler la planète | INA Reportages
M1fPpis3oqM	5	786	12000	365		157	☢️ Tchernobyl : la vie brisée des survivants après la catastrophe nucléaire | INA Société
95zYawTGFrE	5	1411	12000	365		157	Les survivants de l'An 2000 🙌 | INA Reportages x CAPA
0tHJi6GeVtY	5	358	12000	60		157	1990 : RPR : le quotidien d’un militant engagé | INA Reportages x CAPA
iL4cxsvaCLs	5	1667	10000	180		157	Criquets géants : menace sur Madagascar | INA Reportages x CAPA
ffXxD_F8_Ak	5	656	10000	365		157	1991 : le début des vidéos intimes amateurs | INA Reportages x CAPA
b7dUG6FE0IU	5	968	10000	60		157	🏠 Ils vivent à 6 sous le même toit : la colocation à la française en 2001 | INA Reportages
Yf_yef9i3fU	5	457	10000	365		157	Sylvain, 24 ans, rejoint une guérilla en Birmanie 🪖 | INA Reportages x CAPA
9qDexAUOp58	5	2299	10000	365		157	Fans dangereux, quand la passion dérape en 1997 😱​ | INA Reportages x CAPA
812zQfjgnkg	5	564	9500	365		157	Haïti, le pays le plus pauvre du continent américain en 1990 🇭🇹 | INA Reportages x CAPA
ETHTSpZxQyU	5	973	9400	300		157	1998 : les cowboys de l'asphalte américains 🤠 🚚 | INA Reportages
XWl-R6I7qHA	5	2038	9300	365		157	L'exploitation humaine en Thaïlande en 1984 | INA Reportages
mmnRXnJ_rSA	5	980	9200	150		157	Femmes militaires sur le Charles de Gaulle, immersion sur le porte-avions nucléaire | INA Reportages
9QP9TtWsDwY	5	491	8700	240		157	Vatican : les enfants de chœur du Pape | INA Reportages x CAPA
arxQQ-Rt-uQ	5	527	8500	365		157	1991 : Ugly, l'agence de mannequins moches | INA Reportages x CAPA
_uMOEnTgnB0	5	630	8100	365		157	RAID : dans la peau des super flics en 1990 🚨 | INA Reportages
rdFs8FlqwV4	5	1368	7500	330		157	Les gamins aux pieds d'or ​⚽​🇧🇷​ | INA Reportages x CAPA
oUyEm-s__F0	5	925	7400	90		157	Ils sont payés pour faire danser des femmes : le métier insolite de « taxi boy » | INA Reportages
Bmd10guozDU	5	1602	7400	365		157	Femmes soldats : le combat pour être reconnues 🪖🪂 | INA Reportages x CAPA
mcczAUc7b4s	5	3012	7100	365		157	Ces femmes qui vivent avec les grands singes 🐒 | INA Reportages x CAPA
z2oXKisOkHc	5	745	6900	365		157	Les choristes prodiges de Tolz en Allemagne 👼🎶​ | INA Reportages x CAPA
c6n8UTUyo60	5	690	6500	300		157	2003 : Bagdad sous contrôle de l'armée américaine 🇺🇸​ 🪖​ | INA Reportages x CAPA
eu9hq5q4DiA	5	1613	6400	300		157	À quoi rêve la jeunesse chinoise en 2001 ? 🇨🇳​🤘​ | INA Reportages x CAPA
LDR1a9inRlY	5	1653	6300	365		157	Barbie, la poupée de toutes les controverses | INA Reportages x CAPA
rbpZxKzCuXg	5	698	5800	365		157	Au cœur d'une secte qui se prépare à l'apocalypse 🙌​ | INA Reportages x CAPA
LNJ_TUf02Mg	5	667	5700	365		157	🏍️ Harley Davidson : le mythe américain - Légende de la Route et Esprit Rebelle 🇺🇸 | INA Reportages
zT11SKd_hmM	5	1471	5500	120		157	1993 : Enfants de Sarajevo, grandir au cœur de la guerre | INA Reportages x CAPA
tmvRVzjV4vw	5	451	5500	365		157	Ces mères hors-la-loi aux États-Unis | INA Reportages x CAPA
uqkm4fvyzok	5	1477	5200	330		157	2000 : la guerre contre les pigeons des villes 🐦 | INA Société x CAPA🐦​
-NGlfenL0PY	5	511	5200	365		157	Jean-Pierre, chasseur de star 📸​ | INA Reportages x CAPA
IP6bW9IRX5Q	5	738	5100	330		157	🎥 Du côté des fous : enquête au cœur de la psychiatrie française | INA Reportages
hQM9CfA8GgI	5	1498	5000	30		157	2003 : Kirkouk, la revanche kurde après Saddam | INA Reportages x CAPA
LIsoVYmyJ6A	5	515	4900	3		157	1998 : Christa Pike, le témoignage d’une condamnée à mort | INA Reportages
9XZqlhmre1U	5	2877	4800	210		157	2000 : prêts à tout pour rester jeune ? 😲 | INA Reportages
lUb7Be7aRkU	5	1529	4700	210		157	1997 : la guerre des cafards envahit Paris 🪳 | INA Reportages x CAPA
GL9AAwoqckc	5	1094	4500	210		157	Papa est une femme formidable : quand un père de famille devient Alison | INA Reportages
yEqHFjlQ0tE	5	804	4400	365		157	Vivre différemment : regards croisés sur le nanisme et l’insertion sociale | INA Reportages
T-0MhTgL5WU	5	550	4100	270		157	🚨 “Ce métier n’est pas pour les femmes ?” : leur combat dans la police française | INA Reportages
Psy_nd_zW4Y	5	1561	4100	300		157	Aux confins de l’Écosse, le rugby comme raison de vivre 🏴󠁧󠁢󠁳󠁣󠁴󠁿🏈​ | INA Reportages x CAPA
4CGpaR1dO70	5	2782	4100	330		157	1969 : qui sont les esquimaux du Groenland ? | INA Reportages
24dgRcxT-II	5	1544	4100	365		157	2000 : Hackers, les premiers pirates du Net 🤓 | INA Reportages x CAPA
WY_UM-UHiNc	5	1331	3900	365		157	Des mamans affrontent les gangs de Los Angeles | INA Reportages x CAPA
Perklmer9ok	5	1552	3900	365		157	La police de la communauté gay en Australie 🏳️‍🌈​ | INA Reportages x CAPA
N73FUu4Cvbk	5	562	3700	120		157	1991 : comment les enfants voient le bien et le mal | INA Reportages x CAPA
JYqM2dGLlvg	5	2134	3500	60		157	Trafic d’êtres humains, les filières de l’Europe clandestine | INA Reportages
nsBmPfmMxk0	5	632	3300	365		157	Le Vatican interdit : dans les secrets de la cité du pape | INA Reportages
YZXeQQRhH1s	5	744	3300	330		157	Bosnie / Yougoslavie : chronique d'une guerre civile annoncée | INA Reportages x CAPA
dpQzhlDPHtk	5	1349	3200	90		157	2000 : Brésil : ces enfants des favelas sauvés par la danse | INA Reportages x CAPA
Jh0lfc2gkLA	5	1602	3100	30		157	Être prof dans un collège à risques | INA Reportages
uHi6jQiNSSU	5	536	2900	365		157	La détresse des personnes boulimiques en 1991 🤕 | INA Reportages
5HTBwZlOLzM	5	1320	2900	240		157	1999 : les écoguerriers, pionniers de l’écologie radicale | INA Reportages x CAPA
_Ne81dczojA	5	527	2700	60		157	1991 : des clowns à l’hôpital pour aider à soigner autrement | INA Reportages x CAPA
wQdMAIFgZcI	5	439	2600	240		157	Enfants abandonnés : ils retrouvent leur mère… ou un silence glaçant | INA Reportages
l0QT7XV7OgI	5	1028	2600	365		157	PDG à 12 ans dans la Silicon Valley 🤓​ | INA Reportages x CAPA
h_s3JHLyZ5E	5	529	2600	365		157	Ils sont allergiques au monde moderne 😷 | INA Reportages x CAPA
HB_tMdVd03Q	5	589	2500	240		157	Le village où l’on meurt trop : le mystère glaçant d’Iznájar | INA Reportages
BI5mypGtDNk	5	550	2500	365		157	🇺🇸 Le rêve américain brisé : la vie des familles sans-abri aux États-Unis 💸 | INA Reportages
7eSFGacPc7M	5	3301	2500	365		157	Une chorale gay face à l’épidémie du SIDA en 1992 | INA Reportages x CAPA
UeCiuIfmda8	5	1780	2400	365		157	2000 : accros à 16 ans à la chirurgie esthétique 💉 | INA Reportages x CAPA
q0ndDyG_PFs	5	815	2300	365		157	Le village français qui vivait dans un western 🤠 | INA Reportages x CAPA
kNgWu260wpU	5	1038	2200	330		157	Les pionnières de la boxe féminine aux USA en 1995 🥊 | INA Société x CAPA
U4sHeb3NFlM	5	716	2200	365		157	Maman en prison : les enfants face à l’absence ⛓️ | INA Reportages
eVyL-OI0ZKk	5	455	2100	60		157	1991 : croisade puritaine à l'assaut des États-Unis | INA Reportages x CAPA
MKvLLwo8YWw	5	1633	2100	21		157	1993 : la Banque des pauvres, l'espoir face au chômage | INA Reportages x CAPA
5bDtCc7Hci4	5	1407	2000	240		157	“On s’aime pour la vie” : l’amour interdit des personnes handicapées ? | INA Reportages
XwQVerQqPN0	5	348	1800	270		157	La difficile unité des chrétiens de Roumanie | INA Reportages x CAPA
3__gK1qDLvo	5	537	1800	365		157	🔗 Enfants du couloir de la mort : Plongée dans un système controversé ⛓️ | INA Reportages
IHs058LsAnI	5	920	1700	365		157	Chine : la révolution amoureuse en 1991 💘 | INA Reportages
J9NdTYbpbig	5	213	1600	21		157	Addiction et emploi : témoignage d'une enseignante héroïnomane | INA Reportages
CgwNK4JVeAU	5	1502	1600	365		157	Ces Français qui tentent leur chance à Londres 🇬🇧💂 | INA Reportages
jjBK-tBzxCs	5	1489	1500	150		157	Masculinité : la crise des hommes (1993) | INA Reportages x CAPA
dRF0mkgQJEI	5	703	1500	330		157	1971 : Cuba, rêve ou cauchemar ? | INA Reportages
TvspGTwWTt4	5	927	1500	300		157	2002 : les Mosso, une des dernières sociétés matriarcales du monde | INA Reportages
9NuJiyI8UZ0	5	1231	1500	300		157	Les enfants esclaves des mines d'or péruviennes​ | INA Reportages x CAPA
_TDH8H54RoY	5	1206	1400	150		157	Boulimie : plongée dans un enfer invisible – témoignages de trois survivants | INA Reportages
-o7EBO4we-g	5	331	1400	60		157	1990 : le rêve de Laurent, Venise pour oublier la maladie | INA Reportages x CAPA
8TyXfCaEsJU	5	920	1300	180		157	Quand l'adolescence devient insupportable : ces jeunes racontent l'impensable | INA Reportages
ZEeZ64namc4	5	1508	1200	365		157	💥 Quand le vin de Bordeaux devient un jeu de pouvoir 💰🍷 | INA Reportages
XaQ_ZhFc88Q	5	937	1200	90		157	😴 Ils peuvent s’endormir n’importe où et n’importe quand | INA Reportages
QUyjK8kU3rs	5	1546	1200	14		157	2002 : Les secrets de Notre-Dame de Paris | INA Reportages x Histoire
LY2RAMx7YH0	5	909	1200	330		157	🇻🇪 Venezuela 1974 : le pouvoir et le pétrole | Chronique d’un pays sous tension | INA Reportages
3Gb8CGZNZ9E	5	646	1200	180		157	Violences sur enfants : immersion à la brigade des mineurs | INA Reportages
6OO0Mp9jYcM	5	465	1100	330		157	Kick-off : quand l’entreprise joue à la guerre 👨‍💼🪖 | INA Société x CAPA
oPcgD_HeiKo	5	837	1000	365		157	Grandir sans jamais voir : partez à la rencontre des « enfants de la nuit » | INA Reportages
SnXjk6yHHDE	5	1544	1000	300		157	Des prisonniers assistants-vétérinaire en Australie​ ⚠️​🦘| INA Reportages x CAPA
NZrCWFGeUkY	5	818	1000	365		157	Les enfants des égouts de Bogota | INA Reportages
InL2Bvfmymo	5	1489	1000	270		157	Sicile : des femmes au pouvoir à Cefalù | INA Reportages x CAPA
HKJl8ZuSraI	5	1321	1000	90		157	Survivre dans la neige et le froid : l’enfer de l’entraînement des fantassins | INA Reportages
xW2fS6riqsQ	5	843	984	365		157	🐾 New York, capitale des chiens VIP : bienvenue dans un monde canin hors norme ! | INA Reportages
U-xHWE-Q5SY	5	477	962	330		157	Hôtesse d'accueil : métier, formation et sexualisation | INA Reportages
sy6u80hVjr0	5	743	941	270		157	🇨🇱 Chili 1990 : la guérilla clandestine face aux crimes de la dictature de Pinochet | INA Reportages
NtJsMUYFhNI	5	951	863	120		157	1999 : l'Alsace attend la disparition du soleil | INA Reportages
TOnlxw6IYmg	5	753	838	365		157	1988 : le Tibet après les émeutes de Lhassa | INA Reportages
eUhrhjI3xNM	5	541	828	28		157	Violence et racket à l'école : un fléau en 1994 | INA Reportages
Zo8ijlUx-x4	5	864	825	28		157	L'or rouge : le secret des grands crus bordelais 🍷 | INA Officiel
OHAzeMtz0_8	5	1399	790	30		157	À la découverte d'une grotte secrète en 1985 | INA Reportages
JyXxaX6jmY4	5	1503	770	120		157	Ils parcourent 17 000 km pour voir 42 secondes d’éclipse | INA Reportages
_19lvwLYfIg	5	612	704	330		157	🇵🇦 Panama : au cœur de la guerre secrète contre la drogue | INA Reportages
K9kfS1ahSEs	5	656	647	365		157	Àl'école avec les futurs détectives privés 🕵️ | INA Reportages
ig8haX8oLBo	5	814	596	10		157	1989 : Colombie, les damnés de la coca | INA Reportages x Voyages
aCyaB7_gMS4	5	500	577	300		157	🌱 Pour une Afrique verte : au cœur du Sahel, une autre idée de l’aide humanitaire | INA Reportages
0taAbf1LdlM	5	889	554	180		157	Chine : les oubliés du sida 🇨🇳🎗️​ | INA Reportages x CAPA
JjJaGIBGzpI	5	1409	518	365		157	1997 : les premiers robots chirurgiens 🩺📺 | INA Reportages x CAPA
iIqNUvZHVOI	5	439	507	365		157	👑 Couronnement royal en Malaisie : fastes, sultans… et prisons oubliées | INA Reportages
zzxPiu3JiXs	5	661	436	240		157	🐒 Vivre grâce à un singe : l’incroyable histoire des singes au service d’handicapés | INA Reportages
io9_E3r0tC8	5	1183	429	120		157	Serpents, mygales… Les interventions les plus folles de la brigade animalière 🐍🚒 | INA Reportages
Niw6ydwDaf8	5	1386	422	180		157	Les pêcheurs de brume du Chili ☁️​🎣​ | INA Reportages x CAPA
w19eHtIUMwg	5	1272	363	120		157	Le médecin français qui a consacré sa vie à sauver des millions d'enfants | INA Reportages
J8llKFTVENE	5	582	346	270		157	👨‍🦽 Handicap : ils ont perdu l’usage de leurs jambes… pas leur liberté | INA Reportages
WV_xIBlekuE	5	815	340	365		157	⚠️ Urgences médico-judiciaires : au cœur des violences du quotidien | INA Reportages
KWOrS4H9Wls	5	446	228	365		157	🧗‍♂️ Hugues Herr : L’alpiniste bionique qui défie les sommets 🦾 | INA Reportages
PvReoPEIDxk	5	310	161000	1460		95	Un témoignage inédit de Simone Veil sur sa déportation | Archive INA
w19qw1V8sug	5	3646	59000	1825		95	Les déportés de la Commune | Archive INA
wX_CY-x3Ees	5	1073	31000	1460		95	Simone Veil : L'arrestation et la déportation (1/4) I Podcast INA
mA2shQYa4GI	5	262	20000	1095		95	Simone Veil et Marceline Loridan, camarades de déportation | Archive INA
Ui9cEjJ7i88	5	189	16000	1095		95	Jean Lafaurie, rescapé du camp de Dachau | Archive INA
p-XHColJFfE	5	1647	11000	1460		95	Simone Veil : Auschwitz (2/4) I Podcast INA
bfRTInuFiL4	5	205	6400	5110		95	Reportage dans les camps de réfugiés rwandais - Archive INA
As3bhHDfBb8	5	477	4600	365		95	Échos de la Shoah : Comment refaire sa vie après le génocide ? (1/3) | INA Histoire
3xNhJq3QiCg	5	447	4200	365		95	Échos de la Shoah : Les miraculés (2/3) | INA Histoire
x8TFHOLm7OE	5	492	4000	1095		95	2006 : Georges Kiejman témoignait sur la déportation de sa famille | Archive INA
GK2HRn_XCmk	5	300	3500	5110		95	Anniversaire abolition esclavage Antilles
HZ8sFm-9OEk	5	595	3000	330		95	Nouveau septennat et catastrophe de Feyzin : Les Actualités Françaises du 12/01/1966 | INA Histoire
fJofXrk-YUI	5	185	2800	5110		95	Le musée de la résistance et de la déportation de Nantua
_TIBQ8CZ4hE	5	350	2600	5110		95	Témoignages sur la rafle de Lyon de 1942
TmvwKB3Wsqc	5	172	2200	5110		95	Ouverture des archives de la rafle du 17 octobre 1961 | Archive INA
dHkvjY-76SA	5	198	1600	730		95	Survivre à la Shoah : "Témoigner est impossible" | Archive INA
0xmUVtEWQRA	5	253	1500	5110		95	Reportage dans les camps d'orphelins au Rwanda - Archive INA
be4X-2oKvZ8	5	207	1200	5110		95	80ème anniversaire du génocide arménien | Archive INA
9k9g2lcl8UE	5	192	472	5110		95	La présentation du centre d'histoire de la résistance et de la déportation à Lyon
mhvRc7tYvQo	5	199	162	5110		95	Camp Rwanda Gisenyi
qnw91_B6EeQ	5	1467	19000000	1460		49	RDC : les gangs de Kinshasa | ARTE Reportage
Db8GcD7yk98	5	1484	4500000	1460		49	Afghanistan : Kaboul dans l’enfer de la drogue | ARTE Reportage
jO8Ea2iLLsw	5	1506	1900000	240		49	Colombie : le retour des enfants tueurs | ARTE Reportage
PFPMFUmreJ8	5	1487	1700000	730		49	RDC : M23, la guerre sans fin | ARTE Reportage
b0a6M5SaQQM	5	1473	1600000	365		49	Madagascar : les petites mains de l’IA | ARTE Reportage
so_HWQ_Oe_o	5	1840	1000000	730		49	Le crack, une drogue qui gagne du terrain | ARTE Regards
oBXkCof-yps	5	1461	1000000	1095		49	USA : Arizona, seniors sans-abris | ARTE Reportage
RoEEA4DGmLA	5	1469	1000000	1825		49	USA : la double peine des rescapés du 11 septembre | ARTE Reportage
E2-bFAsnKuQ	5	1404	1000000	2190		49	Afghanistan : tu enfanteras dans le chaos | ARTE Reportage
0PkBkwPu-8I	5	733	909000	2190		49	Comment ces trois barons ont dominé le trafic de drogue mondial | ARTE
zfFQ0x7tddM	5	1922	780000	1460		49	Pieds-noirs, les exilés d'Algérie pour l'éternité | ARTE Regards
jRYJ5mgxkiY	5	1641	761000	730		49	Fusion nucléaire : l'énergie du futur ? | Les questions qui fâchent | ARTE
w6D3mpzM_Ak	5	1490	671000	365		49	Sahara occidental : les combattantes du désert | ARTE Reportage
lRBZM5nm0n0	5	1485	647000	180		49	Cartels mexicains : la fin de l’impunité ? | ARTE Reportage
DjTX2VBtMWk	5	1438	647000	365		49	La peste, la plus grande épidémie de tous les temps ? | Est-il vrai que...? | ARTE
HyoABbailQQ	5	1800	551000	730		49	Perdons-nous le contrôle sur l’IA ? | 42 - La réponse à presque tout | ARTE
Vo2A3Z3RPM0	5	1595	541000	365		49	13 juin -323 : mort d'Alexandre le Grand | Quand l'histoire fait dates | ARTE
cnTx3Je81ug	5	5429	518000	14		49	Fentanyl, la drogue qui menace le monde | ARTE
tjVnddgwO6Y	5	1225	487000	330		49	Dans la jungle des néobanques : Arnaques, trafics et clients lésés | Sources | ARTE
1IYYXzbDm9I	5	1419	471000	1460		49	Être pauvre, est-ce manquer d'argent ? | Les Idées Larges | ARTE
ZkUPy2ST9s4	5	1496	451000	365		49	Yémen : la route des migrants éthiopiens | ARTE
DvbMJSP6N2c	5	1636	450000	730		49	Comment fonctionnent les enfants ? | 42 - La réponse à presque tout | ARTE
bmQxquPG8pY	5	2191	449000	1460		49	Haïti : un hôpital dans l’enfer des gangs | ARTE Reportage
lQw95ETLcwc	5	1460	407000	210		49	Est-il vrai que l'écart entre riches et pauvres est à son apogée ? | Est-il vrai que...? | ARTE
OzgkisPNHz8	5	947	390000	730		49	Visitez l’appartement du futur : 0 déchets, 100 % vivant ! | L'Expérience Biosphère | ARTE
3Mii8rMUDh4	5	5425	379000	120		49	Robots tueurs, des armes aux mains de l'IA | Documentaire | ARTE
U5H6Q6cTaKg	5	2291	354000	365		49	Libéria : Kush, la drogue des morts | ARTE Reportage
onLLxzAJhFk	5	1579	353000	365		49	Notre microbiote nous domine-t-il ? | 42 - La réponse à presque tout | ARTE
FtPsGxxsUEk	5	1268	330000	180		49	Amis virtuels, dangers réels - Enquête sur les nouveaux compagnons IA des ados | Sources | ARTE
Qr0IQfmG67k	5	1829	311000	300		49	Italie : les vaches errantes de la mafia | ARTE Regards
wAg8rywVtyg	5	1484	305000	730		49	Nigeria : Skolombo, le calvaire des enfants sorciers (2021) | ARTE Reportage
gCOMiDv6-uY	5	1604	295000	365		49	Les enfants rendent-ils heureux ? | Unhappy | ARTE
3SWcHDQrKqM	5	1169	279000	1460		49	Et si on ne faisait pas son deuil ? | Les idées larges | ARTE
0a-4cLIw1vU	5	1817	251000	365		49	Sortir de la solitude | ARTE Regards
8klpAv50ADo	5	2601	237000	120		49	Survivre aux catastrophes : les stratégies de la nature | Documentaire | ARTE
ASciuwRveAg	5	1541	232000	150		49	L'IA nous rend-elle bêtes ? | Les idées larges | ARTE
ZmobN0f7hrA	5	2166	231000	730		49	Mexique : le chant des cartels | ARTE Reportage
APdzlmHcrWI	5	1837	214000	14		49	Des Groenlandaises privées de leurs enfants | ARTE Regards
mZiQNNmcKmc	5	1838	213000	180		49	Ces Français qui se font justice eux-mêmes | ARTE Regards
dKiuqjKT3Ks	5	1200	207000	30		49	Moyen-Orient : Facebook au cœur du trafic d’armes | Sources | ARTE
pXak1ieq9D4	5	1086	199000	365		49	Corée du Nord : la chasse aux fugitifs | Sources | ARTE
MrTAY7a2ZOE	5	1599	199000	365		49	Comment être un bon modèle pour les enfants | Kids | ARTE
cx9Vm1dqrHI	5	832	195000	730		49	Silicon F***ing Valley (4/6) | Ce que l'IA doit aux chats | ARTE
ytTKvistGWo	5	610	188000	1460		49	Llívia : Guerre sur un plateau | Bienvenue en Géozarbie | ARTE
74KJE0sONUg	5	1812	182000	30		49	IA : en Espagne, les data centers ont soif ! | ARTE Regards
Sabih757vIw	5	1968	180000	1095		49	Désertification : extension du domaine de la lutte | Roots (1/5) | ARTE
0klI6xZtNcE	5	1589	178000	60		49	A-t-on toujours fait la guerre ? | Les idées larges | ARTE
PFtP8eIc6aU	5	1587	172000	730		49	Les océans seront-ils bientôt à l’arrêt ? | 42 - La réponse à presque tout | ARTE
QDMMloYY--I	5	1454	169000	30		49	Excision en Gambie : la lame et la loi | ARTE Reportage
PzDDv9aIj6Y	5	1530	166000	365		49	Comment le droit fabrique-t-il la richesse ? | Les idées larges | ARTE
O9fv4I5UQ7A	5	1793	164000	365		49	Quel est le POUVOIR de la désinformation ? | 42 - La réponse à presque tout | ARTE
A6ZLOVrzk-8	5	1462	161000	365		49	Tunisie : l'enfer des exilés | ARTE Reportage
z2O37y90vMI	5	5528	159000	365		49	Maladies orphelines, maladies oubliées | ARTE
lYZ_QYGKGrI	5	1811	155000	365		49	Suède : la guerre des gangs s’intensifie | Reportage | ARTE Regards
3qdzGIQ2BlQ	5	614	154000	1460		49	Baarle : Trafics au village | Bienvenue en Géozarbie | ARTE
23DHyq-tIY0	5	1491	153000	180		49	Mexique : Fentanyl, le nouveau poison des cartels | ARTE Reportage (2023)
rUKSIS6YKuo	5	1839	152000	365		49	Ma sœur, atteinte de la maladie de Charcot | ARTE Regards
14tGc2syuXI	5	1836	151000	210		49	La cocaïne dans le viseur de l’Europe | ARTE Regards
cp38ilGox54	5	1645	145000	730		49	Les crises climatiques ont-elles du bon ? | 42 - La réponse à presque tout | ARTE
VamRbYE_tX8	5	662	140000	730		49	Le gynécologue et les esclaves cobayes | Quelle histoire ! Enquête sur la toile (3/6) | ARTE
rMUqgISWBEI	5	1420	135000	730		49	D'où vient la violence ? | Les idées larges | ARTE
UupK7uw0LME	5	1798	135000	730		49	Les Polonais s’entraînent à la guerre | ARTE Regards
C3AFfPzsAKE	5	624	131000	730		49	Ariane 6 – Un lanceur de pointe pour l’Europe | Europe dans l’espace | ARTE
X6sQoR0RoFw	5	1040	124000	240		49	Juger les violences intrafamiliales | Je vais te tuer | ARTE
UcjZ2PN_Dzs	5	1822	124000	730		49	Ils sont âgés et sans-abri | ARTE Regards
cPnbn5qwgh4	5	1475	123000	1095		49	Ex-Yougoslavie : Une réconciliation en vue ? | ARTE Reportage
rWmCpQh1AjQ	5	677	119000	2190		49	Les Geeks : Rempart contre les sectes ? | BiTS #51 | ARTE
9YRd0ceupJs	5	1388	119000	210		49	La dette : monnaie magique | MONEY | ARTE
Guq-X9pon64	5	1546	118000	210		49	Brésil : entre gangs, narcotrafic et police, la revanche des mères | ARTE Reportage
Xtc51FM9wbk	5	2274	115000	365		49	Afrique : safaris et bonnes bonnes affaires | ARTE Reportage
jip-z-_sVOI	5	1470	112000	180		49	La drogue peut-elle conduire à des vérités ? | Les idées larges | ARTE
_UCc0iasjE8	5	1516	112000	730		49	Rwanda : le pardon sur prescription | ARTE Reportage
EpXx-LikJ7s	5	3163	111000	1460		49	Enfances massacrées (1/2) | Justice à Vegas | ARTE
q1fAdN1YrRo	5	1797	108000	90		49	Danube : la guerre sur l’autre rive | ARTE Regards
9_Ta7J1iSGA	5	1486	108000	730		49	Australie : un pays sans ouvriers ? (2018) | ARTE Reportage
Qe8M_mb0RC4	5	1832	103000	30		49	Enfants des Balkans, privés de parents | ARTE Regards
Ny88IuuNy7Q	5	1216	101000	1460		49	Climat : qui a allumé le feu ? | Les idées larges | ARTE
F6MrLkr1YAo	5	1950	98000	1095		49	Le bétail : un bien ou un mal pour le climat ? | Roots (3/5) | ARTE
y2qrvfMIqLg	5	1085	97000	1460		49	Les plantes sont-elles des animaux comme les autres ? | Les idées larges | ARTE
BmV5Pzc5T9o	5	1483	96000	730		49	Afghanistan : une féministe face aux talibans | ARTE Reportage
hsNNx_3Vqao	5	1485	95000	730		49	Québec : après les incendies | ARTE Reportage
-ic3O264YOg	5	1937	94000	1095		49	Hôpital pour enfants | ARTE Regards
MS-TsP-8UNQ	5	651	89000	2190		49	L'esclavage ne s'est jamais arrêté, y compris dans les pays occidentaux | Interview | ARTE
1L5sQ2_tO1s	5	1832	88000	365		49	Un village allemand face à son passé nazi | ARTE Regards
eBpTW_iaUZI	5	1832	82000	330		49	Espagne : le pari de la mixité femmes/hommes en prison | ARTE Regards
DcbR1lYMgg0	5	1719	79000	730		49	Un monde sans violence est-il possible ? | 42 - La réponse à presque tout | ARTE
8cuKkFqvcls	5	1824	79000	730		49	JO 2024, le combat des ouvriers sans-papiers | ARTE Regards
iZyN7x1vEtE	5	1522	78000	365		49	Nicaragua: un dictateur contre l’Église | ARTE Reportage (2024)
AATX17vdGr4	5	1827	78000	60		49	Vieillir et assumer ses rides ? | Twist | ARTE
2HSyuQMlZ9Q	5	1536	78000	365		49	Rokhaya, la réfugiée Tik Tok | ARTE Reportage
Rz13tKBAqQ8	5	753	77000	365		49	Colorado : les migrants sous pression | ARTE Reportage
w9VXoE_-HVo	5	1838	76000	730		49	Vers une agriculture sans pesticides | ARTE Regards
kOK0b-dpRQs	5	1524	75000	365		49	Japon : Fukushima, eaux toxiques | ARTE Reportage
LItqj771Zb4	5	1446	75000	365		49	Reconnaissance faciale : des entreprises de la tech au cœur de la surveillance | Sources | ARTE
DJTIy4UQhPM	5	1380	74000	365		49	Internet devient-il une dictature ? | Les idées larges | ARTE
nTX32DLe_6c	5	1210	72000	60		49	La propagande dopée à l’IA | ARTE
VG9LeW4umY8	5	1605	71000	300		49	Le bonheur de vieillir | Unhappy | ARTE
n32n0ZBpd-4	5	1838	70000	365		49	Changement climatique et alimentation | ARTE Regards
3TtWZfFaISc	5	1791	68000	90		49	Les luthiers du futur | Phantas-IA | Intelligence artificielle | ARTE
-kGgrsPcfk4	5	1827	68000	60		49	Sécheresse : centrales nucléaires en danger | ARTE Regards
hoJxUA4hJjk	5	1475	65000	330		49	Generated Art : l'IA peut-elle créer de l'art ? | _Underscore | ARTE
PRl6QypNIW0	5	1466	64000	1095		49	USA : Alabama, un désert d’avortement | ARTE Reportage
OI-qz1el_SY	5	1458	63000	1460		49	Colombie : les enfants disparus de la frontière | ARTE
0PTDmf7Zhyw	5	1822	62000	150		49	Des vacances en temps de guerre | Tracks East | ARTE
xrrc8_0Y_LU	5	1817	61000	30		49	Les femmes victimes de violences au Monténégro | ARTE Regards
Sz8P71sJ2rc	5	1196	60000	210		49	Deepfakes : enquête sur ceux qui s’emparent du corps des femmes | Sources | ARTE
gxr5zbJsYu4	5	631	59000	1460		49	Zeist : Tribunal en exil | Bienvenue en Géozarbie | ARTE
IedPq7HDv1o	5	841	58000	365		49	Homophobie en Afrique : une influence américaine ? (2024) | Sources | ARTE
58w_9peADM0	5	637	58000	60		49	Cancer : les jeunes Européens sont-ils plus touchés aujourd'hui ? | Europe l'Hebdo | ARTE
-ES-yC0Ib_M	5	1844	58000	180		49	Espagne, enfants pauvres | ARTE Regards
aTx6EfZIeFw	5	771	57000	730		49	Sénégal : des murs contre l’océan (2022) | ARTE Reportage
WSU00aWQAl8	5	4910	57000	330		49	Pesticides : l’hypocrisie européenne | Documentaire (2022) | ARTE
y7bDxd7p76U	5	758	54000	1825		49	Albanie : heureux comme des réfugiés afghans ? | ARTE Reportage
W20V3BK6Akc	5	3202	54000	1460		49	Enfances massacrées (2/2) | Justice à Vegas | ARTE
TWDGwEplg7o	5	3174	54000	1460		49	Misérable solitude (1/2) | Justice à Vegas | ARTE
RGcAsv_u4z0	5	1838	54000	270		49	Expatriés : vieillir en Toscane ? | ARTE Regards
_YyJ7DTtAK4	5	758	53000	1095		49	Arménie : le dessus des cartes | ARTE Reportage
qMhUX3yz3Bg	5	1512	52000	730		49	Turquie-Arménie : la paix des ruines ? | ARTE Reportage
pGB1_4mkl6E	5	2193	52000	730		49	Mexique : l’impossible deuil des familles (2021) | ARTE Reportage
bI4yh1QGSxw	5	659	51000	1460		49	Témoignage d'un éleveur | Sacrifice Paysan | ARTE
TMuyN37mb1I	5	1846	51000	365		49	Fake News - un triomphe ? | Tracks East | ARTE
MDoAsQSGjo4	5	1015	51000	730		49	Bébés gorilles à vendre : enquête sur un trafic international | Sources | ARTE
EFrCf1t6Oo0	5	1488	51000	120		49	Chine : Ouïghours, un peuple en danger | ARTE Reportage (2019)
9GmjJynNEQg	5	1838	50000	120		49	En Grèce, la guerre des fusées de Chios | ARTE Regards
obxTOruOXl4	5	1838	49000	730		49	La mer de plastique d’Almeria | ARTE Regards
F4RiWpOUfl0	5	1831	49000	730		49	En Italie, soigner les toxicomanes | ARTE Regards
v4jpkqBBpbs	5	1824	48000	730		49	Espagne : après les inondations, la colère ! | ARTE Regards
TgwBOFnIcT8	5	1835	48000	365		49	Afghanistan : affaires, pouvoir et talibans | Tracks East | ARTE
okeV-mJzguI	5	513	47000	330		49	Ils ont découvert les plus vieilles peintures de l'humanité à Sulawesi | ARTE
aFnQG2WeMCs	5	1477	47000	330		49	Brésil : le retour de la faim (2022) | ARTE Reportage
7FkwJc0EvU0	5	1492	47000	730		49	Afghanistan : Radio Begum, la voix des résistantes | ARTE Reportage
mqgD0GxurD0	5	3164	46000	1460		49	Le choix de Gladys (1/2) | Justice à Vegas | ARTE
DOHBKbbItUg	5	1839	46000	730		49	Valoriser les déchets de production | ARTE Regards
4MULFpcKq2E	5	1534	46000	365		49	Intelligence artificielle : standardisation et uniformisation | Phantas-IA | ARTE
1Al5MolecKI	5	1939	46000	1095		49	Séisme en Turquie, la catastrophe du siècle | ARTE Regards
yqwraJfcrFM	5	638	44000	30		49	Pologne, Hongrie, Serbie : comment rétablir l'Etat de droit ? | Europe l'Hebdo | ARTE
oH2zEZeBFQQ	5	849	44000	365		49	Ils étudient le Tardigrade, le plus étonnant des animaux | ARTE
pY7vrfr7344	5	1222	43000	1460		49	Y a-t-il des vrais et des faux réfugiés ? | Les idées larges | ARTE
FmkKVwXLBq8	5	1832	43000	365		49	En Serbie, la révolte contre la corruption | ARTE Regards
Q90BknbwSOo	5	1737	42000	270		49	L’IA au service de la guerre : l’arme fatale ? | Les questions qui fâchent | ARTE
fYebgndgz34	5	1504	41000	270		49	Afghanistan : retour à la case départ | ARTE Reportage (2019)
R226JGaY8l8	5	1689	41000	365		49	Quand Edith Piaf reprend Stromaé | PhantasIA #2 le magazine de la création IA | ARTE
2x9_WtvDd-w	5	582	41000	21		49	L’IA est-elle plus forte que les artistes ? | Europe l'Hebdo | ARTE
o5XeDKf-mPw	5	1934	39000	1095		49	Au secours des enfants | ARTE Regards
irBKyfL2MIM	5	1813	39000	730		49	Dans le piège des mines en Turquie | ARTE Regards
iBsy51kwuvU	5	1795	38000	365		49	Que faire de nous après notre mort ? | 42 - La réponse à presque tout | ARTE
gJXMDUSQo-A	5	1838	37000	365		49	Débarrasser les eaux de nos déchets | ARTE Regards
Cvj19iDTnXY	5	1837	36000	365		49	La Sicile en proie à la sécheresse | ARTE Regards
zKZ7EFmJU5E	5	1839	35000	730		49	Parkinson : rester actif face à la maladie | ARTE Regards
yMCwGLjwM5E	5	2137	32000	730		49	Irak : La guerre de la soif | ARTE Reportage
aIB52KKfvP8	5	1815	32000	365		49	La géo-ingénierie va-t-elle sauver le climat ? | 42 - La réponse à presque tout | ARTE
VeBPpciqnAc	5	603	32000	1825		49	Murdoch, le grand manipulateur des médias | Interview d'Eric Albert | ARTE
TzTSzIg0690	5	541	32000	365		49	Les humains : des animaux sociaux comme les autres ? 🐜 | ARTE
iUY7fAwqIyg	5	1257	31000	1460		49	Comment la guerre intoxique-t-elle le monde ? | Les idées larges | ARTE
hwaun68QyhE	5	1801	31000	30		49	À Valence, sauver les photos de l’inondation | ARTE Regards
Y7DxMwFs6a4	5	1808	30000	240		49	Des âmes sœurs ? Pourquoi les animaux nous font du bien | Twist | ARTE
zv9SXVNiCcI	5	742	29000	730		49	Adoption internationale, un scandale planétaire | Interview de Johanna Lamboley | ARTE
G6wvvjGD75k	5	3191	29000	1460		49	Misérable solitude (2/2) | Justice à Vegas | ARTE
HQX9XwTJFvE	5	594	28000	730		49	Hera, la guerre des astéroïdes | L'Europe dans l'espace | ARTE
v4SxzMUOJkg	5	1833	27000	365		49	Quand les ouvriers deviennent patrons | Reportage 2025 | ARTE Regards
IVsPo4nrGn8	5	767	27000	300		49	CPI : la justice internationale défie les puissants | Décryptage | ARTE
5exAyGq5LeA	5	1829	27000	1825		49	Afghanistan : de Kaboul à Tokyo, un destin olympique | ARTE Reportage
t051LJSv4sA	5	3194	26000	1460		49	Le choix de Gladys | Justice à Vegas (2/2) | ARTE
fK4_Kzu6cN8	5	1837	25000	210		49	Vers un élevage des veaux plus respectueux | ARTE Regards
JbjkT-2N6pI	5	736	25000	730		49	RDC : face à l'épidémie Mpox | ARTE Reportage
nU3_fLL-3PE	5	752	24000	1825		49	Turquie : le calvaire des réfugiés afghans | ARTE Reportage
_5Wfn4azLuw	5	1854	24000	730		49	En Italie, Yvan défend les ouvriers agricoles | ARTE Regards
PglYfQ7AYMM	5	1663	24000	330		49	Les guerres civiles nous ont-elles civilisés ? | Les idées larges | ARTE
-eaLlw8h230	5	314	24000	730		49	La mort vient en deux-roues | Big Flops | ARTE
j2KZ91frbQ0	5	1938	23000	365		49	La Seconde Guerre mondiale : une arme politique contemporaine | Tracks East | ARTE
IHXbDb2Lj3E	5	1541	23000	730		49	Qui dit catastrophe dit évolution ? | 42, la réponse à presque tout | ARTE
fo6k0am9L_c	5	1478	22000	365		49	Ouganda : le cinéma du bidonville | ARTE Reportage
XMR-pWinOAM	5	3185	22000	1460		49	Une balle, des vies perdues (2/2) | Justice à Vegas | ARTE
VUI_dh7xe8g	5	1466	21000	730		49	France : J.O, les sportifs de l'exil | ARTE Reportage
S1_bx4BcfLY	5	1825	20000	120		49	Bosnie : des villages pollués par le charbon | ARTE Regards
OD5gXO48AeU	5	1819	20000	365		49	Vivre avec le cancer | ARTE Regards
-_dewZA0u6c	5	1965	20000	730		49	L'IA menace-t-elle la démocratie ? | L'Europe dans l’œil du cyclone avec Hugo Micheron | ARTE
Mo9AWAQaLD8	5	733	19000	1460		49	Grèce : une réfugiée en suspens | ARTE Reportage
EKwilJIa1ro	5	1392	18000	210		49	Ces villes qui n'existent pas | Phantas-IA | ARTE
EHlWttl2qU8	5	658	18000	730		49	Retour de reportage : Solène Chalvon-Fioriti en Afghanistan | ARTE
-7wXAFNaasA	5	1809	18000	365		49	Une île grecque et ses vestiges de guerre | ARTE Regards
wlnFD-ZCnlM	5	340	17000	730		49	L’art peut-il nous réconcilier avec la vieillesse ? | Gymnastique | ARTE
wOQhjnT5UVw	5	416	17000	2190		49	Un film et la maladie d'Alzheimer, quel est le rapport ? | ARTE
cxjAQtSHHyI	5	1832	17000	730		49	Pollution : il faut sauver Marseille ! | ARTE Regards
U5z8_BgwrXA	5	1848	17000	730		49	Un rêve avorté - Apartheid : 30 ans après | Tracks East | ARTE
s3ea6HkLv_Q	5	535	16000	1460		49	L'avenir de mon fils | Mon enfant après moi | ARTE
fiyw4UikHwo	5	1482	16000	2190		49	Pakistan : curé, fan de foot et ... sauveur d'esclaves | ARTE Reportage
X1W16gQrLtU	5	1833	16000	365		49	Immortel grâce à l'IA ? | ARTE Regards
94r4G9rAYoo	5	1701	16000	365		49	Interroger la création par intelligence artificielle | PhantasIA #4 | ARTE
xhiXmdhB4UM	5	1783	14000	365		49	Explorer la création IA et questionner ses limites | PhantasIA #3 | ARTE
Nu4Ig5-mfYA	5	1430	14000	365		49	Pakistan : les gardiens de la musique afghane | ARTE Reportage
Ir0WgmQqtJU	5	1846	14000	210		49	Les droits des femmes menacés en Lettonie | ARTE Regards
z2MGYhQiWP4	5	697	13000	1095		49	Turquie : après le séisme, la diversité en danger | ARTE Reportage
vVDO6X8I41Y	5	1825	13000	270		49	Précarité menstruelle : le coût des règles | ARTE Regards
mt6cE2cxSTQ	5	1826	13000	365		49	Un café viennois contre la solitude | Reportage | ARTE Regards
En2fpVLBojI	5	1601	13000	730		49	Prévenir le harcèlement scolaire | Kids | ARTE
yznu_Z4dqeY	5	1815	12000	180		49	L’Espagne, refuge des exilés vénézuéliens | ARTE Regards
T9yHa7Ad1go	5	1481	12000	1095		49	Afrique du Sud : l’hôpital sur rails | ARTE Reportage
E-R7_5AYBV0	5	1812	12000	730		49	En Arménie, avec la mission civile de l’UE | ARTE Regards
AlLQsSeFCUU	5	1967	12000	300		49	Mort et phantômes | PhantasIA #6 | ARTE
cmFaDkulwi4	5	1539	11000	730		49	Le climat, nouvelle ligne de fracture | L'Europe dans l’œil du cyclone avec Jean-Yves Dormagen |ARTE
K-QNxcTQ_vA	5	750	11000	365		49	Calais : femmes, un exil de souffrances | ARTE Reportage
iw_EUOCZfPo	5	1832	10000	365		49	Accompagner les hommes face au deuil | ARTE Regards
WaFQTlRJQHE	5	4145	10000	365		49	Europe vs USA : la guerre commerciale (jeu de rôle) | EUROPARTIE | ARTE
P6ygBOQBJR8	5	1812	10000	210		49	La Croatie, une carte postale et des mines | ARTE Regards
meAD2T5k_Yk	5	1838	9600	150		49	En Grèce, les rêves brisés après les incendies | ARTE Regards
09EVhIYQR2A	5	1014	9500	730		49	Justice climatique : la lutte pour le futur entre dans les tribunaux (1/4) | ARTE
X0Zi-XbrygQ	5	2516	9300	180		49	Peut-on décoloniser l’IA ? | ARTE PhantasIA
5sgHvowwLs4	5	1809	8600	365		49	Survivant de la Shoah et star de Tik Tok | ARTE Regards
01uHem1Pio0	5	651	8600	730		49	Hong Kong : La prison ou l’exil pour les opposants | Interview de Antoine Védeilhé | ARTE
EeorGd48XOc	5	1816	7900	150		49	Holy vibes ? Vieille église pour une nouvelle vie | Twist | ARTE
_lCk3tjLdhs	5	330	7300	1095		49	Turquie : les enfants du séisme | ARTE
CAqjpDIAOPI	5	1869	6700	730		49	Échange de prisonniers : enfin libres, et ensuite ? | Tracks East | ARTE
NVMguzRGvfo	5	968	6500	730		49	Justice climatique : la lutte pour le futur entre dans les tribunaux (2/4) | ARTE
P7cclK5Tw5c	5	4186	6300	365		49	L’Europe se prépare à la guerre ? (jeu de rôle) | EUROPARTIE | ARTE
W92aLpUXnVE	5	1841	6200	365		49	Une maison de retraite pour la communauté juive | ARTE Regards
-6FoVpWxjYk	5	1838	6100	365		49	Vivre et survivre dans les zones de guerre | Tracks East | ARTE
o1uvIZHc8To	5	1253	5700	730		49	Justice climatique : la lutte pour le futur entre dans les tribunaux (4/4) | ARTE
6lU1dOzcUzg	5	1343	5400	730		49	Transmettre | Kiev, un opéra en guerre (4/4) | ARTE
K3v-E-SNkKs	5	1086	4900	730		49	Justice climatique : la lutte pour le futur entre dans les tribunaux (3/4) | ARTE
hxjt4f7OWKI	5	1839	4800	150		49	Les parcs nationaux et le risque d’incendie | ARTE Regards
7r7KZyjGhoE	6	1045	426000	2190		69	L'hypersensibilité, c'est quoi? - Psykonnaissance #23
G7jVyKEOdmk	6	877	338000	1825		69	Comprends ta personnalité avec la métaphore de la classe - Psykonnaissance #26
NWqhPcIpGqg	6	1068	263000	3650		69	Schizophrénie - PsykoCouac #4
FH6rT4BEneQ	6	960	243000	2920		69	Comprends ta personnalité avec la métaphore de l'arbre - Psykonnaissance #13
AJNN4NcvyBg	6	1016	219000	2555		69	Trouble du spectre de l'autisme- PsykoCouac #6
fNYaa2vk6QA	6	1211	194000	1825		69	Trouble dissociatif de l'identité - Psykocouac #27
UbNM9Z0ZU6A	6	641	192000	2555		69	Déréalisation/Dépersonnalisation - Psykocouac #19
Ce_Uo4NU5ws	6	739	141000	2190		69	Crise psychotique - Psykocouac #24
_nYvaLXMuOU	6	1245	125000	2555		69	Borderline questions avancées Partie 2 - PsykoCouac #1.4
ZnnFeSCZTxQ	6	1693	119000	2920		69	Eviter le psy aux gamins - Psykonnaissance #12
4GWOdkhAnX4	6	662	113000	3285		69	Affirmation de soi - PsyKonaissance #7
VbA0oeNUHxk	6	797	104000	3285		69	Le transfert - PsyKonnerie? #5
YKn2M5APQqU	6	1530	102000	2555		69	Le Quotient Intellectuel (QI) Explications - Psykonnaissance #17
AYJBfJIjw-4	6	1074	100000	1460		69	Savoir quand ton couple va très mal finir - PsykoCouac #30
hogaIAPk9q8	6	579	98000	1825		69	Timide ou anxieux social? - Psykonnaissance #24
ZP915AYMJn4	6	1336	95000	2190		69	Pourquoi il est difficile de maigrir? - Psykonnaissance #20
KUlOvmj-_yc	6	3138	94000	730		69	HPI: trop intelligent pour être un pigeon (Mélanie Dolidon)
MHD7_6wnnKI	6	1315	93000	1460		69	Qui agresse les enfants? - Psykonnaissance #30
IyhaioMkfMY	6	782	86000	3285		69	Hyperphagie boulimique/Addiction alimentaire - PsykoCouac #11
K5pumZyl7Gc	6	850	79000	2920		69	Anorexie mentale - PsykoCouac #12
Wc9_bvCcKRA	6	687	78000	3650		69	Trouble panique - PsykoCouac #5
hSQZFHACw9s	6	794	77000	2190		69	Mythomanie - PsykoCouac #21
E9acFFBSdUU	6	3529	74000	365		69	Ça fait quoi de vivre avec des traits narcissiques?
i9haBEP8UwM	6	952	73000	3285		69	Boulimie - PsykoCouac #12
yFLTa7WRVcI	6	916	71000	2190		69	Stéréotype et beauté - Psykonnaissance #19
Qv7AWC-2qow	6	1420	71000	1825		69	La construction du genre - Psykonnaissance #25.1
zUoOpcQQ1dg	6	672	70000	2555		69	Insomnie - Psykocouac #18
tnOb4St3bqA	6	468	69000	3650		69	Mindfulness (Pleine Conscience) - Psykonnerie? #3
kMLHXsi8uQc	6	888	69000	1095		69	Ca sert à quoi les tatouages? - Psykonnaissance #38
ik1ZGW-UrFY	6	2030	69000	2190		69	Les diagnostics en psychologie: pour ou contre?
zgAVACYGTxY	6	581	66000	2920		69	Psychologie positive - Psykonnaissance #11
YN3n-GLtSyc	6	2006	66000	1095		69	C'est quoi le rôle d'un psy? - Psykonnaissance #39
a0g9g__i8AI	6	615	63000	2920		69	Hikikomori (retrait social, neet...) - PsykoCouac #16
QsnIskvQQgo	6	797	63000	210		69	Comment flinguer un personne traumatisée? - Psykocouac #36
z3cppbyqG70	6	717	62000	1460		69	Déni - Psykonnaissance #31
aIn4KysYjR0	6	754	62000	3650		69	Toc - PsykoCouac #2
lmNQHcR7lsU	6	1013	59000	1825		69	Soigner des troubles psys en 2021 - Psykonnaissance #28
kR6l9Jirbe4	6	814	59000	2920		69	Problème psy = Gros fragile ? - Psykonnerie #6
GuPHIhQud28	6	933	58000	2920		69	Les écrans, c'est méchant? - Psykonnaissance #14
neGamME6Uv8	6	795	56000	60		69	Profil des plus gros hypocrite
ZLHXyqp7zX4	6	722	56000	2920		69	Phobie scolaire - PsykoCouac #15
3UoCBkp-CAg	6	622	55000	1460		69	Doit-on claquer ses enfants? - Psykonnaisance #32
XeBVEf2zITA	6	787	54000	1095		69	Les devoirs, est ce que ça aide vraiment? - Psykonnaissance #41
42cw1dyYk_o	6	1872	54000	730		69	La violence des hommes - Psykonnaissance #45
nTynFx7a-v4	6	1010	53000	1095		69	Pourquoi on est violent? - Psykonnaissance #40
FX5iSGa0524	6	1750	53000	1825		69	La construction du genre - Psykonnaissance #25.2
d2LQmnfloNM	6	1850	52000	1825		69	L'origine des inégalités - Psykonnaissance #29
zuQzVvfHlJo	6	628	47000	3285		69	PNL - Psykonnerie? #4
sfHv2YET3HI	6	401	47000	3285		69	Crise et caprice pour les nuls : partie 1 - Psykonnaissance #9
iqh1Ochj4Nw	6	1163	47000	730		69	Comment augmenter ta volonté? - Psykonnaissance #51
QE7tW63riRE	6	731	47000	3285		69	Le deuil - Psykonnaissance #10
vtHv16aSk20	6	788	46000	1825		69	Misophonie - Psykocouac #25
KwxlCIyo41c	6	838	44000	2555		69	Complotiste = malade psy ? - Psykonnerie? #8
okJyPbFlvPI	6	1016	41000	365		69	Comment trouver son diagnostic tout seul? - Psykonnaissance #52
1ASVT6mnpFo	6	226	41000	3650		69	Les stades du deuil - Psykonnerie? #1
-GG4knR8bKc	6	589	41000	1460		69	Troubles de l'érection - Psykocouac #32
isGFjdOLs9I	6	1015	40000	180		69	On s'en fout de ton corps!!!
AdCSawz6rAk	6	3730	39000	365		69	Ca fait quoi d'être bipolaire? - Interview #5
dL5pCgK40pA	6	936	176000	3285		72	Le cannibalisme ? Ce n'est pas sale (ft Léo Grasset & Cyrus North) - LiveHannibal #5
sHMG7KEHDEg	6	839	135000	4380		72	La Vague ou la dictature pour les nuls - FOVEA #3
EtzsqlB2bm8	6	243	70000	4380		72	Les psys, tous les mêmes ? - PSYCHE #1
6UJlURnbMiE	6	1028	68000	3285		72	Cannibalisme : mode d'emploi (ft. Cyrus North & Dave Sheik) - LiveHannibal #3
WZ8MTE8hhdc	6	756	58000	2920		72	LES PSYCHIATRES UTILISENT DE LA KETAMINE ???
IsNiB8Tiz7E	6	1435	56000	3285		72	Va te faire manger chez les Grecs ! (ft. Manon Bril & Nico) - LiveHannibal #4
fwfet6i9nW8	6	939	54000	4015		72	Fétichisme, internement, érotomanie - PSYSTORY #5
Hu_M0iw0Yo4	6	877	53000	4015		72	Vaudou, zombies et psychiatrie - PSYSTORY #3 (1/2)
dx7-_J6ReGU	6	1347	48000	2920		72	Jeu vidéo et addiction - avec le Dr Olivier PHAN
DZCqdN9N8es	6	563	43000	4380		72	Les différentes formes de psychothérapies (HD) - PSYCHE #3
UndoOgpslp4	6	871	41000	3650		72	3 tueurs en série (ft Dave Sheik & Manon Bril) - LiveHannibal #2
aRWrEJCs8bw	6	854	40000	3650		72	La peau et les os (ft Vled Tapas & Mendax) - LiveHannibal #1
Bc62UPw_htE	6	680	36000	4015		72	Perceuses, cailloux et folie - PSYSTORY #4
v9mRfGCBcVY	6	1083	35000	2920		72	Vous avez dit électrochocs ? (feat. Pr E. Poulet)
2HStSdZ-Hzw	6	546	35000	3285		72	LES PSYS CONTRE LE TERRORISME ?
eft7aBNtHOw	6	967	34000	2555		72	Et si on parlait radicalisation ?
auAAueWLAzE	6	651	32000	3285		72	12 JOURS DE R. DEPARDON : notre avis
eaQdII3SYi0	6	1158	30000	4015		72	Vaudou, sacrifices et psychiatrie - PSYSTORY #3 (2/2)
kKTNyiaSGnI	6	1184	28000	2920		72	L'oeuvre neuroscientifique de Freud : interview du Pr Mark Solms
8PxOAN2YMiI	6	778	262000	2920		158	COMMENT ARRÊTER LES PENSÉES NÉGATIVES, INTRUSIVES ET OBSÉDANTES?
JL6B_k-bPvo	6	496	207000	2555		158	VAINCRE LE TROUBLE D'ANXIÉTÉ GÉNÉRALISÉE (1ère partie)
C5yWD3B76bI	6	531	196000	1095		158	5 choses à savoir absolument sur le cerveau anxieux
hDgccFgU0iU	6	704	193000	2555		158	COMMENT ARRÊTER DE S’INQUIÉTER POUR RIEN?
o-wM_KRaOmg	6	484	177000	2555		158	CONTRÔLER LES PENSÉES NÉGATIVES, LES SOUVENIRS TRAUMATIQUES ET L’ANXIÉTÉ
8CXt6eHXgzM	6	826	171000	1825		158	Séance d'auto-EMDR: traiter un traumatisme soi-même?
_eNRpmFn9YQ	6	896	167000	2190		158	Dépression: comment en sortir?
aPdl0Xzop6k	6	566	156000	2190		158	Dépression: comment elle débute & comment elle persiste
SPMT-Dn_knw	6	808	141000	2190		158	Crises de panique: ce que vous devez absolument savoir!
8JVTnqq3nBg	6	738	140000	2190		158	Dépression: le piège de la fatigue
OMBlpdAH6l0	6	864	136000	2190		158	Sortir de la rumination avec la résolution de problème
UrJwl1Ff9Dc	6	464	130000	730		158	2 clés essentielles pour gérer l'anxiété du matin
y92jlo50EBw	6	588	120000	1825		158	Pensées obsédantes et anxieuses : la technique des deux mains
Y6fw3ogtd-A	6	613	97000	2555		158	LE TROUBLE D’ANXIÉTÉ GÉNÉRALISÉE (TAG)
37uu1Un_DpU	6	785	96000	730		158	Mieux dormir malgré l'anxiété : 5 conseils qui changent tout
AGcbxypk_eA	6	803	90000	2555		158	COMMENT APAISER UNE ÉMOTION NÉGATIVE
MTYsb4fPy50	6	748	89000	2555		158	VAINCRE LE TROUBLE D'ANXIÉTÉ GÉNÉRALISÉE (2ème partie)
A8gWmYhk5Zw	6	599	89000	2190		158	TOC/Obsessions: 1 exercice & conseils
0UpnMVJlwyc	6	548	87000	1095		158	Dominez votre anxiété sans rien faire!
9CdUKqiXF9I	6	651	85000	2190		158	La rumination: ennemi n°1 dans la dépression
_XPRHZwjc6I	6	451	83000	1095		158	Stress post-traumatique complexe: 1 exercice en 5 étapes
5MxSkyPHOjE	6	664	77000	2555		158	TROUBLES ANXIEUX: COMMENT LES RECONNAÎTRE?
pP17M9yfu2g	6	747	75000	2190		158	Dépersonnalisation/déréalisation et attaques de panique: 8 conseils
0qBtCC07ga4	6	925	75000	2190		158	TOC/Obsessions: comment réagir?
UmMz27uM_nE	6	599	72000	2555		158	COMMENT SE CALMER RAPIDEMENT
vjFQ5Wynn-M	6	534	70000	1460		158	Troubles anxieux: la caractéristique fondamentale chez ceux qui guérissent #2/3
DKP2yO9LnJg	6	588	70000	2190		158	Stress post-traumatique: 1 technique pour se calmer
qnSgfyiLaSo	6	749	69000	365		158	Traumatismes & psychothérapie: va-t-on trop loin?
5l8bafxWAJ8	6	1387	69000	2555		158	3 CONSEILS INDISPENSABLES POUR FAIRE LE DEUIL DE VOTRE ANIMAL
KvdIfAFEGhg	6	723	68000	1460		158	Anxiété: "J'ai tout le temps besoin d'être rassuré(e)!"
tg8JlIe8TMI	6	593	67000	730		158	Comment accepter l'anxiété : Guide pratique pour les exercices d'exposition
oRwZYqjGKTY	6	639	58000	1825		158	Comment accepter l'anxiété?
Q4GBAP_bzPE	6	436	55000	2555		158	ANXIÉTÉ & PEUR DE LA FOLIE/MALADIE MENTALE
3zLJNWsu8HE	6	366	54000	365		158	Sortir de la dépression: les 3 essentiels
RHLZM2LMLwI	6	682	52000	1460		158	Troubles anxieux: comment guérir?
CgLm9LXhAZ8	6	549	52000	365		158	Pourquoi votre anxiété ne disparaît pas malgré le temps (dépersonnalisation, sensations physiques)
3i-IPQ26o-I	6	415	51000	730		158	Et si votre anxiété disparaissait en 10 minutes?
lnFVogFs0Xg	6	575	49000	1095		158	Comment j'ai surmonté l'anxiété sociale (anxiété de performance)
hFOzfsFtPfw	6	281	49000	730		158	Comment gérer les pensées intrusives et obsessions : Exercice simple pour le TOC
GaTynHBXkM4	6	711	49000	1460		158	Crises de panique la nuit: pourquoi?
IFKmjEGCwko	6	953	45000	365		158	Hypocondrie: les MEILLEURES techniques pour en sortir vraiment! #hypocondrie #anxiété
Gwmk2mUuoms	6	1041	44000	2190		158	Anxiété & TOC: changer de focus, une compétence essentielle
ulZ4eKktb38	6	518	42000	2555		158	COMMENT EST-ON PIÉGÉ PAR L’ANXIÉTÉ?
WZoewsdXtrg	6	720	42000	2190		158	Crises de panique/crises d'angoisse & Traumatisme
512LwulCORM	6	1205	41000	1095		158	10 Conseils indispensables pour la phobie de l'avion
A812qZpVgYI	6	618	40000	365		158	3 étapes simples pour ne plus laisser l’anxiété contrôler votre vie
qi6sXuQAI_M	6	652	39000	2555		158	STRESS, PEUR, PANIQUE ET ANXIÉTÉ: QUELLES DIFFÉRENCES?
u_XD8XYU1ck	6	569	38000	1825		158	TOC et psychanalyse : le mythe du sens caché
_dCfwUpwGIM	6	767	38000	1460		158	Pensées négatives et catastrophiques : la fusion cognitive
AGm8Aubym2k	6	729	37000	2190		158	Pourquoi j'ai des crises de panique?
Q6wiNmBh9jU	6	518	36000	730		158	Comment identifier et vaincre la rumination toxique
fpeltmMLeOY	6	612	35000	2555		158	ANXIÉTÉ, ATTAQUES DE PANIQUE & ALIMENTATION
QjjeblKtbtI	6	557	34000	365		158	Pourquoi vous ruminez et comment enfin arrêter
rHiyAbZkZvA	6	506	33000	1095		158	Le mystère de la dépersonnalisation-déréalisation #1/3
qNLJvurKujo	6	526	33000	1825		158	Les lunettes virtuelles de l'anxiété
ChXU8kcSseM	6	668	32000	1095		158	Psychothérapie et médicaments: les bons et les mauvais
sppQkr2RxU8	6	634	31000	1825		158	Anxiété anticipatoire: que faire?
YYwYtYzPHzI	6	550	31000	730		158	La relaxation aggrave les troubles anxieux et voici pourquoi
Bn4A-D3RxKg	6	636	31000	2190		158	Le TOC de couple (R-OCD)
8BjUsKoQhQ8	6	1071	30000	1460		158	TOC ou pas TOC? Douter de la maladie du doute
wQ3g9oRpwEc	6	580	29000	1460		158	TOC: que faire avec le doute?
vQUL3dpZrbA	6	733	29000	1460		158	Troubles anxieux: que signifie vraiment guérir? #3/3
eqnjcDwomb4	6	572	29000	2555		158	COMMENT ARRÊTER LES PENSÉES NÉGATIVES DANS UNE SITUATION DIFFICILE?
Gz663H3-xO0	6	473	29000	730		158	Le deuil traumatique
bdt_T6jRYuc	6	547	28000	1095		158	Le grand secret de la dépersonnalisation-déréalisation #3/3
wEJSvM0eJ-c	6	486	27000	1460		158	Les comportements qui apaisent l'anxiété mais l'aggravent
bHQZ62mze6I	6	447	26000	730		158	J'ai des crises de panique ou de l'anxiété qui durent toute la journée! Comment faire?
aBOHJyayw2A	6	937	26000	2190		158	Anxiété: comment ne PAS s'en sortir
_RQug-QVnYE	6	568	26000	1825		158	Troubles anxieux: quand l'exposition ne marche pas
RkAFptFNKpM	6	613	26000	730		158	Anecdote de psy: le patient qui a changé ma vie
FwmymvCX-pg	6	527	26000	730		158	Clarifications CAPITALES sur l'exposition pour les anxieux!
Dvoi7LH6AM0	6	1545	26000	1825		158	L'anxiété sociale avec Vincent Trybou
LLNIURr6dzY	6	633	25000	1460		158	Comment vaincre ses peurs? L'étape indispensable! (J'ai eu peur😰)
VR2KoIYzRiI	6	468	23000	1095		158	Dépersonnalisation-Déréalisation: Pourquoi? #2/3
TcqmYFcCb3g	6	441	23000	365		158	Surtout, n’acceptez PAS votre anxiété (et voici pourquoi)!
uBa_q4UsoUE	6	659	22000	365		158	Hypocondrie (anxiété pour la santé): ce que vous devez VRAIMENT comprendre pour en sortir!
ivuP0uRp4jA	6	629	22000	1825		158	La pseudo-acceptation: un piège vicieux de l'anxiété
XpMMAz1Rtuk	6	1085	22000	1460		158	La thérapie ACT avec Benji Schoendorff
jZX6Xt1W1gs	6	514	21000	2555		158	TOC OU TAG : OBSESSIONS vs INQUIÉTUDES
WRLVebR2cL8	6	526	21000	730		158	Ces compulsions cachées aggravent votre TOC! Comment les identifier?
P5Tg88Cbbsw	6	477	20000	1095		158	S.O.S. Anxiété! L'exercice de gestion émotionnelle que vous devez connaître
9okRTv3k4-c	6	840	20000	2190		158	Trouble Obsessionnel Compulsif (TOC): changer de focus, une technique essentielle ou une erreur?
0e6EGleRig4	6	441	20000	1095		158	Le cerveau anxieux et le monstre qui pue
w28WC7EsZhc	6	739	19000	1825		158	Anxiété: les techniques peuvent-elles l'aggraver?
uiOLQL5FyEo	6	404	19000	1825		158	Attaques de panique: une grosse erreur à ne pas faire + un exercice
nxNpuwOB888	6	733	19000	1825		158	TOC & TAG: la glue anxieuse ou "Sticky mind"
mTN6koH_jX4	6	2571	1100000	1095		68	"Se libérer de son moi toxique", pour enfin guérir de son passé, avec Marie-Estelle Dupont
GuoHRy8FBNU	6	4258	634000	1825		68	Relations amoureuses, familiales ... se libérer des schémas de souffrance, avec Franck Lopvet
7hhVeRqfcjo	6	1711	535000	2920		68	Pourquoi trop penser rend manipulable? avec Christel Petitcollin
d0FyOCrAx1A	6	4061	465000	1825		68	"Trouver ma place, 22 protocoles pour accéder au bonheur", avec Natacha Calestrémé
QoPw179cam8	6	3493	321000	1095		68	Guérir sa blessure de rejet : apprendre à respecter ses besoins et à s'aimer, avec Mélanie Josquin
m4lO7I8ASGk	6	3399	290000	1825		68	"Nos âmes oubliées": quand le corps exprime nos traumatismes enfouis, avec Stéphane Allix
iIu7v028veg	6	2310	255000	1095		68	Manipulation émotionnelle ou perversion narcissique, mieux s'en protéger avec Marie-Estelle Dupont
DtZMSqM5Z6M	6	1705	238000	1460		68	Guérir des blessures d'attachement : l'attachement évitant, avec Gwenaëlle Persiaux, psychologue
gR3pCRyOYgU	6	4181	211000	1825		68	Etre en accord avec sa véritable nature pour trouver le bonheur, avec Arnaud Riou
kYZpzbluZCE	6	1080	189000	2920		68	Adultes surdoués : comment bien vivre ses relations amoureuses, avec Valérie Foussier
DAbIKkComz0	6	3590	176000	1825		68	"Vos parents ne sont plus vos parents" : transformer les liens familiaux dysfonctionnels ou toxiques
u87vd0-xXO0	6	4218	162000	1460		68	Autosabotage : stopper les schémas de souffrance pour créer une vie heureuse, Yann Desbrosses
_5PpSR4sK4w	6	2770	148000	1825		68	Dépendance affective : la surmonter pour une vie amoureuse sereine, avec Eudes Séméria, psychologue
JKGqEW3WIeQ	6	4967	144000	365		68	"Je sors de mon corps que je le veuille ou non !"(autres dimensions, post matérialisme, évolution..)
l3gdRZt30Cs	6	1875	111000	1460		68	Relations amoureuses : comment reconnaitre les profils d'attachement évitants, avec Véronique Kohn
7f2sm_KTxWY	6	1961	88000	1825		68	"Le cerveau m'a beaucoup déçu, l'esprit non", avec le neurologue Antoine Sénanque, neurologue
SzpWR1XNo3o	6	2662	87000	365		68	Troubles autistiques : les repérer, avec quoi ne pas les confondre (HPI, TDAH...) & bien vivre avec!
AquVFRr2F20	6	6618	85000	330		68	"40 ans de sorties hors du corps ont changé ma vision de la réalité", avec Jérôme Gadeyne
Zn8kR67fJBA	6	2707	79000	2920		68	"Splendeur des âmes blessées" : le sens des épreuves, avec Agnes Stevenin
AbYhRufetTY	6	1820	77000	1460		68	Relations amoureuses : comment reconnaitre un profil d'attachement anxieux? avec Véronique Kohn
9hxjKnDN_QY	6	2435	75000	2920		68	Echecs amoureux à répétition : comment s'en sortir? avec Anne Clotilde Ziegler, psychologue
HoY6_QeGJMY	6	2533	71000	1460		68	Libérer ses blessures émotionnelles et ses croyances limitantes, avec Marion Damelon
qTghLN4MD6A	6	2295	70000	1825		68	- Témoignage - Syndrome d'Asperger : de la dépression à une vie pleine de sens, avec Vincent Meslet
2xDiv-BB-a0	6	3843	70000	730		68	Sorties hors du corps, vision à distance ... les expériences hors du commun de Nicolas Fraisse
1P-l0xXLEPE	6	3528	69000	1460		68	Casser les schémas de répétition amoureux pour enfin trouver LA bonne personne, avec Jessica Font
tRR23EmXvNM	6	4892	67000	1825		68	Comment reconnaître un adulte surdoué ou HP (haut potentiel)? Charlotte Parzyjagla, psychothérapeute
IyLKKV9QYOk	6	2077	66000	1460		68	Relations amoureuses : comment reconnaitre les profils d'attachement désorganisés? Véronique Kohn
Yp7voWC5ya0	6	2592	65000	1460		68	"Osez votre singularité" et découvrez votre être profond, Saverio Tomasella, docteur en psychologie
x4GQAo3JMck	6	4446	63000	1460		68	Reconnaitre les conséquences des traumatismes en soi et s'en libérer, avec Célia Rombaut
qVuhbT6qewY	6	2651	60000	1825		68	Les clés psychologiques pour perdre du poids, avec le psychothérapeute Eudes Séméria
X_YWnvr8LWo	6	3961	60000	1460		68	Apprendre à s'aimer, se respecter et trouver sa place dans la Vie, avec Sandrine Jourdren
Md8vN5CkNj4	6	2722	60000	1095		68	Guérir son enfant intérieur, avec Joanna Smith, psychologue clinicienne, Partie 1
6gycCvN-UVM	6	3472	57000	1095		68	Se connecter à son Soi Supérieur pour être guidé dans ses choix, avec Caryl Cantin
jHQw9NsY50w	6	1068	54000	1460		68	Relations amoureuses : reconnaitre un profil d'attachement sécure, avec Véronique Kohn
_5l-fw1DNEg	6	2093	54000	2920		68	Le grand amour : se préparer à la rencontre, avec Geraldyne Prévot Gigant
7mdPIveOdmQ	6	2233	50000	1095		68	Les ingrédients du couple épanoui (et les pièges à éviter), avec Marie-Estelle Dupont
MVUCJ9KdOS8	6	3231	48000	1460		68	"Traverser la nuit noire de l'âme", du chaos à une nouvelle vie, avec Marie Lise Labonté
eehHs1h7118	6	3773	47000	1460		68	"Transformez votre vie avec les synchronicités" les comprendre et les utiliser, Isabelle Fontaine
1dQAqeu2LLo	6	2643	45000	210		68	La vérité sur le TDAH : génétique, hormones, évolution des symptômes.. avec le psychiatre H.Prunier
RmiMrUthrbU	6	2766	44000	730		68	Relations toxiques : une opportunité de guérir nos blessures d'attachement? avec Stephan Schillinger
2s-pls5nmV8	6	3186	44000	3285		68	Ces liens familiaux qui nous influencent pour le meilleur et pour le pire, avec Chantal Piganeau
QIAjXt_dT9c	6	2204	43000	1095		68	Autosabotage : repérer et déprogrammer les schémas dysfonctionnels, avec Anne-Claire Froger
wJjygq0O1eE	6	3226	42000	2920		68	Psychothérapie : les bonnes questions à se poser avant de se lancer, avec Maximilien Bachelart
z0BNpgtjcaM	6	3773	41000	730		68	Une vie sans anxiété est possible ! Stopper ruminations, angoisse et problèmes de santé chroniques
Bt0ws3p2BcA	6	4929	37000	6		68	"Notre mission spirituelle est de vivre nos plus grands désirs" : la voie du Christ, Denis Marquet
Xj8RRfdjx08	6	2399	35000	1460		68	Haute sensibilité : une force à déployer pour une vie riche et créatrice, avec Saverio Tomasella
16WibdUIXm8	6	2930	35000	1095		68	"Traverser la perte de sens", trouver son chemin dans une société en crise, avec Gwenaëlle Persiaux
QaycLyzUpzo	6	3149	34000	1825		68	"L'éveil psychédélique" : un accès aux portes de la Conscience? Olivier Chambon, psychiatre
rvK3lj9NGB0	6	3272	33000	1460		68	Guérir son passé avec les outils d'autosoin et activer sa résilience, avec le Dr Emmanuel Contamin
impppQF-kWE	6	1990	31000	1460		68	HPE, Haut Potentiel Emotionnel, de la souffrance à l'accomplissement de soi, avec Aude-Valérie Jung
pGED7WarVaI	6	3909	30000	1095		68	"La mort n'existe pas, 15 années de recherches et d'expériences sur la Conscience", Stéphane Allix
ohm3mGDAGik	6	4530	28000	3285		68	Problèmes de santé, professionnels, amoureux...Et si c'était l'inconscient? avec Liliane Holstein
j7AmqXvRrdo	6	3631	28000	1095		68	"Se donner toutes les chances", la maladie aurait-elle une fonction intiatique? Natacha Calestrémé
xrwAgUGhflE	6	2404	27000	1095		68	Couple : une séparation sereine pour se détacher et s'ouvrir à l'avenir, avec Marie-Estelle Dupont
UmIDW4q8huE	6	3574	27000	1460		68	Mental, émotionnel, corps, âme : décoder nos messages internes pour créer une vie alignée avec soi
X4iYAfXGPg0	6	3839	26000	1095		68	Guérir son enfant et/ou bébé intérieur, avec Joanna Smith, psychologue clinicienne, partie 2
ePLyu5tozXg	6	4129	25000	730		68	Respiration holotropique : passer les barrières du mental pour se connecter à son être profond
EaxGj_AiFQk	6	3352	25000	1095		68	Libérer son rapport à l'argent, avec Lilou Macé et Christian Junod
3p5NWioGsAM	6	4298	25000	1095		68	Connexions : Étude sur les contacts avec l'invisible : Sylvie Déthiollaz et Claude Charles Fourrier
7AnkE2J0azQ	6	4501	24000	730		68	Ces miracles d'hier et d'aujourd'hui que la science n'explique pas, avec Didier van Cauwelaert
aExtiN3J-B0	6	4257	23000	240		68	Suis-je sous emprise? avec Pascale Michelon, psychologue et docteure en neurosciences
GXxC30ilEzE	6	2432	23000	2920		68	"Du chaos à l'éveil spirituel ": parcours d'une résiliente, avec Aline Peugeot
4zsgMbteuVM	6	1987	23000	365		68	Le « livre guide » pour dépasser ses croyances limitantes, avec Marion Damelon, coach
cmOetnuoT2g	6	3385	21000	1095		68	Explorer ses schémas inconscients pour créer la vie qui nous correspond, Jean-Philippe Policieux
Tggo9keWwvU	6	3796	21000	1460		68	Apaiser les différentes parts en soi pour laisser émerger son identité profonde, avec Carol Pirotte
SAs95JEWAD8	6	3231	21000	1095		68	Libérer les peurs et les blocages par l'approche psycho-corporelle, avec Jessica Font
4fRBZd4MN3o	6	2783	21000	730		68	Réenchanter son couple avec la méthode Imago, avec Claude Parisot
iMXjnynnAs0	6	2865	20000	1460		68	Et si être trop gentil vous empêchait d'être heureux? Les clés d'une saine affirmation de soi
dg-mzW0q0Ak	6	2814	20000	365		68	"Dépression : de la chute à la renaissance à soi-même", témoignage de Julien de Sanctis, philosophe
WmcxX9G9RgA	6	4820	18000	1095		68	D'ingénieure à thérapeute : récit d'une vie bouleversée par des phénomènes extraordinaires
inDbKET-3tw	6	2792	17000	730		68	Repérer les croyances inconscientes qui nous desservent et s'en libérer, avec Johanna Rozenblum
ri5l09HVq0A	6	1649	16000	1095		68	"Mal de mères" : Ces femmes qui regrettent d'être mères, avec Stéphanie Thomas, journaliste
mYUvwLxLGGk	6	2065	1500	365		159	L’anorexie, une addiction inversée ? Avec Philipp Gorwood (psychiatre et addictologue)
99GIQE9pxz8	6	1757	992	365		159	Les secrets de l'odorat, avec Claire de March.
dO5mgKNh6Hg	6	1680	987	365		159	TDAH... L’attention en alerte, avec Yann Le Strat (psychiatre)
i4-t8TU0HGM	6	194	850	2920		159	3 minutes de méditation avec Christophe André
LY4-0lsgndM	6	1561	845	270		159	Sortir du brouillard mental, avec Véronique Gérat-Muller (psychologue)
Wn9wZUnwEXQ	6	2594	724	365		159	Commémorer pour dépasser le traumatisme, avec Francis Eustache (neuropsychologue)
3tGS60kURUs	6	1659	640	365		159	Comprendre son sommeil, avec Damien Léger.
qYr1FS7oNqs	6	1377	567	180		159	Les frontières entre l’éveil et le sommeil, avec Delphine Oudiette (Directrice de recherche)
WqciXjT5vhI	6	2024	505	270		159	Soigner avec les psychédéliques, avec Lucie Berkovitch (psychiatre)
8EvGW_9sQTU	6	1128	486	240		159	Neurodiversité : de quoi parle-t-on vraiment ? Avec Brigitte Chamak (sociologue)
BSJj6xsCpgo	6	2079	447	210		159	Trouver sa psychothérapie... Par David Masson (psychiatre)
8xQFPjAYYIM	6	1942	447	365		159	Voyage dans vos images mentales, avec Paolo Bartolomeo
zQJyJ4o6o_M	6	1211	254	240		159	Au théâtre des émotions... avec Ondine Simonot-Bérenger (chercheuse en sciences cognitives).
muopkB8nILw	6	1873	231	210		159	Le fléau de la santé mentale, avec Maria Melchior (épidémiologiste)
Z7qnkA29qlI	6	1099	226	300		159	Célibataire par choix, avec Christophe Giraud (sociologue et chercheur)
ylhtHqo5h3o	6	464	280000	4745		160	LE PERVERS NARCISSIQUE PAR PASCAL COUDERC AU MAGAZINE DE LA SANTE
4Sp84coCCDA	6	1577	69000	4745		160	Faire face à un pervers narcissique Pascal couderc 2ème Partie
K4U0LpP2FaA	6	1346	68000	180		160	CE QUE DÉTESTE UN PERVERS NARCISSIQUE : SES 6 FAILLES CACHÉES
-SrdmUy4p_U	6	1417	52000	180		160	PERVERS NARCISSIQUE DÉMASQUÉ : LES 4 RÉACTIONS QU'IL AURA, DANS L'ORDRE
nxiYtYDk7dk	6	1180	47000	4745		160	LA MANIPULATION AFFECTIVE DANS LE COUPLE : FAIRE FACE A UN PERVERS NARCISSIQUE 1ère Partie
SSkNHFa371k	6	1336	46000	150		160	COMMENT VIEILLIT LE PERVERS NARCISSIQUE : LA SOLITUDE QUI L'ATTEND
92Py8xEeMYs	6	1357	38000	60		160	FEMME PERVERSE NARCISSIQUE : le pervers narcissique au féminin
pwIXNv8WU1U	6	465	31000	1460		160	COMMENT REAGIT LE PERVERS NARCISSIQUE DEMASQUE ?
EKzZJKDXzl8	6	2063	29000	365		160	LES TECHNIQUES LES PLUS DÉROUTANTES DU PERVERS NARCISSIQUE
3nZr0TKxE5Y	6	2219	29000	365		160	LE PERVERS NARCISSIQUE : Tout comprendre en 5 points clés pour le détecter et s’en protéger
MEKEpTSfer8	6	2326	28000	365		160	LA DISSONANCE COGNITIVE dans la relation avec un pervers narcissique
8JNoefbAoh0	6	1894	26000	365		160	COMMUNIQUER AVEC UN PERVERS NARCISSIQUE : l'impossible dialogue
mCD4xuk5g5g	6	1138	23000	240		160	LE PERVERS NARCISSIQUE FACE À LA MALADIE GRAVE DE SA VICTIME
3DcsgGevMfI	6	1134	22000	365		160	QUAND LE PERVERS NARCISSIQUE PART DÉFINITIVEMENT
pnbYoUtm06k	6	500	21000	1460		160	COMMENT VIEILLIT LE PERVERS NARCISSIQUE ?
ZXOAexyOQCc	6	2409	21000	730		160	LE SENTIMENT D'IMPOSTURE CHEZ LA VICTIME DU PERVERS NARCISSIQUE
3u5LcgrZeFU	6	1286	20000	365		160	LE PERVERS NARCISSIQUE EST-IL CONSCIENT DE CE QU'IL FAIT ?
-cnB0szTLnE	6	551	19000	1460		160	CONFLIT DE LOYAUTE DE L’ENFANT : COMMENT DEJOUER SON USAGE PAR LE PARENT PERVERS NARCISSIQUE ?
IgAiQjEXtms	6	2536	18000	365		160	LA TRIANGULATION NARCISSIQUE
HmLVMtYq49c	6	1384	15000	60		160	LE NARCISSIQUE VULNÉRABLE : portrait et signes
7yRUyd-wYAg	6	567	15000	1460		160	LE PERVERS NARCISSIQUE ET L'ALCOOL
oWpfZDzAd-0	6	552	14000	1460		160	LE PERVERS NARCISSIQUE ET LE CONFLIT
LDk8y-7zhPI	6	659	14000	1460		160	INFIDELITE DU PERVERS NARCISSIQUE | COMPRENDRE LE LIEN ENTRE ADULTERE ET PERVERSION
9Q0M_FVRoG8	6	915	14000	1095		160	TROUBLE DE LA PERSONNALITÉ NARCISSIQUE ET COMORBIDITÉS
8i0PvvVuT1Q	6	1714	14000	365		160	TÉMOIGNAGE DE JULIE : VICTIME D'UNE RELATION TOXIQUE AVEC UN PERVERS NARCISSIQUE
s10rvvtJzoA	6	490	13000	1460		160	CE QUE DETESTE UN MANIPULATEUR
db1jecGaR8I	6	777	13000	1095		160	LE LANGAGE CORPOREL DU PERVERS NARCISSIQUE : Décoder les gestes qui le trahissent
WG_v7ZntTH0	6	562	13000	1460		160	LE PERVERS NARCISSIQUE ET L'ARGENT
CMThTFHBuV8	6	631	13000	1460		160	JUSQU'OU PEUT ALLER UN PERVERS NARCISSIQUE ?
C0PaSPUb1AU	6	1378	13000	60		160	ENFANT DE PERVERS NARCISSIQUE : qui suis-je, devenu adulte ?
B_v-NzIdA5E	6	733	13000	365		160	NE PAS RÉPONDRE À UN PERVERS NARCISSIQUE : QUEL EFFET SUR LUI ?
ty2x1CXdp8c	6	708	12000	1095		160	FRÈRE OU SŒUR PERVERS NARCISSIQUE : la manipulation perverse dans la fratrie
kkJaGN-GSQA	6	502	12000	1460		160	MERE PERVERSE NARCISSIQUE
f8rn1JnBZqU	6	733	12000	1460		160	9 PHRASES PUISSANTES POUR SE DETACHER D'UNE RELATION AVEC UN PERVERS NARCISSIQUE
a-M0oDf2IG8	6	1292	12000	210		160	Le mensonge du pervers narcissique
OzpyVMKP_gg	6	512	12000	1460		160	COMMENT FAIRE FUIR UN PERVERS NARCISSIQUE ?
w-Oy4TYDnoQ	6	925	1200000	2190		71	Les effets spéciaux de foule au cinéma
lWFq8uILaq4	6	770	969000	2555		71	Pourquoi la foule chante toujours juste – Feat.PV NOVA | EPISODE #7
pOEcVIPchYY	6	736	854000	2920		71	10 conseils pour survivre pendant un mouvement de foule | EPISODE #1
cWTn73BZs8c	6	808	738000	2555		71	La foule peut-elle battre Kasparov aux échecs ? | EPISODE #6
a_O8u0YT8T0	6	1418	727000	1460		71	4 expériences sociales pour comprendre les RUMEURS
Ch7VxxTBe1c	6	1420	695000	1095		71	En 5 niveaux de difficulté : comment fonctionne un banc de poissons ?
gtXHv95pwyE	6	1153	625000	1460		71	La MAJORITÉ a-t-elle toujours RAISON ?
2sgracmBZ98	6	699	606000	2555		71	Comment manipuler une foule par contagion | EPISODE #5
UX7YQ6m2r_o	6	1164	597000	2190		71	Comment sommes nous connectés ? | Feat. E-penser, Manon Bril & bien d'autres | EPISODE #9
aH77WLlx8kI	6	839	534000	1460		71	50.000 personnes contre un champion d'échecs. Qui gagne ?
gVnPwtMi208	6	1311	469000	730		71	J'organise une expérience grandeur nature dans un train
P-n_PrTKIbQ	6	1301	433000	365		71	Peut-on travailler COMME DES FOURMIS ? 🐜 🐜 🐜
asHiYmdk9W0	6	652	430000	2555		71	Imiter ou innover : faut-il faire comme tout le monde ? | EPISODE #4
El1vOdI5xno	6	938	422000	1460		71	Y-a-t il une INTELLIGENCE COLLECTIVE aux échecs ?
nF0yD6TJR_s	6	933	415000	2555		71	Ces jeux vidéos font avancer la science – Feat. ASTRONOGEEK | EPISODE #8
JORhEzwTY18	6	848	410000	2555		71	Rumeurs, fake news et téléphone arabe | EPISODE #2
1xe3zy2mU2M	6	1335	399000	730		71	Ce réseau explique 150 ANS de découvertes scientifiques
zRpcpzs7bDI	6	1270	392000	240		71	La science des foules en conditions EXTRÊMES
peDhGtFuQ_s	6	2799	385000	365		71	Peut-on remporter ‘Qui veut gagner des millions’.. avec 120 JOUEURS ?
o29jdYa_Yjw	6	506	122000	730		67	Les 5 stades du développement psychosexuel selon Freud
7h2Vc9GnzL0	6	345	62000	1095		67	La théorie de la stupidité de Bonhoeffer
gvLiTG3Webg	6	176	43000	730		67	Le principe de Pareto ou la règle des 80/20
99DEv9IK10g	6	222	35000	365		67	Pourquoi les gentils sont-ils haïs ? La punition antisociale.
RyBmwL9ptpg	6	234	33000	730		67	L'effet Dunning-Kruger
5L8lMyenSfU	6	225	19000	730		67	Les stéréotypes : la vérité derrière les clichés culturels
RatB4mQmfjI	6	235	15000	730		67	Les 5 étapes du deuil
xVLo-mJoV-Y	6	441	14000	730		67	Nietzsche 1ère Partie : Dieu est mort
EClbZaKiVDc	6	241	13000	730		67	La théorie du mimétisme : deux types de besoins psychologiques
Ry2wxE1r95k	6	407	12000	1095		67	Le spectre autistique
SkCOlGINrTg	6	667	11000	1095		67	Comment le QI et l'intelligence affectent notre vie (ou pas !)
ORRcsVFo60I	6	238	9300	365		67	Le désengagement moral, ou comment l'on rationalise et justifie le tort causé à autrui.
LNDdsI_zPcc	6	402	8900	730		67	Les différences entre les sexes
4bUmo66oebg	6	235	8500	730		67	L'impact du cycle menstruel sur les adolescentes
2FlEeQSsbI8	6	400	8500	730		67	La dynamique de la fratrie : comment frères et sœurs s'influencent mutuellement
wIP4biRz51M	6	209	7800	365		67	L'impuissance acquise
ULdH0dTpQCA	6	415	7700	730		67	Nietzsche : Maître et esclaves
BTxjzMMB2AU	6	341	6500	1095		67	13 conseils d'étude : La Science pour un meilleur apprentissage
0XnxbZ4LRrA	6	375	5100	1095		67	La pratique délibérée : Atteignez la perfection dans tout ce que vous voulez
BFv1pBL41fE	6	358	4600	365		67	Dyslexie : quand le cerveau transforme les mots en casse-tête
b1b1RVJqkwQ	6	215	4500	730		67	La théorie de l'association différentielle : La psychologie du comportement criminel
MyOBaagmpxA	6	226	3900	365		67	Les 5 étapes du burnout (et comment l’arrêter)
eZRIKTJrrXU	6	386	3800	730		67	Nietzsche 2e Partie : Moutons et loups
QJy_q1PWYsY	6	492	3500	1095		67	Le développement prénatal : Ce que nous apprenons dans le ventre de notre mère
EOFquQnQxfw	6	239	3500	330		67	Le palais de la mémoire : êtes-vous prêt à relever le défi ?
87lDLRZwSIo	6	306	29000	1095		133	Les avantages d'un cerveau bilingue - Mia Nacamulli
LvjIi8dul68	6	286	13000	730		133	Pourquoi jouer d’un instrument de musique est bon pour le cerveau - Anita Collins
9CrpA23UAcc	6	315	5600	1095		133	La psychologie du narcissisme - W. Keith Campbell
KYOMUfTGbSY	6	275	1300	730		133	Qu'est-ce que la dépression? - Helen M. Farrell
lee6nXVVjr8	6	308	1200	730		133	Pouvez-vous faire confiance à votre mémoire ? - Sheila Marie Orfano
SL5qYWnWbj4	6	272	1600000	1825		161	7 choses que les FAUX AMIS font
k0uRds4O4UE	6	269	1200000	1460		161	8 Signes que quelqu'un est SECRÈTEMENT AMOUREUX de toi
-wZBPGF6npc	6	349	838000	1460		161	8 PHRASES que les PARENTS TOXIQUES disent à leurs enfants
gKI5-B2dI90	6	387	731000	1460		161	Comment ton ENFANCE influence ta façon d'AIMER
41h3LblhxLQ	6	270	483000	1460		161	Tu es très INTELLIGENT: 5 signes
Khvf92pbLRo	6	403	418000	1095		161	7 signes que tu gardes des blessures émotionnelles
9VzNsb88tPc	6	261	415000	1825		161	5 façons de reconnaître la dépression chez les adolescents
o0K802_40Ww	6	366	381000	1825		161	10 symptômes du trouble BIPOLAIRE
zhcy2v0cl8I	6	330	369000	1825		161	6 Symptômes du TDAH
kXD7bJhJxyU	6	332	347000	1460		161	5 ATTITUDES subconscientes qui font que les GENS T'IGNORENT
Enf-yOJUxs0	6	357	334000	1460		161	19 choses que ton LANGAGE CORPOREL révèle sur toi
Mc-m1MRMoLc	6	445	319000	1460		161	10 signes de DÉTÉRIORATION de ta santé MENTALE
9IEqT-sxzLY	6	357	308000	1460		161	9 signes d’un traumatisme non résolu
6Ckusj8w56s	6	322	304000	1460		161	CACHES-tu ta DÉPRESSION: 6 signes
P2QUu6L5Pps	6	321	280000	1460		161	10 PHRASES utilisées par les NARCISSIQUES
EZkC-5I-6e0	6	268	279000	1460		161	5 signes de DÉTRESSE ÉMOTIONNELLE
EJXn2bmpnUE	6	502	258000	1460		161	8 signes que quelqu'un est fortement ATTIRÉ par toi
dCQ35jFkEOk	6	428	254000	1460		161	6 signes qu'une personne fait SEMBLANT D'ALLER BIEN (mais souffre à l'intérieur)
gsGiy5IXkl8	6	398	248000	1460		161	Tu es un INFJ: la PERSONNALITÉ la plus RARE du monde
TU2MY6lPLe0	6	368	246000	1460		161	Ce que ta CHAMBRE dit de toi
SiHEiyt0FVU	6	383	226000	1825		161	Les 6 types de MEILLEURS AMIS que tu trouveras dans ta vie
dNJwRqe0QR4	6	380	225000	1460		161	7 habitudes des personnes ayant une FAIBLE ESTIME DE SOI
7woFR0aOjuU	6	354	225000	1460		161	9 habitudes qui endommagent ton CERVEAU
N-OOJPyD2ks	6	314	223000	1460		161	5 types de personnes dont tu devrais T'ÉLOIGNER
wcnnJs-QRls	6	255	222000	1460		161	Pas de DÉSINTÉRÊT, mais de l'ANHÉDONIE: qu'est-ce que c'est l'abattement émotionnel?
_W-_RTUvQ3M	6	465	221000	1460		161	CACHE-t-il ses SENTIMENTS pour toi? 9 signes
pD2TCrfCDug	6	277	216000	1460		161	6 types de CÂLINS et leur signification
jcWeEoJr4Sc	6	336	165000	1460		161	5 COMPORTEMENTS fréquents qui tuent les relations amoureuses
r_jBSs8lfkg	6	445	163000	1460		161	Les 8 étapes d'une RELATION ROMANTIQUE
YWoqUZ7fvRc	6	307	162000	1095		161	8 signes d'attachement ÉVITANT
esIqhgA2G4I	6	411	159000	1460		161	10 signes qu'il est GENTIL, mais qu'il NE T'AIME PAS
ZAR82YCnjF4	6	299	158000	1825		161	7 signes d'un SOCIOPATHE
0OWL5rhjtSE	6	318	152000	1460		161	6 choses psychologiques qui te rendent MOINS ATTIRANT
PGCcIZ6xj2o	6	327	145000	1460		161	6 traits communs aux FAUSSES GENTILLES personnes
21HHozr5b1A	6	416	145000	1460		161	Comment reconnaître qu'une personne MENT : 10 signes
Us6CLV_iBV4	6	392	136000	1460		161	5 signes que tu souffres d'un TRAUMATISME ÉMOTIONNEL (et comment en guérir)
PZkb3c94qus	6	449	134000	1460		161	Trouble de la PERSONNALITÉ BORDERLINE: 9 caractéristiques
haOspvkv-cQ	6	430	132000	1460		161	6 secrets pour FAIRE TOMBER quelqu'un profondément AMOUREUX de toi
JMyQ1UaCcDI	6	220	108000	1095		161	Il ne s'agit pas de fatigue, mais de dépression : 6 signes
QtOa65qVRz8	6	379	107000	1095		161	4 moyens utiles de susciter l'intérêt de n'importe qui pour toi
wFvfkJdlmI8	6	415	105000	1460		161	7 choses à savoir si vous tombez AMOUREUX pour la PREMIÈRE FOIS
7GxYrmUD8xE	6	301	102000	1460		161	Ce que ta MANIÈRE de DORMIR dit de toi
hmbxw4rbQ-E	6	326	97000	1095		161	7 signes d'une personne vraiment mature (et sage !)
NvWN1nSz6hY	6	390	85000	1460		161	8 signes qu'il s'agit d’une LIAISON TRAUMATIQUE, PAS D'AMOUR
irDIgku5Oyk	6	362	75000	1095		161	Voici ce qu'est la DÉPRESSION AU QUOTIDIEN
jdR5u7HPVdw	6	373	68000	1095		161	5 choses ÉTRANGES que quelqu'un fait quand il s’intéresse à toi
b-99-aj_lhA	6	291	68000	1460		161	4 types d'INTROVERTIS, es-tu l'un d'entre eux ?
Be7Ane933AQ	6	409	59000	1460		161	Psychopathes, sociopathes, narcissiques et empathiques sombres. Qui est le plus nocif mentalement ?
ZECiRbeCb24	6	422	58000	1095		161	6 PROBLÈMES que seuls les gens INTELLIGENTS ont
2DBeOj55HEk	6	482	51000	1095		161	8 PHRASES TOXIQUES que les gens se disent (sans s'en rendre compte)
jZG6RqqAubA	6	335	49000	1095		161	Te sens-tu vide ? Voici peut-être pourquoi (l’évitement caché)
iWkhi8-Me2o	6	393	46000	1095		161	8 signes d’un amour authentique
B3xoc_iQn4M	6	225	40000	1095		161	Qu'est-ce que le trouble de la personnalité évitante (TPE) ?
992BBzDcSfs	6	357	37000	1095		161	7 signes que tu es DÉPRIMÉ et que tu ne le sais pas
9NFR-DtMnhY	6	482	34000	1460		161	Les maladies mentales les plus courantes (1ème Partie)
c7155cNP8Bk	6	332	32000	1095		161	5 habitudes qui te rendent MOINS ATTIRANT
UGN7J_Bz8Gg	6	304	32000	1095		161	Sociopathie et psychopathie - Quelle est la différence ?
tZNpr0NwjfE	6	374	30000	730		161	Les 7 étapes d'une RELATION à DISTANCE
DrgmUkSCk98	6	387	30000	1095		161	7 signes que tu as de VRAIS AMIS
DXs1BUYLrLk	6	500	30000	1095		161	5 signes de PHOBIE SOCIALE
1_P0p3dWQKw	6	384	30000	1095		161	8 choses que les parents ne devraient jamais dire à leurs enfants
Cm6RR2AsyFE	6	355	29000	1460		161	10 signes alarmants de dépression majeure
-dTD35mI1us	6	506	29000	365		161	8 signes d'abus NARCISSIQUE
rl2-m0TJl-g	6	329	28000	330		161	Dépression : ces gestes inconscients que tu fais sans t’en rendre compte
TskFAjZHozQ	6	371	28000	1095		161	5 signes que ton “crush” attend que tu fasses un pas en avant
MIJq4omgkeE	6	328	28000	1095		161	Introverti VS Extraverti - La VRAIE différence
Z3NfdqH892Y	6	420	27000	1095		161	6 signes que tu es involontairement TOXIQUE, mais PAS MALVEILLANT
-mQHJvO8Grc	6	329	26000	1095		161	8 choses que tu fais inconsciemment quand tu souffres de dépression
lGLK0qAwEqA	6	437	23000	1095		161	10 signes d'un maître de la manipulation
6J0gjqkzYoU	6	357	23000	1460		161	Comment CHANGER ta vie en 6 mois
gpu_lbd_rrg	6	393	22000	1095		161	8 comportements TOXIQUES à ne jamais tolérer
WpTh8XW2K8k	6	399	21000	365		161	10 troubles mentaux RARES qui existent vraiment
BCmQIAnqP2o	6	251	21000	1095		161	Les différents niveaux d'anxiété
KUtyu52_cWg	6	412	20000	1460		161	Ton ENFANT souffre de DÉPRESSION: 8 signes
WaTx89OJ1os	6	398	19000	1095		161	Tu ne trouves pas l'amour ? Voici pourquoi...
VFKruFbUuSg	6	370	19000	730		161	7 signes subtils des PARENTS TOXIQUES
-fPRobsxBbE	6	317	19000	365		161	5 signes d'un EMPATHIQUE SOMBRE : le type de personnalité le plus toxique
kvgR9WVj7Og	6	293	18000	1095		161	6 signes que tu es un EXTRAVERTI BLESSÉ et non un introverti
f1xDMxU_a8M	6	309	18000	1095		161	5 signes que tu n'es pas prêt pour une relation amoureuse
dCKoXs6p9Rc	6	325	17000	1095		161	7 phrases réconfortantes qui sont en fait blessantes
X8Vx7QMkiz4	6	310	17000	1095		161	La Triade Noire... Qu'est-ce que c'est ?
URIR3xJf4dA	6	379	16000	365		161	Trouble BIPOLAIRE: type 1 vs type 2
Bh_-1Av46FI	6	341	16000	730		161	8 signes de NÉGLIGENCE AFFECTIVE pendant l'ENFANCE
2l1b3uz1J8M	6	340	16000	730		161	Es-tu en train de DEVENIR une personne TOXIQUE?
xZFhjVWaLyI	6	351	15000	1095		161	Comment ton TRAUMATISME définit tes mécanismes de DÉFENSE et d'ADAPTATION
wa77_ldmmP8	6	466	15000	1095		161	5 difficultés d'être TROP INTELLIGENT
v0ay3Fs060s	6	249	15000	730		161	As-tu un ami toxique ? Découvre-le
geP9bRvqiuw	6	334	15000	1095		161	6 signes que tu manipules sans t'en rendre compte
dJ8zV_ROBcY	6	307	15000	1095		161	6 HABITUDES courantes qui sont TOXIQUES
VoPw9rFYonY	6	311	15000	730		161	Souffres-tu d’ANXIÉTÉ SOCIALE? Voici 8 signes
IHJzIfn7Rkc	6	332	14000	365		161	5 habitudes que tu ne remarques même pas… et qui font fuir les gens !
2cgp5Zt7ACA	6	490	14000	730		161	L'abus narcissique : 10 signes
svVUFrFopeg	6	374	13000	730		161	5 types de syndrome de stress post-traumatique (SSPT)
sNWhFHod5h4	6	346	13000	730		161	Trouble de la PERSONNALITÉ ÉVITANTE: 6 signes
kKr_SBM8U8o	6	347	13000	1095		161	8 signes qui indiquent que tu n'es pas un INTROVERTI, mais un EXTRAVERTI TIMIDE
fuAr58LMV5M	6	328	13000	730		161	7 signes que tu es un vrai INFJ (idéaliste)
aVrDpsMpiOI	6	446	13000	1095		161	7 raisons pour lesquelles on évite l'intimité
Vvlexl9VXmo	6	336	13000	365		161	Signes du Trouble du STRESS POST-TRAUMATIQUE
NaMJZeWcfek	6	220	13000	365		161	Tu penses être juste fatigué ? Voici 6 signes d’une dépression cachée
I7cFYRkl1no	6	362	13000	300		161	Voilà à quoi ressemble vraiment la dépression au quotidien
uJZvlXFUIas	6	337	12000	365		161	Tu n'es pas une MAUVAISE PERSONNE, c'est ton TRAUMATISME
i1_4WtGwEzQ	6	377	12000	730		161	Gestes quotidiens qui nuisent à ta santé mentale
I79lBe4yddE	6	318	12000	365		161	Ces petites choses qui te rendent moins attirant...
kFRaBVZy8wE	6	420	11000	300		161	6 signes que tu es toxique sans le vouloir (tu n’es pas une mauvaise personne)
Os5bx54jA0s	6	502	11000	365		161	8 signes imparables qu’une personne est secrètement attirée par toi
LGsCdqJeuXw	6	885	99000	1095		162	5 choses qui arrivent au pervers narcissique après votre départ
k4HF1MkAJHg	6	2050	90000	1095		162	Dans la TÊTE du Pervers Narcissique. Le SECRET de ses pensées!!! 💎 #pn #manipulation
g_VYszh44OY	6	1174	72000	1460		162	☠️4 comportements qui peuvent tuer le pn☠️
fs_rsIfJNg8	6	1565	26000	1095		162	Cette CHOSE qui va vous CHOQUER concernant le PN ⁉️⁉️#manipulateur #pn #relationtoxique
7P7RjS7QI0U	6	1198	26000	1095		162	👉 Quand le pervers narcissique sait que tu sais... Que fait-il? #pn #manipulation #relationtoxique
S7H3l5UXm1w	6	1402	25000	1095		162	🔥6 choses qui vont faire paniquer les pervers narcissiques!!!! #relationtoxique #manipulateur
7ksrHeK-IP4	6	1730	24000	1095		162	Le Pervers narcissique vulnérable
9y6toZ4yqHw	6	932	23000	1460		162	La mère perverse narcissique
TJ2sI-ubwPU	6	916	22000	1095		162	FAIBLESSE ULTIME des Pervers narcissiques
UCuHifS79I0	6	781	21000	1095		162	Comment vieillit un/une pervers narcissique par rapport à une autre personne? #relationtoxique #pn
7N1FYgrL3sk	6	1081	21000	1095		162	👉 Les 3 plus grosses PEURS des pn et 7 phrases qui peuvent les TUER #pn #relationtoxique
56Jp5pvDEsI	6	2035	21000	1460		162	Qu'est-ce qu'un vrai pervers narcissique? #Pn #manipulateur
20aBMoMJZv8	6	889	1900000	90		63	Cocaïne, GHB : Matthieu Delormeau est devenu addict à 47 ans
-R1819CIit4	6	1026	363000	365		63	Le quotidien d'Aïcha avec sa fille autiste - Ça commence aujourd'hui, les jours d'après
tVB_530hqaU	6	891	327000	365		63	Étudiante en médecine, Élise a mis fin à ses jours suite à un burn-out - Ça commence aujourd'hui
95tDkwVtLwc	6	644	293000	365		63	Trouble Oppositionnel avec Provocation : la fille d'Alexandra a été diagnostiquée à 5 ans - CCA
tcNSZqqp3aQ	6	872	261000	365		63	Le fils de Yohann et Déborah a été diagnostiqué avec un TDAH et un TOP - Ça commence aujourd'hui
G8btxYNRUI4	6	751	243000	365		63	Roselyne a vécu 3 ans sous l'emprise d'un faux David Hallyday - Ça commence aujourd'hui
QUDDEyr5BrY	6	964	237000	60		63	En cherchant à se reconstruire, Soraya est tombée sous l'emprise d'une fausse psychologue
qv7ei_vPXGk	6	904	228000	365		63	Cindy a été manipulée et trahie par l'ami qu'elle hébergeait depuis 6 mois - Ça commence aujourd'hui
9_IweYsfMpo	6	734	227000	330		63	Addict au crack pendant 20 ans, Antoine a récemment été diagnostiqué TDAH
pm3R7Tk4dac	6	697	217000	365		63	Médecin généraliste, Magalie a été arrêtée 4 ans suite à un gros burn-out - Ça commence aujourd'hui
flZjLclNStA	6	588	203000	365		63	Céline a vécu une histoire destructrice avec un pervers narcissique - Ça commence aujourd'hui
RqAxSYbFGjE	6	1535	199000	150		63	Françoise est restée sous l'emprise de son psychiatre pendant 25 ans
DiXtqYlczNQ	6	4080	195000	330		63	Troubles dissociatifs de l'identité : elles vivent avec plusieurs identités en elles - CCA
7GbcaPM96Tg	6	1614	195000	300		63	Bertrand Chameroy : de l'hypersensibilité à la dépression - Psychik
o0LksD-2_l8	6	510	186000	90		63	Alcool, cocaïne, crack : Solenn se bat contre ses addictions depuis plus de 10 ans
y4YQTR2TMo0	6	882	164000	270		63	Addicte au soda, Jessica buvait jusqu'à 4 litres de cola par jour
lHg87ALpZ_M	6	3462	161000	365		63	Élevés dans une communauté sectaire, ils ont réussi à sortir de l’emprise - Ça commence aujourd'hui
TYZdRT3KMlU	6	1109	156000	180		63	Addiction à la cocaïne : Stanislas a failli tout perdre
x2zhfamvZ8s	6	825	148000	365		63	Psychiatre, Laurent Layet a expertisé Dominique Pélicot
xE80mi4FU5o	6	1004	147000	60		63	Mathilde a passé 9 ans sous l'emprise d'une communauté dans la jungle péruvienne
_2tVYEAfEF4	6	1191	145000	30		63	La musique d'Ycare accompagne Gaëlle dans le deuil de son fils, Elyas
tPDPQ5nPFJI	6	788	143000	60		63	Aide-soignante, Charline est devenue addict aux aérosols pour faire face à la pression
F6OvjwCuhPs	6	671	142000	330		63	Grâce au traitement pour le TDAH, Emilie a réussi à arrêter le cannabis
NpDOOJIJ0gQ	6	3480	140000	90		63	Syndrome de Pica : réussiront-ils à guérir de ce trouble qui les pousse à manger n'importe quoi ?
OUfFt0O11wI	6	656	133000	150		63	Autisme : Camille a été diagnostiquée tardivement
egzXYR-xxLA	6	3480	127000	365		63	Anti-douleurs : du premier comprimé pour être soulagé à la spirale de l'addiction
Ell5IhmrZ1A	6	633	120000	365		63	En cherchant à arrêter la cigarette, Meghan est devenue addict à snus - Ça commence aujourd'hui
5jC9LMB1qkU	6	708	120000	365		63	Les premiers symptômes du trouble borderline de Rose sont arrivés à l'adolescence - CCA
Ay2UZr4lZXM	6	2082	115000	365		63	Pervers narcissique : comment ont-elles réussi à sortir des griffes de ce manipulateur ? - CCA
VnsMQ-rnrRk	6	748	112000	30		63	Addiction au sport, hypercontrôle : une souffrance au quotidien
H1wgB5nmXZA	6	696	111000	60		63	En pensant suivre une formation, Marylène est tombée sous emprise
J2aTP71Z2qE	6	888	107000	365		63	La dépression a bouleversé le couple de Pauline & Aziz - Ça commence aujourd'hui
T5M9KCO3xwk	6	548	104000	365		63	Addict à la 3-MMC, Sébastien a eu peur de mourir - Ça commence aujourd'hui
_9RtjR-3TwU	6	598	102000	365		63	Isabelle a été en couple avec un pervers narcissique qui l'a détruite psychologiquement - CCA
UKssSi2xGZc	6	3480	101000	365		63	Accident d'avion : le deuil difficile des familles de victimes - Ça commence aujourd'hui
hBg-Sv17dpU	6	777	100000	270		63	Affaire Zattara : droguée régulièrement, Ludivine est restée sous son emprise pendant 8 ans
vlkSDJRcW-w	6	3480	99000	365		63	Nouvelles drogues : addicts, ils témoignent pour alerter les jeunes - Ça commence aujourd'hui
l-31B_tLAL8	6	2650	97000	300		63	Noémie Lenoir : derrière les paillettes des défilés, l’alcool et la dépression… - Addiktion
XMo3hkDlQ3k	6	3480	91000	60		63	Bien-être : elles sont tombées sous l'emprise d'un groupe sectaire - Ça commence aujourd'hui
GvMRh2bGgo4	6	3481	90000	365		63	De l'euphorie démesurée à la dépression sévère : ils vivent avec des troubles bipolaires - CCA
LSP-fFdlJQ8	6	3480	85000	90		63	Matthieu Delormeau : des années dans l'addiction et aujourd'hui, il veut aider les jeunes - CCA
RNMXEpdgUQo	6	933	84000	365		63	Trouble borderline : le divorce de Delphine a été le déclencheur de la maladie - CCA
77B6ADZxcL4	6	773	81000	90		63	Léa a été victime de troubles psychiatriques causés par sa pilule contraceptive
0TZbiyO2QUg	6	681	80000	270		63	Aurore est addicte aux boissons énergisantes
wwvPKjBCjMg	6	671	79000	270		63	À 18 ans, Théo Fernandez a sombré dans une profonde dépression
lMiTVzuMVuQ	6	839	79000	365		63	Infirmière de nuit en maison de retraite, Julie est tombée en burn-out - Ça commence aujourd'hui
UQu6j89fPxE	6	3480	79000	330		63	Amour, emprise, harcèlement : elles ont été piégées au travail - Ça commence aujourd'hui
mSSPcAzgKWY	6	679	75000	365		63	TDAH avec TOP : enfant, Oscar a eu beaucoup de mal à accepter ses troubles - Ça commence aujourd'hui
_H3dkMn9U2I	6	3480	74000	365		63	Brad Pitt, David Hallyday, Patrick Bruel : une fausse célébrité les a manipulées - CCA
JUy_nKRm0Ic	6	3480	74000	365		63	Hyperactivité, trouble de l'attention : comment en faire un atout ? - Ça commence aujourd'hui
h1s5Zl084BI	6	729	73000	150		63	Diagnostiquée autiste à 71 ans, la vie de Nicolle a complètement changé
DkCOB4pS2SA	6	692	67000	180		63	Pour perdre du poids, Yanis a détourné l'utilisation de son traitement pour le TDAH
l9o5ma0gLbo	6	727	62000	150		63	Benoît-Lancelot a appris qu'il était autiste à 35 ans
YySmniLLk-g	6	729	62000	365		63	Manon est victime de crises de boulimie vomitive - Ça commence aujourd'hui
lh7g9A44f_s	6	3480	61000	210		63	Unité pour malades difficiles : des services de psychiatrie sous haute sécurité - CCA
gT5dvQU84zg	6	819	59000	365		63	Bipolarité : le quotidien de Fabien & Blandine est rythmé par la maladie - Ça commence aujourd'hui
C48R6V_J4Tc	6	804	59000	60		63	Infirmière : pour supporter la pression, Sidney a sombré dans l'addiction à la codéine
AmFZLZS1EGg	6	667	58000	330		63	Addicte à l'alcool, Sandra est abstinente depuis 15 mois
3NPcRVyzYxg	6	3480	56000	365		63	Troubles oppositionnels avec provocation : non leur enfant n'est pas mal élevé ! - CCA
QO7HTLC0r6I	6	441	638000	2190		108	Psychologie - Freud : le ça, le moi et le surmoi
cHBuX_KF6mc	6	581	264000	2190		108	Psychologie - Freud et les mécanismes de défense inconscients
_2p1Pd_QDXg	6	599	249000	1825		108	Psychologie - Les stades du développement de Piaget
jWsP4g6yekU	6	486	159000	2190		108	Psychologie - Freud et l'invention de la psychanalyse
hz08UfRU3R4	6	415	108000	2190		108	Psychologie - Pavlov, Skinner et le behaviorisme
fzUlpJTXryE	6	272	90000	1825		108	Psychologie - Introduction à la psychologie cognitive
4rOT336UBmA	6	288	87000	2190		108	Psychologie - Comment fonctionne la mémoire
1Yn1kdBevw4	6	239	67000	1825		108	Psychologie - Le chien de Pavlov et le conditionnement classique
tQZTDM3EeIs	6	231	55000	1825		108	Psychologie - Les principes de la théorie Gestalt
ssN-4DVd_bM	6	359	50000	2190		108	Psychologie - Le cas d'Anna O. et les débuts de la psychanalyse
-7f525JhOCE	6	444	43000	2190		108	Psychologie - Wundt et les débuts de la psychologie
czmclHMXyGg	6	361	38000	1825		108	Psychologie - Les stades du développement psychosocial d'Erik Erikson
lYD1bqME0oA	6	314	36000	1825		108	Psychologie - La théorie sociale cognitive d'Albert Bandura
ThXuJeEcnTs	6	544	33000	2190		108	Psychologie - Histoire de la personnalité
zLVUO0FUF2U	6	187	28000	1825		108	Psychologie - Alfred Adler et le complexe d'infériorité
bgBu-vvtyNY	6	322	25000	2190		108	Psychologie - Pourquoi la perception est-elle différente de la sensation ?
3B9XdQDuKMw	6	428	24000	2190		108	Psychologie - La pyramide de Maslow et l'humanisme en psychologie
YKzU0idcWnE	6	262	20000	1825		108	Psychologie - Qu'est-ce que l'intelligence ?
ORri39DP0dU	6	280	20000	2190		108	Psychologie - Le fonctionnalisme de William James
sQSEqgbPM04	6	334	18000	1825		108	Psychologie - L'intelligence est-elle naturelle ou culturelle ?
zuEhX6JeafE	6	289	17000	2190		108	Psychologie - La Psychologie Gestalt
YuN_6uuw9XQ	6	300	17000	1825		108	Psychologie - Carl Jung et la psychologie analytique
J58CztUMCJE	6	232	17000	1825		108	Psychologie - Les troubles d'apprentissage (dysgraphie, dyslexie et dyscalculie)
izzk6nAz7PQ	6	309	13000	2190		108	Psychologie - Françoise Dolto et la psychologie de l'enfant
ahnKqC1eBdQ	6	276	13000	1825		108	Psychologie - Le béhaviorisme et ses applications dans la publicité
F0SJpycaTeQ	6	240	13000	1825		108	Psychologie - Les application du conditionnement classique dans le monde réel
mMiByEh4oX8	6	296	12000	2190		108	Psychologie - La révolution cognitive et Noam Chomsky
DL4b678LhqI	6	297	9400	2190		108	Psychologie - Qu'est-ce que la sensation ?
6yT3N3GpIOQ	6	335	7600	1825		108	Psychologie - Le développement socioculturel et moral
1Dx93IQuNrc	6	173	7300	1825		108	Psychologie - Qu'est-ce qu'une attaque de panique ou une crise d'angoisse ?
t_RBPUNPSTk	6	235	7200	2190		108	Psychologie - Les faux souvenirs
Mua94o-786g	6	358	7000	2190		108	Psychologie - Comment fonctionne notre horloge biologique ?
eBj0d9Mmn7E	6	449	5700	2190		108	Psychologie - Comment les gènes déterminent-ils nos caractéristiques ?
lI-u61L83j0	6	1294	1500000	1825		154	3 CHOSES QUE FAIT UN PERVERS NARCISSIQUE QUAND VOUS COUPEZ CONTACT
A8rQxbroLQg	6	1231	856000	2190		154	LES 6 TRAITS DE CARACTÈRE D'UNE PERSONNE MANIPULATRICE.
dbBomiYr68Y	6	998	727000	1460		154	PERVERS NARCISSIQUE : 13 SIGNES POUR LE RECONNAÎTRE
HI3bbamETU4	6	1274	701000	2190		154	RELATIONS TOXIQUES : 16 signes qui doivent vous alerter
yWMvYuk-vS0	6	905	641000	2920		154	5 SIGNES IMPARABLES pour reconnaître la dépression
lBe1whq_iEU	6	1624	603000	1460		154	PERSONNE TOXIQUE : 4 TYPES DE PERSONNALITÉS TOXIQUES À CONNAÎTRE
fcuihshCaks	6	549	519000	1460		154	LA PETITE PHRASE QUI REND DINGUE UN PERVERS NARCISSIQUE 🤯
eJhunXB_ImU	6	789	415000	2555		154	COMMENT RECONNAÎTRE UN PERVERS NARCISSIQUE ?
7uDYPG9QABM	6	1133	377000	1460		154	DÉSTABILISER UN PERVERS NARCISSIQUE : COMMENT FAIRE ?
qY3VTawB0MY	6	1764	348000	1460		154	14 SIGNES QUI PROUVENT QUE VOUS ÊTES HYPERSENSIBLE
ZzpSGutzf3w	6	2169	303000	2190		154	PARENTS TOXIQUES : 6 SIGNES QUI DOIVENT VOUS ALERTER
v1C2QClLBkE	6	1011	279000	2190		154	Comment vaincre l'anxiété ? (Trouble Anxieux Généralisé)
PcSjwMGxW7g	6	275	202000	1825		154	3 SIGNES QUE VOUS AVEZ VÉCU UN TRAUMATISME
r1G9G5Zyr6M	6	327	201000	1460		154	LA PHRASE À NE SURTOUT PAS DIRE À UN HYPERSENSIBLE
7xFLeAdzoSU	6	909	201000	2190		154	Dépression Amoureuse, 4 CLÉS pour s'en sortir
z2th9SHlwbk	6	1051	193000	1825		154	LES 9 TRAITS DE LA PERSONNALITÉ "BORDERLINE"
fW2RfOw0TUI	6	1552	186000	1460		154	ENFANT HAUT POTENTIEL : 8 SIGNES QUI DOIVENT INTERPELLER LES PARENTS
4aIvtEea6PQ	6	1234	174000	2190		154	5 CONSEILS DE PSY pour sortir de l'emprise d'un pervers narcissique !
D4YZkWZBQ_s	6	341	169000	1825		154	3 CONSEILS DE PSY POUR SURMONTER UNE RUPTURE AMOUREUSE
OaoKps4Lah4	6	1701	168000	2190		154	6 STRATÉGIES DU PERVERS NARCISSIQUE POUR VOUS RENDRE ACCRO
lSVktDmlhZE	6	1190	164000	1825		154	10 CHOSES QU'UN PERVERS NARCISSIQUE POURRAIT DIRE
FGiuMactPPA	6	297	156000	1825		154	3 SIGNES POUR REPÉRER UN HAUT-POTENTIEL (HPI/HPE)
sY27H7Dkb7I	6	1169	150000	1460		154	HAUT POTENTIEL ET AMOUR : 3 COMPORTEMENTS ATYPIQUES ENFIN DÉVOILÉS
JCFM8QUWbeQ	6	1213	146000	2190		154	LES SIGNES CACHÉS DU STRESS POST TRAUMATIQUE.
S2tXjcXHdaA	6	897	143000	1460		154	RELATION TOXIQUE : 5 PREUVES QUE VOUS EN VIVEZ UNE
uJ-9qPMf_10	6	1517	139000	2190		154	COMMENT RÉAGIR FACE À L'INFIDÉLITÉ DANS VOTRE COUPLE ?
OMyNQzwoiBk	6	1048	139000	1460		154	5 ÉTAPES POUR SORTIR DE LA DÉPRESSION RAPIDEMENT ET SANS MÉDICAMENT.
4-3HDkwvOrY	6	864	136000	2190		154	5 SYMPTÔMES INQUIÉTANTS ET CACHÉS DE L'ANXIÉTÉ
6NmksQaxVPE	6	1387	134000	1460		154	DÉPRESSION SÉVÈRE : 5 SIGNES QUE VOTRE ÉTAT S'AGGRAVE DANGEREUSEMENT
Z7M77y-hbPQ	6	1676	133000	1460		154	COMMENT IDENTIFIER UN HAUT POTENTIEL INTELLECTUEL EN 12 points
ii9hxzUQhOU	6	1092	124000	2555		154	COMMENT SORTIR DE LA DÉPRESSION SANS MÉDICAMENTS ?
WWqb6-ZTOqk	6	1532	111000	1825		154	5 SIGNES QUE VOTRE PARENT EST UN PERVERS NARCISSIQUE
jbIu8gX9gUY	6	1499	110000	1825		154	7 ÉTAPES POUR MAÎTRISER VOS ÉMOTIONS (ET EN FAIRE UNE FORCE)
BuXvs78fnNk	6	718	107000	2920		154	Comment VAINCRE votre dépression !
ZLl6SY5ofLk	6	744	100000	2555		154	L'INTELLIGENCE ÉMOTIONNELLE : LE SECRET DES COUPLES HEUREUX
gJwvaCBrpFc	6	938	97000	2920		154	BURN OUT : Voici les 5 signes qui doivent vous alerter !
W64TQ06p3QI	6	1634	93000	2190		154	SUIS-JE HYPERSENSIBLE ?
67P3IxphCvg	6	1205	93000	1460		154	8 COMPORTEMENTS DU HAUT POTENTIEL INTELLECTUEL
daZls6ArkDw	6	1153	91000	1825		154	PARENTS TOXIQUES : 3 SIGNES D'ABUS ÉMOTIONNEL
WpQiLUym0d0	6	1494	91000	2190		154	11 SIGNES QUI DOIVENT VOUS ALERTER SUR LA JALOUSIE MALADIVE.
lvkyjhcxbrQ	6	473	89000	2555		154	SURDOUÉ / HAUT POTENTIEL : QUI SONT-ILS VRAIMENT ?
EvOeIV06hVk	6	1101	83000	2920		154	Comment reconnaître les symptômes du Burnout ?
Md6by_uPdzk	6	560	82000	2555		154	RELATIONS TOXIQUES : COMMENT S'EN DÉFAIRE ?
pPn4TS4i6hQ	6	1550	81000	1460		154	8 FORCES DU HAUT POTENTIEL ÉMOTIONNEL
r4xCcGKRWQw	6	1017	78000	2555		154	5 REMÈDES NATURELS POUR SOIGNER LA DÉPRESSION SANS MÉDICAMENTS !
2zwsgCOn06A	6	1449	78000	2190		154	7 CAUSES DU TROUBLE ANXIEUX GÉNÉRALISÉ (TAG)
-T1eesNOhHw	6	944	78000	1460		154	9 SIGNES QUE VOUS ÊTES EN COUPLE AVEC UN PERVERS NARCISSIQUE
g6V490G7VMw	6	1293	76000	1825		154	5 SIGNES QUE VOUS ÊTES EN COUPLE AVEC UN PERVERS NARCISSIQUE
7FXHhl0FzAk	6	1064	76000	1825		154	NARCISSIQUES, PSYCHOPATHES, SOCIOPATHES : COMMENT LES DIFFÉRENCIER ?
tJQ1aicvqMM	6	1023	73000	2190		154	4 clés pour dire STOP aux crises d'angoisse
DGGyNMDLXQY	6	1261	72000	1460		154	PERSONNALITÉ BORDERLINE : LES CLÉS INDISPENSABLES POUR COMPRENDRE ET GÉRER
3tsHJzKp7mo	6	1750	71000	2190		154	VAINCRE LA PHOBIE SOCIALE EN 6 ÉTAPES
cZ1sZAwWZ7Q	6	943	69000	2190		154	Dépression et alcool : les conseils pour agir efficacement.
EUcCRPav7cA	6	684	69000	2555		154	🔥 COMMENT RAVIVER LA FLAMME DANS SON COUPLE !
7gazwJwRpyw	6	1160	69000	1825		154	5 DIFFERENCES ENTRE DE L'AMOUR ET DE LA DÉPENDANCE AFFECTIVE
MtSkLbWxM4o	6	804	68000	2555		154	EVITER LES CONFLITS DANS LE COUPLE : LA RÈGLE DES 4C
ecHACxVnTHs	6	702	64000	2555		154	COMMENT VOUS LIBÉRER DE L'EMPRISE DES AUTRES ?
QtVQtIsWJ3U	6	1509	63000	1825		154	DÉPENDANCE AFFECTIVE : COMMENT DEVENIR ÉMOTIONNELLEMENT STABLE
V3i1fAiVlmc	6	1606	62000	2190		154	PERVERS NARCISSIQUE : COMMENT SE RECONSTRUIRE ?
9uHZr5yxcoo	6	602	62000	2920		154	Quelles sont les causes d'un trouble dépressif ?
URJb0Yu9PwA	6	493	58000	1460		154	ANXIEUX(SE) : VOILÀ CE QUE VOUS DEVRIEZ FAIRE CHAQUE SOIR 🟢
Nvq5n8bJf_Q	6	1374	58000	2190		154	MANIPULATION MENTALE : ÊTES-VOUS VICTIME DE GASLIGHTING ?
APGG3Ppg8Wo	6	1005	57000	1825		154	LES SIGNES CACHÉS DE LA TRIADE NOIRE : PSYCHOPATHE, MACHIAVÉLIQUE, NARCISSIQUE
-TjlUDTaW-c	6	1152	57000	1825		154	3 SIGNES DE L'INTELLIGENCE ÉMOTIONNELLE : LESQUELS POSSÉDEZ-VOUS ?
Z2qPgT7G19s	6	1239	56000	1460		154	DÉPENDANCE, TCA, ANXIÉTÉ 7 SYMPTÔMES CACHÉS DU TROUBLE DE L'ATTACHEMENT
fQT0ZxLznOU	6	814	49000	2920		154	Comment traiter le BURNOUT par 3 Leviers EFFICACES !
yzkU1NB2Rx4	6	1343	47000	2190		154	6 CLÉS POUR LUTTER CONTRE L'ADDICTION A LA NOURRITURE
dzZkUlzAlz8	6	2104	47000	2190		154	DEUIL : ÉVITER LES PIÈGES QUI MÈNENT À LA DÉPRESSION
Z-kOClO0QKY	6	1878	47000	2190		154	4 ROUTINES POUR AVOIR LE MENTAL D’UN ATHLÈTE DE HAUT NIVEAU
DPYi6rKHNSE	6	427	47000	1460		154	Ce qu’il ne faut JAMAIS dire à une personne en dépression ⛔
5f3olwaLAd4	6	1073	45000	1460		154	4 RÉFLEXES À ADOPTER POUR VIVRE AVEC UN HYPERSENSIBLE.
lSFM-dI8AXw	6	1443	44000	1460		154	ADULTE HAUT POTENTIEL - 6 CONSEILS POUR ÊTRE HEUREUX EN AMOUR
TAzsDVdNzSc	6	989	44000	1825		154	SUIS-JE UN PERVERS NARCISSIQUE OU UNE VICTIME ?
PZKw1i_eoFE	6	1430	40000	1825		154	3 SIGNES INQUIETANTS QUE VOUS ETES VICTIME D'UNE RELATION TOXIQUE
a8-5dMh0Cbw	6	623	37000	2920		154	6 différences entre le Burn Out et la Dépression !
RPEFW0rhmIc	6	1550	35000	2190		154	BOULIMIE : LES 8 SIGNES QUI DOIVENT VOUS ALERTER
4aC4VKoUkRM	6	680	35000	2920		154	5 étapes pour surmonter efficacement un BURN OUT !
KlhOSzle7HA	6	497	33000	2920		154	Quelles SEQUELLES après un Burnout ?
Y5pBqpu-RQg	6	195	32000	1825		154	3 PHRASES À UTILISER CONTRE UN PERVERS NARCISSIQUE
m_BU6ADQ8ng	6	1137	31000	1460		154	DÉPRESSION RÉACTIONNELLE : 6 INDICES QUE VOUS AVEZ EU UN CHOC ÉMOTIONNEL
Z_m0CtnVkRY	6	936	31000	1825		154	3 SIGNES QUE VOUS ETES DEPRESSIF ET QUE VOUS L'IGNOREZ
CKxaHMA0vNY	6	401	31000	2920		154	Burnout, faut-il demander un arrêt maladie et s'arrêter ?
yurxrVsFR9s	6	601	30000	1825		154	SURDOUÉ, HAUT POTENTIEL : UN ENFER AU QUOTIDIEN
U205NTFo4FU	6	876	30000	1825		154	PERVERS NARCISSIQUE : ET SI VOUS ÉTIEZ EN STRESS POST TRAUMATIQUE ?
KyYUnvnqw78	6	1232	30000	1460		154	5 DIFFÉRENCES ENTRE HPI ET UN HPE
KaLJxBwAPjE	6	1203	30000	1825		154	LES ÉTAPES ESSENTIELLES DE LA RUPTURE AMOUREUSE
9Ia2XodPGhU	6	487	30000	1460		154	3 CHOSES QUE LA DÉPRESSION VOUS FAIT FAIRE À VOTRE INSU 👿
3kgU9VMgN3o	6	1123	30000	1825		154	TROUBLES ANXIEUX GÉNÉRALISÉS (T.A.G) : CAUSES, SYMPTÔMES, TRAITEMENTS
ci22uuMp8m8	6	798	29000	1825		154	L’IRM #2 : AUTOPSIE DU PERVERS NARCISSIQUE (+ SA FAILLE)
G9Dj1QWEz1s	6	1267	29000	1460		154	TROUBLES DE L'ATTACHEMENT : LES 3 STYLES QUI CAUSENT LA DÉPENDANCE
F8AC26hnkqw	6	1349	29000	1825		154	4 FAÇONS DE SAVOIR SI VOUS ÊTES L'ENFANT D'UN PERVERS NARCISSIQUE
Sd0obxtuMTU	6	541	28000	1460		154	LES 4 MOTS POUR REPRENDRE LE CONTRÔLE SUR UN PERVERS NARCISSIQUE 🦻🏻
xNskchkIams	6	897	27000	1460		154	PERSONNALITÉ BORDERLINE : LES 9 SIGNES QUI DOIVENT VOUS ALERTER
rEz5J1z143g	6	976	27000	2190		154	Traiter ENFIN l'état de Stress Post-Traumatique
dzj4bKQjRUo	6	1324	27000	1460		154	DÉPENDANCE AFFECTIVE OU AMOUR ? 5 CRITÈRES POUR LE SAVOIR
_i_r6xdxe1c	6	1386	26000	1460		154	5 CARACTERISTIQUES POUR DÉTECTER UN HAUT POTENTIEL
3TOV3o9ihoE	6	1766	25000	2190		154	5 ÉTAPES POUR RÉUSSIR SON DEUIL
qktfsCsSMi0	6	779	24000	1825		154	NO LIMIT ! ET SI VOUS ETIEZ BORDERLINE SANS LE SAVOIR ? (+ SOLUTIONS)
j5W5RNzs8BQ	6	601	24000	1825		154	SE RECONSTRUIRE APRÈS UN PERVERS NARCISSIQUE
e7_7-pv6QUE	6	173	24000	1825		154	3 TECHNIQUES INFAILLIBLES POUR REPÉRER UN MANIPULATEUR
04P3x2MYoC0	6	1016	24000	2190		154	Dépression et fatigue chronique ?
aTJj55KLcGo	6	328	23000	1825		154	3 CLÉS POUR FAIRE DE SON HYPERSENSIBILITÉ UNE FORCE
QXGfbnMlKSQ	6	1066	22000	2190		154	Anxiété et dépression : les différences
PhgzzKGbgDA	6	1495	22000	1825		154	4 PREUVES QUE VOTRE "DATE" EST UN PERVERS NARCISSIQUE
JNKqZh_fQMc	6	1378	21000	1460		154	AMNÉSIE TRAUMATIQUE : 6 CLÉS POUR SE RECONSTRUIRE APRÈS UN CHOC
8WvmmB39Ec0	6	2056	21000	2190		154	DEUIL : 5 RAISONS POUR LESQUELLES VOUS N'Y ARRIVEZ PAS
z7h2rWvFfxo	6	980	20000	2190		154	6 EXERCICES POUR APPRENDRE À GÉRER LE STRESS
Zxo6I-zAbIc	6	1407	20000	1825		154	COMMENT L'ENFANCE INFLUENCE VOTRE VIE : 4 TYPES D'ATTACHEMENT
JK2CLD8UilM	6	1131	19000	1825		154	PERVERS NARCISSIQUE : COMMENT EST-IL DIAGNOSTIQUÉ?
21kc3A9AP-4	6	1104	19000	1460		154	LES 3 SIGNES QUE VOTRE ÉQUILIBRE MENTAL A ÉTÉ ÉBRANLÉ
xFz5gw2wBM8	6	918	18000	2555		154	DÉPRESSION ET ARRÊT DU TABAC : QUELS RISQUES ?
FdVZFI5EicY	6	925	18000	1825		154	DÉPRESSION MASQUÉE : 3 SIGNES QU'IL EST URGENT D'AGIR
3TNngdFZaFc	6	1317	18000	1825		154	LES 5 TYPES DE DÉPRESSION
5uV4IEpWokQ	6	1379	17000	1460		154	HYPERPHAGIE BOULIMIQUE : 5 CONSEILS POUR SORTIR DU CERCLE VICIEUX
jKAGyE6wAEw	6	821	16000	2555		154	DÉPRESSION : 6 INDICES QUI MONTRENT QUE VOUS ALLEZ MIEUX !
Q796IzWYBis	6	516	16000	2920		154	L'après Burn Out : 4 conseils EPIC pour vivre après le Burnout
uUJ8kJka_BI	6	1932	15000	2190		154	STRESS ET PRISE DE POIDS : QUAND LE STRESS FAIT GROSSIR
6T9pJtEtsoI	6	847	15000	1825		154	LES CONSÉQUENCES DESASTREUSES D'UNE RELATION TOXIQUE
0bl_qX6Gj6A	6	1250	15000	1825		154	5 SYMPTÔMES PHYSIQUES DE LA DEPRESSION
zI4VV35v5Es	6	670	14000	1825		154	L' IRM#3 : LA DÉPENDANCE AFFECTIVE, UNE DROGUE POUR LE CERVEAU ?!
b4jxBP7zAOw	6	1886	14000	2190		154	BOULIMIE : 5 CONSEILS DE PSY POUR S'EN SORTIR
XDWq6E9qCfc	6	373	14000	1825		154	POURQUOI JE N'ARRIVE PAS À RÉGULER MES ÉMOTIONS ?
YSszC0HXEFY	6	958	344000	365		163	Le Trouble de la Personnalité Borderline expliqué SIMPLEMENT
35ciWAvzx_o	6	1094	308000	1825		163	Les courants de la PSYCHOLOGIE expliqués SIMPLEMENT
gaA95zUoyBs	6	671	192000	730		163	Le Secret des Couples qui Durent - Dr. Robert Neuburger
8DCD3wAifHU	6	425	162000	365		163	Votre Cerveau Est-il Bloqué en Mode Survie ? Les Signes Cachés du Traumatisme
mV3kQ_BA-Ps	6	819	95000	1095		163	Le Secret de la RÉSILIENCE révélé par Boris Cyrulnik
C52Ol_0wikg	6	757	63000	365		163	Le Trouble de la Personnalité Narcissique expliqué SIMPLEMENT
-qfQDY0cvpI	6	999	54000	1825		163	La technique du RECADRAGE en Thérapie Systémique
aHxV9xoj79I	6	2466	51000	1095		163	Confidences de Boris Cyrulnik à destination des Thérapeutes de demain
oivjWP32nlw	6	656	47000	1095		163	La Vérité Cachée sur les Pervers Narcissiques - Robert Neuburger
oLx2WShFr9Y	6	373	44000	365		163	Les Symptômes Dissociatifs du Traumatisme Psychologique
xdTDc6N1arI	6	2623	42000	1095		163	Confidences d'un Grand Maître de la Thérapie SYSTÉMIQUE - Robert Neuburger
KYW94vWx0FE	6	1826	41000	730		163	Ne sous-estimez JAMAIS le rôle du Corps en Thérapie ! Bernard Filleul
9SZEvIJoUAY	6	902	40000	1825		163	Les 3 étapes d'un entretien thérapeutique (que personne ne vous apprend en fac)
hP2cEL5vMlA	6	817	37000	1460		163	Thérapie SYSTÉMIQUE : Les Différents Courants expliqués Simplement
HOHYKiCX9pk	6	1001	35000	1825		163	Le plus grand piège du couple (la double contrainte réciproque)
egm2t5Hy7io	6	883	34000	1460		163	Les 4 types de demandes : pourquoi certaines thérapies n'avancent pas
Md7EzEylVSw	6	571	31000	90		163	Le danger du « Therapy Speak » au quotidien
BOH09YlkkzY	6	470	29000	1460		163	Débuter en PSYCHOLOGIE ! Kit de Survie
3zGsEXy9PtM	6	1098	28000	1825		163	Les effets positifs des JEUX VIDÉOS expliqués par la PSYCHOLOGIE
c3GxL3A-dvs	6	656	26000	60		163	Le TDAH chez l’adulte expliqué SIMPLEMENT
adC7vpl8jQQ	6	1166	26000	1460		163	L’IMMATURITÉ dans le couple, comment la repérer et la traiter ?
kk_neBvxrRM	6	446	24000	1095		163	Sortir de la DÉPRESSION autrement : Exister - Robert Neuburger
PLLwJqfEOnU	6	1322	24000	730		163	Séparation Parentale : Les 7 besoins FONDAMENTAUX des Enfants
OgWuBGFYeyY	6	565	24000	1460		163	PARENTIFICATION : Quand s'inquiéter et que faire ?
mxxhRxJIDhM	6	994	23000	1825		163	Comment devenir Thérapeute et comprendre les différents Métiers
R5Wrfu3q2Mw	6	894	23000	1460		163	Les 3 types de Rituels en Thérapie de Couple
NrMKjC3v0ns	6	701	23000	1095		163	Oser CHANGER de Métier : Devenir Thérapeute !
MSVwzWVpQOM	6	780	23000	365		163	Emprise Psychologique : comment l’identifier et s’en libérer ?
d_skiFBaPe0	6	791	21000	1460		163	La CARTE FAMILIALE : Maitrisez l'outil de base en Thérapie SYSTÉMIQUE
dok8jWtTGfs	6	491	20000	1825		163	Conseils de lecture : Psychologie (DÉBUTANTS)
94_vq5XXIMU	6	706	20000	1460		163	Pourquoi vous répétez ce que vous reprochez à vos parents : les loyautés invisibles
7ICM0GJh9xY	6	968	20000	1095		163	STOP aux Comportements Agressifs des Ados : une Technique Surprenante…
da9qYp8SDMI	6	515	19000	1460		163	La Cybernétique en Psychologie expliquée SIMPLEMENT
E9u7tIuKI_w	6	5294	19000	730		163	L’Art de la Psychothérapie : Devenir le Metteur en Scène de sa Vie - Maximilien Bachelart
mOyvJjKQ0kA	6	598	18000	60		163	Parentification : pourquoi vous avez besoin d’être utile
Rhijq_zEpW0	6	1572	17000	1825		163	Les 9 Prémisses du Changement en Thérapie Systémique
xOHjtkFsLG0	6	892	16000	730		163	La Thérapie de Couple expliquée SIMPLEMENT
rLFp59Clgcc	6	784	16000	1460		163	Tout ce que vous devez savoir sur l'EMPATHIE
Sf2Z2M3IoYM	6	1026	16000	300		163	Le cycle de vie du Couple expliqué Simplement (Les Étapes clés)
yOVc1ry7Nis	6	446	15000	1825		163	Réussir ses études de PSYCHOLOGIE : Livres et conseils pour la LICENCE
u3vvhqWhk3w	6	503	15000	90		163	3 gestes simples pour reprendre le pouvoir face à un pervers narcissique
iM4I5lvyok8	6	1979	15000	730		163	Dixit au service de la thérapie : L'approche innovante de Bernard Filleul avec Dixyst
ltKInGKf9-8	6	485	14000	1095		163	La Résonance en Thérapie Systémique : Les Émotions du Thérapeute comme ALLIÉES
L3MRqZWQK4g	6	220	14000	1460		163	Le Constructivisme en Psychologie expliqué SIMPLEMENT
5QnjBI0xCtc	6	887	14000	1460		163	Le Mythe Fondateur dans le Couple expliqué SIMPLEMENT
xjqU32YwTX0	6	663	13000	365		163	Le Trouble de la Personnalité Histrionique Expliqué SIMPLEMENT
uk5MNqscyGY	6	890	13000	730		163	Le Pouvoir du Jeu des Croyances Croisées en Thérapie Systémique
Pqxt1Zy5Kkw	6	785	13000	1460		163	Ce qui fait durer une relation quand le désir s'use dans le couple
xovnZJ7-7HY	6	395	12000	1460		163	L'EXTERNALISATION du Problème en Thérapie Narrative
sq5H6IJlR4c	6	2385	12000	1095		163	L'Approche Narrative en Psychothérapie - Charlie Crettenand
dLbM4Igofgs	6	2540	12000	730		163	À la rencontre d'Yveline Rey : pionnière de la thérapie familiale systémique
Wzi89lliQ9c	6	329	12000	365		163	Les 6 Visages Cachés de l’INTIMITÉ dans le Couple
90iyUM5xkRs	6	498	12000	330		163	Pourquoi les thérapeutes ne sont (souvent) pas normaux ?
8VdpOoTXJ80	6	711	12000	1460		163	Les 3 types d'intuition du Thérapeute
vLpTeWINvsw	6	426	11000	180		163	Pourquoi la pensée d'Edgar Morin est indispensable en thérapie
mej67Sj0aoc	6	594	11000	1460		163	Qu’est-ce que la MARIATION dans le Couple ?
ZkyUzO8D2ZE	6	1890	11000	365		163	Pourquoi la Relation avec nos Frères et Sœurs Façonne notre Vie ? Stéphanie Haxhe
VWmQP6JkD6g	6	684	11000	60		163	Est-ce normal de se sentir bousculé en thérapie ?
smwp1JhZefI	6	4003	10000	730		163	Les Fonctions de l'Enfant Thérapeute : Une Vision Systémique - Bernard Filleul
l-ZlJAIylrQ	6	880	10000	1825		163	La Méthode STRATÉGIQUE Résolutive : Processus d'intervention Thérapeutique
_k0n5ZSiv5s	6	533	10000	730		163	L'Aliénation Parentale : Mythe ou Réalité ?
_MMR81Glm4M	6	3286	10000	730		163	L'Humour Indispensable en Thérapie - Jean Van Hemelrijck
hrG7n-jeu9w	6	399	9400	1095		163	La Thérapie du Lien et des Mondes Relationnels (TLMR) expliquée SIMPLEMENT
oSwHbonhcAA	6	1101	9200	730		163	Les Objets Flottants en Thérapie Systémique Expliqués par leur Créatrice : Yveline Rey
FoO2bhma-kM	6	533	9100	365		163	La Thérapie Qui Déstabilise : l’Approche Symbolique Expérientielle de Carl Whitaker
X3PSraxxhZk	6	499	9000	1460		163	L’IMMUABILITÉ dans le couple, quand rien ne bouge !
_ujLe0Nst7s	6	659	8900	210		163	La Schizophrénie expliquée SIMPLEMENT
uOkb5Vjgxsg	6	808	8400	730		163	Gestion des Conflits de Couple en Séance : Techniques d'intervention
vP54wKzhAQU	6	1572	8100	730		163	Une Vision de la Thérapie Familiale Systémique - Isabelle Duret
qzi2ieiS4sE	6	391	8100	1460		163	Comment démasquer les Communications Toxiques ?
zt2P84cgpAM	6	583	8000	1460		163	L’INCIVILITÉ dans le couple, ce poison pernicieux
QqttPbv01Qc	6	1471	8000	730		163	Survivre à sa Belle-Famille : Une Thérapeute Familiale révèle ses Secrets - Ivy Daure
olkH1IYza2I	6	447	7900	1460		163	L’INFIDÉLITÉ dans le couple, comment en parler et réparer ?
IwgwXxx-KjU	6	627	7800	365		163	Anatomie d'un Crash Relationnel : L’Analyse Psychologique du Drama Vilebrequin
OcjV07FfTac	6	374	7700	365		163	Le Panier à Problèmes : un Outil pour les Premiers Entretiens en Thérapie Familiale
8FLR_wDwo8M	6	970	7500	730		163	États de Conscience Modifiée dans le Couple
Lw0_x3q4Z38	6	502	7300	1095		163	5 Erreurs que j'aurais pu éviter comme Psychologue
HHIjgBJRKCk	6	421	7200	330		163	L’expérience qui a fait Trembler la Psychiatrie 😱
niTNnHpPeAM	6	361	280000	1825		164	La schizophrénie
gYnFt7k2rcM	6	385	201000	1825		164	Le trouble bipolaire
cgu5Cp2QH8U	6	384	165000	1825		164	Comment caractériser un délire ?
yUwlsT1Wvfw	6	286	136000	1825		164	Les troubles psychotiques
jh-BmZ9qfqw	6	296	105000	1825		164	Le trouble de stress post traumatique
FsxjL28FPbs	6	434	97000	1825		164	Les antipsychotiques
7X-ojCB94Qc	6	329	95000	1825		164	Les antidépresseurs
G6pW_7Dy4LY	6	260	94000	1825		164	La personnalité borderline
hmA7lqMMUfU	6	211	88000	1460		164	Sociopathe vs psychopathe
7P40iGlAdbw	6	424	88000	1095		164	Les Thérapies Cognitives et Comportementales
6tirX2x7trI	6	278	50000	1825		164	Les thymorégulateurs
GpZzyL7Xxso	6	240	49000	1825		164	Les hallucinations
wPHWEhR21qA	6	276	46000	1825		164	Les anxiolytiques
3Iuz8rVbHYY	6	274	31000	1825		164	Les hypnotiques
0W8OzKwvORE	6	385	29000	1825		164	Les soins sans consentement
0jA1BFZUftg	6	193	19000	1460		164	L'hystérie existe-t-elle ?
sbQpg08EMpo	6	250	16000	1460		164	L'anorexie mentale
_fCYcpP7y2c	6	244	14000	1460		164	L'agitation
LYfM4ToLEwI	6	289	12000	1460		164	Le somnambulisme
ypKP_8Rji_g	6	228	11000	1460		164	La boulimie
sqwZlCwdaVI	6	176	11000	1460		164	Le café du soir empêche-t-il de dormir ?
WU6R4m-PSZ8	6	331	11000	1825		164	L'alcool
6C9yVVcnvbQ	6	273	11000	1825		164	L'insomnie
6Zf8QUZdf5I	6	277	10000	1825		164	L’héroïne
kn-1J7MkCF4	6	1034	95000	1095		165	Les défis du diagnostic du trouble borderline
Av50d1pLR4s	6	556	60000	730		165	Comment fonctionnent les antidépresseurs ?
eThH9YUaiCE	6	812	58000	730		165	Top des problèmes psys les plus durs à traiter
8lDR0v8hDUw	6	1242	54000	365		165	Que signifie vraiment le TSPT-C ? 1/3
40k1z4wneV0	6	4149	46000	180		165	Autisme : une spécialiste nous explique le TSA
5mSSSRwhKho	6	980	45000	180		165	TDAH & TSA : vos émotions sont différentes !
r1pdE-PGSZo	6	695	43000	1460		165	[ Les troubles de l'attachement ] Explorer mes difficultés avec les autres (Psychologie)
UXByg2emuos	6	3889	30000	90		165	Psys : impossible de travailler ensemble ? (avec le Dr Sikorav)
Q7gR8eMnk4E	6	3325	30000	30		165	TDAH : Faut-il prendre des médicaments ? (avec Antoine Peytavin)
7BRkycZ8SfM	6	2736	27000	30		165	Que ressent votre psy face à vous ?
H56l8KIMXAI	6	1612	24000	730		165	La révolution chez les psy ? Comprendre enfin la théorie polyvagale
ByfJuZEwiTs	6	751	19000	240		165	Comprendre ne suffit pas - la révolution du psychotrauma
qnyYzDVd3tg	6	1458	17000	1825		165	Désaccords sur la série En thérapie !
gyp1lp3HSyE	6	812	17000	730		165	10 astuces pour prendre soin de sa santé mentale (hors thérapie)
7Qup7e-TJG0	6	496	17000	2190		165	Ma psy ne m'aime pas
K5wt5Fh7dGc	6	1520	16000	1825		165	Psy : Boite à outils pour réguler ses émotions
D-BM5CANiwA	6	1098	16000	1825		165	Les secrets des thérapies qui marchent
dTqKkwnbBew	6	3141	15000	730		165	Se reconvertir en psy, est-ce vraiment une bonne idée ?
CPV3U0eREek	6	1207	15000	60		165	Est-ce que ça vaut le coup de se faire diagnostiquer ?
3XCUXLYY2CA	6	941	15000	365		165	Faux Souvenirs ou Trauma Réel ? Le débat de l’Amnésie dissociative
tcvxKtOil0A	6	989	14000	2190		165	Votre personnalité est-elle génétique ?
DTMKLUXLxyA	6	811	14000	1460		165	Ma reconversion : d'inspectrice du trésor public à Psychologue !
sflQaGzCXLo	6	2715	13000	330		165	Psy et patients : évitez ces erreurs en thérapie !
ewFizTF_VVg	6	2260	13000	180		165	Trauma complexe : quelles thérapies sont vraiment efficaces ? 3/3
dMtfH6l3CaA	6	683	13000	730		165	Traiter les troubles de la personnalité narcissique
oeNUajk5_0Q	6	3002	12000	1460		165	Que vaut le livre Je réinvente ma vie ? Psychobook n*1
cETonUEX6r4	6	2577	12000	60		165	Les psychopraticiens ont-ils leur place ?
NuXIkX6GAcM	6	1062	12000	1460		165	Comprendre sa culpabilité
Mq5p1ub1Klk	6	719	12000	210		165	EMDR & trauma complexe : LA solution ultime ? 2/3
DQrNE7rihbo	6	494	12000	2190		165	Exprimer sa colère sans agressivité !
spkC0FbOqBs	6	3471	11000	1095		165	3 psys différents étudient un même cas : quelles sont leurs différences ?
qqrV01rv2Ek	6	457	11000	2190		165	Avez vous des traumas que vous ne soupçonnez pas ?
nkuvWcvn_cY	6	802	11000	270		165	Votre hypersensibilité cache peut-être un autre problème !
mbD499Z-XH0	6	2115	11000	1460		165	Développer son estime de soi
OnVky0TRQVA	6	3156	11000	365		165	Traiter les traumas avec le corps ? 👉 La thérapie Sensori Motrice
Y1joHuciuCs	6	947	10000	365		165	Explosion de TDAH : Mode ou réalité ? Ce que la science nous révèle vraiment
W9Sf62H12oQ	6	3193	10000	1095		165	Faut il être psychologue pour être un bon psy ? - Tables rondes de la psychothérapie
VNhx2N87JI4	6	395	10000	730		165	Michel Odoul, Lise Bourbeau, Jacques Martel... pourquoi je ne travaille pas avec leurs théories
3pD6i7_OHjA	6	1303	9900	1460		165	Les livres psys que vous allez adorer !
IfKyK-XfGYE	6	2442	9800	1095		165	Qu'est-ce que la thérapie systémique peut vous apporter ?
J46lycsVPBg	6	3320	9600	365		165	Dévoilement en thérapie : les psys peuvent-ils parler d'eux-mêmes à leurs patients ?
sbVS97TJ-T8	6	2724	9400	365		165	Faut-il Connaître l'Origine de nos Problèmes en Thérapie ?
DaCZjlUmXP4	6	1456	9400	365		165	7 Livres psy : certains vont vous changer la vie !
K7JtwS8Te-4	6	2399	8900	270		165	Pourquoi votre thérapie bloque pendant des années
Vxb24fnBOIc	6	631	8100	365		165	Jamais "assez bien" ? La solution durable !
FrAy0qXuimE	6	1198	7700	1825		165	Comment gérer l'agressivité ? (celle des autres et la sienne)
r1jJaAbCvLg	6	766	7500	1095		165	La relation entre nos traumas et notre corps - Psychobook
1qtyRzRDSVA	6	985	7500	1825		165	Le poids de notre famille dans notre personnalité
_nUV2dQufls	6	3132	7400	730		165	Les subtilités des thérapies de couple
51Xlj1GNVVY	6	2191	7300	210		165	Débloquer les résistances en thérapie
i6gqjS6895Q	6	2704	6900	365		165	Que faire de la colère des patients en psychothérapie ? 3 psys nous expliquent !
3HNmsx9IGKM	6	3237	6900	730		165	3 psychologues, 3 visions : comment traiter cette patiente.
SbWqeSXegXY	6	2330	6800	7		165	Aller plus mal après une séance de thérapie, est-ce normal ?
QF-F8AK4rYI	6	3378	6600	1095		165	Comment prendre en charge les patients neuroatypiques en thérapie ?
9RkYQ7DWUZo	6	3305	6400	1095		165	Thérapie vs coaching : quelles différences ?
IAsgdyn_jaM	6	3603	6300	365		165	Thérapies d'enfants : ce que les pros et parents doivent savoir !
mSvBNlU8phw	6	2449	5900	240		165	Est-ce que les psys ont le droit de faire ça ?
IaGCRUJCzbU	6	536	5100	1825		165	Une thérapie, c'est trop long
gsHXXFg8s5g	6	1242	5000	1095		165	Que vaut le livre... Guérir à deux voix d'Irvin Yalom - Psychobook
_n7TdQOnPcQ	6	2900	5000	365		165	Psychothérapie : les dilemmes éthiques qu’on oublie trop souvent
3jeshdwtwZA	6	3096	5000	300		165	Une thérapie scientifique dont on ne parle pas !
mEuokfY0EH0	6	188	416000	3650		166	Système de récompense et addiction
PFL32Wa3J_w	6	214	231000	3285		166	Effets de la nicotine sur le cerveau
LAZ4oEmc3lo	6	186	188000	1825		166	Quels sont les effets de la cocaïne sur le cerveau ?
0CCAPBENYdY	6	261	111000	2555		166	Opiacés et addictions
G_Z3M8Y5UOc	6	186	66000	1460		166	Quels sont les effets de l'alcool sur le cerveau ?
a1ziDkNdG90	6	279	64000	3285		166	Le cannabis et la mémoire
Cs5dxc7nSEg	6	189	58000	1825		166	Quels sont les effets de l'amphétamine sur le cerveau ?
gpDU17_n6_4	6	202	30000	1825		166	Quels sont les effets des opiacés sur le cerveau ?
lxjjn4cHFhw	6	218	28000	1095		166	Quels sont les effets du THC sur le cerveau ?
dDrEA_jeK54	6	191	26000	1460		166	Quels sont les effets de la nicotine sur le cerveau ?
oItqCq2kBiU	6	195	21000	3285		166	Le Binge Drinking et la mémoire
nnTBSsY5klE	6	341	18000	1095		166	Les effets de l'alcool sur le foie
sS08jMhIBqk	6	181	17000	2920		166	Addiction et neuroplasticité - Level 1
1z0wfwxQsTQ	6	518	9300	730		166	Comprendre les addictions avec la neurobiologie
bjLzj8f-SR0	6	619	7100	1460		166	Une substance psychédélique pour réduire la consommation d'alcool ?
yh93CwMwGac	6	201	6700	1460		166	Les mécanismes du binge drinking
ieUisN_POLs	6	559	6000	1460		166	Microbiote et addiction à l'alcool
KaaAutjaNTg	6	215	5400	2920		166	Le pouvoir diurétique de l'alcool
MMig7itpTnY	6	555	4900	1460		166	Peut-on parler d'addiction à la nourriture ?
KyYfnGjsB6A	6	674	4400	1825		166	L'amour, une addiction comme les autres ?
9ibfhKcRRVY	6	370	4200	1460		166	Etes-vous addict aux écrans ?
icfR8jmkOeo	6	249	3000	1825		166	RESTART - les effets du cannabis sur la mémoire
9P3X9ARpKx0	6	471	2100	1095		166	Les problèmes d'addiction au féminin
Zs9gtoR7o0U	6	594	1400	730		166	Soigner les addictions par la neuromodulation
vVjBatA--Hg	6	638	1200	2190		166	Interview spéciale Fêtes et substances psychoactives
BevqYpbUXkk	6	437	1200	2555		166	Apprentis Chercheurs MAAD Saison 7
WAGWeiCVgJs	6	532	1100	1095		166	Des substances psychédéliques contre l'addiction
Vl1UZFsXCZ4	6	2210	1100	300		166	Addic'Talk Ep 4 : Le Chemsex
D7rhmA2ucDA	6	505	1100	730		166	Dopage : quelles limites et quels risques pour la santé des athlètes ?
DwjSrzNEOPg	6	474	736	365		166	Superposition des addictions et des pathologies psychiatriques
CxTj0buOs5A	6	175	309000	365		167	Comprendre en 2 minutes : l’impact du sport sur le cerveau
TG6riOWCsA0	6	180	130000	730		167	Comprendre en 2 minutes : le trouble du spectre de l'autisme
7xODXiMe8mM	6	3255	79000	3650		167	La méditation en pleine conscience - Conférences Science, Art et Culture
EC2IAwxCe-Q	6	479	67000	4015		167	Un nouvel espoir dans la Maladie de Parkinson
0-8nYCJW9v0	6	375	60000	4380		167	Les tumeurs cérébrales
o4pyvoSwrDg	6	2797	53000	4380		167	Le cerveau en pièces détachées - une conférence de Laurent Cohen
UPcD6PtuohM	6	216	49000	2190		167	DYSTONIE ET MOUVEMENTS ANORMAUX RARES : UNE ÉQUIPE PIONNIÈRE
KPFdJO1ZWNo	6	556	40000	4015		167	Les TOC : Troubles Obsessionnels Compulsifs
nBXbkXN6hmM	6	6058	30000	1825		167	Conférence sur la Maladie d'Alzheimer - Septembre 2021
84b0ffj5jGk	6	363	25000	1460		167	Nouvelle thérapie pour traiter les tremblements dus à la maladie de Parkinson - Pr Carine Karachi
p4h_7eAwcTM	6	259	24000	4380		167	L'espoir de bloquer la progression de la maladie de Parkinson - Étienne Hirsch
SS1uxTAtYmw	6	192	21000	730		167	MALADIE DE PARKINSON : diagnostiquer plus tôt et suivre la progression des lésions
4vBdRtDNbi8	6	8644	21000	2555		167	Conférence de l'ICM sur le fonctionnement du cerveau
JuvsQ3Gj8cg	6	4511	20000	2190		167	Conférence en ligne sur les troubles psychiatriques - Institut du Cerveau
Lf2OxtRd-tk	6	171	19000	730		167	Comprendre en 2 minutes : l'IRM
J2R8CqgFHS4	6	216	19000	730		167	MALDIE DE CHARCOT (ou SLA) : ralentir la progression de la maladie
FtLW3Gl5gb4	6	2744	19000	1095		167	Cynthia FLEURY - Le cerveau rumine - Mai 2023
hP6jIUpMCOA	6	317	18000	3650		167	Pr Susumu Tonegawa : la mémoire cellulaire
mdoQh8rmYP4	6	3689	17000	3650		167	La psychologie de l'enfant devenue une science - Conférences Science, Art et Culture
T9CngmhZNUQ	6	185	17000	2555		167	Causes de la SLA et mécanismes de la dégénérescence motoneuronale
w_G7hDDnMRw	6	196	16000	4380		167	Rééducation des patients post-AVC par les jeux thérapeutiques – "Voracy Fish"
eGg6XNjxNfk	6	4563	15000	4015		167	Conférence "Sciences, Arts et Culture" par Jean d'Ormesson
aykUAAmm-jI	6	7191	14000	3285		167	Les lésions de la moelle épinière
6M11pZFMK8E	6	2548	13000	4380		167	Conférence du Pr. Bruno Dubois sur la maladie d'Alzheimer à l'ICM
00yJ9UKsBeI	6	176	13000	365		167	Comprendre en 2 minutes : les dégénérescences fronto-temporales (DFT)
sEd-neVnMN0	6	5983	12000	1460		167	Conférence sur la Maladie de Parkinson - Décembre 2021
S20N7RAsouE	6	210	11000	3285		167	Let's Talk : Quels médicaments ou drogues agissent sur la motivation ?
3uc5VpC8Fu4	6	5058	11000	1825		167	CONFÉRENCE EN LIGNE – SCLÉROSE EN PLAQUES
_j4J5JwPayQ	6	180	10000	1460		167	Découvreurs d’Espoir 2022 : Ralentir la maladie de Parkinson
dKDohhQ40GI	6	293	9000	4015		167	Journée internationale de sensibilisation à l’ataxie
X24NUlcaRVE	6	8002	9000	2555		167	Conférence dédiée à la maladie d’Alzheimer
5Lplxd1fDsw	6	381	8800	4380		167	AVC - Les thérapeutiques par Stimulation Magnétique Trans-Crânienne
MDysRQKJmFQ	6	415	8700	3650		167	La maladie de Parkinson : interview de Stéphane Hunot, chercheur à l'ICM
y4QsoPK-qlw	6	4915	7500	2190		167	Conférence Alzheimer 2020
XEFJKPgKHF0	6	182	7100	730		167	La maladie de Parkinson, c’est quoi ?
CtsvoluM1zg	6	192	7000	2190		167	Maladie de Huntington – Rencontre avec Alexandra Durr et Nathalie Cartier
Cd0jg3Ap6Js	6	207	6700	2555		167	Le contrôle du mouvement dans la maladie de Parkinson
KZXWxC3ogOw	6	2540	6300	3285		167	Semaine du Cerveau 2017 : La neuroimagerie pour comprendre le fonctionnement cérébral
K88RQvPTF7o	6	5322	6100	1460		167	Pascal BRUCKNER – Comment bien vieillir - Septembre 2022
XXnyDrSUHW4	6	4946	6000	1095		167	Gilles BŒUF - L’Humain dans le vivant - Mars 2023
vNfdzh2gqBw	6	3633	5700	3650		167	La neuro-empathie - Conférences Science, Art et Culture
_n5qL7tX8WM	6	171	5700	210		167	Comprendre en 2 minutes : le trouble déficit de l'attention avec ou sans hyperactivité (TDAH)
hBtp_wjGj6A	6	281	5500	4380		167	Le CIC (Centre d'Investigation Clinique) de l'ICM - Pr. Jean-Christophe Corvol
7aMHcv_DQnI	6	175	5200	330		167	Comprendre en 2 minutes : ataxie de Friedreich
vSD0nQ8pBDk	6	3065	5100	2920		167	Conférence : la maladie de Parkinson - Partie 1
IbsYIJFIEFg	6	3879	5000	4015		167	L'épilepsie : votre rendez-vous à l'ICM
0hlMdkOwq1Y	6	7114	5000	2920		167	Conférence sur la maladie d'Alzheimer
Zpgoj73GjuA	6	1789	4900	2920		167	Conférence Science, Art & Culture - Luc Ferry, La troisième révolution industrielle - Partie 1
P1Kh8j_PnUo	6	241	4900	730		167	Asphyxie périnatale : Un nouvel outil d’aide à la décision pour la prise en charge des nouveau-nés
nTBerpQbLlc	6	172	4800	2920		167	Innovation thérapeutique dans la prise en charge d'Alzheimer
_s6jIE39Aw8	6	172	4800	1825		167	NEURONES ET ÉLECTRICITÉ : UNE APPROCHE TECHNOLOGIQUE POUR MIEUX COMPRENDRE LES MALADIES DU CERVEAU
ZfQ4dKU9NQA	6	2360	4800	1095		167	Semaine du cerveau 2023 : "Dans le cerveau des procrastinateurs" par le Dr. Raphaël Le Bouc
VHoPgElt35w	6	2996	4800	3650		167	Les maladies neurodégénératives rares : votre rendez-vous à l'ICM
hA9FRIQJTHU	6	3109	4400	3650		167	Pourquoi l'informatique change le monde - Conférences Science, Art et Culture
PX38CiKlLzM	6	5531	4400	3285		167	La communication, la science et le cerveau - Conférence Science, Art et Culture
kai8Icgjb_g	6	450	129000	365		168	Parlons trauma // Épisode 1 : l'événement - mieux comprendre le psychotraumatisme
U-fBLSuC6oE	6	387	117000	365		168	Parlons trauma // Épisode 2 : reviviscences et évitement - mieux comprendre le psychotraumatisme
EQQGaDPYSlg	6	329	102000	365		168	Parlons trauma // Épisode 3 : les émotions - mieux comprendre le psychotraumatisme
XHhUjL8yj4w	6	665	89000	270		168	Quel est le lien entre violences conjugales et psychotraumatisme ? | Dr Maïté Caumont
xtnISSJjPJg	6	255	75000	365		168	Psychotrauma : parcours de soins | Épisode 8 : les soins de support
-_MNpew5GzU	6	357	73000	365		168	Parlons trauma // Épisode 4 : les pensées - mieux comprendre le psychotraumatisme
LMw5cGpiFY4	6	1002	72000	365		168	Quand laisser son statut de victime derrière soi ? | Arthur Dénouveaux, président de Life for Paris
I2o2tdNtSsU	6	328	65000	365		168	Psychotrauma : parcours de soins | Épisode 10 : la temporalité des soins
ldNcmS5Y8kE	6	334	64000	365		168	Psychotrauma : parcours de soins | Épisode 9 : les collectifs
8aIKkoAP1fU	6	317	57000	365		168	Psychotrauma : parcours de soins | Épisode 1 : la porte d'entrée vers les soins
tXVA2gdD8r4	6	231	55000	365		168	Le trauma, c'est quoi ? // Épisode 4 : les pensées - le psychotraumatisme expliqué aux enfants
sED3noX48-0	6	379	50000	365		168	Psychotrauma : parcours de soins | Épisode 7 : la WET, ou thérapie d'exposition par l'écriture
9GumP2C60-4	6	420	44000	365		168	Psychotrauma : parcours de soins | Épisode 6 : la thérapie d'exposition prolongée
uUzfoAsY4Ec	6	362	38000	365		168	Psychotrauma : parcours de soins | Épisode 2 : errance et accès aux soins
K9GhbGqOHTY	6	731	32000	365		168	Tour de France des centres régionaux du psychotrauma // Épisode 1 : le jardin des égards, à Bordeaux
oaabBtsgYgY	6	227	29000	365		168	Le trauma, c'est quoi ? // Épisode 1 : l'événement - le psychotraumatisme expliqué aux enfants
ws9np7vntX0	6	558	21000	365		168	La petite histoire du psychotrauma - épisode 4 : le trauma et la guerre
rO0pYIhQnh8	6	386	21000	365		168	Psychotrauma : parcours de soins | Épisode 5 : les TCC
mDprpCW-F5o	6	211	21000	2190		168	Dis, c'est quoi mourir ? Quelques minutes pour aborder la mort avec les enfants.
0sAxXlrpeRQ	6	577	21000	365		168	La petite histoire du psychotrauma - épisode 3 : le psychotrauma complexe
kpMGxnwqbdI	6	529	20000	365		168	La petite histoire du psychotrauma - épisode 1 : le trauma au cinéma
LFI6Wz1cZFI	6	214	18000	365		168	Le trauma, c'est quoi ? // Épisode 2 : les émotions - le psychotraumatisme expliqué aux enfants
F4H1SH_ATIY	6	228	18000	90		168	Namuna jeje ritsosaidiao mwana-hirimu afanyao ndzozi za peu au trongo ndziro aziyeshi zimuregeao ?
CTTvN8ZznWI	6	417	17000	365		168	Psychotrauma : parcours de soins | Épisode 4 : l'EMDR
2fl37DuKD1I	6	368	17000	2190		168	Le Kintsugi comme métaphore de la résilience
4Pq2IZRLaos	6	481	16000	2190		168	La sidération ou le syndrome de l'opossum
d69DwBOxE9E	6	188	15000	365		168	Le trauma, c'est quoi ? // Épisode 3 : les reviviscences - le psychotraumatisme expliqué aux enfants
XnF6a1wuAAI	6	319	14000	365		168	Psychotrauma : parcours de soins | Épisode 3 : choisir une thérapie
uqbGbUkTEcY	6	478	12000	730		168	5 choses à savoir sur le traumatisme vicariant
b0VByXQ0bbA	6	523	4800	730		168	Trauma et mineurs non-accompagnés (MNA)
e-R-u50crkY	6	198	3600	2190		168	Présentation du Centre Régional du Psychotraumatisme Auvergne Rhône Alpes.
Q7Wbjt0bzgM	6	946	2700	1825		168	Hélène - Commerçante
ywEaDYLuHPY	6	620	2400	730		168	Les exilés face au stress post-traumatique
iIissCzMf2I	6	658	2300	730		168	C'est quoi une CUMP ? Les explications d'un psychiatre de l'urgence
6O-imWSG6MY	6	761	2100	1825		168	Cap'tain Boogy - Musicien et éducateur spécialisé
QkpUkbFlHy8	6	257	389000	3650		169	Qu'est ce que la schizophrénie?
r9ZscUBAjjg	6	304	92000	3650		169	La dépression, une maladie mentale
6EF41m-ao8o	6	1311	92000	3650		169	Le rendez vous santé : La schizophrénie, les raisons de l'espoir !
ACvpaRsSpwQ	6	3063	43000	3285		169	Prévenir les rechutes dans les troubles bipolaires
ipNjhKIgtQg	6	342	42000	3650		169	Schizophrénie, une maladie invalidante?
6_TxlYELxBM	6	258	38000	3650		169	Schizophrénie, quelle prise en charge?
2u3aLUnmKJY	6	494	38000	2920		169	Temoignage de Julia sur sa soeur atteinte de troubles bipolaires - EPsyKoi
W9OxknDjvHA	6	227	28000	3650		169	Quelle vie pour les patients souffrant de schizophrénie?
EvVRBzBVj2c	6	224	26000	3650		169	Le rôle de l'inflammation dans les troubles bipolaires
vUdO1AAxG6o	6	1490	17000	3650		169	Vulnérabilité génétique dans l'autisme - Thomas Bourgeron
yHjcpTmU3mI	6	302	15000	2920		169	Schizophrénie: accompagner son enfant
sPGe2X7J6fE	6	3540	15000	2920		169	Vivre avec les troubles bipolaires
0lKnAC3F_Gw	6	1164	15000	3650		169	Microbiote et autisme
e38Uewfpass	6	2063	14000	3285		169	La pause philo : douleur et souffrance psychiques, comment les soulager, les dépasser?
4ezxLaO9GMg	6	693	14000	2920		169	Témoignage - Laurinda parle de sa dépression - EPsyKoi
yqEZMgQgzqA	6	3628	13000	1825		169	Thérapie d'acceptation et d'engagement dans les troubles borderline de la personnalité
M07wiuLmNgw	6	806	13000	3650		169	Dépistage précoce de l'autisme: recherche chez les enfants à risque par le Pr Richard Delorme
VFayT9KZRu4	6	3542	10000	2920		169	Emploi et troubles bipolaires
OYKqIR51-VY	6	495	10000	5110		169	Autisme: les gènes de l'espoir
On4ks7MvPNA	6	1637	9300	2190		169	Sans Rendez vous : La schizophrénie par Charles Laidi
dG9mCod7baw	6	199	9100	2555		169	Centres Experts FondaMental: le parcours du soin à la recherche
gC_81vuYshY	6	3792	8200	1825		169	La Thérapie Cognitivo-Comportementale dans le traitement des troubles obsessionnels-Compulsifs
7KTd7--9agI	6	3570	8000	2920		169	Soigner les troubles bipolaires
wtBnmN5NY38	6	1545	7700	1825		169	Sans Rendez vous : Les troubles bipolaires par Charles Laidi
WP-lCQpUGCI	6	185	7200	2920		169	L'inflammation dans la dépression
Hw9F4LvHvAc	6	545	7200	2920		169	Témoignage d'Antoine sur sa perte de contact avec la réalité - EPsyKoi
Nd5h5WG7Ejs	6	570	6500	2190		169	Chroniques en psychiatrie : Lucille
27F4shLZ62E	6	187	5800	2920		169	Le rôle de l'immunité dans la schizophrénie
xv7nC9wsmJ4	6	602	5600	3650		169	Imagerie cérébrale et exploration de la connectivité dans l'autisme
RrR6o9dTy-o	6	274	4900	5110		169	Discours David de Rothschild
6XS0yA6NlfA	6	593	4500	3650		169	Piste infectieuse et antibiotiques dans l'autisme
ow5QNzeTYi0	6	1322	4400	3285		169	Les troubles bipolaires expliqués par le PsyLab
_wW6PxBoBsY	6	635	3900	3650		169	Auto-anticorps Anti-NMDA et autisme
gLJyrHJqdJs	6	3711	3400	1460		169	Cannabis et substances psychoactives: leur rôle dans le déclenchement des troubles psychotiques
9l74wZtZdIQ	6	177	3100	2920		169	Psychiatrie: nos solutions pour sortir de l'état d'urgence
Ma804a9vFGo	6	3824	3000	1825		169	Stratégie de prise en charge des hallucinations
BH7hgzdqD4g	6	2579	2900	4745		169	Conférence Josselin Houenou, Fondation FondaMental
ssLFNlTn2-M	6	1338	2800	2190		169	Crise sanitaire : la santé mentale des Français impactée
Q-UdXUIeSbw	6	2329	2700	3285		169	Prévenir les ruptures familliales
NCGih6G6nbI	6	1046	2700	2190		169	Sans Rendez vous : Comment identifier et soigner la dépression ? par le Pr Pierre-Alexis Geoffroy
fG9inIkMaiY	6	626	2500	2190		169	Chroniques en psychiatrie : Bernard
TzXp63koFj0	6	3878	2400	1825		169	Remédiation cognitive dans la schizophrénie
sBg0WTS15f8	6	202	2300	2555		169	Schizophrénie, cytokines et médecine de précision
XIWTZaevnyM	6	203	2300	2920		169	Troubles du spectre de l'autisme: le projet de recherche InFoR-Autism
EOatssZzIXs	6	2624	2300	4745		169	Conférence Jérôme Honnorat - mai 2013
Cgh4Pwvkvr0	6	576	2100	2190		169	Chroniques en psychiatrie : Mathilda
4i0X7j6UNhU	6	3744	2100	2920		169	Les espoirs de la recherche sur les troubles bipolaires
TbLu_if_els	6	3224	2000	4745		169	Conférence Ryad Tamouza, Fondation FondaMental, septembre 2013
JwzJjhtL2Qw	6	3421	1800	1825		169	Thérapie en réalité virtuelle des troubles anxieux
0XLaHODer5M	6	971	66000	1460		170	Victime, Persécuteur, Sauveur : le triangle de KARPMAN - ANALYSE TRANSACTIONNELLE
nkz1uRfQaEM	6	663	23000	1460		170	Comment s'affirmer sans être agressif ! ( L'assertivité )
iO_l_N_qFKs	6	873	21000	1460		170	Transfert et contre-transfert
sTjrYSUXA1w	6	894	17000	1460		170	Les mécanismes de défense
GffuqLC9MtQ	6	1120	15000	1460		170	Qu'est-ce que l'Empathie ?
qq5yMiXRcyI	6	648	13000	1095		170	Les signes de la DÉPENDANCE AFFECTIVE en amour, en famille et en amitié
v_WJB97jdCA	6	757	10000	1095		170	Comprendre le STRESS grâce à la psychologie
7bS9-OWAvk0	6	500	8600	1460		170	5 phrases qui contrôlent votre vie (les drivers - Analyse Transactionnelle)
VO5T6L2N_ms	6	749	8500	1460		170	La théorie de l'attachement de John Bowlby - Comprendre les relations toxiques
GB_xhl5iiQ4	6	840	8500	1460		170	L'intelligence émotionnelle - Gérer ses émotions
M1OkIltTHnU	6	870	8200	1460		170	Prendre sa vie en main : comprendre ses Valeurs - Besoins - Envies
uOJ4iFEVQCg	6	959	7200	1460		170	Syndrome de l'imposteur - 5 astuces pour en finir !
CxtbXBqzjXQ	6	678	6300	1460		170	Pourquoi je n’arrive pas à lâcher prise ? ( Drivers : sois parfait - Analyse Transactionnelle )
w0ZA7qfkAao	6	805	6200	1460		170	Comment choisir son psy - L'alliance thérapeutique
Jz1rnX22Cio	6	686	5000	1460		170	Je fais passer les autres avant moi - FAIS PLAISIR
mHGb5uJD9N0	6	602	4500	1460		170	Pourquoi je ne fais pas confiance aux autres (Driver : sois fort - analyse transactionnelle)
4OPZ8F__R4E	6	911	3500	1460		170	Booster sa confiance et son estime de soi !
rAcXpJKqpPc	6	537	3300	1460		170	Trop de pression dans mon couple (Fais des efforts - analyse transactionnelle)
_1T_IzGsl4k	6	752	2700	1460		170	3 biais cognitifs utilisés par le marketing
yo75D8dmdDo	6	673	2600	1095		170	5 conseil de psy pour lutter contre la procrastination
yg3sf7tqmto	6	778	2600	1460		170	5 secrets pour faire durer son couple
0UOHVLmKgho	6	524	6600	365		171	Les 12 biais cognitifs expliqués : pourquoi tu prends de mauvaises décisions sans le savoir !
a-07-AqAuts	6	538	1500	330		171	Théorie de l'identité sociale–Définition et 3 composantes !
F-qo-MLK9CI	6	497	1500	365		171	Tache d'encre (Rorschach) et TAT (Tests d'aperception thématique) - Tests projectifs
-YVU19wbBGI	6	432	1400	365		171	COMMENT OBSERVER comme Sherlock Holmes 🔍 – 5 techniques d’hyper-observation
eDqMBad_L8c	6	526	1200	330		171	L’effet du spectateur – Exemples et expériences !
HVCCd5-DusI	6	516	1200	330		171	Qu'est-ce que la théorie des schémas en psychologie ?
2UIIx9VYMKQ	6	802	1100	330		171	L'expérience de la poupée Bobo - Albert Bandura sur l'apprentissage social !
XCZakCUIHGs	6	373	831	365		171	Comment être un gentleman : 50 choses tout jeune qu'on devrait savoir
a1uOxaS_wvY	6	612	826	365		171	Explication du test de la Triade Noire - Test de personnalité
PgSGC_d3rnM	6	505	826	365		171	Théorie des traits - Histoire de la psychologie de la personnalité !
2wvYuKFrGtA	6	598	581	300		171	L'expérience de la prison de Stanford (Résumé + Leçons) !
W00FdK54pXc	6	458	577	330		171	L’effet Hawthorne – Définition + Exemples !
TVTogHC1Kq0	6	542	478	330		171	Expérience de la grotte du voleur – Théorie du conflit réaliste !
fQHxbzanp1U	6	509	383	300		171	L'expérience de Milgram : étude sur les chocs et l'obéissance !
2bvyVl9nerk	6	711	383	365		171	La psychologie sociale contrôle plus tes décisions que tu ne le crois
5f2r1agDf3I	6	481	372	365		171	Comment apprendre plus vite ? 5 conseils pour accélérer votre apprentissage
FfYceYmJois	6	685	361	365		171	Qu'est ce que la personnalité – Psychologie de la personnalité
DhjCfoEWMzw	6	583	287	365		171	Les hommes et les femmes ont-ils vraiment la même personnalité ?
qOBe8N1Kn7A	6	606	252	365		171	Les 5 grands traits de personnalité OCÉAN expliqués - Tests de personnalité
O__W_0-pGOY	6	335	221	365		171	Les 8 intelligences – La théorie expliquée par le Dr Howard Gardner
x4e0kiZ9UXM	6	429	176	330		171	L’affaire Kitty Genovese : l’effet du spectateur et la vérité !
rdir4Drbxb8	6	346	173	365		171	10 signes psychologiques qu’une fille vous aime !
0Ecvt9gj0Z8	6	581	166	365		171	Comment la culture influence votre personnalité ?
51ivWQ-qIXU	6	561	160	365		171	Ce simple test de personnalité peut deviner pour qui tu votes
VVSTTXgwoqQ	6	554	158	330		171	Pourquoi ton cerveau se méfie automatiquement des “autres”
Vb3iceoF_f4	6	476	107	365		171	Explication du test de personnalité : Myers-Briggs (MBTI)
1aiYd0O3gR8	6	589	105	365		171	Pourquoi on favorise toujours “les nôtres” (biais pro-endogroupe expliqué)
iTvLFWplbBc	6	494	102	300		171	Théorie des émotions à deux facteurs : Définition + Expériences !
IvRvrILn-00	6	548	89	365		171	Les 8 intelligences - Peut on améliorer son intelligence ?
tqsCyF6scag	6	530	84	365		171	Études de personnalité et de rencontres - Qui devriez-vous rechercher ?
3yCewck2GS4	6	597	84	365		171	comment mesurer la personnalité - Tests de psychométrie et de personnalité
CDAffkBIxBs	6	515	75	365		171	Théorie psychanalytique - Ce que Freud pensait de la personnalité
fX-D-aR25bA	6	580	66	300		171	Ce test de Stanford change tout ce que vous saviez sur la volonté
cehY63yends	6	479	65	365		171	Qu'est-ce que l'« auto-actualisation » ? - Théorie humaniste
cP1DjV6Wio4	6	303	62	365		171	Comment s'imposer comme leader💼– 9 tactiques de leadership
em2hb6wzA-E	6	332	53	365		171	4 activités à faire pendant votre temps libre – Que faire quand on s'ennuie
kFx-Wbe2z1Y	6	536	47	365		171	Les 10 troubles de la personnalité (avec des exemples)
FPcynjtnU_4	6	715	42	365		171	Les 7 habitudes des gens très efficaces : Stephen Covey
to2LvhHqbdg	6	370	37	365		171	Comment parler à des inconnus - La méthode Ping Pong
XRDHuhTQRwY	6	451	35	365		171	Comment faire une excellente présentation : 7 techniques et conseils pour faire bonne impression
jQt-eq1C4ig	6	3255	810000	365		48	Couple en crise : comment retrouver la connexion émotionnelle ? avec Florentine d'Aulnois-Wang
Zg0BYBbMPIk	6	3003	542000	365		48	Comment sortir de la dépendance affective ? avec le neuropsychiatre Boris Cyrulnik
-aa1ePtogpY	6	3388	351000	365		48	Boire pour oublier ? Quand l'addiction révèle nos plus grandes failles, avec Laurence Cottet
l07omlDOBYY	6	3555	343000	330		48	Vincent Lagaf' : Soigner ses blessures d’enfance ne sert à rien
WhlKbejN0qY	6	3635	318000	120		48	Sexothérapeute : Comment rester en couple quand on n'a plus envie de l'autre ? Avec Hélène Dumont
KZa1KVORYxo	6	2225	267000	730		48	Relation mère-fille : Quand l'amour n'est pas là avec la réalisatrice Lisa Azuelos
WRtALQ-EYj0	6	2030	254000	365		48	Et si j'arrêtais (enfin) d'être en colère ? Avec Samuel Le Bihan
RZpwpyghQDI	6	2508	174000	365		48	Pourquoi je suis encore célibataire ? Les clés de la relation amoureuse avec Florence Escaravage
Wi7Y-Kck0dA	6	2759	140000	270		48	Pourquoi a-t-on si peur d’être unique ? avec l'académicien François Sureau
PaNczm8lr4A	6	3649	131000	365		48	Laurence Boccolini : Le bonheur est une imposture
jQ7Yp5aC0wU	6	2987	127000	1095		48	Danseuse étoile, j'avais honte de mon corps avec Alice Renavand
DqbZzC19ouA	6	2652	125000	730		48	Suis-je addict ? La réponse (et les conseils) du Dr Laurent Karila
yX_FbtQS8KI	6	3763	115000	240		48	À force d'être tolérant, vous devenez lâche... Mettez-vous en colère ! avec Fabrice Midal
5tRz2-69ge8	6	3187	112000	1095		48	Martin Steffens : Un bonheur n'arrive jamais seul - Les clés d'une joie mesurable
zYyZvKG-Rto	6	3786	108000	730		48	Enfant trisomique, leur couple n'était pas prêt avec Vincent & Alice Drisch
eNOjs6CfkA4	6	1890	108000	1095		48	Vivre dans l'angoisse avec Marion Muller-Colard
6OrGPRMNxaU	6	2791	108000	365		48	La solitude peut-elle guérir mes blessures ? avec l'exploratrice Linda Bortoletto
B5QWhAjww1s	6	3644	98000	210		48	Éric-Emmanuel Schmitt : Pourquoi l’amour de vos parents vous empêche d’être libre ?
l3anLCAxsSY	6	2268	89000	730		48	Dans la tête d’un autiste avec Paul El Kharrat
UIFLNyRVutI	6	2885	83000	1095		48	Comment sauver son couple avec Hélène et David Bonhomme
X73LWhJXTLw	6	1980	79000	1095		48	Quand tout explose - Un prêtre en burn-out avec le Père de Mello
fj6nyT5K1iY	6	2091	76000	365		48	"Des Vivants" x Thomas Goldberg - L'acteur de la série raconte il est sorti de sa dépression
`;
  // Chaînes adaptées aux moins de 16 ans : leurs vidéos sont visibles dans MIND Junior.
  // Toutes les autres vidéos sont réservées à l'espace 16 ans et plus.
  const junior = new Set(["C'est pas sorcier", "Jamy - Epicurieux", "Le Monde de Jamy", "Lumni", "Maître Lucas",
    "1 jour, 1 question", "BayaM", "Steve Masson - Cerveau et apprentissage", "Micmaths", "Scilabus", "e-penser",
    "Dr Nozman", "FabienOlicard", "Fabien Olicard La deuxième chaîne", "Inoxtag", "Tibo InShape RAW", "Quelle Histoire"]);
  // Thèmes réservés à l'espace 16+, quelle que soit la chaîne.
  const adultOnly = new Set(["Sujets qui marquent", "Psychologie"]);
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
    // Ancien thème Sciences de pointe, déjà réservé aux 16+
    "mT2TBN_etBs", "EedRLTlOp20",
    // Ajouts : guerre, alcool, tabac, drogues, jeux d'argent, crimes, images choquantes, manipulation
    "pwUAPlYiFgk", "yBI-0nZfapM", "fiVg5VQ0UJ8", "_f3ho03gbg4", "mH3B2l5OEgI", "NiP1slwRtjM",
    "h_RfvH8CXxw", "_O8e_xSU_z4", "itdD7XzecYM", "V8Z-xt1pSS0", "HD8OJ_uUPrA", "nN6lEzvsnFE",
    "v1zIh-FJYGg", "V6OxSKl1uOU", "bmOI5M_g5fE", "WdDhKBi03UA", "CeCZV_qs2lA", "pW7IVn1moyw",
    "FOBAjvUP46s", "ZpV04-pOVUw", "CQPVMxQOh-E", "jSASvL3jsCs", "bVJ48ZqjMFw", "p-1R-HPjCCc",
    "GoirWo9oSgg", "9ILhcYNr948", "KGevHQ0LDwQ", "mipVa7Ne8WM", "6tVHjQi2FvM", "HmybG3pQ6ec",
    "FsmwZADifXY", "acbiofTQ9Rc", "kRS37rwPeSM", "Np0eDH9XOIU", "QCnrcIn9lCg",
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
