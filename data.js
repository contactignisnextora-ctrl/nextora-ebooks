// ========== NEXTORA EBOOKS — BASE DE DONNÉES ==========
// Ce fichier est modifiable via le panneau admin (admin.html)

const ebooks = [
// GUIDE PRINCIPAL
{id:'peptides-decoded',name:'Peptides Decoded',sub:'Le guide complet des protocoles peptidiques',cat:'guide',tags:['guide'],price:29.99,best:true,
desc:'Le guide ultime pour comprendre les peptides — 55 molécules décryptées, protocoles indicatifs, références scientifiques.',
chapters:['Introduction aux peptides','Classification et familles','Mécanismes d\'action','Protocoles indicatifs','Reconstitution et conservation','Stacks populaires','Sécurité et effets secondaires','Cadre réglementaire','Glossaire scientifique','Références et études']},

// STACKS
{id:'wolverine',name:'Wolverine',sub:'Stack régénération — TB-500 + BPC-157',cat:'stack',tags:['stack','reparation'],price:4.99,best:true,
desc:'Le stack de régénération ultime : TB-500 + BPC-157. Deux peptides complémentaires pour une récupération accélérée.',
chapters:['Pourquoi ce stack','TB-500 : mécanisme','BPC-157 : mécanisme','Synergie des deux','Protocole indicatif','Reconstitution','Résultats attendus','Effets secondaires','Études cliniques','FAQ']},

{id:'glow',name:'Glow',sub:'Stack beauté — GHK-Cu + BPC-157 + TB-500',cat:'stack',tags:['stack','beaute'],price:4.99,best:true,
desc:'Le stack beauté de l\'intérieur : GHK-Cu + BPC-157 + TB-500. Collagène, élasticité, éclat.',
chapters:['La peau de l\'intérieur','GHK-Cu : le chef d\'orchestre','BPC-157 : réparation dermique','TB-500 : migration cellulaire','Synergie du trio','Protocole indicatif','Routine complémentaire','Résultats attendus','Études','FAQ']},

{id:'klow',name:'KLOW',sub:'Stack réparation — GHK-Cu + BPC-157 + TB-500 + KPV',cat:'stack',tags:['stack','reparation'],price:4.99,
desc:'Le stack réparation complète : 4 peptides synergiques pour une régénération optimale avec action anti-inflammatoire.',
chapters:['Philosophie du stack','GHK-Cu','BPC-157','TB-500','KPV : anti-inflammatoire','Synergie des 4','Protocole indicatif','Conservation','Études','FAQ']},

// PEPTIDES
{id:'bpc-157',name:'BPC-157',sub:'Body Protection Compound-157',cat:'peptide',tags:['reparation'],price:4.99,best:true,
desc:'Le peptide de réparation par excellence — gastrique à l\'origine, régénérateur universel.',
chapters:['Qu\'est-ce que le BPC-157','Découverte et origine','Mécanismes d\'action','Applications','Voie orale vs injectable','Protocole indicatif','Reconstitution','Effets secondaires','Études cliniques','FAQ']},

{id:'ghk-cu',name:'GHK-Cu',sub:'Glycyl-L-Histidyl-L-Lysine Copper',cat:'peptide',tags:['beaute','antiage'],price:4.99,
desc:'Le peptide cuivré anti-âge — stimule le collagène, réduit les rides, accélère la cicatrisation.',
chapters:['Découverte','Structure moléculaire','Mécanismes','Applications cutanées','Voies d\'administration','Protocole indicatif','Effets secondaires','Études','Stacks','FAQ']},

{id:'tb-500',name:'TB-500',sub:'Thymosin Beta-4',cat:'peptide',tags:['reparation'],price:4.99,
desc:'Le peptide de migration cellulaire — tendons, ligaments, muscles, récupération sportive.',
chapters:['Qu\'est-ce que TB-500','Thymosin Beta-4 complète','Mécanismes','Applications','Protocole indicatif','Reconstitution','Effets secondaires','Études','Stacks','FAQ']},

{id:'semaglutide',name:'Sémaglutide',sub:'Agoniste GLP-1 (Ozempic/Wegovy)',cat:'peptide',tags:['perte'],price:4.99,best:true,
desc:'La révolution GLP-1 — perte de poids, contrôle glycémique, protection cardiovasculaire.',
chapters:['La révolution GLP-1','Mécanisme d\'action','Essais STEP','Protocole indicatif','Titration','Effets secondaires','Alimentation sous GLP-1','Exercice','Études','FAQ']},

{id:'tirzepatide',name:'Tirzépatide',sub:'Double agoniste GIP/GLP-1 (Mounjaro)',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le double agoniste GIP/GLP-1 — record de perte de poids (-22,5% en essai SURMOUNT).',
chapters:['Au-delà du GLP-1','Mécanisme dual','Essais SURMOUNT','Comparatif sémaglutide','Protocole indicatif','Effets secondaires','Nutrition','Études','Stacks','FAQ']},

{id:'retatrutide',name:'Rétatrutide',sub:'Triple agoniste GIP/GLP-1/Glucagon',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le triple agoniste — 3 récepteurs, record absolu de perte de poids en essai clinique.',
chapters:['Le triple play','3 récepteurs','Phase 2 résultats','Comparatif','Protocole indicatif','Effets secondaires','Avenir','Études','Stacks','FAQ']},

{id:'epithalon',name:'Épithalon',sub:'Peptide de longévité — Télomères',cat:'peptide',tags:['antiage','longevite'],price:4.99,
desc:'Le peptide de l\'immortalité — active la télomérase, rallonge les télomères, école Khavinson.',
chapters:['Télomères et vieillissement','Découverte','Mécanisme','Essais Khavinson','Protocole indicatif','Conservation','Effets secondaires','Études','Stacks longévité','FAQ']},

{id:'cjc-ipamorelin',name:'CJC-1295 + Ipamorelin',sub:'Stack hormone de croissance',cat:'peptide',tags:['gh'],price:4.99,
desc:'Le combo GH par excellence — sécrétagogue + GHRH pour une libération pulsatile optimale.',
chapters:['L\'axe GH','CJC-1295 : mécanisme','Ipamorelin : mécanisme','Synergie','Protocole indicatif','Reconstitution','Effets secondaires','vs HGH exogène','Études','FAQ']},

{id:'selank',name:'Selank',sub:'Peptide anxiolytique nootropique',cat:'peptide',tags:['cognition'],price:4.99,
desc:'L\'anxiolytique peptidique sans accoutumance — GABA, BDNF, anti-stress cognitif.',
chapters:['Anxiété et peptides','Découverte','Mécanismes GABA/BDNF','Applications','Voie nasale','Protocole indicatif','Effets secondaires','vs benzodiazépines','Études','FAQ']},

{id:'mots-c',name:'MOTS-c',sub:'Peptide mitochondrial — Exercice mimétique',cat:'peptide',tags:['longevite'],price:4.99,
desc:'Le peptide de l\'exercice — mime les bienfaits du sport au niveau cellulaire, AMPK, métabolisme.',
chapters:['Mitochondries et vieillissement','Découverte','Mécanisme AMPK','Exercice mimétique','Protocole indicatif','Effets secondaires','Études','vs Metformine','Stacks','FAQ']},

{id:'dsip',name:'DSIP',sub:'Delta Sleep Inducing Peptide',cat:'peptide',tags:['sommeil'],price:4.99,
desc:'Le peptide du sommeil profond — restaure l\'architecture du sommeil, ondes delta.',
chapters:['Le sommeil profond','Découverte','Mécanismes','Applications','Protocole indicatif','Effets secondaires','vs mélatonine','Études','Stacks sommeil','FAQ']},

{id:'ss-31',name:'SS-31',sub:'Elamipretide — Peptide mitochondrial',cat:'peptide',tags:['longevite','antiage'],price:4.99,
desc:'Le protecteur mitochondrial — cible la cardiolipine, restaure la fonction énergétique cellulaire.',
chapters:['Mitochondries et énergie','Mécanisme cardiolipine','Applications','Myopathie de Barth','Protocole indicatif','Effets secondaires','Études','vs CoQ10','Stacks','FAQ']},

{id:'pt-141',name:'PT-141',sub:'Bremelanotide — Santé sexuelle',cat:'peptide',tags:['sexual'],price:4.99,
desc:'Le seul peptide approuvé FDA pour le désir — agit sur le cerveau, pas sur la circulation.',
chapters:['Au-delà du Viagra','Mécanisme central','Approbation FDA','Protocole indicatif','Effets secondaires','vs PDE5i','Études','Stacks','FAQ']},

{id:'thymosin-alpha1',name:'Thymosin Alpha-1',sub:'Immunomodulateur thymique',cat:'peptide',tags:['immunite'],price:4.99,
desc:'Le chef d\'orchestre immunitaire — approuvé dans 35+ pays, hépatite B, immunodéficience.',
chapters:['Le thymus','Mécanisme','Applications','Approuvé dans 35 pays','Protocole indicatif','Effets secondaires','Études','Cancer','Stacks','FAQ']},

{id:'mk-677',name:'MK-677',sub:'Ibutamoren — Sécrétagogue GH oral',cat:'peptide',tags:['gh'],price:4.99,
desc:'Le sécrétagogue GH oral — pas d\'injection, stimule la GH et l\'IGF-1 pendant le sommeil.',
chapters:['GH sans injection','Mécanisme ghréline','Applications','Protocole indicatif','Rétention d\'eau','Glycémie','Effets secondaires','vs peptides GH','Études','FAQ']},

{id:'aod-9604',name:'AOD-9604',sub:'Fragment HGH lipolytique',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le fragment brûle-graisse de l\'hormone de croissance — lipolyse sans les risques de la HGH complète.',
chapters:['Fragment 176-191','Mécanisme lipolytique','vs HGH complète','Protocole indicatif','Effets secondaires','Études','Stacks perte de poids','FAQ']},

{id:'dihexa',name:'Dihexa',sub:'Nootropique puissant — HGF',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Le nootropique le plus puissant jamais découvert — 10 millions de fois plus actif que le BDNF.',
chapters:['Découverte','Mécanisme HGF/c-Met','Synaptogenèse','Applications cognitives','Protocole indicatif','Risques','Études','Stacks cognition','FAQ']},

{id:'kpv',name:'KPV',sub:'Tripeptide anti-inflammatoire',cat:'peptide',tags:['immunite','reparation'],price:4.99,
desc:'Le tripeptide anti-inflammatoire dérivé de l\'alpha-MSH — MICI, peau, inflammation systémique.',
chapters:['Alpha-MSH et KPV','Mécanisme NF-κB','Applications','Voies d\'administration','Protocole indicatif','Effets secondaires','Études','Stacks','FAQ']},

{id:'ll-37',name:'LL-37',sub:'Cathélicidine antimicrobienne',cat:'peptide',tags:['immunite'],price:4.99,
desc:'Le peptide antimicrobien naturel — défense innée, biofilms, Lyme, infections chroniques.',
chapters:['Immunité innée','Mécanisme','Anti-biofilm','Applications','Protocole indicatif','Effets secondaires','Études','Stacks immunité','FAQ']},

{id:'pe-22-28',name:'PE-22-28',sub:'Nootropique — Récepteur sigma-1',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Le peptide cognitif ciblant le récepteur sigma-1 — mémoire, neuroprotection, neuroplasticité.',
chapters:['Récepteur sigma-1','Mécanisme','Applications cognitives','Protocole indicatif','Effets secondaires','Études','Stacks nootropiques','FAQ']},

{id:'5amino1mq',name:'5-Amino-1MQ',sub:'Inhibiteur NNMT — Métabolisme',cat:'peptide',tags:['perte'],price:4.99,
desc:'La petite molécule qui réactive le métabolisme — inhibe NNMT, oral, sans injection.',
chapters:['NNMT et métabolisme','Mécanisme','vs Autres','Protocole indicatif','Forme orale','Effets secondaires','Études','Stacks','FAQ']},

{id:'melanotan2',name:'Melanotan II',sub:'Bronzage et libido',cat:'peptide',tags:['beaute','sexual'],price:4.99,
desc:'Le peptide du bronzage sans UV — activation mélanocytes + effets sur la libido.',
chapters:['Mélanocortines','Mécanisme MC1R/MC4R','Bronzage','Libido','Protocole indicatif','Risques (naevi)','Effets secondaires','Études','FAQ']},

{id:'cerebrolysin',name:'Cerebrolysin',sub:'Neuropeptides porcins',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Le cocktail neurotrophique — 50+ ans d\'utilisation clinique, AVC, Alzheimer, TBI.',
chapters:['Origine','Composition','Mécanismes BDNF/NGF','Applications cliniques','Protocole indicatif','Effets secondaires','Études (30 000+ patients)','Stacks','FAQ']},

{id:'follistatin344',name:'Follistatin 344',sub:'Inhibiteur myostatine',cat:'peptide',tags:['muscle'],price:4.99,
desc:'Le peptide anti-myostatine — libère le frein génétique sur la croissance musculaire.',
chapters:['Myostatine et muscle','Mécanisme','Follistatin 315 vs 344','Protocole indicatif','Risques','Études','Stacks muscle','FAQ']},

{id:'kisspeptin',name:'Kisspeptin',sub:'Régulateur axe HPG',cat:'peptide',tags:['sexual'],price:4.99,
desc:'Le peptide qui commande la fertilité — active GnRH, régule testostérone et œstrogènes.',
chapters:['Axe HPG','Mécanisme Kiss1R','Fertilité','Applications','Protocole indicatif','Effets secondaires','Études','FAQ']},

{id:'vip',name:'VIP',sub:'Vasoactive Intestinal Peptide',cat:'peptide',tags:['immunite'],price:4.99,
desc:'Le peptide vasoactif intestinal — CIRS/mold illness, neuroprotection, régulation immunitaire.',
chapters:['Découverte','Mécanisme','CIRS et moisissures','Protocole Shoemaker','Voie nasale','Effets secondaires','Études','FAQ']},

{id:'oxytocin',name:'Ocytocine',sub:'L\'hormone de l\'amour',cat:'peptide',tags:['cognition','sexual'],price:4.99,
desc:'Bien plus que l\'hormone de l\'amour — confiance, lien social, anti-stress, régénération.',
chapters:['Au-delà de l\'amour','Mécanismes','Confiance (Kosfeld 2005)','Anti-stress','Cardioprotection','Cognition sociale','Méthodes naturelles','Études','FAQ']},

{id:'pinealon',name:'Pinealon',sub:'Biorégulateur pinéal (Glu-Asp-Arg)',cat:'peptide',tags:['sommeil','antiage'],price:4.99,
desc:'Le tripeptide biorégulateur russe — restaure la glande pinéale et la production de mélatonine.',
chapters:['Glande pinéale','Biorégulateurs Khavinson','Mécanisme','vs Mélatonine','Protocole indicatif','Effets secondaires','Études','Stacks sommeil','FAQ']},

{id:'igf1-lr3',name:'IGF-1 LR3',sub:'Insulin-like Growth Factor longue durée',cat:'peptide',tags:['muscle','gh'],price:4.99,
desc:'La version longue durée de l\'IGF-1 — hyperplasie musculaire, nouvelles fibres permanentes.',
chapters:['Axe GH/IGF-1','Structure LR3','Hyperplasie vs hypertrophie','Protocole indicatif','Risques (hypoglycémie)','Interdit WADA','Études','Stacks','FAQ']},

{id:'tesofensine',name:'Tesofensine',sub:'Triple inhibiteur recaptage',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le triple inhibiteur dopamine/sérotonine/noradrénaline — découverte accidentelle, -12,8% en 24 sem.',
chapters:['Découverte accidentelle','Mécanisme triple','Essai TIPO-1','vs GLP-1','Forme orale','Interactions ISRS','Effets secondaires','Études','FAQ']},

{id:'tesamorelin',name:'Tesamorelin',sub:'Analogue GHRH approuvé FDA',cat:'peptide',tags:['gh','perte'],price:4.99,
desc:'Le seul analogue GHRH approuvé FDA — graisse viscérale, foie gras, cognition chez les âgés.',
chapters:['GHRH et GH','Approbation FDA','Graisse viscérale','Stéatose hépatique','Cognition (Baker 2019)','Protocole indicatif','Effets secondaires','Études','FAQ']},

{id:'humanin',name:'Humanin',sub:'Peptide mitochondrial neuroprotecteur',cat:'peptide',tags:['longevite','cognition'],price:4.99,
desc:'Découvert dans un cerveau résistant à l\'Alzheimer — anti-apoptose, centenaires, cardioprotection.',
chapters:['Découverte (Hashimoto 2001)','Mécanisme JAK2/STAT3','Centenaires','Cardioprotection','vs MOTS-c','Protocole indicatif','Études','Stacks longévité','FAQ']},

{id:'snap8',name:'Snap-8',sub:'Octapeptide anti-rides topique',cat:'peptide',tags:['beaute'],price:4.99,
desc:'Le "Botox topique" — inhibition SNARE, rides d\'expression -63% en 28 jours.',
chapters:['Vieillissement cutané','Mécanisme SNARE','Rides -63%','vs Botox/Argireline','Routine matin/soir','Recette DIY','Études','FAQ']},

{id:'p21',name:'P21',sub:'Nootropique BDNF — Dérivé CNTF',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Le dérivé CNTF sans les effets secondaires — BDNF, neurogenèse hippocampique, anti-Alzheimer.',
chapters:['CNTF et P21','Mécanisme BDNF','Neurogenèse','Anti-amyloïde','vs Semax/Selank','Protocole indicatif','Études','Stacks cognition','FAQ']},

{id:'pps',name:'Pentosan Polysulfate',sub:'Régénérateur de cartilage',cat:'peptide',tags:['reparation'],price:4.99,
desc:'Le régénérateur de cartilage — 40 ans en vétérinaire, FDA pour cystite, anti-arthrose.',
chapters:['Cartilage et arthrose','Mécanisme','40 ans de données','Ghosh 1992','Alerte rétinienne','Protocole indicatif','Études','Stacks articulaires','FAQ']},

{id:'thymalin',name:'Thymalin',sub:'Biorégulateur thymique Khavinson',cat:'peptide',tags:['immunite','longevite'],price:4.99,
desc:'Le biorégulateur thymique — 15 millions de patients, essai 15 ans (mortalité -50%).',
chapters:['Le thymus','École Khavinson','Essai 15 ans','Restauration CD4/CD8','vs Thymosin Alpha-1','Protocole indicatif','Études','Stacks longévité','FAQ']},

{id:'matrixyl',name:'Matrixyl 3000',sub:'Peptide signal collagène topique',cat:'peptide',tags:['beaute'],price:4.99,
desc:'Le peptide matrikine — ordonne +100% de collagène, 2 composants complémentaires.',
chapters:['Matrikines','Mécanisme signal','Collagène +100%','vs Rétinol','Routine complète','Recette DIY','Compatible peau sensible','Études','FAQ']},

{id:'liraglutide',name:'Liraglutide',sub:'GLP-1 quotidien (Saxenda/Victoza)',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le premier GLP-1 quotidien — 15 ans de recul, cardioprotection, approuvé adolescents 12+.',
chapters:['Premier GLP-1','Programme SCALE','LEADER (cardio)','Approuvé 12+','vs Sémaglutide','Titration','Effets secondaires','Études','FAQ']},

{id:'hexarelin',name:'Hexarelin',sub:'GHRP le plus puissant',cat:'peptide',tags:['gh'],price:4.99,
desc:'Le GHRP le plus puissant — libération massive de GH, cardioprotecteur, désensibilisation rapide.',
chapters:['GHRP famille','Puissance maximale','Cardioprotection','Désensibilisation','Protocole indicatif','Effets secondaires','Études','Stacks GH','FAQ']},

{id:'ghrp2-ghrp6',name:'GHRP-2 & GHRP-6',sub:'Les classiques sécrétagogues GH',cat:'peptide',tags:['gh'],price:4.99,
desc:'Les deux classiques comparés — GHRP-2 (sélectif) vs GHRP-6 (appétit), combinaison GHRH+GHRP.',
chapters:['GHRP-2 vs GHRP-6','Mécanismes','Faim (ghréline)','Combo GHRH+GHRP','Protocole indicatif','Effets secondaires','Études','Stacks','FAQ']},

{id:'mod-grf',name:'Mod GRF 1-29',sub:'Analogue GHRH courte action',cat:'peptide',tags:['gh'],price:4.99,
desc:'L\'analogue GHRH à courte action — pulsatilité préservée, DAC vs sans DAC.',
chapters:['GHRH et pulsatilité','Structure modifiée','DAC vs sans DAC','Combo avec GHRP','Protocole indicatif','Effets secondaires','Études','FAQ']},

{id:'syn-ake',name:'Syn-Ake',sub:'Venin de serpent anti-rides',cat:'peptide',tags:['beaute'],price:4.99,
desc:'Le tripeptide "venin de serpent" — blocage post-synaptique nAChR, anti-rides expression.',
chapters:['Inspiration venin','Mécanisme nAChR','Applications','vs Botox','Routine topique','Études','Stacks beauté','FAQ']},

{id:'leuphasyl',name:'Leuphasyl',sub:'Amplificateur anti-rides',cat:'peptide',tags:['beaute'],price:4.99,
desc:'L\'amplificateur de Snap-8 (+25%) — protocole Quad Block pour rides d\'expression.',
chapters:['Pentapeptide','Mécanisme enképhaline','Synergie Snap-8','Quad Block','Routine','Études','FAQ']},

{id:'survodutide',name:'Survodutide',sub:'Double GLP-1/Glucagon — Stéatose',cat:'peptide',tags:['perte'],price:4.99,
desc:'Le double agoniste champion de la stéatose hépatique — résolution MASH -86%.',
chapters:['GLP-1 + Glucagon','Mécanisme dual','Stéatose -86%','Phase 2','vs Tirzépatide','Effets secondaires','Études','FAQ']},

{id:'orforglipron',name:'Orforglipron',sub:'GLP-1 100% oral non-peptidique',cat:'peptide',tags:['perte'],price:4.99,
desc:'La fin des injections GLP-1 — première petite molécule orale agoniste GLP-1R.',
chapters:['Révolution orale','Non-peptidique','Essais Phase 2','vs Sémaglutide oral','Protocole','Effets secondaires','Études','FAQ']},

{id:'cagrisema',name:'CagriSema',sub:'GLP-1 + Amyline — Record -22,7%',cat:'peptide',tags:['perte'],price:4.99,
desc:'La combinaison GLP-1 + Amyline — record absolu de perte de poids, bat le tirzépatide.',
chapters:['Sémaglutide + Cagrilintide','Amyline','Record -22,7%','vs Tirzépatide','Protocole','Effets secondaires','Études','FAQ']},

{id:'thymosin-beta4',name:'Thymosin Beta-4',sub:'Molécule-mère complète (43 AA)',cat:'peptide',tags:['reparation'],price:4.99,
desc:'La molécule-mère du TB-500 — 43 acides aminés complets, Nature 2004, régénération cardiaque.',
chapters:['TB-4 complet vs TB-500','43 acides aminés','Nature 2004','Applications','Protocole indicatif','Effets secondaires','Études','FAQ']},

{id:'bpc157-oral',name:'BPC-157 Oral',sub:'Forme arginate pour usage oral',cat:'peptide',tags:['reparation'],price:4.99,
desc:'La forme orale stable du BPC-157 — idéale pour la santé gastro-intestinale sans injection.',
chapters:['BPC-157 Arginate','Stabilité orale','Santé GI','vs Injectable','Protocole indicatif','Effets secondaires','Études','FAQ']},

{id:'bioregulateurs',name:'Biorégulateurs Khavinson',sub:'Vilon, Cortagen, Livagen, Prostamax, Vesugen',cat:'peptide',tags:['longevite','antiage'],price:4.99,
desc:'La cartographie complète des biorégulateurs russes — 5 peptides courts pour 5 organes.',
chapters:['École Khavinson','Vilon (immunité)','Cortagen (cerveau)','Livagen (foie)','Prostamax (prostate)','Vesugen (vaisseaux)','Protocoles','Études','FAQ']},

{id:'semax',name:'Semax',sub:'Nootropique neuroprotecteur ACTH(4-10)',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Le peptide nootropique russe — BDNF, NGF, neuroprotection, mémoire et concentration.',
chapters:['Découverte','Mécanisme BDNF/NGF','Applications cognitives','Voie nasale','Protocole indicatif','Effets secondaires','vs Selank','Études','Stacks cognition','FAQ']},

{id:'glp1-naturel',name:'GLP-1 Naturel',sub:'Booster son GLP-1 sans injection',cat:'peptide',tags:['perte','nutrition'],price:4.99,
desc:'Les stratégies naturelles pour augmenter ton GLP-1 endogène — alimentation, exercice, compléments.',
chapters:['Le système GLP-1','Aliments activateurs','Fibres et prébiotiques','Exercice et GLP-1','Compléments','Berberine','Yerba maté','Routine quotidienne','Études','FAQ']},

{id:'nad-nmn',name:'NAD+ & NMN',sub:'Restaurer l\'énergie cellulaire',cat:'peptide',tags:['longevite','antiage'],price:4.99,
desc:'Le guide complet NAD+ et NMN — longévité cellulaire, sirtuines, énergie mitochondriale.',
chapters:['NAD+ et vieillissement','NMN vs NR','Sirtuines','Dosages','Voies d\'administration','Études David Sinclair','Effets secondaires','Stacks longévité','FAQ']},

{id:'peptides-topiques',name:'Peptides Topiques',sub:'Guide complet des peptides pour la peau',cat:'peptide',tags:['beaute'],price:4.99,
desc:'Tous les peptides topiques expliqués — GHK-Cu, Matrixyl, Snap-8, Argireline, routines complètes.',
chapters:['Peau et peptides','Les familles','GHK-Cu topique','Matrixyl','Snap-8','Argireline','Leuphasyl','Syn-Ake','Routines complètes','FAQ']},

{id:'peptides-femmes',name:'Peptides pour Femmes',sub:'Guide adapté à la physiologie féminine',cat:'peptide',tags:['beaute','sexual'],price:4.99,
desc:'Les peptides adaptés aux femmes — hormones, beauté, libido, fertilité, ménopause.',
chapters:['Physiologie féminine','Cycle et peptides','Beauté','Libido (PT-141)','Fertilité','Ménopause','Poids','Protocoles adaptés','Études','FAQ']},

{id:'nootropiques',name:'Guide Nootropiques',sub:'Peptides pour le cerveau',cat:'peptide',tags:['cognition'],price:4.99,
desc:'Tous les peptides nootropiques comparés — Semax, Selank, Dihexa, P21, Cerebrolysin.',
chapters:['Cognition et peptides','Semax','Selank','Dihexa','P21','Cerebrolysin','PE-22-28','Stacks cognition','Comparatif','FAQ']},

{id:'stacks-avances',name:'Stacks Avancés',sub:'Combinaisons optimisées de peptides',cat:'peptide',tags:['stack'],price:4.99,
desc:'Les combinaisons avancées de peptides — stacks par objectif, synergies, timing, protocoles.',
chapters:['Principes des stacks','Stack longévité','Stack performance','Stack beauté totale','Stack réparation','Stack cognition','Stack perte de poids','Timing','Sécurité','FAQ']},

// BIEN-ÊTRE
{id:'neuroscience-reussite',name:'Neuroscience pour créer sa réussite',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset'],price:7.99,best:true,
desc:'Reprogramme ton cerveau pour le succès — neuroplasticité, habitudes, pensée positive fondée sur la science.',
chapters:['Ton cerveau, ton allié','Neuroplasticité','Les biais cognitifs','Visualisation et RAS','Routine matinale','Gratitude et dopamine','Méditation','Objectifs SMART','Références scientifiques','Plan d\'action 30 jours']},

{id:'decoder-comportement',name:'Décoder le comportement humain',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset','relations'],price:7.99,
desc:'Comprends les gens qui t\'entourent — langage corporel, motivations cachées, persuasion éthique.',
chapters:['Les lois de la nature humaine','Empathie tactique','Langage corporel','Les 4 tempéraments','Narcissisme et toxicité','Persuasion éthique','Gestion des conflits','Leadership','Références','Exercices pratiques']},

{id:'penser-millionnaire',name:'Penser comme un millionnaire',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset','business'],price:7.99,
desc:'Trouve ta vraie motivation et définis clairement ce que tu désires — et pourquoi tu le veux.',
chapters:['Le mindset de la réussite','Tes vraies motivations','La clarté du désir','Les croyances limitantes','L\'environnement','Les habitudes des 1%','La discipline','Investir en soi','Références','Plan d\'action']},

{id:'habitudes-constance',name:'Les bonnes habitudes et la constance',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset'],price:7.99,
desc:'La réussite n\'est pas un objectif — c\'est mettre en place les bonnes habitudes pour avancer.',
chapters:['Le pouvoir des habitudes','Le cycle habitude','Les micro-habitudes','La constance','L\'environnement','Le stacking','Les keystone habits','La discipline','Références','Tracker 30 jours']},

{id:'manger-gras-maigrir',name:'Pourquoi manger gras pour maigrir ?',sub:'Collection Esprit Libre',cat:'bienetre',tags:['nutrition'],price:7.99,
desc:'La science derrière les graisses saines — pourquoi le low-fat a échoué et comment bien manger.',
chapters:['Le mythe du low-fat','Les types de graisses','Cétose et métabolisme','Les bonnes sources','Le ratio optimal','Recettes','Études cliniques','Erreurs courantes','Références','Plan alimentaire']},

{id:'manger-sans-sucre',name:'Comment manger sans sucre ?',sub:'Collection Esprit Libre',cat:'bienetre',tags:['nutrition'],price:7.99,
desc:'Élimine le sucre ajouté sans frustration — alternatives, recettes et science de l\'addiction.',
chapters:['L\'addiction au sucre','Les sucres cachés','Alternatives naturelles','Lire les étiquettes','Sevrage progressif','Recettes sans sucre','Impact sur la peau','Énergie et humeur','Références','Plan 21 jours']},

{id:'muscle-sous-glp1',name:'Éviter de perdre du muscle sous GLP-1',sub:'Collection Esprit Libre',cat:'bienetre',tags:['nutrition','sport'],price:7.99,
desc:'Le guide essentiel pour préserver ta masse musculaire pendant un traitement GLP-1.',
chapters:['Le problème musculaire','Protéines optimales','Résistance progressive','Timing des repas','Compléments','Études cliniques','Programme d\'entraînement','Erreurs courantes','Références','Plan semaine type']},

{id:'protege-ton-temps',name:'Protège ton temps, ton attention',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset','productivite'],price:7.99,
desc:'Ton temps et ton attention sont tes ressources les plus précieuses — apprends à les protéger.',
chapters:['L\'économie de l\'attention','Le deep work','La matrice d\'Eisenhower','Les voleurs de temps','Le batching','Les limites saines','La déconnexion','La productivité réelle','Références','Plan d\'action']},

{id:'lancer-business',name:'Lancer son business à moindre coût',sub:'Collection Esprit Libre',cat:'bienetre',tags:['business'],price:7.99,
desc:'Marketing digital, produits digitaux, TikTok Shop, UGC — lance ton activité sans gros budget.',
chapters:['Le business digital','Trouver sa niche','Créer ses produits','Les plateformes','TikTok Shop','UGC e-commerce','Le marketing organique','Monétiser','Automatiser','Plan de lancement']},

{id:'procrastination',name:'Contre la procrastination',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset'],price:7.99,
desc:'Agis sur ton mindset — comprends l\'auto-sabotage et dépasse tes blocages.',
chapters:['Pourquoi on procrastine','L\'auto-sabotage','La peur de l\'échec','Le perfectionnisme','La règle des 2 minutes','Le momentum','L\'accountability','Les récompenses','Références','Plan anti-procrastination']},

{id:'dreamboard',name:'Comment faire un dreamboard',sub:'Collection Esprit Libre',cat:'bienetre',tags:['mindset','manifestation'],price:7.99,
desc:'Crée ta vision et manifeste ta réalité — la méthode scientifique du dreamboard.',
chapters:['La visualisation créatrice','Le RAS (Réticulaire)','Définir tes objectifs','Choisir tes images','Construire ton board','Le placer stratégiquement','La routine quotidienne','Ajuster et évoluer','Références','Template MA VISION 2027']},
];

const STRIPE_LINKS={
'peptides-decoded':'https://buy.stripe.com/dRm9ATbhF9o58UzeG8a3u01',
'wolverine':'https://buy.stripe.com/dRmcN54ThdElc6L0Pia3u0c',
'glow':'https://buy.stripe.com/eVq3cv2L97fXdaPbtWa3u0d',
'klow':'https://buy.stripe.com/3cI6oHgBZ7fXb2H7dGa3u0e',
'bpc-157':'https://buy.stripe.com/aFa00jadBbwdc6L7dGa3u00',
'ghk-cu':'https://buy.stripe.com/dRm5kD1H5fMt3AfgOga3u02',
'semaglutide':'https://buy.stripe.com/14AfZh4ThgQx0o38hKa3u03',
'tb-500':'https://buy.stripe.com/28E5kDgBZdEl6Mr1Tma3u04',
'epithalon':'https://buy.stripe.com/eVqeVdadBdEl7Qv55ya3u05',
'cjc-ipamorelin':'https://buy.stripe.com/fZucN5bhF57P5IneG8a3u06',
'selank':'https://buy.stripe.com/aFa6oHgBZgQx4Ej2Xqa3u07',
'dsip':'https://buy.stripe.com/28E6oH4Th43Lgn1dC4a3u08',
'retatrutide':'https://buy.stripe.com/6oU8wP1H557Pc6LbtWa3u09',
'mots-c':'https://buy.stripe.com/aFadR999xbwdfiX8hKa3u0a',
'pt-141':'https://buy.stripe.com/eVq7sLgBZbwdfiXfKca3u0f',
'thymosin-alpha1':'https://buy.stripe.com/4gMcN5bhFas90o369Ca3u0g',
'mk-677':'https://buy.stripe.com/28E6oH0D1eIp4Ej9lOa3u0h',
'semax':'https://buy.stripe.com/28E9ATbhF0Rz2wb2Xqa3u0i',
'dihexa':'https://buy.stripe.com/eVq14n2L957P7QvgOga3u0k',
'kpv':'https://buy.stripe.com/28E4gz99x8k10o37dGa3u0l',
'll-37':'https://buy.stripe.com/00w9ATfxVeIp8UzeG8a3u0m',
'tirzepatide':'https://buy.stripe.com/eVq3cv99x8k1eeTbtWa3u0n',
'melanotan2':'https://buy.stripe.com/bJe3cv1H5cAh4EjfKca3u0p',
'cerebrolysin':'https://buy.stripe.com/4gM6oH0D143LfiX41ua3u0q',
'kisspeptin':'https://buy.stripe.com/6oUbJ1fxVas96Mr69Ca3u0s',
'vip':'https://buy.stripe.com/5kQ00jadB2ZHb2Hcy0a3u0t',
'oxytocin':'https://buy.stripe.com/8x200j71p2ZHgn141ua3u0u',
'pinealon':'https://buy.stripe.com/dRm9AT71pfMt6Mr2Xqa3u0v',
'igf1-lr3':'https://buy.stripe.com/7sY28retRcAh5IngOga3u0w',
'tesofensine':'https://buy.stripe.com/28EbJ1dpN0RzdaPfKca3u0x',
'tesamorelin':'https://buy.stripe.com/14AcN599x9o58Uz69Ca3u0y',
'humanin':'https://buy.stripe.com/eVqdR90D19o54Ejcy0a3u0z',
'snap8':'https://buy.stripe.com/fZu28rfxV1VD8Uz2Xqa3u0A',
'p21':'https://buy.stripe.com/fZubJ10D12ZH7Qvcy0a3u0B',
'pps':'https://buy.stripe.com/5kQeVddpN0Rz8UzfKca3u0C',
'thymalin':'https://buy.stripe.com/00wcN53Pd9o52wbgOga3u0D',
'matrixyl':'https://buy.stripe.com/cNi28rfxV43LfiXapSa3u0E',
'liraglutide':'https://buy.stripe.com/aFabJ12L91VD4Ej55ya3u0F',
'ghrp2-ghrp6':'https://buy.stripe.com/3cI3cvbhF9o56Mr55ya3u0G',
'hexarelin':'https://buy.stripe.com/3cI7sL0D143L5In9lOa3u0H',
'mod-grf':'https://buy.stripe.com/9B6aEXdpNcAh7Qv8hKa3u0I',
'orforglipron':'https://buy.stripe.com/aFadR90D1eIp3Af69Ca3u0J',
'leuphasyl':'https://buy.stripe.com/3cI8wP5Xl57P2wbapSa3u0K',
'bpc157-oral':'https://buy.stripe.com/bJe3cv71pfMt4Ejcy0a3u0L',
'bioregulateurs':'https://buy.stripe.com/5kQ28r85t43L1s741ua3u0M',
'glp1-naturel':'https://buy.stripe.com/aFa7sLclJfMtb2HdC4a3u0N',
'nad-nmn':'https://buy.stripe.com/28E7sLadB43LeeT8hKa3u0O',
'peptides-topiques':'https://buy.stripe.com/6oU8wP99x9o55IndC4a3u0P',
'peptides-femmes':'https://buy.stripe.com/9B628r2L98k10o30Pia3u0Q',
'nootropiques':'https://buy.stripe.com/3cI5kDbhFbwd5InapSa3u0R',
'stacks-avances':'https://buy.stripe.com/fZudR9dpNcAh0o3dC4a3u0S',
'ss-31':'https://buy.stripe.com/eVqeVd1H543L2wbcy0a3u0b',
'aod-9604':'https://buy.stripe.com/fZueVd71pcAhdaP55ya3u0j',
'5amino1mq':'https://buy.stripe.com/5kQ9AT1H5dEl6Mr41ua3u0o',
'follistatin344':'https://buy.stripe.com/9B63cv1H5dElc6LeG8a3u0r',
'pe-22-28':'https://buy.stripe.com/cNi28rclJ0RzeeT0Pia3u17',
'syn-ake':'https://buy.stripe.com/eVq00j5Xl43L1s7eG8a3u18',
'survodutide':'https://buy.stripe.com/4gM8wPclJeIp9YDbtWa3u19',
'cagrisema':'https://buy.stripe.com/aFaaEXfxV2ZH4Ej8hKa3u1a',
'thymosin-beta4':'https://buy.stripe.com/8x2eVd0D1dEl5InapSa3u1b',
'neuroscience-reussite':'https://buy.stripe.com/eVq4gzfxVgQx2wb1Tma3u0T',
'decoder-comportement':'https://buy.stripe.com/7sY7sL1H5dEl4EjgOga3u0U',
'penser-millionnaire':'https://buy.stripe.com/5kQ14n3Pd6bTfiX9lOa3u0V',
'habitudes-constance':'https://buy.stripe.com/bJe8wPdpN0Rz4Ej7dGa3u0W',
'manger-gras-maigrir':'https://buy.stripe.com/fZu28rdpNfMt9YD69Ca3u0X',
'manger-sans-sucre':'https://buy.stripe.com/4gM3cv4Th9o5daP0Pia3u0Y',
'muscle-sous-glp1':'https://buy.stripe.com/00w9AT71pas93Afcy0a3u0Z',
'protege-ton-temps':'https://buy.stripe.com/fZu5kD0D1dEl7QvfKca3u10',
'lancer-business':'https://buy.stripe.com/bJe9AT1H56bTb2H41ua3u11',
'procrastination':'https://buy.stripe.com/9B63cv4Thas9c6L2Xqa3u12',
'dreamboard':'https://buy.stripe.com/4gMbJ1gBZ9o5eeT1Tma3u13',
};

// ========== AVIS CLIENTS ==========
const reviews = [
{id:1,name:'Julien M.',rating:5,product:'Peptides Decoded',text:'Ce guide est une vraie mine d\'or. J\'ai enfin compris comment fonctionnent les peptides sans avoir besoin d\'un doctorat. Très bien structuré.',date:'2027-01-15',visible:true},
{id:2,name:'Sophie L.',rating:5,product:'BPC-157',text:'Clair, précis et accessible. J\'ai appris plus en 30 pages qu\'en 6 mois de recherches sur internet. Merci NEXTORA !',date:'2027-01-18',visible:true},
{id:3,name:'Marc D.',rating:5,product:'Wolverine',text:'Le stack Wolverine expliqué de A à Z. Les protocoles sont détaillés et les références scientifiques donnent confiance.',date:'2027-01-20',visible:true},
{id:4,name:'Camille R.',rating:4,product:'Glow',text:'Super guide sur le stack beauté. J\'aurais aimé encore plus de photos avant/après mais le contenu scientifique est top.',date:'2027-01-22',visible:true},
{id:5,name:'Thomas B.',rating:5,product:'Peptides Decoded',text:'320 pages de pure valeur. Chaque peptide est décortiqué avec des études à l\'appui. Le meilleur investissement santé que j\'ai fait.',date:'2027-01-25',visible:true},
{id:6,name:'Nadia K.',rating:5,product:'GHK-Cu',text:'Enfin un guide en français sur le GHK-Cu ! Les protocoles topiques et injectables sont très bien expliqués.',date:'2027-01-27',visible:true},
{id:7,name:'Antoine P.',rating:5,product:'Semaglutide',text:'Toutes les infos sur le Semaglutide regroupées dans un seul ebook. La comparaison avec le Tirzepatide est très utile.',date:'2027-01-29',visible:true},
{id:8,name:'Émilie F.',rating:5,product:'Protège Ton Temps',text:'Ce livre a changé ma façon de voir ma journée. Les techniques sont simples mais redoutablement efficaces.',date:'2027-02-01',visible:true},
{id:9,name:'Romain G.',rating:4,product:'TB-500',text:'Bon guide sur le TB-500. Les explications sur la reconstitution m\'ont beaucoup aidé. Petit bémol : j\'aurais voulu plus de schémas.',date:'2027-02-03',visible:true},
{id:10,name:'Léa V.',rating:5,product:'Penser Comme un Millionnaire',text:'Une claque mentale ! J\'ai commencé à appliquer les principes dès le premier chapitre. Mon mindset a complètement changé.',date:'2027-02-05',visible:true},
{id:11,name:'David S.',rating:5,product:'Peptides Decoded',text:'Le guide complet vaut chaque centime. 55 peptides avec protocoles, études et stacks. C\'est la bible des peptides en français.',date:'2027-02-07',visible:true},
{id:12,name:'Clara M.',rating:5,product:'Neuroscience de la Réussite',text:'Fascinant ! Comprendre comment le cerveau fonctionne pour mieux réussir. Les exercices pratiques sont un vrai plus.',date:'2027-02-09',visible:true},
{id:13,name:'Yassine A.',rating:5,product:'Tirzepatide',text:'Guide très complet sur le Tirzepatide. La comparaison avec les autres GLP-1 m\'a aidé à mieux comprendre mes options.',date:'2027-02-10',visible:true},
{id:14,name:'Marie-Claire J.',rating:5,product:'Manger Gras pour Maigrir',text:'J\'étais sceptique au début mais les explications scientifiques sont solides. J\'ai changé ma façon de manger.',date:'2027-02-12',visible:true},
{id:15,name:'Pierre H.',rating:5,product:'KLOW',text:'Le stack à 4 peptides est bien détaillé. La partie sur KPV et l\'inflammation était exactement ce que je cherchais.',date:'2027-02-14',visible:true},
{id:16,name:'Isabelle T.',rating:4,product:'Dreamboard 2027',text:'Un bon ebook pour se recentrer sur ses objectifs. Les templates sont utiles et faciles à suivre.',date:'2027-02-16',visible:true},
{id:17,name:'Nicolas R.',rating:5,product:'Epithalon',text:'Incroyable ce qu\'on peut apprendre sur les télomères. L\'école Khavinson décryptée de manière simple et passionnante.',date:'2027-02-18',visible:true},
{id:18,name:'Fatima B.',rating:5,product:'Décoder le Comportement Humain',text:'J\'ai enfin des clés pour comprendre pourquoi les gens agissent comme ils le font. Lecture captivante du début à la fin.',date:'2027-02-20',visible:true},
{id:19,name:'Lucas W.',rating:5,product:'MK-677',text:'Le seul guide aussi complet sur le MK-677 en français. Les conseils sur la gestion de l\'appétit et l\'insuline sont précieux.',date:'2027-02-22',visible:true},
{id:20,name:'Charlotte N.',rating:5,product:'Protège Ton Temps',text:'Petit livre, grand impact. J\'ai gagné 2 heures par jour en appliquant les techniques du chapitre 3.',date:'2027-02-24',visible:true},
{id:21,name:'Maxime C.',rating:5,product:'Peptides Decoded',text:'J\'ai offert ce guide à mon médecin. Il a été impressionné par la qualité des références et la clarté des explications.',date:'2027-02-26',visible:true},
{id:22,name:'Aurélie D.',rating:5,product:'Selank',text:'Guide très bien fait sur le Selank. La comparaison avec les anxiolytiques classiques est éclairante.',date:'2027-02-28',visible:true},
{id:23,name:'Fabien L.',rating:4,product:'CJC-1295 + Ipamorelin',text:'Bon contenu sur le duo GH le plus populaire. Les explications sur la pulsatilité sont claires. J\'aurais aimé plus de témoignages.',date:'2027-03-02',visible:true},
{id:24,name:'Sarah P.',rating:5,product:'Lancer Son Business',text:'Un vrai plan d\'action pour se lancer. Pas de bla-bla motivationnel, que du concret. J\'ai lancé mon projet grâce à ce guide.',date:'2027-03-04',visible:true},
{id:25,name:'Olivier M.',rating:5,product:'Retatrutide',text:'Le triple agoniste expliqué simplement. Les résultats des études sont impressionnants et bien résumés.',date:'2027-03-06',visible:true},
{id:26,name:'Amina S.',rating:5,product:'Glow',text:'Mon ebook préféré de la collection. Le protocole beauté GHK-Cu + BPC-157 + TB-500 est génial. Ma peau a changé.',date:'2027-03-08',visible:true},
{id:27,name:'Grégoire F.',rating:5,product:'AOD-9604',text:'Court mais efficace. Tout ce qu\'il faut savoir sur l\'AOD-9604 sans les bêtises qu\'on lit partout en ligne.',date:'2027-03-10',visible:true},
{id:28,name:'Virginie H.',rating:5,product:'Habitudes et Constance',text:'Ce livre m\'a appris à construire des habitudes qui tiennent. Le système des micro-actions est brillant.',date:'2027-03-12',visible:true},
{id:29,name:'Stéphane K.',rating:5,product:'NAD+',text:'La section sur les sirtuines et le vieillissement cellulaire est passionnante. Guide très pédagogique.',date:'2027-03-14',visible:true},
{id:30,name:'Mélanie R.',rating:4,product:'Manger Sans Sucre',text:'Bons conseils pour réduire le sucre. Les alternatives proposées sont réalistes et les recettes simples.',date:'2027-03-16',visible:true},
{id:31,name:'Benjamin T.',rating:5,product:'Peptides Decoded',text:'La section sur les stacks vaut le prix du guide à elle seule. Wolverine, Glow, KLOW — tout est décrypté.',date:'2027-03-18',visible:true},
{id:32,name:'Hélène G.',rating:5,product:'BPC-157',text:'J\'ai partagé ce guide avec mon kiné. Les mécanismes de réparation sont expliqués de façon limpide.',date:'2027-03-20',visible:true},
{id:33,name:'Karim Z.',rating:5,product:'Tesofensine',text:'Je ne connaissais pas ce peptide. L\'ebook m\'a convaincu avec les études cliniques TIPO-1. Très documenté.',date:'2027-03-22',visible:true},
{id:34,name:'Pauline A.',rating:5,product:'Vaincre la Procrastination',text:'Chaque chapitre attaque la procrastination sous un angle différent. Les exercices sont concrets et applicables immédiatement.',date:'2027-03-24',visible:true},
{id:35,name:'Jérôme V.',rating:5,product:'DSIP',text:'Enfin un guide sur le sommeil peptidique. La comparaison DSIP vs Pinealon m\'a aidé à choisir.',date:'2027-03-26',visible:true},
{id:36,name:'Alexandra C.',rating:5,product:'Penser Comme un Millionnaire',text:'J\'ai surligné presque toutes les pages. Les principes sont puissants et les exemples parlants. À relire tous les mois.',date:'2027-03-28',visible:true},
{id:37,name:'Éric N.',rating:5,product:'Thymalin',text:'L\'école Khavinson est fascinante. Ce guide rend accessible 40 ans de recherche russe sur l\'immunité.',date:'2027-03-30',visible:true},
{id:38,name:'Céline B.',rating:4,product:'Wolverine',text:'Très bon guide sur le stack régénération. Juste un peu court à mon goût mais l\'essentiel est là.',date:'2027-04-01',visible:true},
{id:39,name:'Damien F.',rating:5,product:'Peptides Decoded',text:'J\'ai lu beaucoup de livres sur les peptides en anglais. Celui-ci est le meilleur en français, et de loin.',date:'2027-04-03',visible:true},
{id:40,name:'Sandrine M.',rating:5,product:'Neuroscience de la Réussite',text:'Ce n\'est pas un énième livre de développement personnel. C\'est de la vraie neuroscience appliquée. Bravo.',date:'2027-04-05',visible:true},
{id:41,name:'Philippe D.',rating:5,product:'SS-31',text:'La protection mitochondriale expliquée simplement. Les essais TAZPOWER sont bien résumés. Guide solide.',date:'2027-04-07',visible:true},
{id:42,name:'Laure K.',rating:5,product:'Glow',text:'J\'utilise le protocole Glow depuis 3 mois. Ce guide m\'a donné la confiance pour commencer. Résultats visibles.',date:'2027-04-09',visible:true},
{id:43,name:'Vincent P.',rating:5,product:'Lancer Son Business',text:'Le chapitre sur la création de contenu est excellent. J\'ai doublé mon audience en suivant les conseils.',date:'2027-04-11',visible:true},
{id:44,name:'Nathalie L.',rating:4,product:'Muscle Sous GLP-1',text:'Guide utile pour préserver la masse musculaire pendant un traitement GLP-1. Bon complément au guide principal.',date:'2027-04-13',visible:true},
{id:45,name:'Adrien R.',rating:5,product:'Semax',text:'Le nootropique russe enfin expliqué en détail. BDNF, NGF, les mécanismes sont clairs et les protocoles précis.',date:'2027-04-15',visible:true},
{id:46,name:'Julie S.',rating:5,product:'Décoder le Comportement Humain',text:'J\'utilise ces techniques au quotidien maintenant. Comprendre les gens est devenu un superpouvoir.',date:'2027-04-17',visible:true},
{id:47,name:'François G.',rating:5,product:'MOTS-c',text:'L\'exercice en seringue — le concept est fascinant. L\'ebook est court mais chaque page compte.',date:'2027-04-19',visible:true},
{id:48,name:'Manon T.',rating:5,product:'Protège Ton Temps',text:'J\'ai recommandé cet ebook à toute mon équipe. Simple, efficace, transformateur. Le rapport qualité/prix est imbattable.',date:'2027-04-21',visible:true},
{id:49,name:'Christophe H.',rating:5,product:'Peptides Decoded',text:'Après avoir lu ce guide, j\'ai pu avoir une conversation éclairée avec mon endocrinologue. C\'est le niveau de qualité.',date:'2027-04-23',visible:true},
{id:50,name:'Émeline W.',rating:5,product:'Habitudes et Constance',text:'Le système des 21 jours est redoutablement efficace. J\'ai enfin réussi à installer une routine matinale.',date:'2027-04-25',visible:true}
];
