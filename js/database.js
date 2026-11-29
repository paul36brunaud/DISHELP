// ==========================
//  INGREDIENTS (partie 1/5)
// ==========================
const INGREDIENTS_DB = [
  // Légumes (exemples courants + variétés)
  "Carotte","Pomme de terre","Courgette","Poivron rouge","Poivron vert","Tomate","Tomate cerise",
  "Oignon","Oignon jaune","Oignon rouge","Échalote","Ail","Brocoli","Chou-fleur","Épinards","Roquette",
  "Laitue","Concombre","Batavia","Frisée","Endive","Fenouil","Céleri","Céleri-rave","Navet","Betterave","Olives",
  "Patate douce","Aubergine","Champignon de Paris","Champignons shiitake","Asperge","Maïs",
  "Haricots verts","Petits pois","Pois mange-tout","Courge","Potimarron","Kale","Chou frisé",

  // Fruits
  "Pomme","Poire","Banane","Orange","Mandarine","Clémentine","Pamplemousse","Citron","Citron vert",
  "Fraise","Framboise","Myrtille","Mûre","Raisin","Kiwi","Ananas","Mangue","Papaye","Abricot","Cerise",
  "Pêche","Nectarine","Prune","Melon","Pastèque","Avocat","Tomatillo",

  // Viandes & volailles
  "Poulet","Filet de poulet","Cuisses de poulet","Dinde","Canard","Porc","Filet de porc","Bœuf",
  "Bœuf haché","Steak","Agneau","Veau","Charcuterie","Jambon","Bacon","Lardons",

  // Poissons & fruits de mer
  "Saumon","Thon","Cabillaud","Colin","Maquereau","Sardine","Truite","Crevettes","Crevette rose",
  "Langoustine","Moules","Coquilles Saint-Jacques","Calamars","Seiche","Palourde",

  // Féculents / céréales
  "Riz blanc","Riz complet","Basmati","Jasmin","Riz basmati","Riz jasmin","Pâtes","Pâtes sèches","Pâtes fraîches","Spaghetti","Penne",
  "Riz sauvage","Riz arborio","Quinoa","Couscous","Boulgour","Orge","Semoule","Pain","Pain complet","Baguette",
  "Tortilla","Polenta","Pommes de terre (purée)","Nouilles",

  // Légumineuses
  "Lentilles vertes","Lentilles corail","Pois chiches","Haricots rouges","Haricots blancs","Soja",
  "Fèves","Pois cassés","Haricots noirs",

  // Produits laitiers & substituts
  "Lait","Lait d'amande","Lait de soja","Beurre","Crème fraîche","Fromage râpé","Parmesan",
  "Fromage de chèvre","Ricotta","Mozzarella","Feta","Yaourt nature","Fromage blanc","Fromage frais",

  // Œufs & substituts
  "Œufs","Blanc d'œuf","Jaune d'œuf","Tofu",

  // Épices, condiments & aromates
  "Sel","Poivre","Poivre noir","Paprika","Cumin","Curcuma","Gingembre","Cannelle","Noix de muscade",
  "Coriandre (moulu)","Coriandre fraîche","Basilic frais","Thym","Romarin","Laurier","Aneth","Herbes de Provence",
  "Persil","Ciboulette","Menthe","Origan","Piment","Flocons de piment","Sriracha","Bouillon cube",

  // Huiles & vinaigres & sauces
  "Huile d'olive","Huile de tournesol","Huile de sésame","Vinaigre balsamique","Vinaigre de cidre",
  "Sauce soja","Sauce poisson","Ketchup","Moutarde","Mayonnaise","Aïoli","Tahini",

  // Sucre, farines & produits de boulangerie
  "Farine de blé","Farine de riz","Sucre","Cassonade","Sucre glace","Levure chimique","Levure de boulanger",
  "Poudre à lever","Bicarbonate de soude","Chocolat noir","Cacao en poudre","Flocons d'avoine",

  // Conserves & bocaux
  "Tomates concassées","Tomates concassées (boîte)","Concentré de tomate","Maïs en boîte","Pois chiches en boîte",
  "Haricots rouges en boîte","Thon en boîte","Sardines en boîte",

  // Boissons & autres
  "Café","Thé","Bouillon de volaille","Bouillon de légumes","Vin rouge","Vin blanc","Lait concentré",

  // Sauces internationales & ingrédients du monde
  "Curry en poudre","Curry rouge (pâte)","Miso","Kimchi","Nori (algue)","Wasabi","Gochujang",
  "Coco râpé","Lait de coco","Galanga","Citronnelle",

  // Fruits secs, graines, noix
  "Amande","Noix","Noisette","Pistache","Noix de cajou","Graines de tournesol","Graines de sésame",
  "Graines de chia","Graines de lin","Pignons de pin","Raisins secs","Abricots secs",

  // Divers utiles
  "Miel","Sirop d'érable","Confiture","Gelée","Fromage fondu","Crème liquide","Crème épaisse","Eau",
  "Gélatine","Agar-agar","Chapelure","Moutarde à l'ancienne","Sauce Worcestershire",
  "Pâte brisée","Pâte feuilletée","Poireau","Vanille"
];

// Export partiel (sera complété dans la dernière partie)
// ===========================
//  RECIPES (partie 2/5)
// ===========================
const RECIPES_DB = [
  {
    name: "Pâtes carbonara",
    ingredients: ["Pâtes","Beurre","Crème fraîche","Lardons","Parmesan","Sel","Poivre","Œufs"],
    time: 20,
    estimatedCostPerPerson: 4.25,
    utensils: ["Casserole","Poêle","Saladier","Fouet"],
    steps: [
      "Cuire les pâtes al dente dans une grande casserole d'eau salée.",
      "Pendant ce temps, faire revenir les lardons dans une poêle.",
      "Battre les œufs avec la crème et le parmesan.",
      "Mélanger les pâtes égouttées avec les lardons et la sauce œufs-crème hors du feu.",
      "Assaisonner et servir immédiatement."
    ],
    tags: ["italienne","rapide"],
    allergens: ["Œufs","Lait"]
  },
  {
    name: "Salade de poulet",
    ingredients: ["Poulet","Laitue","Tomate","Concombre","Huile d'olive","Vinaigre balsamique","Sel","Poivre"],
    time: 15,
    estimatedCostPerPerson: 4.75,
    utensils: ["Poêle","Bol","Couteau"],
    steps: [
      "Cuire le poulet à la poêle, assaisonner et laisser refroidir.",
      "Couper les légumes et mélanger avec la laitue.",
      "Découper le poulet et ajouter à la salade. Assaisonner."
    ],
    tags: ["salade","léger","rapide"],
    allergens: []
  },
  {
    name: "Omelette aux légumes",
    ingredients: ["Œufs","Lait","Carotte","Courgette","Oignon","Beurre","Sel","Poivre"],
    time: 10,
    estimatedCostPerPerson: 2.5,
    utensils: ["Poêle","Bol","Fouet"],
    steps: ["Couper la carotte et la courgette en petits dés, émincer l'oignon.", "Faire revenir les légumes dans le beurre 5 minutes.", "Battre les œufs avec le lait, saler et poivrer.", "Verser sur les légumes, cuire à feu doux jusqu'à prise.", "Plier l'omelette et servir chaud."],
    tags: ["rapide","végétarien"],
    allergens: ["Œufs","Lait"]
  },
  {
    name: "Riz sauté aux légumes",
    ingredients: ["Riz blanc","Carotte","Oignon","Courgette","Petits pois","Sauce soja","Huile d'olive","Sel"],
    time: 20,
    estimatedCostPerPerson: 2.25,
    utensils: ["Casserole","Poêle","Spatule"],
    steps: ["Cuire le riz blanc, l'étaler et laisser refroidir.", "Couper la carotte, l'oignon et la courgette en dés.", "Faire sauter les légumes dans l'huile d'olive.", "Ajouter le riz et la sauce soja, faire sauter 3 minutes.", "Assaisonner et servir chaud."],
    tags: ["végétarien","vegan","asiatique"],
    allergens: ["Soja"]
  },
  {
    name: "Saumon grillé au four",
    ingredients: ["Saumon","Citron","Huile d'olive","Sel","Poivre","Aneth"],
    time: 25,
    estimatedCostPerPerson: 6.5,
    utensils: ["Four","Plaque","Papier cuisson"],
    steps: ["Préchauffer le four à 200°C.", "Assaisonner le saumon de sel, poivre et aneth.", "Arroser d'un filet de citron et d'huile d'olive.", "Cuire 12 à 15 minutes au four.", "Servir avec un quartier de citron."],
    tags: ["rapide","poisson"],
    allergens: ["Poissons"]
  },
  // ---> Ajoute ici d'autres recettes : soupes, desserts, plats du monde, végétariennes, vegan, sans gluten...
  {
    name: "Soupe de lentilles",
    ingredients: ["Lentilles vertes","Carotte","Oignon","Ail","Bouillon de légumes","Tomates concassées","Sel","Poivre"],
    time: 40,
    estimatedCostPerPerson: 2,
    utensils: ["Casserole","Mixeur (optionnel)"],
    steps: [
      "Faire revenir oignon et ail, ajouter carotte et lentilles.",
      "Couvrir d'eau et ajouter le bouillon, cuire 30 min.",
      "Mixer si désiré et assaisonner."
    ],
    tags: ["vegan","soupe"],
    allergens: []
  },
  {
    name: "Tartines avocat œuf",
    ingredients: ["Pain","Avocat","Œufs","Sel","Poivre","Citron","Huile d'olive"],
    time: 12,
    estimatedCostPerPerson: 3,
    utensils: ["Poêle","Toaster","Couteau"],
    steps: ["Toaster les tranches de pain.", "Écraser l'avocat avec le jus de citron, saler et poivrer.", "Cuire l'œuf au plat dans un peu d'huile.", "Tartiner le pain d'avocat, déposer l'œuf.", "Servir immédiatement."],
    tags: ["petit déjeuner","rapide"],
    allergens: ["Œufs"]
  },
  {
    name: "Poulet rôti aux herbes",
    ingredients: ["Poulet","Huile d'olive","Thym","Romarin","Sel","Poivre","Ail","Citron"],
    time: 90,
    estimatedCostPerPerson: 5.5,
    utensils: ["Four","Plat à rôtir"],
    steps: ["Préchauffer le four à 180°C.", "Frotter le poulet avec l'huile d'olive, le thym, le romarin, l'ail, le sel et le poivre.", "Déposer dans un plat avec le citron coupé en quartiers.", "Rôtir 1h15 en arrosant régulièrement.", "Laisser reposer 10 minutes avant de découper."],
    tags: ["classique","confort"],
    allergens: []
  },
  {
    name: "Quinoa bowl légumes rôtis",
    ingredients: ["Quinoa","Courgette","Poivron rouge","Patate douce","Huile d'olive","Sel","Poivre","Feta"],
    time: 35,
    estimatedCostPerPerson: 4,
    utensils: ["Four","Casserole"],
    steps: [
      "Cuire le quinoa.",
      "Rôtir les légumes au four avec huile et sel.",
      "Assembler le bowl avec quinoa, légumes et feta."
    ],
    tags: ["santé","végétarien"],
    allergens: ["Lait"]
  },
  {
    name: "Pancakes rapides",
    ingredients: ["Farine de blé","Lait","Œufs","Sucre","Levure chimique","Beurre","Sel"],
    time: 15,
    estimatedCostPerPerson: 2,
    utensils: ["Poêle","Saladier","Fouet"],
    steps: ["Mélanger la farine, le sucre, la levure et le sel.", "Ajouter les œufs, le lait et le beurre fondu, fouetter.", "Laisser reposer la pâte 5 minutes.", "Cuire des disques à la poêle jusqu'à formation de bulles.", "Retourner, dorer et servir avec du sirop."],
    tags: ["petit déjeuner","sucré"],
    allergens: ["Gluten","Œufs","Lait"]
  },
  {
    name: "Ratatouille provençale",
    ingredients: ["Courgette","Aubergine","Tomate","Poivron rouge","Oignon jaune","Ail","Huile d'olive","Thym","Sel","Poivre"],
    time: 45,
    estimatedCostPerPerson: 3,
    utensils: ["Cocotte","Couteau","Planche à découper"],
    steps: ["Couper les légumes en morceaux réguliers.","Faire revenir l'oignon et l'ail dans l'huile d'olive.","Ajouter les légumes et le thym, couvrir et laisser mijoter 35 minutes en remuant de temps en temps.","Rectifier l'assaisonnement et servir chaud ou tiède."],
    tags: ["végétarien","vegan","sans gluten","français","économique"],
    allergens: []
  },
  {
    name: "Curry de pois chiches",
    ingredients: ["Pois chiches","Lait de coco","Tomates concassées","Oignon jaune","Ail","Curry en poudre","Huile d'olive","Riz blanc","Sel"],
    time: 30,
    estimatedCostPerPerson: 3.25,
    utensils: ["Casserole","Poêle","Cuillère en bois"],
    steps: ["Cuire le riz dans une casserole d'eau salée.","Faire revenir l'oignon, l'ail et le curry quelques minutes.","Ajouter les pois chiches, les tomates et le lait de coco.","Laisser mijoter 20 minutes et servir avec le riz."],
    tags: ["végétarien","vegan","sans gluten","indien","économique"],
    allergens: []
  },
  {
    name: "Chili sin carne",
    ingredients: ["Haricots rouges","Maïs","Tomates concassées","Poivron rouge","Oignon jaune","Ail","Cumin","Riz blanc","Huile d'olive"],
    time: 35,
    estimatedCostPerPerson: 2.8,
    utensils: ["Cocotte","Casserole","Cuillère en bois"],
    steps: ["Cuire le riz à part.","Faire revenir l'oignon, l'ail et le poivron dans un peu d'huile.","Ajouter les haricots, le maïs, les tomates et le cumin.","Laisser mijoter 25 minutes et servir avec le riz."],
    tags: ["végétarien","vegan","sans gluten","épicé","économique"],
    allergens: []
  },
  {
    name: "Salade de quinoa méditerranéenne",
    ingredients: ["Quinoa","Tomate","Concombre","Feta","Citron","Huile d'olive","Persil","Sel","Poivre"],
    time: 25,
    estimatedCostPerPerson: 3.75,
    utensils: ["Casserole","Saladier","Couteau"],
    steps: ["Cuire le quinoa puis le laisser refroidir.","Couper la tomate et le concombre en dés.","Mélanger avec le quinoa, la feta émiettée, le persil, le citron et l'huile.","Assaisonner et servir frais."],
    tags: ["salade","végétarien","santé","méditerranéen"],
    allergens: ["Lait"]
  },
  {
    name: "Gratin dauphinois",
    ingredients: ["Pomme de terre","Crème fraîche","Lait","Ail","Noix de muscade","Sel","Poivre"],
    time: 75,
    estimatedCostPerPerson: 2.5,
    utensils: ["Four","Plat à gratin","Couteau"],
    steps: ["Préchauffer le four à 160°C.","Éplucher et couper les pommes de terre en fines rondelles.","Frotter un plat avec l'ail, disposer les pommes de terre et verser le mélange crème-lait assaisonné.","Cuire environ une heure jusqu'à ce que le dessus soit doré et les pommes de terre tendres."],
    tags: ["végétarien","français","confort"],
    allergens: ["Lait"]
  },
  {
    name: "Soupe de tomates et basilic",
    ingredients: ["Tomates concassées","Oignon jaune","Ail","Bouillon de légumes","Basilic frais","Huile d'olive","Sel","Poivre"],
    time: 30,
    estimatedCostPerPerson: 2,
    utensils: ["Casserole","Mixeur plongeant"],
    steps: ["Faire revenir l'oignon et l'ail dans l'huile.","Ajouter les tomates et le bouillon, puis laisser mijoter 20 minutes.","Mixer jusqu'à obtenir une soupe lisse.","Ajouter le basilic, saler, poivrer et servir."],
    tags: ["soupe","végétarien","vegan","sans gluten","économique"],
    allergens: []
  },
  {
    name: "Dahl de lentilles corail",
    ingredients: ["Lentilles corail","Lait de coco","Tomates concassées","Oignon jaune","Ail","Gingembre","Curry en poudre","Riz basmati"],
    time: 35,
    estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Cuillère en bois"],
    steps: ["Rincer les lentilles corail.","Faire revenir l'oignon, l'ail, le gingembre et le curry.","Ajouter lentilles, tomates, lait de coco et un verre d'eau.","Cuire 25 minutes à feu doux et servir avec le riz basmati."],
    tags: ["végétarien","vegan","sans gluten","indien","économique"],
    allergens: []
  },
  {
    name: "Tacos aux haricots noirs",
    ingredients: ["Haricots noirs","Tortilla","Avocat","Tomate","Maïs","Citron vert","Cumin","Huile d'olive"],
    time: 25,
    estimatedCostPerPerson: 3.5,
    utensils: ["Poêle","Bol","Couteau"],
    steps: ["Réchauffer les haricots avec le cumin et un filet d'huile.","Couper l'avocat et la tomate, puis mélanger avec le maïs et le citron vert.","Réchauffer les tortillas à la poêle.","Garnir les tortillas et servir immédiatement."],
    tags: ["végétarien","vegan","mexicain","rapide"],
    allergens: ["Gluten"]
  },
  {
    name: "Shakshuka aux poivrons",
    ingredients: ["Œufs","Tomates concassées","Poivron rouge","Oignon jaune","Ail","Cumin","Paprika","Huile d'olive"],
    time: 30,
    estimatedCostPerPerson: 3,
    utensils: ["Poêle","Couteau"],
    steps: ["Faire revenir l'oignon et le poivron avec l'huile.","Ajouter l'ail, le cumin, le paprika et les tomates, puis mijoter 15 minutes.","Creuser des cavités, casser les œufs dedans et couvrir.","Cuire jusqu'à ce que les blancs soient pris et servir chaud."],
    tags: ["végétarien","sans gluten","brunch","rapide"],
    allergens: ["Œufs"]
  },
  {
    name: "Risotto aux champignons",
    ingredients: ["Riz arborio","Champignon de Paris","Oignon jaune","Bouillon de légumes","Parmesan","Beurre","Huile d'olive"],
    time: 40,
    estimatedCostPerPerson: 4,
    utensils: ["Casserole","Poêle","Louche"],
    steps: ["Faire revenir l'oignon et les champignons dans une poêle.","Ajouter le riz et mélanger jusqu'à ce qu'il soit nacré.","Verser le bouillon chaud louche par louche en remuant jusqu'à absorption.","Quand le riz est crémeux, incorporer beurre et parmesan."],
    tags: ["végétarien","italien","confort"],
    allergens: ["Lait"]
  },
  {
    name: "Cabillaud citronné et légumes",
    ingredients: ["Cabillaud","Citron","Brocoli","Pomme de terre","Huile d'olive","Persil","Sel","Poivre"],
    time: 35,
    estimatedCostPerPerson: 6.25,
    utensils: ["Four","Plaque","Casserole"],
    steps: ["Préchauffer le four à 190°C et couper les pommes de terre en morceaux.","Enfourner les pommes de terre huilées 20 minutes.","Ajouter le cabillaud et le citron sur la plaque pour les 12 dernières minutes.","Cuire le brocoli à part et servir avec le persil."],
    tags: ["poisson","santé","sans gluten"],
    allergens: ["Poissons"]
  },
  {
    name: "Boulettes de bœuf sauce tomate",
    ingredients: ["Bœuf haché","Œufs","Chapelure","Tomates concassées","Oignon jaune","Ail","Origan","Pâtes sèches"],
    time: 45,
    estimatedCostPerPerson: 5,
    utensils: ["Saladier","Poêle","Casserole"],
    steps: ["Mélanger le bœuf avec l'œuf, la chapelure et l'origan, puis former des boulettes.","Faire dorer les boulettes à la poêle.","Ajouter l'oignon, l'ail et les tomates, puis mijoter 25 minutes.","Cuire les pâtes et servir avec la sauce."],
    tags: ["viande","italien","famille"],
    allergens: ["Œufs","Gluten"]
  },
  {
    name: "Poulet coco au curry",
    ingredients: ["Poulet","Lait de coco","Curry en poudre","Oignon jaune","Ail","Riz basmati","Huile d'olive","Sel"],
    time: 35,
    estimatedCostPerPerson: 4.5,
    utensils: ["Poêle","Casserole"],
    steps: ["Cuire le riz basmati.","Faire revenir l'oignon et l'ail, puis ajouter le poulet en morceaux.","Saupoudrer de curry, verser le lait de coco et laisser mijoter 20 minutes.","Servir le poulet avec le riz."],
    tags: ["viande","asiatique","sans gluten"],
    allergens: []
  },
  {
    name: "Salade de fruits frais",
    ingredients: ["Pomme","Banane","Orange","Fraise","Citron","Menthe"],
    time: 15,
    estimatedCostPerPerson: 2.5,
    utensils: ["Saladier","Couteau","Planche à découper"],
    steps: ["Laver et éplucher les fruits si nécessaire.","Couper les fruits en morceaux et les mettre dans un saladier.","Arroser de jus de citron, ajouter la menthe ciselée et mélanger.","Réserver au frais avant de servir."],
    tags: ["dessert","végétarien","vegan","sans gluten","sans lactose","santé"],
    allergens: []
  },
  {
    name: "Smoothie banane et fraise",
    ingredients: ["Banane","Fraise","Yaourt nature","Lait","Miel"],
    time: 5,
    estimatedCostPerPerson: 1.75,
    utensils: ["Mixeur","Verre"],
    steps: ["Équeuter les fraises et couper la banane.","Mixer les fruits avec le yaourt, le lait et le miel.","Ajuster la texture avec un peu de lait et servir frais."],
    tags: ["boisson","petit déjeuner","végétarien","rapide"],
    allergens: ["Lait"]
  },
  {
    name: "Yaourt nature aux fruits",
    ingredients: ["Yaourt nature","Pomme","Banane","Miel","Graines de chia"],
    time: 5,
    estimatedCostPerPerson: 1.5,
    utensils: ["Bol","Couteau"],
    steps: ["Couper la pomme et la banane en petits morceaux.","Verser le yaourt dans un bol et ajouter les fruits.","Terminer avec le miel et les graines de chia."],
    tags: ["dessert","petit déjeuner","végétarien","rapide"],
    allergens: ["Lait"]
  },
  {
    name: "Purée de pommes de terre",
    ingredients: ["Pomme de terre","Lait","Beurre","Noix de muscade","Sel","Poivre"],
    time: 35,
    estimatedCostPerPerson: 1.75,
    utensils: ["Casserole","Presse-purée"],
    steps: ["Éplucher les pommes de terre, les couper et les cuire 20 minutes dans l'eau salée.","Les égoutter puis les écraser au presse-purée.","Incorporer le lait chaud et le beurre.","Assaisonner avec sel, poivre et muscade."],
    tags: ["accompagnement","végétarien","français","économique"],
    allergens: ["Lait"]
  },
  {
    name: "Pâtes au pesto et tomates",
    ingredients: ["Pâtes sèches","Basilic frais","Parmesan","Ail","Huile d'olive","Tomate","Pignons de pin"],
    time: 20,
    estimatedCostPerPerson: 3.5,
    utensils: ["Casserole","Mixeur","Poêle"],
    steps: ["Cuire les pâtes dans une casserole d'eau salée.","Mixer le basilic, le parmesan, l'ail, les pignons et l'huile pour obtenir le pesto.","Couper les tomates et les faire revenir brièvement.","Mélanger les pâtes égouttées avec le pesto et les tomates."],
    tags: ["végétarien","italien","rapide"],
    allergens: ["Lait","Fruits à coque","Gluten"]
  },
  {
    name: "Poêlée de légumes et tofu",
    ingredients: ["Tofu","Brocoli","Carotte","Poivron rouge","Sauce soja","Gingembre","Huile de sésame","Riz blanc"],
    time: 30,
    estimatedCostPerPerson: 3.75,
    utensils: ["Poêle","Casserole","Spatule"],
    steps: ["Cuire le riz et réserver.","Couper le tofu et les légumes en morceaux.","Faire dorer le tofu dans l'huile, puis ajouter les légumes et le gingembre.","Ajouter la sauce soja, faire sauter quelques minutes et servir avec le riz."],
    tags: ["végétarien","vegan","asiatique","santé"],
    allergens: ["Soja","Sésame"]
  },
  {
    name: "Compote pomme-cannelle",
    ingredients: ["Pomme","Cannelle","Citron"],
    time: 25,
    estimatedCostPerPerson: 1.25,
    utensils: ["Casserole","Mixeur plongeant"],
    steps: ["Éplucher et couper les pommes en morceaux.","Les mettre dans une casserole avec un fond d'eau et un filet de citron.","Cuire à couvert 20 minutes avec la cannelle.","Écraser ou mixer selon la texture souhaitée et laisser refroidir."],
    tags: ["dessert","végétarien","vegan","sans gluten","sans lactose","économique"],
    allergens: []
  },
  {
    name: "Quiche lorraine",
    ingredients: ["Pâte brisée","Lardons","Œufs","Crème fraîche","Lait","Fromage râpé","Noix de muscade","Poivre"],
    time: 55, estimatedCostPerPerson: 3.75,
    utensils: ["Four","Moule à tarte","Saladier","Fouet"],
    steps: ["Préchauffer le four à 180°C et foncer le moule avec la pâte.","Faire dorer les lardons à la poêle puis les répartir sur la pâte.","Fouetter les œufs avec la crème, le lait, la muscade et le poivre.","Verser dans le moule, ajouter le fromage et cuire 35 minutes."],
    tags: ["français","famille","déjeuner"], allergens: ["Gluten","Œufs","Lait"]
  },
  {
    name: "Croque-monsieur gratiné",
    ingredients: ["Pain","Jambon","Fromage râpé","Beurre","Lait","Farine de blé","Noix de muscade"],
    time: 20, estimatedCostPerPerson: 2.75,
    utensils: ["Four","Casserole","Fouet","Plaque"],
    steps: ["Faire fondre le beurre, ajouter la farine puis le lait en fouettant pour obtenir une béchamel.","Garnir le pain de jambon et de fromage, refermer puis napper de béchamel.","Ajouter un peu de fromage râpé et faire gratiner 8 à 10 minutes."],
    tags: ["français","rapide","déjeuner"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Hachis parmentier",
    ingredients: ["Bœuf haché","Pomme de terre","Lait","Beurre","Oignon jaune","Bouillon de volaille","Fromage râpé","Poivre"],
    time: 55, estimatedCostPerPerson: 4.25,
    utensils: ["Casserole","Poêle","Plat à gratin","Presse-purée"],
    steps: ["Cuire les pommes de terre dans l'eau, puis les écraser avec le lait et le beurre.","Faire revenir l'oignon, ajouter le bœuf et un peu de bouillon puis cuire jusqu'à ce qu'il soit doré.","Étaler la viande dans un plat, couvrir de purée et parsemer de fromage.","Faire gratiner 20 minutes à 200°C."],
    tags: ["français","famille","confort"], allergens: ["Lait"]
  },
  {
    name: "Bœuf bourguignon facile",
    ingredients: ["Bœuf","Vin rouge","Carotte","Oignon jaune","Champignon de Paris","Ail","Bouillon cube","Farine de blé","Huile d'olive"],
    time: 150, estimatedCostPerPerson: 7.5,
    utensils: ["Cocotte","Couteau","Planche à découper"],
    steps: ["Fariner légèrement les morceaux de bœuf et les faire dorer dans la cocotte.","Ajouter l'oignon, l'ail et les carottes en rondelles, puis faire revenir quelques minutes.","Verser le vin rouge et le bouillon, couvrir et laisser mijoter à feu doux 2 heures.","Ajouter les champignons pour les 25 dernières minutes et servir bien chaud."],
    tags: ["français","traditionnel","confort"], allergens: ["Gluten","Sulfites"]
  },
  {
    name: "Soupe poireaux-pommes de terre",
    ingredients: ["Poireau","Pomme de terre","Oignon jaune","Bouillon de légumes","Crème fraîche","Beurre","Sel","Poivre"],
    time: 40, estimatedCostPerPerson: 2.25,
    utensils: ["Casserole","Couteau","Mixeur plongeant"],
    steps: ["Laver et émincer les poireaux, l'oignon et les pommes de terre.","Faire fondre le beurre, ajouter les légumes puis le bouillon.","Cuire à couvert 25 minutes, mixer et incorporer la crème.","Saler, poivrer et servir avec du pain."],
    tags: ["soupe","français","végétarien","confort"], allergens: ["Lait"]
  },
  {
    name: "Tarte tomate-moutarde",
    ingredients: ["Pâte feuilletée","Tomate","Moutarde","Fromage râpé","Herbes de Provence","Huile d'olive"],
    time: 40, estimatedCostPerPerson: 2.5,
    utensils: ["Four","Moule à tarte","Couteau"],
    steps: ["Préchauffer le four à 190°C et dérouler la pâte dans le moule.","Étaler une fine couche de moutarde, puis disposer les tomates en rondelles.","Parsemer de fromage et d'herbes, arroser d'un filet d'huile.","Cuire 25 à 30 minutes jusqu'à ce que la pâte soit dorée."],
    tags: ["français","végétarien","déjeuner"], allergens: ["Gluten","Lait","Moutarde"]
  },
  {
    name: "Lasagnes à la bolognaise",
    ingredients: ["Pâtes fraîches","Bœuf haché","Tomates concassées","Oignon jaune","Ail","Lait","Beurre","Farine de blé","Fromage râpé"],
    time: 75, estimatedCostPerPerson: 5.25,
    utensils: ["Four","Plat à gratin","Poêle","Casserole","Fouet"],
    steps: ["Faire revenir l'oignon, l'ail et le bœuf, ajouter les tomates et mijoter 20 minutes.","Préparer une béchamel avec le beurre, la farine et le lait.","Alterner dans le plat les feuilles de pâtes, la sauce tomate et la béchamel.","Couvrir de fromage et cuire 35 minutes à 180°C."],
    tags: ["italien","famille","confort"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Spaghetti bolognaise",
    ingredients: ["Spaghetti","Bœuf haché","Tomates concassées","Concentré de tomate","Oignon jaune","Ail","Origan","Parmesan"],
    time: 40, estimatedCostPerPerson: 4.5,
    utensils: ["Casserole","Poêle","Râpe"],
    steps: ["Cuire les spaghetti dans une grande casserole d'eau bouillante salée.","Faire revenir l'oignon et l'ail, ajouter le bœuf et le faire dorer.","Ajouter les tomates, le concentré et l'origan puis laisser mijoter 20 minutes.","Servir la sauce sur les pâtes avec du parmesan râpé."],
    tags: ["italien","famille","classique"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Macaronis au fromage",
    ingredients: ["Pâtes sèches","Lait","Beurre","Farine de blé","Fromage râpé","Noix de muscade"],
    time: 30, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Plat à gratin","Fouet"],
    steps: ["Cuire les pâtes al dente et les égoutter.","Faire fondre le beurre, incorporer la farine puis le lait en fouettant.","Ajouter le fromage et la muscade, puis mélanger avec les pâtes.","Faire gratiner 10 minutes sous le gril si désiré."],
    tags: ["végétarien","américain","confort"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Pâtes au thon et tomate",
    ingredients: ["Pâtes sèches","Thon en boîte","Tomates concassées","Oignon jaune","Ail","Huile d'olive","Persil"],
    time: 25, estimatedCostPerPerson: 3.25,
    utensils: ["Casserole","Poêle","Passoire"],
    steps: ["Cuire les pâtes dans l'eau bouillante salée.","Faire revenir l'oignon et l'ail dans l'huile, puis ajouter les tomates.","Laisser mijoter 10 minutes, incorporer le thon égoutté et le persil.","Mélanger avec les pâtes et servir chaud."],
    tags: ["italien","rapide","poisson"], allergens: ["Gluten","Poissons"]
  },
  {
    name: "Paella familiale",
    ingredients: ["Riz arborio","Poulet","Crevettes","Moules","Petits pois","Poivron rouge","Tomates concassées","Bouillon de volaille","Paprika"],
    time: 55, estimatedCostPerPerson: 7.5,
    utensils: ["Grande poêle","Casserole","Cuillère en bois"],
    steps: ["Faire dorer les morceaux de poulet et le poivron dans une grande poêle.","Ajouter le riz, le paprika, les tomates et le bouillon chaud.","Cuire à feu doux sans trop remuer, puis ajouter les petits pois, les crevettes et les moules.","Poursuivre la cuisson jusqu'à ce que le riz soit tendre et les fruits de mer cuits."],
    tags: ["espagnol","famille","poisson"], allergens: ["Crustacés","Mollusques"]
  },
  {
    name: "Couscous aux légumes",
    ingredients: ["Couscous","Pois chiches","Carotte","Courgette","Navet","Tomates concassées","Oignon jaune","Cumin","Bouillon de légumes"],
    time: 45, estimatedCostPerPerson: 3.5,
    utensils: ["Casserole","Saladier","Couteau"],
    steps: ["Faire revenir l'oignon et le cumin dans une grande casserole.","Ajouter les carottes, navets, courgettes, tomates et bouillon, puis mijoter 30 minutes.","Ajouter les pois chiches rincés et réchauffer 5 minutes.","Verser de l'eau bouillante sur la semoule, couvrir 5 minutes puis égrainer à la fourchette."],
    tags: ["maghrébin","végétarien","vegan","famille"], allergens: ["Gluten"]
  },
  {
    name: "Fajitas de poulet",
    ingredients: ["Poulet","Tortilla","Poivron rouge","Oignon rouge","Avocat","Citron vert","Paprika","Cumin"],
    time: 25, estimatedCostPerPerson: 4,
    utensils: ["Poêle","Couteau","Planche à découper"],
    steps: ["Émincer le poulet et les légumes, puis assaisonner le poulet de paprika et cumin.","Faire dorer le poulet à la poêle, ajouter les poivrons et l'oignon et cuire 8 minutes.","Écraser l'avocat avec le jus de citron vert.","Garnir les tortillas chaudes avec le poulet et la purée d'avocat."],
    tags: ["mexicain","rapide","famille"], allergens: ["Gluten"]
  },
  {
    name: "Curry thaï de légumes",
    ingredients: ["Lait de coco","Curry rouge (pâte)","Brocoli","Poivron rouge","Carotte","Tofu","Riz jasmin","Huile de sésame"],
    time: 35, estimatedCostPerPerson: 4.25,
    utensils: ["Wok","Casserole","Spatule"],
    steps: ["Cuire le riz jasmin et réserver.","Faire revenir la pâte de curry dans un peu d'huile de sésame.","Ajouter le tofu et les légumes en morceaux, puis verser le lait de coco.","Laisser mijoter 15 minutes et servir avec le riz."],
    tags: ["thaï","végétarien","vegan","épicé"], allergens: ["Soja","Sésame"]
  },
  {
    name: "Moussaka grecque",
    ingredients: ["Aubergine","Bœuf haché","Tomates concassées","Oignon jaune","Ail","Lait","Beurre","Farine de blé","Œufs","Fromage râpé"],
    time: 80, estimatedCostPerPerson: 5.5,
    utensils: ["Four","Plat à gratin","Poêle","Casserole"],
    steps: ["Couper les aubergines en tranches et les faire dorer au four avec un peu d'huile.","Faire revenir oignon, ail et bœuf, ajouter les tomates puis mijoter 20 minutes.","Préparer une béchamel, laisser tiédir puis incorporer les œufs battus.","Monter aubergines, viande et béchamel dans un plat et cuire 35 minutes à 180°C."],
    tags: ["grec","famille","confort"], allergens: ["Lait","Gluten","Œufs"]
  },
  {
    name: "Falafels au four et sauce yaourt",
    ingredients: ["Pois chiches","Oignon rouge","Ail","Persil","Coriandre fraîche","Cumin","Farine de blé","Yaourt nature","Citron"],
    time: 40, estimatedCostPerPerson: 3.25,
    utensils: ["Four","Plaque","Mixeur","Saladier"],
    steps: ["Mixer les pois chiches égouttés avec l'oignon, l'ail, les herbes et le cumin.","Ajouter la farine, former des boulettes et les déposer sur une plaque huilée.","Cuire 20 minutes à 200°C en les retournant à mi-cuisson.","Mélanger le yaourt avec le citron et servir en sauce."],
    tags: ["moyen-orient","végétarien","déjeuner"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Aubergines à la parmigiana",
    ingredients: ["Aubergine","Tomates concassées","Parmesan","Mozzarella","Ail","Basilic frais","Huile d'olive","Origan"],
    time: 65, estimatedCostPerPerson: 4.25,
    utensils: ["Four","Plat à gratin","Poêle"],
    steps: ["Couper les aubergines en tranches, les huiler et les faire dorer au four.","Faire mijoter les tomates avec l'ail, l'origan et le basilic.","Alterner aubergines, sauce tomate, mozzarella et parmesan dans un plat.","Cuire 30 minutes à 180°C jusqu'à ce que le dessus soit gratiné."],
    tags: ["italien","végétarien","sans viande"], allergens: ["Lait"]
  },
  {
    name: "Courgettes farcies au riz",
    ingredients: ["Courgette","Riz blanc","Tomate","Oignon jaune","Ail","Persil","Fromage râpé","Huile d'olive"],
    time: 50, estimatedCostPerPerson: 3,
    utensils: ["Four","Casserole","Plat à gratin"],
    steps: ["Couper les courgettes en deux et évider le centre.","Cuire le riz puis le mélanger avec la chair de courgette, la tomate, l'oignon et le persil.","Farcir les courgettes, arroser d'huile et parsemer de fromage.","Cuire 30 minutes à 190°C jusqu'à ce que les courgettes soient tendres."],
    tags: ["végétarien","français","famille"], allergens: ["Lait"]
  },
  {
    name: "Blanquette de veau",
    ingredients: ["Veau","Carotte","Champignon de Paris","Oignon jaune","Bouillon de volaille","Crème fraîche","Farine de blé","Beurre","Citron"],
    time: 100, estimatedCostPerPerson: 7,
    utensils: ["Cocotte","Casserole","Fouet"],
    steps: ["Mettre le veau et les légumes dans une cocotte, couvrir de bouillon et cuire doucement 1 heure.","Prélever un peu de bouillon et préparer une sauce avec le beurre et la farine.","Incorporer la crème et un filet de citron, puis remettre la sauce dans la cocotte.","Ajouter les champignons et cuire encore 10 minutes. Servir avec du riz."],
    tags: ["français","traditionnel","famille"], allergens: ["Lait","Gluten"]
  },
  {
    name: "Poulet citron-thym au four",
    ingredients: ["Poulet","Pomme de terre","Citron","Thym","Ail","Huile d'olive","Poivre"],
    time: 65, estimatedCostPerPerson: 4.75,
    utensils: ["Four","Plat à rôtir","Couteau"],
    steps: ["Préchauffer le four à 200°C et couper les pommes de terre en quartiers.","Déposer le poulet et les pommes de terre dans un plat avec l'ail, le thym et l'huile.","Ajouter le citron en quartiers et poivrer.","Rôtir 50 minutes en arrosant une fois à mi-cuisson."],
    tags: ["français","sans gluten","famille"], allergens: []
  },
  {
    name: "Fish and chips au four",
    ingredients: ["Colin","Pomme de terre","Farine de blé","Œufs","Chapelure","Huile de tournesol","Citron"],
    time: 45, estimatedCostPerPerson: 4.5,
    utensils: ["Four","Plaque","Saladier"],
    steps: ["Couper les pommes de terre en frites, les huiler et cuire 30 minutes à 210°C.","Passer les filets de poisson dans la farine, l'œuf battu puis la chapelure.","Déposer le poisson sur une plaque et cuire 15 minutes en le retournant une fois.","Servir avec le citron et les frites dorées."],
    tags: ["britannique","poisson","famille"], allergens: ["Poissons","Gluten","Œufs"]
  },
  {
    name: "Cabillaud en papillote",
    ingredients: ["Cabillaud","Tomate","Courgette","Citron","Persil","Huile d'olive","Poivre"],
    time: 30, estimatedCostPerPerson: 5.75,
    utensils: ["Four","Papier cuisson","Plaque"],
    steps: ["Préchauffer le four à 190°C et couper les légumes en fines rondelles.","Déposer les légumes et le cabillaud sur une feuille de papier cuisson.","Ajouter citron, persil, huile et poivre puis fermer hermétiquement la papillote.","Cuire 18 minutes et servir directement dans la papillote."],
    tags: ["poisson","léger","sans gluten"], allergens: ["Poissons"]
  },
  {
    name: "Crevettes à l'ail et au citron",
    ingredients: ["Crevettes","Ail","Citron","Persil","Huile d'olive","Paprika","Riz blanc"],
    time: 25, estimatedCostPerPerson: 5.5,
    utensils: ["Poêle","Casserole","Couteau"],
    steps: ["Cuire le riz dans une casserole d'eau salée.","Faire chauffer l'huile et faire revenir l'ail avec le paprika sans le brûler.","Ajouter les crevettes et cuire 3 à 4 minutes jusqu'à ce qu'elles soient roses.","Arroser de citron, ajouter le persil et servir avec le riz."],
    tags: ["poisson","rapide","sans gluten"], allergens: ["Crustacés"]
  },
  {
    name: "Salade niçoise",
    ingredients: ["Thon en boîte","Œufs","Tomate","Concombre","Laitue","Haricots verts","Olives","Huile d'olive","Vinaigre de cidre"],
    time: 25, estimatedCostPerPerson: 4.5,
    utensils: ["Casserole","Saladier","Couteau"],
    steps: ["Cuire les œufs 9 minutes et les haricots verts jusqu'à ce qu'ils soient tendres.","Couper les tomates, le concombre et les œufs refroidis.","Disposer la laitue, les légumes, le thon égoutté, les haricots et les olives dans un plat.","Assaisonner d'huile d'olive et de vinaigre."],
    tags: ["salade","français","poisson","sans gluten"], allergens: ["Poissons","Œufs"]
  },
  {
    name: "Omelette au fromage",
    ingredients: ["Œufs","Lait","Fromage râpé","Beurre","Ciboulette"],
    time: 12, estimatedCostPerPerson: 2.25,
    utensils: ["Poêle","Saladier","Fouet"],
    steps: ["Battre les œufs avec le lait et la ciboulette ciselée.","Faire fondre le beurre dans une poêle chaude et verser les œufs.","Quand l'omelette commence à prendre, ajouter le fromage.","Plier et servir dès que le fromage est fondu."],
    tags: ["végétarien","rapide","petit déjeuner"], allergens: ["Œufs","Lait"]
  },
  {
    name: "Crêpes classiques",
    ingredients: ["Farine de blé","Lait","Œufs","Beurre","Sucre","Sel"],
    time: 30, estimatedCostPerPerson: 1.75,
    utensils: ["Saladier","Fouet","Poêle","Louche"],
    steps: ["Mélanger la farine, le sucre et le sel dans un saladier.","Ajouter les œufs puis le lait progressivement en fouettant pour éviter les grumeaux.","Incorporer le beurre fondu et laisser reposer la pâte 15 minutes.","Cuire de fines crêpes dans une poêle légèrement beurrée."],
    tags: ["dessert","petit déjeuner","français","sucré"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Pain perdu à la cannelle",
    ingredients: ["Pain","Œufs","Lait","Sucre","Cannelle","Beurre"],
    time: 15, estimatedCostPerPerson: 1.5,
    utensils: ["Saladier","Fouet","Poêle"],
    steps: ["Battre les œufs avec le lait, le sucre et la cannelle.","Tremper rapidement les tranches de pain dans le mélange.","Faire fondre le beurre et dorer le pain 2 minutes de chaque côté.","Servir chaud, éventuellement avec des fruits."],
    tags: ["dessert","petit déjeuner","anti-gaspi","rapide"], allergens: ["Gluten","Œufs","Lait"]
  },
  {
    name: "Porridge pomme-cannelle",
    ingredients: ["Flocons d'avoine","Lait","Pomme","Cannelle","Miel"],
    time: 10, estimatedCostPerPerson: 1.75,
    utensils: ["Casserole","Cuillère en bois"],
    steps: ["Verser les flocons et le lait dans une casserole.","Cuire à feu doux 5 minutes en remuant régulièrement.","Ajouter la pomme en dés et la cannelle, puis cuire encore 2 minutes.","Servir avec un filet de miel."],
    tags: ["petit déjeuner","rapide","végétarien"], allergens: ["Lait","Gluten"]
  },
  {
    name: "Gaufres maison",
    ingredients: ["Farine de blé","Lait","Œufs","Beurre","Sucre","Levure chimique","Vanille"],
    time: 25, estimatedCostPerPerson: 2,
    utensils: ["Saladier","Fouet","Gaufrier"],
    steps: ["Mélanger la farine, le sucre et la levure.","Ajouter les œufs, le lait, le beurre fondu et la vanille, puis fouetter.","Laisser reposer la pâte 10 minutes.","Cuire dans un gaufrier chaud jusqu'à ce que les gaufres soient dorées."],
    tags: ["dessert","petit déjeuner","sucré"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Mousse au chocolat",
    ingredients: ["Chocolat noir","Œufs","Sucre","Beurre"],
    time: 25, estimatedCostPerPerson: 2,
    utensils: ["Saladier","Fouet","Casserole"],
    steps: ["Faire fondre le chocolat avec le beurre au bain-marie puis laisser tiédir.","Séparer les œufs et incorporer les jaunes au chocolat.","Monter les blancs en neige avec le sucre.","Incorporer délicatement les blancs et réfrigérer au moins 3 heures."],
    tags: ["dessert","français","chocolat"], allergens: ["Œufs","Lait"]
  },
  {
    name: "Riz au lait vanillé",
    ingredients: ["Riz blanc","Lait","Sucre","Vanille","Cannelle"],
    time: 45, estimatedCostPerPerson: 1.5,
    utensils: ["Casserole","Cuillère en bois"],
    steps: ["Rincer le riz et le verser dans le lait avec la vanille.","Porter doucement à frémissement puis cuire 35 minutes à feu doux en remuant souvent.","Ajouter le sucre en fin de cuisson.","Servir tiède ou froid avec un peu de cannelle."],
    tags: ["dessert","français","économique"], allergens: ["Lait"]
  },
  {
    name: "Crumble aux pommes",
    ingredients: ["Pomme","Farine de blé","Beurre","Sucre","Cassonade","Cannelle","Flocons d'avoine"],
    time: 45, estimatedCostPerPerson: 2,
    utensils: ["Four","Plat à gratin","Saladier"],
    steps: ["Préchauffer le four à 180°C et couper les pommes en dés.","Disposer les pommes dans un plat et saupoudrer de cannelle et de cassonade.","Sabler la farine, le beurre, le sucre et les flocons d'avoine du bout des doigts.","Répartir la pâte sur les pommes et cuire 30 minutes."],
    tags: ["dessert","français","végétarien"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Gâteau au yaourt",
    ingredients: ["Yaourt nature","Farine de blé","Sucre","Œufs","Huile de tournesol","Levure chimique","Citron"],
    time: 45, estimatedCostPerPerson: 1.5,
    utensils: ["Four","Saladier","Fouet","Moule à gâteau"],
    steps: ["Préchauffer le four à 180°C et verser le yaourt dans un saladier.","Utiliser le pot pour mesurer farine, sucre et huile, puis ajouter les œufs.","Incorporer la levure et le zeste de citron jusqu'à obtenir une pâte lisse.","Verser dans un moule et cuire 30 minutes."],
    tags: ["dessert","français","famille","économique"], allergens: ["Lait","Gluten","Œufs"]
  },
  {
    name: "Brownies au chocolat",
    ingredients: ["Chocolat noir","Beurre","Sucre","Œufs","Farine de blé","Noix","Cacao en poudre"],
    time: 35, estimatedCostPerPerson: 2.25,
    utensils: ["Four","Saladier","Casserole","Moule carré"],
    steps: ["Préchauffer le four à 180°C et faire fondre le chocolat avec le beurre.","Fouetter les œufs avec le sucre puis ajouter le chocolat tiédi.","Incorporer la farine, le cacao et les noix concassées.","Cuire 20 minutes pour garder un cœur fondant, puis laisser refroidir."],
    tags: ["dessert","chocolat","américain"], allergens: ["Lait","Œufs","Gluten","Fruits à coque"]
  },
  {
    name: "Cookies aux pépites de chocolat",
    ingredients: ["Farine de blé","Beurre","Cassonade","Sucre","Œufs","Chocolat noir","Levure chimique"],
    time: 25, estimatedCostPerPerson: 1.75,
    utensils: ["Four","Saladier","Plaque","Papier cuisson"],
    steps: ["Préchauffer le four à 180°C et mélanger le beurre mou avec les sucres.","Ajouter l'œuf, puis la farine et la levure.","Incorporer le chocolat concassé et former des boules espacées sur la plaque.","Cuire 10 à 12 minutes et laisser refroidir avant de déplacer."],
    tags: ["dessert","goûter","chocolat"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Flan pâtissier",
    ingredients: ["Pâte feuilletée","Lait","Œufs","Sucre","Farine de blé","Vanille","Crème fraîche"],
    time: 70, estimatedCostPerPerson: 2.25,
    utensils: ["Four","Moule à tarte","Casserole","Fouet"],
    steps: ["Foncer un moule avec la pâte et préchauffer le four à 180°C.","Chauffer le lait avec la vanille. Fouetter les œufs, le sucre et la farine.","Verser le lait chaud en fouettant, remettre en casserole avec la crème et épaissir.","Verser sur la pâte et cuire 45 minutes. Laisser refroidir complètement."],
    tags: ["dessert","français","classique"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Tarte fine aux pommes",
    ingredients: ["Pâte feuilletée","Pomme","Beurre","Sucre","Cannelle","Confiture"],
    time: 40, estimatedCostPerPerson: 2,
    utensils: ["Four","Plaque","Couteau","Pinceau"],
    steps: ["Préchauffer le four à 200°C et déposer la pâte sur une plaque.","Couper les pommes en fines lamelles et les disposer en rosace.","Parsemer de sucre, cannelle et petits morceaux de beurre.","Cuire 25 minutes puis badigeonner de confiture légèrement chauffée."],
    tags: ["dessert","français","végétarien"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Banana bread",
    ingredients: ["Banane","Farine de blé","Œufs","Beurre","Cassonade","Levure chimique","Cannelle","Noix"],
    time: 60, estimatedCostPerPerson: 1.75,
    utensils: ["Four","Saladier","Fourchette","Moule à cake"],
    steps: ["Préchauffer le four à 175°C et écraser les bananes mûres à la fourchette.","Ajouter les œufs, le beurre fondu et la cassonade.","Incorporer la farine, la levure, la cannelle et les noix concassées.","Verser dans un moule à cake et cuire 45 minutes."],
    tags: ["dessert","goûter","anti-gaspi"], allergens: ["Gluten","Œufs","Lait","Fruits à coque"]
  },
  {
    name: "Muffins aux myrtilles",
    ingredients: ["Myrtille","Farine de blé","Lait","Œufs","Beurre","Sucre","Levure chimique","Citron"],
    time: 35, estimatedCostPerPerson: 1.75,
    utensils: ["Four","Saladier","Fouet","Moule à muffins"],
    steps: ["Préchauffer le four à 180°C et mélanger farine, sucre et levure.","Fouetter les œufs avec le lait, le beurre fondu et le zeste de citron.","Mélanger rapidement les deux préparations puis ajouter les myrtilles.","Répartir dans les moules et cuire 20 minutes."],
    tags: ["dessert","goûter","petit déjeuner"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Salade grecque",
    ingredients: ["Tomate","Concombre","Poivron vert","Oignon rouge","Feta","Olives","Huile d'olive","Origan"],
    time: 15, estimatedCostPerPerson: 3.5,
    utensils: ["Saladier","Couteau","Planche à découper"],
    steps: ["Couper les tomates, le concombre et le poivron en morceaux.","Émincer l'oignon rouge et ajouter les olives.","Émietter la feta sur les légumes et saupoudrer d'origan.","Arroser d'huile d'olive et servir frais."],
    tags: ["salade","grec","végétarien","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Poulet basquaise",
    ingredients: ["Poulet","Poivron rouge","Poivron vert","Tomates concassées","Oignon jaune","Ail","Huile d'olive","Riz blanc"],
    time: 55, estimatedCostPerPerson: 4.5,
    utensils: ["Cocotte","Casserole","Couteau"],
    steps: ["Faire dorer les morceaux de poulet dans la cocotte avec l'huile.","Ajouter l'oignon, les poivrons et l'ail émincés, puis faire revenir quelques minutes.","Verser les tomates et laisser mijoter 35 minutes à couvert.","Cuire le riz à part et servir avec le poulet et sa sauce."],
    tags: ["français","famille","sans gluten"], allergens: []
  },
  {
    name: "Porc à la moutarde",
    ingredients: ["Filet de porc","Moutarde","Crème fraîche","Oignon jaune","Bouillon de volaille","Huile d'olive","Poivre","Riz blanc"],
    time: 35, estimatedCostPerPerson: 4.75,
    utensils: ["Poêle","Casserole","Couteau"],
    steps: ["Cuire le riz et réserver.","Faire dorer le porc en médaillons dans une poêle avec l'huile.","Ajouter l'oignon émincé et le bouillon, puis laisser cuire 15 minutes.","Incorporer la moutarde et la crème, réchauffer sans faire bouillir et servir avec le riz."],
    tags: ["français","rapide","sans gluten"], allergens: ["Lait","Moutarde"]
  },
  {
    name: "Steak frites maison",
    ingredients: ["Steak","Pomme de terre","Huile de tournesol","Beurre","Ail","Sel","Poivre"],
    time: 40, estimatedCostPerPerson: 5.5,
    utensils: ["Four","Plaque","Poêle","Couteau"],
    steps: ["Préchauffer le four à 220°C et couper les pommes de terre en bâtonnets.","Mélanger les frites avec l'huile et cuire 30 minutes en les retournant à mi-cuisson.","Saisir les steaks dans une poêle chaude selon la cuisson souhaitée.","Ajouter une noisette de beurre et l'ail dans la poêle, puis servir avec les frites."],
    tags: ["français","classique","viande"], allergens: ["Lait"]
  },
  {
    name: "Agneau rôti au romarin",
    ingredients: ["Agneau","Pomme de terre","Carotte","Ail","Romarin","Huile d'olive","Sel","Poivre"],
    time: 80, estimatedCostPerPerson: 7,
    utensils: ["Four","Plat à rôtir","Couteau"],
    steps: ["Préchauffer le four à 190°C et disposer l'agneau dans un plat.","Ajouter les pommes de terre et carottes en morceaux, l'ail et le romarin.","Arroser d'huile, saler, poivrer et enfourner 65 minutes en arrosant régulièrement.","Vérifier la cuisson puis laisser reposer la viande quelques minutes avant de servir."],
    tags: ["français","famille","sans gluten"], allergens: []
  },
  {
    name: "Saumon teriyaki maison",
    ingredients: ["Saumon","Sauce soja","Miel","Gingembre","Riz jasmin","Graines de sésame","Huile de sésame"],
    time: 30, estimatedCostPerPerson: 6.25,
    utensils: ["Poêle","Casserole","Bol"],
    steps: ["Cuire le riz jasmin et réserver.","Mélanger la sauce soja, le miel et le gingembre râpé.","Faire cuire le saumon dans l'huile de sésame puis verser la sauce et laisser réduire.","Servir avec le riz et parsemer de graines de sésame."],
    tags: ["japonais","poisson","rapide"], allergens: ["Poissons","Soja","Sésame"]
  },
  {
    name: "Tomates farcies au thon",
    ingredients: ["Tomate","Thon en boîte","Riz blanc","Œufs","Persil","Oignon jaune","Huile d'olive","Poivre"],
    time: 45, estimatedCostPerPerson: 3.25,
    utensils: ["Casserole","Four","Plat à gratin","Saladier"],
    steps: ["Cuire le riz et laisser tiédir.","Évider les tomates et mélanger leur chair avec le thon égoutté, le riz, l'œuf et le persil.","Farcir les tomates et les disposer dans un plat huilé.","Cuire 25 minutes à 180°C et servir chaud ou tiède."],
    tags: ["français","poisson","famille"], allergens: ["Poissons","Œufs"]
  },
  {
    name: "Crevettes curry-coco",
    ingredients: ["Crevettes","Lait de coco","Curry en poudre","Oignon jaune","Ail","Riz basmati","Huile d'olive","Citron vert"],
    time: 30, estimatedCostPerPerson: 5.25,
    utensils: ["Poêle","Casserole","Spatule"],
    steps: ["Cuire le riz basmati.","Faire revenir l'oignon et l'ail dans l'huile, puis ajouter le curry.","Verser le lait de coco et laisser mijoter 10 minutes.","Ajouter les crevettes, cuire jusqu'à ce qu'elles soient roses et finir avec le citron vert."],
    tags: ["asiatique","poisson","rapide","sans gluten"], allergens: ["Crustacés"]
  },
  {
    name: "Quiche saumon-poireau",
    ingredients: ["Pâte feuilletée","Saumon","Poireau","Œufs","Crème fraîche","Lait","Poivre"],
    time: 55, estimatedCostPerPerson: 4.75,
    utensils: ["Four","Moule à tarte","Poêle","Saladier"],
    steps: ["Préchauffer le four à 180°C et foncer un moule avec la pâte.","Émincer le poireau et le faire fondre à la poêle, puis répartir sur la pâte.","Ajouter le saumon en morceaux et verser les œufs battus avec la crème et le lait.","Cuire 35 minutes jusqu'à ce que la garniture soit prise."],
    tags: ["français","poisson","déjeuner"], allergens: ["Gluten","Poissons","Œufs","Lait"]
  },
  {
    name: "Gratin de pâtes au jambon",
    ingredients: ["Pâtes sèches","Jambon","Lait","Beurre","Farine de blé","Fromage râpé","Poivre"],
    time: 35, estimatedCostPerPerson: 3,
    utensils: ["Casserole","Four","Plat à gratin","Fouet"],
    steps: ["Cuire les pâtes al dente et les égoutter.","Préparer une béchamel avec le beurre, la farine et le lait.","Mélanger les pâtes avec le jambon en dés et la sauce, puis verser dans un plat.","Ajouter le fromage et gratiner 15 minutes à 200°C."],
    tags: ["famille","confort","économique"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Soupe minestrone",
    ingredients: ["Pâtes sèches","Haricots blancs","Carotte","Courgette","Pomme de terre","Tomates concassées","Oignon jaune","Bouillon de légumes","Origan"],
    time: 45, estimatedCostPerPerson: 2.75,
    utensils: ["Cocotte","Couteau","Cuillère en bois"],
    steps: ["Faire revenir l'oignon dans une cocotte puis ajouter carotte, courgette et pomme de terre en dés.","Ajouter les tomates et le bouillon, puis cuire 20 minutes.","Incorporer les haricots blancs égouttés et les pâtes.","Cuire jusqu'à ce que les pâtes soient tendres, ajouter l'origan et servir."],
    tags: ["soupe","italien","végétarien","famille"], allergens: ["Gluten"]
  },
  {
    name: "Quiche épinards et chèvre",
    ingredients: ["Pâte brisée","Épinards","Fromage de chèvre","Œufs","Crème fraîche","Lait","Poivre"],
    time: 50, estimatedCostPerPerson: 3.75,
    utensils: ["Four","Moule à tarte","Saladier","Fouet"],
    steps: ["Préchauffer le four à 180°C et foncer le moule avec la pâte.","Faire tomber les épinards à la poêle puis les répartir sur le fond.","Battre les œufs avec la crème, le lait et le poivre, puis verser sur les épinards.","Ajouter le chèvre en rondelles et cuire 35 minutes."],
    tags: ["français","végétarien","déjeuner"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Croque-madame",
    ingredients: ["Pain","Jambon","Fromage râpé","Œufs","Beurre","Lait","Farine de blé"],
    time: 25, estimatedCostPerPerson: 3.25,
    utensils: ["Four","Poêle","Casserole","Fouet"],
    steps: ["Préparer une béchamel en faisant fondre beurre et farine puis en ajoutant le lait.","Garnir le pain de jambon et de fromage, refermer puis napper de béchamel.","Faire gratiner 8 minutes au four.","Cuire les œufs au plat et les déposer sur les croques juste avant de servir."],
    tags: ["français","rapide","déjeuner"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Gratin de chou-fleur",
    ingredients: ["Chou-fleur","Lait","Beurre","Farine de blé","Fromage râpé","Noix de muscade","Poivre"],
    time: 45, estimatedCostPerPerson: 2.5,
    utensils: ["Casserole","Four","Plat à gratin","Fouet"],
    steps: ["Détailler le chou-fleur en bouquets et le cuire 10 minutes dans l'eau bouillante.","Préparer une béchamel avec le beurre, la farine et le lait, puis assaisonner de muscade.","Répartir le chou-fleur dans un plat et napper de sauce.","Parsemer de fromage et gratiner 20 minutes à 190°C."],
    tags: ["accompagnement","français","végétarien","économique"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Endives au jambon",
    ingredients: ["Endive","Jambon","Lait","Beurre","Farine de blé","Fromage râpé","Noix de muscade"],
    time: 55, estimatedCostPerPerson: 3.5,
    utensils: ["Casserole","Four","Plat à gratin","Fouet"],
    steps: ["Cuire les endives jusqu'à ce qu'elles soient tendres, puis bien les égoutter.","Enrouler chaque endive dans une tranche de jambon et les placer dans un plat.","Préparer une béchamel avec beurre, farine et lait, puis verser sur les endives.","Ajouter le fromage et cuire 25 minutes à 190°C."],
    tags: ["français","famille","confort"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Velouté de potimarron",
    ingredients: ["Potimarron","Pomme de terre","Oignon jaune","Bouillon de légumes","Crème fraîche","Huile d'olive","Poivre"],
    time: 40, estimatedCostPerPerson: 2.5,
    utensils: ["Cocotte","Couteau","Mixeur plongeant"],
    steps: ["Couper le potimarron et la pomme de terre en cubes, puis émincer l'oignon.","Faire revenir l'oignon dans l'huile, ajouter les légumes et couvrir de bouillon.","Cuire 25 minutes jusqu'à ce que les légumes soient tendres.","Mixer, ajouter la crème et poivrer avant de servir."],
    tags: ["soupe","français","végétarien","automne"], allergens: ["Lait"]
  },
  {
    name: "Salade de lentilles et feta",
    ingredients: ["Lentilles vertes","Feta","Tomate","Concombre","Persil","Citron","Huile d'olive","Poivre"],
    time: 30, estimatedCostPerPerson: 3,
    utensils: ["Casserole","Saladier","Couteau"],
    steps: ["Cuire les lentilles jusqu'à ce qu'elles soient tendres, puis égoutter et refroidir.","Couper la tomate et le concombre en dés.","Mélanger les lentilles avec les légumes, le persil et la feta émiettée.","Assaisonner avec le jus de citron, l'huile et le poivre."],
    tags: ["salade","végétarien","santé","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Galettes de pommes de terre",
    ingredients: ["Pomme de terre","Œufs","Farine de blé","Oignon jaune","Huile de tournesol","Sel","Poivre"],
    time: 30, estimatedCostPerPerson: 1.75,
    utensils: ["Râpe","Saladier","Poêle","Spatule"],
    steps: ["Râper les pommes de terre et l'oignon, puis presser pour retirer l'excès d'eau.","Mélanger avec les œufs, la farine, le sel et le poivre.","Former de petites galettes et les faire dorer dans l'huile chaude.","Retourner à mi-cuisson et servir dès qu'elles sont croustillantes."],
    tags: ["accompagnement","végétarien","économique"], allergens: ["Gluten","Œufs"]
  },
  {
    name: "Pommes de terre sautées à l'ail",
    ingredients: ["Pomme de terre","Ail","Persil","Huile d'olive","Beurre","Sel","Poivre"],
    time: 35, estimatedCostPerPerson: 1.5,
    utensils: ["Casserole","Poêle","Spatule"],
    steps: ["Cuire les pommes de terre 10 minutes dans l'eau bouillante puis les égoutter.","Les couper en morceaux et les faire dorer à la poêle avec l'huile et le beurre.","Ajouter l'ail haché en fin de cuisson pour éviter qu'il brûle.","Parsemer de persil, saler, poivrer et servir chaud."],
    tags: ["accompagnement","français","végétarien"], allergens: ["Lait"]
  },
  {
    name: "Tomates mozzarella au basilic",
    ingredients: ["Tomate","Mozzarella","Basilic frais","Huile d'olive","Vinaigre balsamique","Poivre"],
    time: 10, estimatedCostPerPerson: 2.75,
    utensils: ["Saladier","Couteau"],
    steps: ["Couper les tomates et la mozzarella en tranches.","Les disposer en alternance dans un plat.","Ajouter le basilic frais et arroser d'huile d'olive et d'un peu de vinaigre balsamique.","Poivrer et servir immédiatement."],
    tags: ["salade","italien","végétarien","rapide"], allergens: ["Lait","Sulfites"]
  },
  {
    name: "Taboulé frais",
    ingredients: ["Couscous","Tomate","Concombre","Citron","Persil","Menthe","Huile d'olive","Oignon rouge"],
    time: 25, estimatedCostPerPerson: 2.5,
    utensils: ["Saladier","Couteau","Fourchette"],
    steps: ["Réhydrater la semoule avec de l'eau chaude puis l'égrainer à la fourchette.","Couper la tomate, le concombre et l'oignon en petits dés.","Ajouter le persil et la menthe ciselés à la semoule refroidie.","Assaisonner avec citron et huile d'olive, puis réserver au frais."],
    tags: ["salade","maghrébin","végétarien","vegan"], allergens: ["Gluten"]
  },
  {
    name: "Salade de chèvre chaud",
    ingredients: ["Laitue","Fromage de chèvre","Pain","Miel","Noix","Huile d'olive","Vinaigre balsamique"],
    time: 20, estimatedCostPerPerson: 3.75,
    utensils: ["Four","Saladier","Plaque"],
    steps: ["Déposer le chèvre sur des tranches de pain et ajouter un filet de miel.","Faire gratiner quelques minutes sous le gril.","Assaisonner la laitue avec l'huile et le vinaigre balsamique.","Servir la salade avec les tartines chaudes et les noix concassées."],
    tags: ["salade","français","végétarien","rapide"], allergens: ["Lait","Gluten","Fruits à coque","Sulfites"]
  },
  {
    name: "Curry de patate douce et pois chiches",
    ingredients: ["Patate douce","Pois chiches","Lait de coco","Tomates concassées","Oignon jaune","Ail","Curry en poudre","Riz basmati"],
    time: 40, estimatedCostPerPerson: 3.25,
    utensils: ["Casserole","Poêle","Cuillère en bois"],
    steps: ["Cuire le riz basmati à part.","Faire revenir l'oignon, l'ail et le curry dans une casserole.","Ajouter la patate douce en cubes, les pois chiches, les tomates et le lait de coco.","Couvrir et mijoter 25 minutes, puis servir avec le riz."],
    tags: ["indien","végétarien","vegan","sans gluten"], allergens: []
  },
  {
    name: "Riz cantonais maison",
    ingredients: ["Riz blanc","Œufs","Jambon","Petits pois","Oignon jaune","Sauce soja","Huile de tournesol"],
    time: 25, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Poêle","Spatule"],
    steps: ["Cuire le riz, l'étaler et laisser refroidir.", "Faire revenir l'oignon, la carotte et le jambon en dés.", "Ajouter les petits pois et le riz, faire sauter.", "Incorporer les œufs brouillés et la sauce soja.", "Finir à l'huile de sésame et servir chaud."],
    tags: ["asiatique","rapide","famille"], allergens: ["Œufs","Soja"]
  },
  {
    name: "Nouilles sautées aux légumes",
    ingredients: ["Nouilles","Brocoli","Carotte","Champignon de Paris","Sauce soja","Gingembre","Huile de sésame","Graines de sésame"],
    time: 25, estimatedCostPerPerson: 3.25,
    utensils: ["Wok","Casserole","Spatule"],
    steps: ["Cuire les nouilles selon les indications puis les égoutter.","Faire sauter le brocoli, la carotte et les champignons dans l'huile de sésame.","Ajouter le gingembre râpé, les nouilles et la sauce soja.","Mélanger à feu vif et parsemer de graines de sésame."],
    tags: ["asiatique","végétarien","rapide"], allergens: ["Gluten","Soja","Sésame"]
  },
  {
    name: "Soupe miso au tofu",
    ingredients: ["Tofu","Miso","Nori (algue)","Nouilles","Oignon","Sauce soja","Bouillon de légumes"],
    time: 20, estimatedCostPerPerson: 3,
    utensils: ["Casserole","Couteau","Bol"],
    steps: ["Porter le bouillon à frémissement et cuire les nouilles dedans.","Ajouter le tofu en dés et les algues nori coupées en lanières.","Délayer le miso dans un peu de bouillon puis l'incorporer hors du feu.","Ajouter un trait de sauce soja et servir sans faire bouillir le miso."],
    tags: ["soupe","japonais","végétarien"], allergens: ["Soja","Gluten"]
  },
  {
    name: "Bowl de saumon et avocat",
    ingredients: ["Saumon","Riz blanc","Avocat","Concombre","Sauce soja","Citron vert","Graines de sésame"],
    time: 30, estimatedCostPerPerson: 6.5,
    utensils: ["Casserole","Bol","Couteau"],
    steps: ["Cuire le riz et le laisser tiédir.","Cuire le saumon à la poêle ou au four puis le détailler en morceaux.","Couper l'avocat et le concombre en tranches.","Assembler dans un bol avec la sauce soja, le citron vert et les graines de sésame."],
    tags: ["bowl","poisson","santé","sans gluten"], allergens: ["Poissons","Soja","Sésame"]
  },
  {
    name: "Bœuf sauté au brocoli",
    ingredients: ["Bœuf","Brocoli","Carotte","Sauce soja","Gingembre","Ail","Huile de sésame","Riz basmati"],
    time: 30, estimatedCostPerPerson: 5.25,
    utensils: ["Wok","Casserole","Spatule"],
    steps: ["Cuire le riz basmati et détailler le brocoli en bouquets.","Faire revenir le bœuf émincé à feu vif dans l'huile de sésame.","Ajouter le brocoli, la carotte, l'ail et le gingembre, puis faire sauter 6 minutes.","Verser la sauce soja et servir aussitôt avec le riz."],
    tags: ["asiatique","viande","rapide"], allergens: ["Soja","Sésame"]
  },
  {
    name: "Aubergines farcies au quinoa",
    ingredients: ["Aubergine","Quinoa","Tomate","Oignon jaune","Feta","Persil","Huile d'olive"],
    time: 55, estimatedCostPerPerson: 3.75,
    utensils: ["Four","Casserole","Plat à gratin"],
    steps: ["Couper les aubergines en deux, quadriller la chair et les précuire 20 minutes au four.","Cuire le quinoa et faire revenir l'oignon avec la chair d'aubergine récupérée.","Mélanger avec la tomate en dés et le persil, puis garnir les aubergines.","Ajouter la feta et cuire encore 15 minutes."],
    tags: ["végétarien","méditerranéen","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Poivrons farcis au bœuf et riz",
    ingredients: ["Poivron rouge","Bœuf haché","Riz blanc","Tomates concassées","Oignon jaune","Ail","Fromage râpé"],
    time: 55, estimatedCostPerPerson: 4.25,
    utensils: ["Casserole","Poêle","Four","Plat à gratin"],
    steps: ["Cuire le riz à moitié et préchauffer le four à 190°C.","Faire revenir l'oignon, l'ail et le bœuf puis mélanger avec le riz et les tomates.","Couper les poivrons en deux, retirer les graines et les garnir.","Parsemer de fromage et cuire 30 minutes dans un plat couvert."],
    tags: ["famille","viande","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Patate douce rôtie aux pois chiches",
    ingredients: ["Patate douce","Pois chiches","Cumin","Paprika","Huile d'olive","Yaourt nature","Citron"],
    time: 40, estimatedCostPerPerson: 2.75,
    utensils: ["Four","Plaque","Bol"],
    steps: ["Préchauffer le four à 210°C et couper la patate douce en cubes.","Mélanger avec les pois chiches, le cumin, le paprika et l'huile.","Étaler sur une plaque et rôtir 30 minutes en remuant à mi-cuisson.","Servir avec le yaourt mélangé au jus de citron."],
    tags: ["végétarien","santé","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Purée de pois cassés",
    ingredients: ["Pois cassés","Carotte","Oignon jaune","Bouillon de légumes","Crème fraîche","Poivre"],
    time: 65, estimatedCostPerPerson: 2,
    utensils: ["Casserole","Mixeur plongeant","Cuillère en bois"],
    steps: ["Rincer les pois cassés et couper la carotte et l'oignon.","Mettre le tout dans une casserole avec le bouillon et couvrir d'eau.","Cuire à feu doux 50 minutes jusqu'à ce que les pois soient tendres.","Mixer avec la crème, poivrer et servir en purée ou en soupe épaisse."],
    tags: ["accompagnement","français","végétarien","économique"], allergens: ["Lait"]
  },
  {
    name: "Haricots blancs à la tomate",
    ingredients: ["Haricots blancs","Tomates concassées","Oignon jaune","Ail","Origan","Huile d'olive","Poivre"],
    time: 30, estimatedCostPerPerson: 2.25,
    utensils: ["Casserole","Cuillère en bois"],
    steps: ["Faire revenir l'oignon et l'ail hachés dans l'huile d'olive.","Ajouter les tomates et l'origan, puis laisser mijoter 10 minutes.","Incorporer les haricots blancs égouttés et réchauffer 12 minutes.","Poivrer et servir avec du pain ou du riz."],
    tags: ["végétarien","vegan","économique","sans gluten"], allergens: []
  },
  {
    name: "Cake salé courgette-fromage",
    ingredients: ["Courgette","Farine de blé","Œufs","Lait","Fromage râpé","Huile d'olive","Levure chimique"],
    time: 55, estimatedCostPerPerson: 2.75,
    utensils: ["Four","Saladier","Moule à cake","Râpe"],
    steps: ["Préchauffer le four à 180°C et râper la courgette.","Fouetter les œufs avec le lait et l'huile, puis ajouter farine et levure.","Incorporer la courgette égouttée et le fromage râpé.","Verser dans un moule et cuire 40 minutes."],
    tags: ["végétarien","apéritif","déjeuner"], allergens: ["Gluten","Œufs","Lait"]
  },
  {
    name: "Tarte au thon et à la tomate",
    ingredients: ["Pâte brisée","Thon en boîte","Tomate","Moutarde","Œufs","Crème fraîche","Poivre"],
    time: 45, estimatedCostPerPerson: 3.25,
    utensils: ["Four","Moule à tarte","Saladier"],
    steps: ["Préchauffer le four à 180°C et étaler la pâte dans le moule.","Étaler un peu de moutarde, puis répartir le thon égoutté et les tomates.","Battre les œufs avec la crème et le poivre, puis verser sur la garniture.","Cuire 30 minutes jusqu'à ce que la tarte soit dorée."],
    tags: ["français","poisson","déjeuner"], allergens: ["Gluten","Poissons","Moutarde","Œufs","Lait"]
  },
  {
    name: "Pizza margherita maison",
    ingredients: ["Farine de blé","Levure de boulanger","Tomates concassées","Mozzarella","Basilic frais","Huile d'olive","Sel"],
    time: 80, estimatedCostPerPerson: 3.25,
    utensils: ["Four","Saladier","Plaque","Rouleau à pâtisserie"],
    steps: ["Mélanger la farine, la levure, le sel, l'eau tiède et un filet d'huile pour former une pâte.","Pétrir puis laisser lever 45 minutes à couvert.","Étaler la pâte, garnir de tomates et de mozzarella.","Cuire 12 à 15 minutes à 230°C et ajouter le basilic frais à la sortie du four."],
    tags: ["italien","végétarien","famille"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Bolognaise de lentilles",
    ingredients: ["Lentilles vertes","Spaghetti","Tomates concassées","Carotte","Oignon jaune","Ail","Origan","Huile d'olive"],
    time: 45, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Poêle","Cuillère en bois"],
    steps: ["Cuire les lentilles jusqu'à ce qu'elles soient tendres et égoutter.","Faire revenir l'oignon, l'ail et la carotte finement coupée.","Ajouter les tomates, les lentilles et l'origan, puis mijoter 20 minutes.","Cuire les spaghetti et servir avec la sauce."],
    tags: ["italien","végétarien","vegan","économique"], allergens: ["Gluten"]
  },
  {
    name: "Tortilla espagnole",
    ingredients: ["Pomme de terre","Œufs","Oignon jaune","Huile d'olive","Sel","Poivre"],
    time: 40, estimatedCostPerPerson: 2.25,
    utensils: ["Poêle","Saladier","Spatule"],
    steps: ["Couper les pommes de terre en fines rondelles et émincer l'oignon.","Les cuire doucement dans l'huile jusqu'à ce qu'ils soient tendres, puis égoutter.","Battre les œufs, mélanger avec les pommes de terre et assaisonner.","Verser dans une poêle et cuire à feu doux en retournant la tortilla à mi-cuisson."],
    tags: ["espagnol","végétarien","sans gluten"], allergens: ["Œufs"]
  },
  {
    name: "Gaspacho andalou",
    ingredients: ["Tomate","Concombre","Poivron rouge","Ail","Pain","Vinaigre de cidre","Huile d'olive","Sel"],
    time: 15, estimatedCostPerPerson: 2,
    utensils: ["Mixeur","Saladier","Couteau"],
    steps: ["Couper les tomates, le concombre et le poivron en morceaux.","Faire tremper le pain dans un peu d'eau puis l'essorer.","Mixer les légumes avec l'ail, le pain, le vinaigre et l'huile jusqu'à obtenir une soupe lisse.","Saler et réfrigérer au moins une heure avant de servir."],
    tags: ["soupe","espagnol","vegan","été"], allergens: ["Gluten","Sulfites"]
  },
  {
    name: "Risotto aux asperges",
    ingredients: ["Riz arborio","Asperge","Oignon jaune","Bouillon de légumes","Parmesan","Beurre","Huile d'olive"],
    time: 40, estimatedCostPerPerson: 4.25,
    utensils: ["Casserole","Poêle","Louche"],
    steps: ["Couper les asperges en tronçons et les cuire quelques minutes à l'eau.","Faire revenir l'oignon dans l'huile puis ajouter le riz et le nacrer.","Verser le bouillon chaud louche par louche en remuant jusqu'à absorption.","Ajouter les asperges, le beurre et le parmesan lorsque le riz est crémeux."],
    tags: ["italien","végétarien","printemps"], allergens: ["Lait"]
  },
  {
    name: "Clafoutis aux cerises",
    ingredients: ["Cerise","Œufs","Lait","Farine de blé","Sucre","Beurre","Vanille"],
    time: 50, estimatedCostPerPerson: 2.5,
    utensils: ["Four","Saladier","Fouet","Plat à gratin"],
    steps: ["Préchauffer le four à 180°C et beurrer un plat.","Répartir les cerises dénoyautées dans le plat.","Fouetter les œufs avec le sucre, ajouter la farine puis le lait et la vanille.","Verser sur les cerises et cuire 35 minutes."],
    tags: ["dessert","français","été"], allergens: ["Œufs","Lait","Gluten"]
  },
  {
    name: "Gâteau moelleux au citron",
    ingredients: ["Citron","Farine de blé","Œufs","Sucre","Beurre","Levure chimique","Yaourt nature"],
    time: 45, estimatedCostPerPerson: 1.75,
    utensils: ["Four","Saladier","Fouet","Moule à gâteau"],
    steps: ["Préchauffer le four à 180°C et faire fondre le beurre.","Fouetter les œufs avec le sucre puis ajouter le yaourt, le beurre et le zeste de citron.","Incorporer la farine et la levure jusqu'à obtenir une pâte homogène.","Cuire 30 minutes et arroser de jus de citron à la sortie du four."],
    tags: ["dessert","français","goûter"], allergens: ["Gluten","Œufs","Lait"]
  },
  {
    name: "Tarte poire-amande",
    ingredients: ["Pâte brisée","Poire","Amande","Œufs","Beurre","Sucre","Farine de blé"],
    time: 55, estimatedCostPerPerson: 3,
    utensils: ["Four","Moule à tarte","Saladier","Fouet"],
    steps: ["Foncer le moule avec la pâte et préchauffer le four à 180°C.","Fouetter le beurre mou avec le sucre, les œufs et les amandes moulues.","Étaler cette crème sur la pâte et disposer les poires en lamelles.","Cuire 35 minutes jusqu'à ce que la tarte soit dorée."],
    tags: ["dessert","français","fruité"], allergens: ["Gluten","Fruits à coque","Œufs","Lait"]
  },
  {
    name: "Pancakes banane-avoine",
    ingredients: ["Banane","Flocons d'avoine","Œufs","Lait","Levure chimique","Cannelle","Huile de tournesol"],
    time: 20, estimatedCostPerPerson: 1.75,
    utensils: ["Saladier","Fourchette","Poêle"],
    steps: ["Écraser la banane et la mélanger avec les œufs et le lait.","Ajouter les flocons d'avoine, la levure et la cannelle.","Verser de petites portions dans une poêle légèrement huilée.","Cuire 2 minutes de chaque côté et servir avec des fruits."],
    tags: ["petit déjeuner","végétarien","rapide"], allergens: ["Œufs","Lait","Gluten"]
  },
  {
    name: "Fondant au chocolat",
    ingredients: ["Chocolat noir","Beurre","Œufs","Sucre","Farine de blé"],
    time: 25, estimatedCostPerPerson: 2.25,
    utensils: ["Four","Casserole","Saladier","Moule à gâteau"],
    steps: ["Préchauffer le four à 200°C et faire fondre le chocolat avec le beurre.","Fouetter les œufs avec le sucre puis incorporer le chocolat fondu.","Ajouter la farine et mélanger juste assez pour obtenir une pâte lisse.","Verser dans des ramequins et cuire 10 à 12 minutes pour garder le cœur fondant."],
    tags: ["dessert","chocolat","rapide"], allergens: ["Lait","Œufs","Gluten"]
  },
  {
    name: "Sorbet mangue-citron vert",
    ingredients: ["Mangue","Citron vert","Sucre","Eau"],
    time: 15, estimatedCostPerPerson: 1.75,
    utensils: ["Mixeur","Casserole","Bac de congélation"],
    steps: ["Faire fondre le sucre dans un peu d'eau chaude puis laisser refroidir.","Mixer la mangue avec le jus de citron vert et le sirop refroidi.","Verser dans un bac et congeler au moins 4 heures.","Remuer à la fourchette toutes les heures pour une texture plus légère."],
    tags: ["dessert","vegan","sans gluten","été"], allergens: []
  },
  {
    name: "Panna cotta vanille-framboise",
    ingredients: ["Crème liquide","Sucre","Vanille","Gélatine","Framboise"],
    time: 20, estimatedCostPerPerson: 2.5,
    utensils: ["Casserole","Ramequins","Saladier"],
    steps: ["Faire tremper la gélatine dans l'eau froide.","Chauffer la crème avec le sucre et la vanille sans la faire bouillir.","Hors du feu, ajouter la gélatine essorée et mélanger jusqu'à dissolution.","Verser en ramequins, réfrigérer 4 heures et servir avec les framboises."],
    tags: ["dessert","italien","à préparer à l'avance"], allergens: ["Lait"]
  },
  {
    name: "Granola maison aux fruits secs",
    ingredients: ["Flocons d'avoine","Amande","Noisette","Miel","Huile de tournesol","Raisins secs","Graines de tournesol"],
    time: 30, estimatedCostPerPerson: 1.5,
    utensils: ["Four","Saladier","Plaque","Papier cuisson"],
    steps: ["Préchauffer le four à 160°C.","Mélanger les flocons, les amandes, les noisettes, les graines, le miel et l'huile.","Étaler sur une plaque et cuire 20 minutes en remuant à mi-cuisson.","Laisser refroidir complètement puis ajouter les raisins secs."],
    tags: ["petit déjeuner","végétarien","à préparer à l'avance"], allergens: ["Gluten","Fruits à coque"]
  },
  {
    name: "Overnight oats aux fruits rouges",
    ingredients: ["Flocons d'avoine","Lait","Yaourt nature","Fraise","Framboise","Graines de chia","Miel"],
    time: 10, estimatedCostPerPerson: 2.25,
    utensils: ["Bol","Cuillère","Bocal"],
    steps: ["Mélanger les flocons d'avoine, le lait, le yaourt et les graines de chia.","Couvrir et laisser reposer toute une nuit au réfrigérateur.","Ajouter les fraises et framboises au moment de servir.","Sucrer avec un peu de miel selon le goût."],
    tags: ["petit déjeuner","végétarien","à préparer à l'avance"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Pudding de chia à la mangue",
    ingredients: ["Graines de chia","Lait d'amande","Mangue","Miel","Citron vert"],
    time: 10, estimatedCostPerPerson: 2.25,
    utensils: ["Bol","Cuillère","Bocal"],
    steps: ["Mélanger les graines de chia avec le lait d'amande et laisser épaissir 10 minutes.","Remuer une nouvelle fois, couvrir et réfrigérer au moins 3 heures.","Mixer ou couper la mangue en morceaux avec un peu de citron vert.","Servir la mangue sur le pudding avec un filet de miel."],
    tags: ["dessert","petit déjeuner","vegan","sans gluten"], allergens: ["Fruits à coque"]
  },
  {
    name: "Smoothie mangue-coco",
    ingredients: ["Mangue","Lait de coco","Banane","Citron vert","Graines de chia"],
    time: 5, estimatedCostPerPerson: 2,
    utensils: ["Mixeur","Verre"],
    steps: ["Couper la mangue et la banane en morceaux.","Mixer avec le lait de coco et le jus de citron vert jusqu'à obtenir une boisson lisse.","Ajouter un peu d'eau si le smoothie est trop épais.","Verser dans des verres et parsemer de graines de chia."],
    tags: ["boisson","vegan","sans gluten","rapide"], allergens: []
  },
  {
    name: "Œufs brouillés aux champignons",
    ingredients: ["Œufs","Champignon de Paris","Beurre","Lait","Ciboulette","Poivre"],
    time: 15, estimatedCostPerPerson: 2.5,
    utensils: ["Poêle","Saladier","Fouet"],
    steps: ["Faire revenir les champignons émincés dans une poêle avec un peu de beurre.","Battre les œufs avec le lait et le poivre.","Verser sur les champignons et cuire à feu doux en remuant doucement.","Retirer du feu quand les œufs sont encore crémeux et ajouter la ciboulette."],
    tags: ["petit déjeuner","végétarien","rapide"], allergens: ["Œufs","Lait"]
  },
  {
    name: "Soupe de carottes au cumin",
    ingredients: ["Carotte","Pomme de terre","Oignon jaune","Bouillon de légumes","Cumin","Crème fraîche","Huile d'olive"],
    time: 35, estimatedCostPerPerson: 2,
    utensils: ["Casserole","Couteau","Mixeur plongeant"],
    steps: ["Éplucher et couper les carottes en rondelles, émincer l'oignon.", "Faire revenir l'oignon dans l'huile d'olive 3 minutes.", "Ajouter les carottes et le cumin, mélanger 1 minute.", "Verser le bouillon, porter à ébullition puis mijoter 20 minutes.", "Mixer jusqu'à consistance lisse, saler, poivrer et servir chaud."],
    tags: ["soupe","végétarien","économique"], allergens: ["Lait"]
  },
  {
    name: "Gratin de brocoli et pommes de terre",
    ingredients: ["Brocoli","Pomme de terre","Crème fraîche","Fromage râpé","Ail","Poivre"],
    time: 50, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Four","Plat à gratin"],
    steps: ["Cuire les pommes de terre en rondelles 10 minutes dans l'eau bouillante.","Détailler le brocoli en bouquets et le blanchir 5 minutes.","Disposer les légumes dans un plat frotté à l'ail et napper de crème.","Ajouter le fromage et gratiner 25 minutes à 190°C."],
    tags: ["accompagnement","végétarien","famille"], allergens: ["Lait"]
  },
  {
    name: "Salade de riz au thon et maïs",
    ingredients: ["Riz blanc","Thon en boîte","Maïs en boîte","Tomate","Concombre","Citron","Huile d'olive","Persil"],
    time: 25, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole","Saladier","Passoire"],
    steps: ["Cuire le riz puis le refroidir complètement.","Égoutter le thon et le maïs, couper tomate et concombre en dés.","Mélanger avec le riz refroidi et le persil ciselé.","Assaisonner avec citron et huile d'olive, puis servir frais."],
    tags: ["salade","poisson","rapide","sans gluten"], allergens: ["Poissons"]
  },
  {
    name: "Omelette aux épinards et feta",
    ingredients: ["Œufs","Épinards","Feta","Oignon jaune","Huile d'olive","Poivre"],
    time: 18, estimatedCostPerPerson: 2.75,
    utensils: ["Poêle","Saladier","Fouet"],
    steps: ["Faire revenir l'oignon émincé puis ajouter les épinards jusqu'à ce qu'ils fondent.","Battre les œufs et les verser sur les légumes.","Ajouter la feta émiettée lorsque l'omelette commence à prendre.","Cuire à feu doux puis plier et servir."],
    tags: ["végétarien","rapide","sans gluten"], allergens: ["Œufs","Lait"]
  },
  {
    name: "Tofu sauté au gingembre",
    ingredients: ["Tofu","Sauce soja","Gingembre","Ail","Carotte","Riz blanc","Huile de sésame"],
    time: 30, estimatedCostPerPerson: 3.5,
    utensils: ["Poêle","Casserole","Spatule"],
    steps: ["Cuire le riz blanc et couper le tofu en cubes.","Faire dorer le tofu dans l'huile de sésame.","Ajouter la carotte en fines lamelles, l'ail et le gingembre, puis faire sauter quelques minutes.","Verser la sauce soja et servir avec le riz."],
    tags: ["asiatique","végétarien","vegan","rapide"], allergens: ["Soja","Sésame"]
  },
  {
    name: "Sardines grillées au citron",
    ingredients: ["Sardine","Citron","Ail","Persil","Huile d'olive","Pomme de terre","Poivre"],
    time: 30, estimatedCostPerPerson: 4.5,
    utensils: ["Four","Plaque","Casserole"],
    steps: ["Cuire les pommes de terre à l'eau et les garder au chaud.","Disposer les sardines sur une plaque et les badigeonner d'huile.","Ajouter l'ail et le persil hachés, puis cuire 10 minutes sous le gril.","Servir avec le citron et les pommes de terre."],
    tags: ["poisson","méditerranéen","sans gluten"], allergens: ["Poissons"]
  },
  {
    name: "Poires pochées au chocolat",
    ingredients: ["Poire","Chocolat noir","Sucre","Cannelle","Eau"],
    time: 35, estimatedCostPerPerson: 2.25,
    utensils: ["Casserole","Couteau","Bol"],
    steps: ["Éplucher les poires en gardant leur tige et les placer dans une casserole.","Couvrir d'eau, ajouter le sucre et la cannelle puis pocher 20 minutes à feu doux.","Faire fondre le chocolat au bain-marie.","Égoutter les poires et les napper de chocolat fondu."],
    tags: ["dessert","fruité","sans gluten"], allergens: []
  },
  {
    name: "Milkshake banane-vanille",
    ingredients: ["Banane","Lait","Vanille","Sucre","Yaourt nature"],
    time: 5, estimatedCostPerPerson: 1.5,
    utensils: ["Mixeur","Verre"],
    steps: ["Couper la banane en rondelles.","Mixer avec le lait, le yaourt, la vanille et le sucre.","Ajouter du lait si la boisson est trop épaisse.","Verser dans des verres et servir frais."],
    tags: ["boisson","petit déjeuner","végétarien","rapide"], allergens: ["Lait"]
  },
  {
    name: "Pâtes au poulet et crème",
    ingredients: ["Pâtes","Filet de poulet","Crème fraîche","Oignon jaune","Ail","Huile d'olive","Parmesan","Sel","Poivre"],
    time: 25, estimatedCostPerPerson: 4.5,
    utensils: ["Casserole","Poêle","Fouet"],
    steps: ["Cuire les pâtes al dente.","Faire revenir le poulet en morceaux avec l'oignon et l'ail.","Ajouter la crème et laisser réduire.","Mélanger avec les pâtes et parsemer de parmesan."],
    tags: ["italien","famille","rapide"], allergens: ["Lait","Gluten"]
  },
  {
    name: "Soupe de poisson bretonne",
    ingredients: ["Cabillaud","Crevettes","Poireau","Pomme de terre","Tomates concassées","Ail","Bouillon de poisson","Huile d'olive","Persil"],
    time: 40, estimatedCostPerPerson: 6.5,
    utensils: ["Cocotte","Couteau","Cuillère en bois"],
    steps: ["Faire revenir le poireau et l'ail dans l'huile.","Ajouter pommes de terre, tomates et bouillon, cuire 20 minutes.","Ajouter le poisson et les crevettes, cuire 8 minutes.","Parsemer de persil et servir chaud."],
    tags: ["soupe","poisson","français"], allergens: ["Poissons","Crustacés"]
  },
  {
    name: "Curry de crevettes au lait de coco",
    ingredients: ["Crevettes","Lait de coco","Curry en poudre","Oignon jaune","Ail","Gingembre","Riz basmati","Huile d'olive","Citron vert"],
    time: 25, estimatedCostPerPerson: 5.5,
    utensils: ["Poêle","Casserole","Spatule"],
    steps: ["Cuire le riz basmati.","Faire revenir oignon, ail et gingembre dans l'huile.","Ajouter curry et lait de coco, mijoter 10 minutes.","Ajouter les crevettes, cuire jusqu'à rosir et finir au citron vert."],
    tags: ["asiatique","poisson","rapide","sans gluten"], allergens: ["Crustacés"]
  },
  {
    name: "Salade de pâtes au thon",
    ingredients: ["Pâtes sèches","Thon en boîte","Tomate","Concombre","Maïs","Huile d'olive","Citron","Persil"],
    time: 20, estimatedCostPerPerson: 3.5,
    utensils: ["Casserole","Saladier","Couteau"],
    steps: ["Cuire les pâtes, rincer à l'eau froide et égoutter.","Couper la tomate et le concombre en dés.","Mélanger pâtes, thon égoutté, maïs, légumes, persil, huile et citron.","Réserver au frais avant de servir."],
    tags: ["salade","poisson","rapide","économique"], allergens: ["Gluten","Poissons"]
  },
  {
    name: "Gratin de courgettes",
    ingredients: ["Courgette","Œufs","Crème fraîche","Fromage râpé","Oignon jaune","Ail","Huile d'olive","Poivre"],
    time: 40, estimatedCostPerPerson: 2.75,
    utensils: ["Four","Plat à gratin","Poêle","Saladier"],
    steps: ["Préchauffer le four à 190°C.","Faire revenir l'oignon et l'ail, ajouter les courgettes en rondelles et cuire 8 minutes.","Battre les œufs avec la crème, mélanger avec les légumes.","Verser dans un plat, parsemer de fromage et cuire 25 minutes."],
    tags: ["végétarien","français","famille"], allergens: ["Œufs","Lait"]
  },
  {
    name: "Biryani de poulet",
    ingredients: ["Poulet","Riz basmati","Oignon jaune","Yaourt nature","Curry en poudre","Gingembre","Ail","Huile d'olive","Safran"],
    time: 60, estimatedCostPerPerson: 5.5,
    utensils: ["Cocotte","Casserole","Couteau"],
    steps: ["Faire mariner le poulet avec yaourt, curry, gingembre et ail.","Faire revenir l'oignon, ajouter le poulet et cuire 15 minutes.","Cuire le riz à part avec le safran.","Superposer riz et poulet dans la cocotte et cuire 20 minutes à couvert."],
    tags: ["indien","famille","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Riz au poulet et légumes",
    ingredients: ["Riz blanc","Poulet","Carotte","Petits pois","Oignon jaune","Sauce soja","Huile d'olive","Sel"],
    time: 30, estimatedCostPerPerson: 3.75,
    utensils: ["Casserole","Poêle","Spatule"],
    steps: ["Cuire le riz et réserver.","Faire revenir l'oignon et le poulet en morceaux.","Ajouter carotte et petits pois, puis la sauce soja.","Incorporer le riz, faire sauter quelques minutes et servir."],
    tags: ["asiatique","famille","rapide"], allergens: ["Soja"]
  },
  {
    name: "Tajine de poulet aux citrons confits",
    ingredients: ["Poulet","Citron","Olive","Oignon jaune","Ail","Gingembre","Cumin","Huile d'olive","Bouillon de volaille"],
    time: 70, estimatedCostPerPerson: 6,
    utensils: ["Tajine","Cocotte","Couteau"],
    steps: ["Faire dorer le poulet dans l'huile.","Ajouter oignon, ail, gingembre et cumin, faire revenir.","Verser le bouillon, ajouter citron et olives, couvrir et mijoter 50 minutes.","Servir avec de la semoule."],
    tags: ["maghrébin","famille","sans gluten"], allergens: []
  },
  {
    name: "Poulet au curry et riz",
    ingredients: ["Poulet","Curry en poudre","Lait de coco","Oignon jaune","Ail","Riz basmati","Huile d'olive","Sel"],
    time: 35, estimatedCostPerPerson: 4.25,
    utensils: ["Poêle","Casserole","Spatule"],
    steps: ["Cuire le riz basmati.","Faire revenir l'oignon et l'ail, ajouter le poulet en morceaux.","Saupoudrer de curry, verser le lait de coco et mijoter 20 minutes.","Servir avec le riz."],
    tags: ["asiatique","viande","sans gluten"], allergens: []
  },
  {
    name: "Soupe de courge butternut",
    ingredients: ["Courge","Pomme de terre","Oignon jaune","Bouillon de légumes","Crème fraîche","Huile d'olive","Poivre"],
    time: 40, estimatedCostPerPerson: 2.5,
    utensils: ["Cocotte","Couteau","Mixeur plongeant"],
    steps: ["Couper la courge et la pomme de terre en cubes, émincer l'oignon.","Faire revenir l'oignon dans l'huile, ajouter les légumes et le bouillon.","Cuire 25 minutes jusqu'à tendreté.","Mixer, ajouter la crème et poivrer."],
    tags: ["soupe","végétarien","automne"], allergens: ["Lait"]
  },
  {
    name: "Crème brûlée à la vanille",
    ingredients: ["Crème liquide","Jaune d'œuf","Sucre","Vanille"],
    time: 60, estimatedCostPerPerson: 2.5,
    utensils: ["Four","Ramequins","Fouet","Casserole"],
    steps: ["Préchauffer le four à 150°C et chauffer la crème avec la vanille.","Fouetter les jaunes avec le sucre.","Verser la crème chaude sur les jaunes en fouettant.","Répartir dans les ramequins, cuire au bain-marie 40 minutes, refroidir et caraméliser le sucre."],
    tags: ["dessert","français","classique"], allergens: ["Lait","Œufs"]
  },
  {
    name: "Tarte au citron meringuée",
    ingredients: ["Pâte sablée","Citron","Sucre","Œufs","Beurre","Maïzena"],
    time: 60, estimatedCostPerPerson: 3,
    utensils: ["Four","Moule à tarte","Casserole","Fouet"],
    steps: ["Foncer un moule avec la pâte et cuire à blanc 15 minutes.","Préparer la crème citron avec jus, sucre, œufs et beurre épaissie à la maïzena.","Verser sur le fond de tarte et laisser tiédir.","Monter les blancs en neige avec le sucre, déposer et dorer au four."],
    tags: ["dessert","français","classique"], allergens: ["Gluten","Lait","Œufs"]
  },
  {
    name: "Gratin de pâtes aux légumes",
    ingredients: ["Pâtes sèches","Courgette","Carotte","Brocoli","Lait","Beurre","Farine de blé","Fromage râpé"],
    time: 40, estimatedCostPerPerson: 3,
    utensils: ["Casserole","Four","Plat à gratin","Fouet"],
    steps: ["Cuire les pâtes et les légumes à la vapeur.","Préparer une béchamel avec beurre, farine et lait.","Mélanger pâtes, légumes et sauce, verser dans un plat.","Parsemer de fromage et gratiner 15 minutes à 200°C."],
    tags: ["végétarien","famille","économique"], allergens: ["Gluten","Lait"]
  },
  {
    name: "Poulet tandoori au four",
    ingredients: ["Poulet","Yaourt nature","Curry en poudre","Gingembre","Ail","Citron","Huile d'olive","Riz basmati"],
    time: 50, estimatedCostPerPerson: 4.75,
    utensils: ["Four","Plat","Saladier","Casserole"],
    steps: ["Mélanger yaourt, curry, gingembre, ail et jus de citron.","Badigeonner le poulet et mariner 20 minutes.","Cuire au four 30 minutes à 200°C.","Servir avec le riz basmati."],
    tags: ["indien","viande","sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Poulet au paprika et riz",
    ingredients: ["Poulet", "Paprika", "Oignon jaune", "Ail", "Riz blanc", "Huile d'olive", "Sel", "Poivre"],
    time: 30, estimatedCostPerPerson: 4.0,
    utensils: ["Poêle", "Casserole"],
    steps: ["Cuire le riz blanc dans une casserole d'eau salée.", "Émincer l'oignon et hacher l'ail.", "Faire revenir l'oignon et l'ail dans l'huile d'olive.", "Ajouter le poulet en morceaux et le paprika, faire dorer.", "Mijoter 15 minutes à couvert, servir avec le riz."],
    tags: ["viande", "rapide", "sans gluten"], allergens: []
  },
  {
    name: "Salade de concombre et yaourt",
    ingredients: ["Concombre", "Yaourt nature", "Ail", "Menthe", "Huile d'olive", "Citron", "Sel", "Poivre"],
    time: 10, estimatedCostPerPerson: 2.0,
    utensils: ["Saladier", "Couteau"],
    steps: ["Couper le concombre en dés, hacher l'ail et ciselier la menthe.", "Mélanger le yaourt avec l'ail, la menthe, l'huile d'olive et le jus de citron.", "Incorporer le concombre, saler et poivrer.", "Réserver au frais 10 minutes avant de servir."],
    tags: ["salade", "végétarien", "rapide"], allergens: ["Lait"]
  },
  {
    name: "Omelette au fromage et herbes",
    ingredients: ["Œufs", "Lait", "Fromage râpé", "Ciboulette", "Persil", "Beurre", "Sel", "Poivre"],
    time: 10, estimatedCostPerPerson: 2.25,
    utensils: ["Poêle", "Saladier", "Fouet"],
    steps: ["Battre les œufs avec le lait, la ciboulette et le persil.", "Faire fondre le beurre dans une poêle chaude.", "Verser les œufs, laisser prendre à feu moyen.", "Ajouter le fromage râpé, plier et servir."],
    tags: ["végétarien", "rapide", "petit déjeuner"], allergens: ["Œufs", "Lait"]
  },
  {
    name: "Pâtes à l'ail et huile d'olive",
    ingredients: ["Pâtes", "Ail", "Huile d'olive", "Persil", "Piment", "Sel", "Poivre"],
    time: 15, estimatedCostPerPerson: 2.0,
    utensils: ["Casserole", "Poêle"],
    steps: ["Cuire les pâtes al dente dans l'eau salée.", "Faire revenir l'ail haché dans l'huile d'olive sans brûler.", "Ajouter le piment et le persil ciselé.", "Mélanger avec les pâtes égouttées, assaisonner."],
    tags: ["italien", "végétarien", "vegan", "rapide"], allergens: ["Gluten"]
  },
  {
    name: "Soupe miso aux légumes",
    ingredients: ["Miso", "Tofu", "Nori (algue)", "Poireau", "Carotte", "Bouillon de légumes", "Sauce soja"],
    time: 20, estimatedCostPerPerson: 2.5,
    utensils: ["Casserole", "Couteau"],
    steps: ["Couper le poireau et la carotte en fines rondelles.", "Chauffer le bouillon de légumes dans une casserole.", "Ajouter les légumes et cuire 10 minutes à frémissement.", "Dissoudre le miso dans un peu de bouillon chaud puis verser dans la casserole.", "Ajouter le tofu en cubes et les algues, servir sans faire bouillir."],
    tags: ["soupe", "asiatique", "végétarien"], allergens: ["Soja"]
  },
  {
    name: "Curry de légumes au lait de coco",
    ingredients: ["Lait de coco", "Curry en poudre", "Courgette", "Carotte", "Poivron rouge", "Oignon jaune", "Ail", "Riz blanc"],
    time: 30, estimatedCostPerPerson: 3.0,
    utensils: ["Casserole", "Poêle"],
    steps: ["Cuire le riz blanc et réserver.", "Faire revenir les légumes en dés dans un peu d'huile.", "Ajouter le curry en poudre, mélanger 1 minute.", "Verser le lait de coco, mijoter 15 minutes.", "Servir avec le riz."],
    tags: ["végétarien", "vegan", "sans gluten", "indien"], allergens: []
  },
  {
    name: "Salade de pommes de terre",
    ingredients: ["Pomme de terre", "Oignon rouge", "Cornichon", "Moutarde", "Huile d'olive", "Vinaigre de cidre", "Persil"],
    time: 25, estimatedCostPerPerson: 2.0,
    utensils: ["Casserole", "Saladier"],
    steps: ["Cuire les pommes de terre à l'eau salée, puis les couper en rondelles.", "Émincer l'oignon rouge et couper le cornichon en dés.", "Mélanger moutarde, huile d'olive et vinaigre de cidre.", "Assembler le tout avec le persil, assaisonner et servir tiède."],
    tags: ["salade", "végétarien", "sans gluten", "économique"], allergens: ["Moutarde"]
  },
  {
    name: "Tarte aux légumes rôtis",
    ingredients: ["Pâte feuilletée", "Courgette", "Poivron rouge", "Aubergine", "Tomate", "Huile d'olive", "Herbes de Provence"],
    time: 45, estimatedCostPerPerson: 3.5,
    utensils: ["Four", "Plat à tarte", "Couteau"],
    steps: ["Préchauffer le four à 190°C.", "Étaler la pâte feuilletée dans un moule.", "Couper les légumes en dés, les mélanger avec l'huile et les herbes.", "Disposer sur la pâte et cuire 25 minutes jusqu'à dorure."],
    tags: ["végétarien", "français", "déjeuner"], allergens: ["Gluten"]
  },
  {
    name: "Bouillon de légumes maison",
    ingredients: ["Carotte", "Poireau", "Céleri", "Oignon jaune", "Ail", "Laurier", "Thym", "Sel", "Poivre"],
    time: 60, estimatedCostPerPerson: 1.5,
    utensils: ["Cocotte", "Couteau"],
    steps: ["Laver et couper tous les légumes en morceaux.", "Mettre dans une grande cocotte avec l'eau.", "Porter à ébullition, écumer puis mijoter 45 minutes.", "Filtrer le bouillon et assaisonner de sel et poivre."],
    tags: ["soupe", "vegan", "sans gluten", "économique"], allergens: []
  },
  {
    name: "Poulet au miel et moutarde",
    ingredients: ["Poulet", "Miel", "Moutarde", "Huile d'olive", "Ail", "Sel", "Poivre", "Riz blanc"],
    time: 35, estimatedCostPerPerson: 4.5,
    utensils: ["Poêle", "Casserole"],
    steps: ["Cuire le riz blanc et réserver.", "Faire dorer le poulet en morceaux dans l'huile d'olive.", "Ajouter l'ail haché, le miel et la moutarde.", "Mijoter 15 minutes à feu doux en remuant.", "Servir le poulet avec sa sauce et le riz."],
    tags: ["viande", "rapide", "sans gluten"], allergens: ["Moutarde"]
  },
  {
    name: "Salade de lentilles et légumes",
    ingredients: ["Lentilles vertes", "Carotte", "Oignon rouge", "Tomate", "Persil", "Citron", "Huile d'olive", "Sel", "Poivre"],
    time: 30, estimatedCostPerPerson: 2.5,
    utensils: ["Casserole", "Saladier"],
    steps: ["Cuire les lentilles dans l'eau salée, égoutter et refroidir.", "Couper la carotte, la tomate et l'oignon en dés.", "Mélanger les lentilles avec les légumes et le persil.", "Assaisonner avec le jus de citron et l'huile d'olive."],
    tags: ["salade", "vegan", "sans gluten", "santé"], allergens: []
  },
  {
    name: "Crêpes salées au fromage",
    ingredients: ["Farine de blé", "Lait", "Œufs", "Fromage râpé", "Beurre", "Sel"],
    time: 25, estimatedCostPerPerson: 2.0,
    utensils: ["Saladier", "Fouet", "Poêle"],
    steps: ["Mélanger la farine, le lait, les œufs et le sel.", "Cuire des crêpes fines dans une poêle beurrée.", "Garnir chaque crêpe de fromage râpé.", "Plier et faire dorer légèrement au four.", "Servir chaud."],
    tags: ["français", "rapide", "végétarien"], allergens: ["Gluten", "Lait", "Œufs"]
  },
  {
    name: "Soupe de brocoli et cheddar",
    ingredients: ["Brocoli", "Oignon jaune", "Ail", "Bouillon de légumes", "Fromage râpé", "Lait", "Beurre", "Poivre"],
    time: 30, estimatedCostPerPerson: 2.75,
    utensils: ["Casserole", "Mixeur plongeant"],
    steps: ["Couper le brocoli en bouquets, émincer l'oignon et hacher l'ail.", "Faire revenir l'oignon et l'ail dans le beurre 3 minutes.", "Ajouter le brocoli et le bouillon, cuire 15 minutes.", "Mixer la soupe, ajouter le lait et le fromage râpé, mélanger jusqu'à fonte.", "Poivrer et servir chaud avec du pain."],
    tags: ["soupe", "végétarien", "confort"], allergens: ["Lait"]
  },
  {
    name: "Poulet au citron et ail",
    ingredients: ["Poulet", "Citron", "Ail", "Huile d'olive", "Thym", "Pomme de terre", "Sel", "Poivre"],
    time: 55, estimatedCostPerPerson: 4.75,
    utensils: ["Four", "Plat à rôtir"],
    steps: ["Préchauffer le four à 200°C.", "Disposer le poulet, les pommes de terre en quartiers, l'ail et le citron dans un plat.", "Arroser d'huile d'olive, ajouter le thym, saler et poivrer.", "Rôtir 45 minutes en arrosant à mi-cuisson.", "Laisser reposer 5 minutes avant de servir."],
    tags: ["français", "famille", "sans gluten"], allergens: []
  },
  {
    name: "Salade de riz au thon",
    ingredients: ["Riz blanc", "Thon en boîte", "Tomate", "Maïs", "Œufs", "Huile d'olive", "Citron", "Persil"],
    time: 25, estimatedCostPerPerson: 3.25,
    utensils: ["Casserole", "Saladier"],
    steps: ["Cuire le riz et les œufs durs, puis refroidir le riz.", "Couper la tomate en dés et égoutter le thon.", "Mélanger riz, thon, tomate, maïs et œufs coupés.", "Assaisonner d'huile d'olive et de jus de citron, ajouter le persil."],
    tags: ["salade", "poisson", "économique"], allergens: ["Poissons", "Œufs"]
  },
  {
    name: "Curry de pois chiches et épinards",
    ingredients: ["Pois chiches", "Épinards", "Lait de coco", "Tomates concassées", "Oignon jaune", "Ail", "Curry en poudre", "Riz basmati"],
    time: 30, estimatedCostPerPerson: 3.0,
    utensils: ["Casserole", "Poêle"],
    steps: ["Cuire le riz basmati et réserver.", "Faire revenir l'oignon et l'ail, ajouter le curry.", "Ajouter les pois chiches, les tomates et le lait de coco.", "Incorporer les épinards, mijoter 10 minutes.", "Servir avec le riz."],
    tags: ["végétarien", "vegan", "sans gluten", "indien"], allergens: []
  },
  {
    name: "Gratin de brocoli",
    ingredients: ["Brocoli", "Lait", "Beurre", "Farine de blé", "Fromage râpé", "Noix de muscade", "Poivre"],
    time: 40, estimatedCostPerPerson: 2.5,
    utensils: ["Casserole", "Four", "Plat à gratin"],
    steps: ["Cuire le brocoli 8 minutes dans l'eau bouillante, égoutter.", "Préparer une béchamel avec le beurre, la farine et le lait.", "Assaisonner de muscade, mélanger avec le brocoli.", "Verser dans un plat, parsemer de fromage.", "Gratiner 20 minutes à 200°C."],
    tags: ["végétarien", "accompagnement", "économique"], allergens: ["Gluten", "Lait"]
  },
  {
    name: "Poulet au gingembre et soja",
    ingredients: ["Poulet", "Gingembre", "Sauce soja", "Ail", "Miel", "Huile de sésame", "Riz blanc", "Poivron rouge"],
    time: 30, estimatedCostPerPerson: 4.25,
    utensils: ["Poêle", "Casserole"],
    steps: ["Cuire le riz blanc et réserver.", "Faire dorer le poulet en morceaux dans l'huile de sésame.", "Ajouter le gingembre râpé, l'ail haché et le poivron en lamelles.", "Verser la sauce soja et le miel, mijoter 10 minutes.", "Servir avec le riz."],
    tags: ["asiatique", "viande", "sans gluten"], allergens: ["Soja", "Sésame"]
  },
  {
    name: "Soupe de pois cassés",
    ingredients: ["Pois cassés", "Carotte", "Oignon jaune", "Ail", "Bouillon de légumes", "Laurier", "Sel", "Poivre"],
    time: 45, estimatedCostPerPerson: 1.75,
    utensils: ["Casserole", "Mixeur plongeant"],
    steps: ["Faire revenir l'oignon et l'ail dans un peu d'huile.", "Ajouter les pois cassés, la carotte en dés, le bouillon et le laurier.", "Porter à ébullition puis mijoter 35 minutes à feu doux.", "Retirer le laurier, mixer la soupe.", "Saler, poivrer et servir chaud."],
    tags: ["soupe", "vegan", "sans gluten", "économique"], allergens: []
  },
  {
    name: "Salade de quinoa aux légumes",
    ingredients: ["Quinoa", "Courgette", "Poivron rouge", "Tomate", "Concombre", "Citron", "Huile d'olive", "Persil"],
    time: 25, estimatedCostPerPerson: 3.5,
    utensils: ["Casserole", "Saladier"],
    steps: ["Cuire le quinoa, égoutter et laisser refroidir.", "Couper la courgette, le poivron, la tomate et le concombre en dés.", "Mélanger le quinoa avec les légumes et le persil.", "Assaisonner de jus de citron et d'huile d'olive."],
    tags: ["salade", "végétarien", "vegan", "sans gluten", "santé"], allergens: []
  },
  {
    name: "Pâtes au saumon et crème",
    ingredients: ["Pâtes", "Saumon", "Crème fraîche", "Oignon jaune", "Ail", "Aneth", "Sel", "Poivre"],
    time: 25, estimatedCostPerPerson: 5.5,
    utensils: ["Casserole", "Poêle"],
    steps: ["Cuire les pâtes al dente.", "Faire revenir l'oignon et l'ail dans un peu d'huile.", "Ajouter le saumon en morceaux, cuire 5 minutes.", "Verser la crème et l'aneth, mélanger.", "Incorporer les pâtes égouttées et servir."],
    tags: ["poisson", "italien", "rapide"], allergens: ["Poissons", "Lait", "Gluten"]
  },
  {
    name: "Gratin de pommes de terre au fromage",
    ingredients: ["Pomme de terre", "Lait", "Beurre", "Fromage râpé", "Ail", "Noix de muscade", "Poivre"],
    time: 50, estimatedCostPerPerson: 2.75,
    utensils: ["Four", "Plat à gratin", "Casserole"],
    steps: ["Préchauffer le four à 180°C.", "Disposer les pommes de terre en rondelles dans un plat avec l'ail.", "Verser le lait chaud, ajouter le beurre et le fromage.", "Assaisonner de muscade et de poivre.", "Cuire 40 minutes jusqu'à dorure."],
    tags: ["végétarien", "confort", "économique"], allergens: ["Lait"]
  },
  {
    name: "Soupe de tomates rôtis",
    ingredients: ["Tomate", "Oignon jaune", "Ail", "Bouillon de légumes", "Huile d'olive", "Basilic frais", "Sel", "Poivre"],
    time: 40, estimatedCostPerPerson: 2.25,
    utensils: ["Four", "Casserole", "Mixeur plongeant"],
    steps: ["Préchauffer le four à 200°C, disposer tomates, oignon et ail sur une plaque.", "Arroser d'huile d'olive, rôtir 25 minutes.", "Mixer les légumes rôtis avec le bouillon.", "Verser dans une casserole, réchauffer 10 minutes.", "Ajouter le basilic ciselé, saler, poivrer et servir."],
    tags: ["soupe", "végétarien", "vegan", "sans gluten"], allergens: []
  },
  {
    name: "Poulet au curry rouge",
    ingredients: ["Poulet", "Curry rouge (pâte)", "Lait de coco", "Poivron rouge", "Basilic frais", "Riz jasmin", "Huile de sésame"],
    time: 35, estimatedCostPerPerson: 4.5,
    utensils: ["Wok", "Casserole"],
    steps: ["Cuire le riz jasmin et réserver.", "Faire revenir la pâte de curry rouge dans l'huile de sésame.", "Ajouter le poulet en morceaux et faire dorer.", "Verser le lait de coco, mijoter 15 minutes.", "Ajouter le basilic, servir avec le riz."],
    tags: ["asiatique", "viande", "sans gluten"], allergens: ["Soja", "Sésame"]
  },
  {
    name: "Salade de chou et carottes",
    ingredients: ["Chou frisé", "Carotte", "Vinaigre de cidre", "Huile d'olive", "Moutarde", "Miel", "Sel", "Poivre"],
    time: 15, estimatedCostPerPerson: 1.75,
    utensils: ["Saladier", "Râpe"],
    steps: ["Râper le chou frisé et les carottes.", "Mélanger le vinaigre de cidre, l'huile d'olive, la moutarde et le miel.", "Verser la vinaigrette sur les légumes, saler et poivrer.", "Laisser reposer 15 minutes avant de servir."],
    tags: ["salade", "végétarien", "vegan", "sans gluten", "économique"], allergens: ["Moutarde"]
  },
  {
    name: "Riz au lait à la cannelle",
    ingredients: ["Riz blanc", "Lait", "Sucre", "Cannelle", "Vanille"],
    time: 40, estimatedCostPerPerson: 1.5,
    utensils: ["Casserole", "Cuillère en bois"],
    steps: ["Rincer le riz et le verser dans le lait avec la vanille.", "Porter doucement à frémissement puis cuire 35 minutes à feu doux en remuant souvent.", "Ajouter le sucre en fin de cuisson.", "Servir tiède ou froid avec un peu de cannelle."],
    tags: ["dessert", "français", "économique"], allergens: ["Lait"]
  },
  {
    name: "Muffins au chocolat",
    ingredients: ["Farine de blé", "Cacao en poudre", "Sucre", "Œufs", "Lait", "Beurre", "Levure chimique", "Chocolat noir"],
    time: 30, estimatedCostPerPerson: 2.0,
    utensils: ["Four", "Saladier", "Moule à muffins"],
    steps: ["Préchauffer le four à 180°C et beurrer les moules.", "Mélanger farine, cacao, sucre et levure.", "Ajouter les œufs, le lait et le beurre fondu, mélanger.", "Incorporer le chocolat concassé.", "Répartir dans les moules et cuire 20 minutes."],
    tags: ["dessert", "goûter", "chocolat"], allergens: ["Gluten", "Lait", "Œufs"]
  },
  {
    name: "Poulet tikka masala",
    ingredients: ["Poulet", "Yaourt nature", "Curry en poudre", "Gingembre", "Ail", "Tomates concassées", "Lait de coco", "Oignon jaune", "Huile d'olive", "Riz basmati", "Coriandre fraîche", "Sel", "Poivre"],
    time: 45, estimatedCostPerPerson: 5.5,
    utensils: ["Poêle", "Casserole", "Saladier", "Couteau"],
    steps: ["Mélanger le poulet en morceaux avec le yaourt, la moitié du curry, le gingembre et l'ail. Mariner 15 minutes.", "Cuire le riz basmati dans une casserole d'eau salée.", "Faire revenir l'oignon dans l'huile, ajouter le reste du curry et cuire 1 minute.", "Ajouter les tomates concassées et le lait de coco, mijoter 10 minutes.", "Faire dorer le poulet dans une poêle, puis l'ajouter à la sauce.", "Mijoter 15 minutes, parsemer de coriandre et servir avec le riz."],
    tags: ["indien", "viande", "famille", "sans gluten"], allergens: ["Lait"]
  },
  {
    name: "Bœuf bourguignon",
    ingredients: ["Bœuf", "Vin rouge", "Carotte", "Oignon jaune", "Champignon de Paris", "Ail", "Bouillon cube", "Farine de blé", "Huile d'olive", "Lardons", "Sel", "Poivre", "Thym", "Laurier"],
    time: 150, estimatedCostPerPerson: 7.5,
    utensils: ["Cocotte", "Couteau", "Planche à découper", "Louche"],
    steps: ["Couper le bœuf en cubes et les fariner légèrement.", "Faire dorer la viande dans l'huile d'olive, réserver.", "Faire revenir l'oignon, l'ail et les lardons.", "Ajouter les carottes en rondelles, le vin rouge et le bouillon.", "Remettre la viande, ajouter thym et laurier, couvrir et mijoter 2h.", "Ajouter les champignons pour les 25 dernières minutes.", "Rectifier l'assaisonnement et servir avec des pommes de terre."],
    tags: ["français", "traditionnel", "confort", "famille"], allergens: ["Gluten", "Sulfites"]
  },
  {
    name: "Ratatouille niçoise",
    ingredients: ["Courgette", "Aubergine", "Tomate", "Poivron rouge", "Poivron vert", "Oignon jaune", "Ail", "Huile d'olive", "Thym", "Laurier", "Sel", "Poivre", "Basilic frais"],
    time: 50, estimatedCostPerPerson: 3.0,
    utensils: ["Cocotte", "Couteau", "Planche à découper"],
    steps: ["Couper tous les légumes en morceaux réguliers.", "Faire revenir l'oignon et l'ail dans l'huile d'olive.", "Ajouter les poivrons, laisser cuire 5 minutes.", "Ajouter courgettes, aubergines, tomates, thym et laurier.", "Couvrir et mijoter 35 minutes en remuant.", "Rectifier l'assaisonnement, ajouter le basilic et servir."],
    tags: ["français", "végétarien", "vegan", "sans gluten", "économique"], allergens: []
  },
  {
    name: "Tiramisu",
    ingredients: ["Mascarpone", "Œufs", "Sucre", "Café", "Biscuits à la cuillère", "Cacao en poudre", "Amaretto"],
    time: 30, estimatedCostPerPerson: 3.5,
    utensils: ["Saladier", "Fouet", "Plat à gratin", "Cafetière"],
    steps: ["Préparer un café fort et le laisser refroidir avec l'amaretto.", "Séparer les blancs des jaunes d'œufs.", "Battre les jaunes avec le sucre jusqu'à blanchiment.", "Ajouter le mascarpone et mélanger jusqu'à consistance lisse.", "Monter les blancs en neige ferme et les incorporer délicatement.", "Tremper rapidement les biscuits dans le café.", "Alterner couches de biscuits et crème dans un plat.", "Saupoudrer de cacao, réfrigérer au moins 4 heures."],
    tags: ["dessert", "italien", "classique"], allergens: ["Œufs", "Lait", "Gluten"]
  },
  {
    name: "Paella valencienne",
    ingredients: ["Riz arborio", "Poulet", "Crevettes", "Moules", "Petits pois", "Poivron rouge", "Tomates concassées", "Bouillon de volaille", "Paprika", "Safran", "Ail", "Huile d'olive", "Citron"],
    time: 55, estimatedCostPerPerson: 7.5,
    utensils: ["Grande poêle", "Casserole", "Cuillère en bois", "Couteau"],
    steps: ["Faire dorer les morceaux de poulet dans l'huile d'olive.", "Ajouter le poivron et l'ail, faire revenir 3 minutes.", "Ajouter le riz, le paprika et le safran, mélanger 1 minute.", "Verser les tomates et le bouillon chaud, cuire à feu doux 20 minutes.", "Ajouter les petits pois, les crevettes et les moules.", "Poursuivre la cuisson 10 minutes jusqu'à ce que le riz soit tendre.", "Laisser reposer 5 minutes, servir avec du citron."],
    tags: ["espagnol", "famille", "poisson"], allergens: ["Crustacés", "Mollusques", "Poissons"]
  },
  {
    name: "Mousse au chocolat",
    ingredients: ["Chocolat noir", "Œufs", "Sucre", "Beurre", "Sel"],
    time: 25, estimatedCostPerPerson: 2.0,
    utensils: ["Saladier", "Fouet", "Casserole", "Bain-marie"],
    steps: ["Faire fondre le chocolat avec le beurre au bain-marie, laisser tiédir.", "Séparer les blancs des jaunes d'œufs.", "Incorporer les jaunes au chocolat fondu.", "Monter les blancs en neige ferme avec le sucre et une pincée de sel.", "Incorporer délicatement les blancs au chocolat en 3 fois.", "Répartir dans des ramequins et réfrigérer au moins 3 heures."],
    tags: ["dessert", "français", "chocolat"], allergens: ["Œufs", "Lait"]
  },
  {
    name: "Couscous royal",
    ingredients: ["Semoule", "Agneau", "Poulet", "Merguez", "Pois chiches", "Carotte", "Navet", "Courgette", "Tomates concassées", "Oignon jaune", "Ail", "Cumin", "Ras el hanout", "Bouillon de légumes", "Huile d'olive"],
    time: 90, estimatedCostPerPerson: 6.5,
    utensils: ["Couscoussier", "Casserole", "Couteau", "Cuillère en bois"],
    steps: ["Préparer le bouillon avec les légumes, les pois chiches, l'oignon, l'ail et les épices.", "Cuire l'agneau et le poulet dans le bouillon 45 minutes.", "Ajouter les merguez et les courgettes, mijoter 15 minutes.", "Préparer la semoule selon le paquet avec un filet d'huile.", "Servir la semoule avec la viande, les légumes et le bouillon."],
    tags: ["maghrébin", "famille", "festif"], allergens: ["Gluten"]
  },
  {
    name: "Crème brûlée",
    ingredients: ["Crème liquide", "Jaune d'œuf", "Sucre", "Vanille", "Cassonade"],
    time: 60, estimatedCostPerPerson: 2.5,
    utensils: ["Four", "Ramequins", "Fouet", "Casserole"],
    steps: ["Préchauffer le four à 150°C et chauffer la crème avec la vanille.", "Fouetter les jaunes avec le sucre jusqu'à blanchiment.", "Verser la crème chaude sur les jaunes en fouettant.", "Répartir dans les ramequins, cuire au bain-marie 40 minutes.", "Refroidir, saupoudrer de cassonade et caraméliser au chalumeau."],
    tags: ["dessert", "français", "classique"], allergens: ["Œufs", "Lait"]
  },
  {
    name: "Pad thaï aux crevettes",
    ingredients: ["Nouilles de riz", "Crevettes", "Œufs", "Germes de soja", "Ciboule", "Cacahuète", "Sauce soja", "Sauce poisson", "Tamarin", "Sucre", "Citron vert", "Huile de sésame"],
    time: 30, estimatedCostPerPerson: 5.0,
    utensils: ["Wok", "Casserole", "Spatule", "Couteau"],
    steps: ["Tremper les nouilles dans l'eau chaude 10 minutes, égoutter.", "Mélanger sauce soja, sauce poisson, tamarin et sucre.", "Faire chauffer l'huile de sésame, sauter les crevettes 3 minutes.", "Ajouter les œufs brouillés, les nouilles et la sauce.", "Incorporer les germes de soja et la ciboule.", "Servir avec cacahuètes concassées et quartier de citron vert."],
    tags: ["thaï", "poisson", "rapide"], allergens: ["Crustacés", "Œufs", "Soja", "Sésame", "Arachides"]
  },
  {
    name: "Goulash hongrois",
    ingredients: ["Bœuf", "Oignon jaune", "Paprika", "Tomates concassées", "Poivron rouge", "Ail", "Bouillon de bœuf", "Huile d'olive", "Pomme de terre", "Carotte", "Crème fraîche", "Sel", "Poivre"],
    time: 120, estimatedCostPerPerson: 6.0,
    utensils: ["Cocotte", "Couteau", "Cuillère en bois"],
    steps: ["Couper le bœuf en cubes, saler et poivrer.", "Faire revenir l'oignon et l'ail dans l'huile.", "Ajouter le paprika et la viande, faire dorer.", "Verser les tomates et le bouillon, mijoter 1h30.", "Ajouter les légumes en dés, cuire 30 minutes.", "Rectifier l'assaisonnement, servir avec de la crème."],
    tags: ["hongrois", "confort", "famille"], allergens: ["Gluten"]
  },
  {
    name: "Choucroute garnie",
    ingredients: ["Choucroute", "Saucisse de Strasbourg", "Lard fumé", "Pomme de terre", "Oignon jaune", "Vin blanc", "Genièvre", "Laurier", "Beurre", "Sel", "Poivre"],
    time: 90, estimatedCostPerPerson: 6.5,
    utensils: ["Cocotte", "Couteau", "Cuillère en bois"],
    steps: ["Rincer la choucroute, la faire revenir dans le beurre avec l'oignon.", "Ajouter le vin blanc, le genièvre et le laurier.", "Couvrir et mijoter 45 minutes.", "Ajouter les pommes de terre et le lard, cuire 20 minutes.", "Ajouter les saucisses, réchauffer 10 minutes.", "Servir chaud avec de la moutarde."],
    tags: ["français", "alsacien", "famille"], allergens: ["Gluten", "Sulfites", "Moutarde"]
  },
  {
    name: "Risotto aux fruits de mer",
    ingredients: ["Riz arborio", "Crevettes", "Moules", "Calamars", "Bouillon de poisson", "Vin blanc", "Oignon jaune", "Ail", "Parmesan", "Beurre", "Huile d'olive", "Persil", "Sel", "Poivre"],
    time: 40, estimatedCostPerPerson: 8.0,
    utensils: ["Casserole", "Poêle", "Louche", "Couteau"],
    steps: ["Faire revenir l'oignon et l'ail dans l'huile et le beurre.", "Ajouter le riz, mélanger jusqu'à ce qu'il soit nacré.", "Verser le vin blanc et laisser évaporer.", "Ajouter le bouillon chaud louche par louche en remuant.", "Cuire les fruits de mer à part dans une poêle.", "Incorporer les fruits de mer au riz crémeux avec le parmesan.", "Parsemer de persil et servir."],
    tags: ["italien", "poisson", "confort"], allergens: ["Crustacés", "Mollusques", "Poissons", "Lait"]
  },
  {
    name: "Cassoulet",
    ingredients: ["Haricots blancs", "Confit de canard", "Saucisse de Toulouse", "Lard salé", "Tomates concassées", "Oignon jaune", "Ail", "Bouillon de volaille", "Thym", "Laurier", "Chapelure", "Sel", "Poivre"],
    time: 180, estimatedCostPerPerson: 8.5,
    utensils: ["Cocotte", "Casserole", "Four", "Couteau"],
    steps: ["Faire tremper les haricots une nuit, puis les cuire 1h.", "Faire revenir l'oignon et l'ail, ajouter les tomates.", "Ajouter les haricots, le bouillon, le thym et le laurier.", "Disposer le confit et les saucisses dans une cocotte.", "Couvrir de haricots, parsemer de chapelure.", "Cuire au four 1h30 à 160°C.", "Laisser reposer 10 minutes avant de servir."],
    tags: ["français", "traditionnel", "festif"], allergens: ["Gluten"]
  },
  {
    name: "Pad thaï au poulet",
    ingredients: ["Nouilles de riz", "Poulet", "Œufs", "Germes de soja", "Ciboule", "Cacahuète", "Sauce soja", "Sauce poisson", "Tamarin", "Sucre", "Citron vert", "Huile de sésame", "Ail"],
    time: 30, estimatedCostPerPerson: 4.5,
    utensils: ["Wok", "Casserole", "Spatule", "Couteau"],
    steps: ["Tremper les nouilles dans l'eau chaude 10 minutes, égoutter.", "Mélanger sauce soja, sauce poisson, tamarin et sucre.", "Faire chauffer l'huile, sauter l'ail et le poulet en lamelles.", "Ajouter les œufs brouillés, les nouilles et la sauce.", "Incorporer les germes de soja et la ciboule.", "Servir avec cacahuètes concassées et quartier de citron vert."],
    tags: ["thaï", "viande", "rapide"], allergens: ["Œufs", "Soja", "Sésame", "Arachides"]
  },
  {
    name: "Sushi bowl",
    ingredients: ["Riz pour sushi", "Saumon", "Avocat", "Concombre", "Carotte", "Sauce soja", "Vinaigre de riz", "Sucre", "Nori (algue)", "Sésame", "Gingembre"],
    time: 30, estimatedCostPerPerson: 6.0,
    utensils: ["Casserole", "Couteau", "Bol", "Râpe"],
    steps: ["Cuire le riz, assaisonner avec vinaigre et sucre, laisser refroidir.", "Couper le saumon, l'avocat et le concombre en dés.", "Râper la carotte.", "Disposer le riz dans des bols, ajouter les garnitures.", "Arroser de sauce soja, parsemer de sésame et de nori.", "Servir avec du gingembre mariné."],
    tags: ["japonais", "poisson", "santé"], allergens: ["Poissons", "Soja", "Sésame"]
  },
  {
    name: "Tajine d'agneau aux pruneaux",
    ingredients: ["Agneau", "Pruneaux", "Oignon jaune", "Ail", "Gingembre", "Cannelle", "Miel", "Amande", "Huile d'olive", "Bouillon de volaille", "Coriandre fraîche", "Sel", "Poivre"],
    time: 90, estimatedCostPerPerson: 7.0,
    utensils: ["Tajine", "Cocotte", "Couteau", "Cuillère en bois"],
    steps: ["Faire dorer l'agneau en morceaux dans l'huile.", "Ajouter l'oignon, l'ail, le gingembre et la cannelle.", "Verser le bouillon, couvrir et mijoter 1 heure.", "Ajouter les pruneaux et le miel, cuire 20 minutes.", "Parsemer d'amandes et de coriandre, servir avec de la semoule."],
    tags: ["maghrébin", "famille", "festif"], allergens: ["Fruits à coque"]
  },
  {
    name: "Poulet au citron et olives",
    ingredients: ["Poulet", "Citron", "Olives", "Oignon jaune", "Ail", "Gingembre", "Safran", "Bouillon de volaille", "Huile d'olive", "Coriandre fraîche", "Sel", "Poivre"],
    time: 60, estimatedCostPerPerson: 5.5,
    utensils: ["Tajine", "Cocotte", "Couteau"],
    steps: ["Faire dorer le poulet en morceaux dans l'huile.", "Ajouter l'oignon, l'ail et le gingembre, faire revenir.", "Verser le bouillon et le safran, couvrir et mijoter 40 minutes.", "Ajouter le citron en quartiers et les olives, cuire 15 minutes.", "Parsemer de coriandre et servir avec de la semoule."],
    tags: ["maghrébin", "viande", "sans gluten"], allergens: []
  },
  {
    name: "Gâteau au chocolat",
    ingredients: ["Chocolat noir", "Beurre", "Sucre", "Œufs", "Farine de blé", "Cacao en poudre", "Levure chimique", "Sel"],
    time: 45, estimatedCostPerPerson: 2.5,
    utensils: ["Four", "Saladier", "Casserole", "Moule à gâteau"],
    steps: ["Préchauffer le four à 180°C et beurrer le moule.", "Faire fondre le chocolat avec le beurre au bain-marie.", "Fouetter les œufs avec le sucre jusqu'à blanchiment.", "Incorporer le chocolat tiédi, puis la farine, le cacao et la levure.", "Verser dans le moule, cuire 25 minutes.", "Laisser refroidir avant de démouler."],
    tags: ["dessert", "chocolat", "français"], allergens: ["Œufs", "Lait", "Gluten"]
  },
  {
    name: "Soupe à l'oignon",
    ingredients: ["Oignon jaune", "Beurre", "Farine de blé", "Bouillon de bœuf", "Vin blanc", "Pain", "Fromage râpé", "Thym", "Sel", "Poivre"],
    time: 50, estimatedCostPerPerson: 3.0,
    utensils: ["Casserole", "Four", "Couteau", "Plat à gratin"],
    steps: ["Émincer les oignons et les faire revenir dans le beurre 20 minutes.", "Saupoudrer de farine, mélanger 1 minute.", "Verser le vin blanc et le bouillon, ajouter le thym.", "Mijoter 20 minutes, saler et poivrer.", "Verser dans des bols, déposer du pain et du fromage.", "Gratiner au four 5 minutes et servir."],
    tags: ["soupe", "français", "confort"], allergens: ["Gluten", "Lait"]
  },
  {
    name: "Quiche lorraine",
    ingredients: ["Pâte brisée", "Lardons", "Œufs", "Crème fraîche", "Lait", "Fromage râpé", "Noix de muscade", "Poivre", "Sel"],
    time: 55, estimatedCostPerPerson: 3.75,
    utensils: ["Four", "Moule à tarte", "Saladier", "Fouet", "Poêle"],
    steps: ["Préchauffer le four à 180°C et foncer le moule avec la pâte.", "Faire dorer les lardons à la poêle puis les répartir sur la pâte.", "Fouetter les œufs avec la crème, le lait, la muscade et le poivre.", "Verser dans le moule, ajouter le fromage râpé.", "Cuire 35 minutes jusqu'à ce que la garniture soit prise.", "Laisser tiédir 10 minutes avant de servir."],
    tags: ["français", "famille", "déjeuner"], allergens: ["Gluten", "Œufs", "Lait"]
  },
  {
    name: "Gratin dauphinois",
    ingredients: ["Pomme de terre", "Crème fraîche", "Lait", "Ail", "Noix de muscade", "Sel", "Poivre", "Beurre"],
    time: 75, estimatedCostPerPerson: 2.5,
    utensils: ["Four", "Plat à gratin", "Couteau", "Casserole"],
    steps: ["Préchauffer le four à 160°C et beurrer le plat.", "Éplucher et couper les pommes de terre en fines rondelles.", "Frotter le plat avec l'ail, disposer les rondelles.", "Mélanger crème et lait, assaisonner de muscade, sel et poivre.", "Verser sur les pommes de terre, parsemer de beurre.", "Cuire 1 heure jusqu'à dorure et tendreté."],
    tags: ["français", "végétarien", "confort"], allergens: ["Lait"]
  },
  {
    name: "Poulet basquaise",
    ingredients: ["Poulet", "Poivron rouge", "Poivron vert", "Tomates concassées", "Oignon jaune", "Ail", "Huile d'olive", "Riz blanc", "Thym", "Sel", "Poivre"],
    time: 55, estimatedCostPerPerson: 4.5,
    utensils: ["Cocotte", "Casserole", "Couteau"],
    steps: ["Faire dorer les morceaux de poulet dans l'huile.", "Ajouter l'oignon, les poivrons et l'ail émincés, faire revenir.", "Verser les tomates et le thym, couvrir et mijoter 35 minutes.", "Cuire le riz à part dans l'eau salée.", "Servir le poulet et sa sauce avec le riz."],
    tags: ["français", "famille", "sans gluten"], allergens: []
  },
  {
    name: "Salade niçoise",
    ingredients: ["Thon en boîte", "Œufs", "Tomate", "Concombre", "Laitue", "Haricots verts", "Olives", "Huile d'olive", "Vinaigre de cidre", "Anchois", "Sel", "Poivre"],
    time: 25, estimatedCostPerPerson: 4.5,
    utensils: ["Casserole", "Saladier", "Couteau"],
    steps: ["Cuire les œufs 9 minutes et les haricots verts jusqu'à tendreté.", "Couper les tomates, le concombre et les œufs refroidis.", "Disposer la laitue, les légumes, le thon égoutté et les haricots.", "Ajouter les olives et les anchois.", "Assaisonner d'huile d'olive et de vinaigre."],
    tags: ["salade", "français", "poisson", "sans gluten"], allergens: ["Poissons", "Œufs"]
  },
  {
    name: "Crêpes sucrées",
    ingredients: ["Farine de blé", "Lait", "Œufs", "Beurre", "Sucre", "Sel", "Vanille"],
    time: 30, estimatedCostPerPerson: 1.75,
    utensils: ["Saladier", "Fouet", "Poêle", "Louche"],
    steps: ["Mélanger la farine, le sucre et le sel.", "Ajouter les œufs puis le lait progressivement en fouettant.", "Incorporer le beurre fondu et la vanille.", "Laisser reposer la pâte 15 minutes.", "Cuire de fines crêpes dans une poêle beurrée."],
    tags: ["dessert", "petit déjeuner", "français", "sucré"], allergens: ["Gluten", "Lait", "Œufs"]
  },
  {
    name: "Boeuf bourguignon",
    ingredients: ["Bœuf", "Vin rouge", "Carotte", "Oignon jaune", "Champignon de Paris", "Ail", "Bouillon cube", "Farine de blé", "Huile d'olive", "Lardons", "Sel", "Poivre", "Thym", "Laurier"],
    time: 150, estimatedCostPerPerson: 7.5,
    utensils: ["Cocotte", "Couteau", "Planche à découper", "Louche"],
    steps: ["Couper le bœuf en cubes et les fariner légèrement.", "Faire dorer la viande dans l'huile, réserver.", "Faire revenir l'oignon, l'ail et les lardons.", "Ajouter les carottes, le vin rouge et le bouillon.", "Remettre la viande, ajouter thym et laurier, mijoter 2h.", "Ajouter les champignons pour les 25 dernières minutes.", "Rectifier et servir avec des pommes de terre."],
    tags: ["français", "traditionnel", "confort", "famille"], allergens: ["Gluten", "Sulfites"]
  },
  {
    name: "Carbonade flamande",
    ingredients: ["Bœuf", "Oignon jaune", "Bière brune", "Pain d'épices", "Moutarde", "Cassonade", "Vinaigre de cidre", "Bouillon de bœuf", "Thym", "Laurier", "Beurre", "Sel", "Poivre"],
    time: 150, estimatedCostPerPerson: 6.5,
    utensils: ["Cocotte", "Couteau", "Cuillère en bois"],
    steps: ["Couper le bœuf en cubes et les faire dorer dans le beurre.", "Faire revenir les oignons émincés jusqu'à caramélisation.", "Ajouter la viande, le pain d'épices tartiné de moutarde.", "Verser la bière et le bouillon, ajouter cassonade et vinaigre.", "Ajouter thym et laurier, couvrir et mijoter 2h.", "Rectifier l'assaisonnement et servir avec des frites."],
    tags: ["belge", "confort", "famille"], allergens: ["Gluten", "Moutarde", "Sulfites"]
  },
  {
    name: "Moussaka",
    ingredients: ["Aubergine", "Bœuf haché", "Tomates concassées", "Oignon jaune", "Ail", "Lait", "Beurre", "Farine de blé", "Œufs", "Fromage râpé", "Cannelle", "Huile d'olive", "Sel", "Poivre"],
    time: 80, estimatedCostPerPerson: 5.5,
    utensils: ["Four", "Plat à gratin", "Poêle", "Casserole", "Fouet"],
    steps: ["Couper les aubergines en tranches, les huiler et les faire dorer au four.", "Faire revenir oignon, ail et bœuf, ajouter les tomates et la cannelle, mijoter 20 min.", "Préparer une béchamel avec beurre, farine et lait, laisser tiédir et incorporer les œufs.", "Monter aubergines, viande et béchamel dans un plat.", "Parsemer de fromage, cuire 35 minutes à 180°C."],
    tags: ["grec", "famille", "confort"], allergens: ["Lait", "Gluten", "Œufs"]
  },
  {
    name: "Poke bowl au saumon",
    ingredients: ["Riz pour sushi", "Saumon", "Avocat", "Concombre", "Carotte", "Edamame", "Sauce soja", "Vinaigre de riz", "Huile de sésame", "Sésame", "Gingembre", "Nori (algue)"],
    time: 25, estimatedCostPerPerson: 6.0,
    utensils: ["Casserole", "Couteau", "Bol", "Râpe"],
    steps: ["Cuire le riz, assaisonner avec vinaigre de riz, laisser refroidir.", "Couper le saumon et l'avocat en cubes, le concombre en rondelles.", "Râper la carotte, préparer les edamame.", "Disposer le riz dans des bols, ajouter les garnitures.", "Arroser de sauce soja et d'huile de sésame.", "Parsemer de sésame et de nori, servir avec gingembre."],
    tags: ["hawaïen", "poisson", "santé"], allergens: ["Poissons", "Soja", "Sésame"]
  },
  {
    name: "Soupe de poissons à la rouille",
    ingredients: ["Poissons variés", "Fumet de poisson", "Tomates concassées", "Oignon jaune", "Ail", "Safran", "Huile d'olive", "Pain", "Aïoli", "Sel", "Poivre"],
    time: 45, estimatedCostPerPerson: 5.5,
    utensils: ["Cocotte", "Couteau", "Mixeur plongeant"],
    steps: ["Faire revenir l'oignon et l'ail dans l'huile d'olive.", "Ajouter les tomates et le safran, cuire 5 minutes.", "Verser le fumet, porter à ébullition.", "Ajouter les poissons en morceaux, mijoter 15 minutes.", "Mixer légèrement, rectifier l'assaisonnement.", "Servir avec du pain grillé et de l'aïoli."],
    tags: ["soupe", "poisson", "français", "méditerranéen"], allergens: ["Poissons", "Œufs", "Gluten"]
  },
  {
    name: "Tarte tatin",
    ingredients: ["Pomme", "Pâte feuilletée", "Beurre", "Sucre", "Cannelle"],
    time: 60, estimatedCostPerPerson: 2.5,
    utensils: ["Four", "Moule à tarte", "Couteau", "Casserole"],
    steps: ["Préchauffer le four à 180°C.", "Éplucher et couper les pommes en quartiers.", "Caraméliser le sucre avec le beurre dans un moule.", "Disposer les pommes serrées, saupoudrer de cannelle.", "Couvrir de pâte feuilletée en rentrant les bords.", "Cuire 35 minutes jusqu'à dorure.", "Démouler à chaud et laisser refroidir."],
    tags: ["dessert", "français", "classique"], allergens: ["Gluten", "Lait"]
  },
];

const RECIPE_DETAILS_DB = {
  "Pâtes carbonara": { prepTime: 10, cookTime: 10, amounts: ["180 g", "20 g", "100 ml", "100 g", "30 g", "2 g", "1 g", "2 pièces"] },
  "Salade de poulet": { prepTime: 8, cookTime: 7, amounts: ["250 g", "100 g", "2 pièces", "1/2 pièce", "15 ml", "10 ml", "2 g", "1 g"] },
  "Omelette aux légumes": { prepTime: 5, cookTime: 5, amounts: ["4 pièces", "30 ml", "1 pièce", "1/2 pièce", "1/2 pièce", "10 g", "2 g", "1 g"] },
  "Riz sauté aux légumes": { prepTime: 8, cookTime: 12, amounts: ["150 g", "1 pièce", "1/2 pièce", "1/2 pièce", "60 g", "15 ml", "15 ml", "2 g"] },
  "Saumon grillé au four": { prepTime: 8, cookTime: 17, amounts: ["300 g", "1/2 pièce", "15 ml", "2 g", "1 g", "2 g"] },
  "Soupe de lentilles": { prepTime: 10, cookTime: 30, amounts: ["160 g", "1 pièce", "1/2 pièce", "1 gousse", "1 cube", "200 g", "2 g", "1 g"] },
  "Tartines avocat œuf": { prepTime: 5, cookTime: 7, amounts: ["2 tranches", "1 pièce", "2 pièces", "2 g", "1 g", "1/2 pièce", "10 ml"] },
  "Poulet rôti aux herbes": { prepTime: 15, cookTime: 75, amounts: ["600 g", "20 ml", "2 g", "2 g", "3 g", "1 g", "2 gousses", "1 pièce"] },
  "Quinoa bowl légumes rôtis": { prepTime: 10, cookTime: 25, amounts: ["120 g", "1 pièce", "1/2 pièce", "1 pièce", "15 ml", "2 g", "1 g", "60 g"] },
  "Pancakes rapides": { prepTime: 8, cookTime: 7, amounts: ["125 g", "150 ml", "1 pièce", "20 g", "4 g", "10 g", "1 g"] },
  "Ratatouille provençale": { prepTime: 15, cookTime: 30, amounts: ["1 pièce", "1 pièce", "2 pièces", "1 pièce", "1 pièce", "2 gousses", "20 ml", "2 g", "3 g", "1 g"] },
  "Curry de pois chiches": { prepTime: 10, cookTime: 20, amounts: ["240 g", "200 ml", "200 g", "1 pièce", "2 gousses", "8 g", "15 ml", "120 g", "2 g"] },
  "Chili sin carne": { prepTime: 10, cookTime: 25, amounts: ["240 g", "100 g", "200 g", "1 pièce", "1 pièce", "2 gousses", "4 g", "120 g", "15 ml"] },
  "Salade de quinoa méditerranéenne": { prepTime: 15, cookTime: 10, amounts: ["120 g", "2 pièces", "1/2 pièce", "80 g", "1/2 pièce", "15 ml", "5 g", "2 g", "1 g"] },
  "Gratin dauphinois": { prepTime: 15, cookTime: 60, amounts: ["500 g", "200 ml", "100 ml", "1 gousse", "1 g", "3 g", "1 g"] },
  "Soupe de tomates et basilic": { prepTime: 8, cookTime: 22, amounts: ["400 g", "1 pièce", "1 gousse", "400 ml", "10 g", "15 ml", "2 g", "1 g"] },
  "Dahl de lentilles corail": { prepTime: 10, cookTime: 25, amounts: ["150 g", "200 ml", "200 g", "1 pièce", "2 gousses", "10 g", "8 g", "120 g"] },
  "Tacos aux haricots noirs": { prepTime: 12, cookTime: 13, amounts: ["240 g", "4 pièces", "1 pièce", "1 pièce", "80 g", "1/2 pièce", "4 g", "15 ml"] },
  "Shakshuka aux poivrons": { prepTime: 10, cookTime: 20, amounts: ["4 pièces", "400 g", "1 pièce", "1 pièce", "2 gousses", "4 g", "4 g", "15 ml"] },
  "Risotto aux champignons": { prepTime: 10, cookTime: 30, amounts: ["160 g", "200 g", "1 pièce", "600 ml", "40 g", "20 g", "15 ml"] },
  "Cabillaud citronné et légumes": { prepTime: 10, cookTime: 25, amounts: ["300 g", "1/2 pièce", "250 g", "300 g", "15 ml", "5 g", "2 g", "1 g"] },
  "Boulettes de bœuf sauce tomate": { prepTime: 15, cookTime: 30, amounts: ["250 g", "1 pièce", "30 g", "300 g", "1 pièce", "2 gousses", "2 g", "160 g"] },
  "Poulet coco au curry": { prepTime: 10, cookTime: 25, amounts: ["250 g", "200 ml", "8 g", "1 pièce", "2 gousses", "150 g", "15 ml", "2 g"] },
  "Salade de fruits frais": { prepTime: 15, cookTime: 0, amounts: ["1 pièce", "1 pièce", "1 pièce", "150 g", "1/2 pièce", "5 g"] },
  "Smoothie banane et fraise": { prepTime: 5, cookTime: 0, amounts: ["1 pièce", "150 g", "125 g", "100 ml", "10 g"] },
  "Yaourt nature aux fruits": { prepTime: 5, cookTime: 0, amounts: ["250 g", "1 pièce", "1 pièce", "10 g", "10 g"] },
  "Purée de pommes de terre": { prepTime: 10, cookTime: 25, amounts: ["500 g", "120 ml", "30 g", "1 g", "3 g", "1 g"] },
  "Pâtes au pesto et tomates": { prepTime: 10, cookTime: 10, amounts: ["160 g", "20 g", "30 g", "1 gousse", "30 ml", "2 pièces", "20 g"] },
  "Poêlée de légumes et tofu": { prepTime: 12, cookTime: 18, amounts: ["200 g", "150 g", "1 pièce", "1 pièce", "20 ml", "10 g", "10 ml", "150 g"] },
  "Compote pomme-cannelle": { prepTime: 8, cookTime: 17, amounts: ["4 pièces", "2 g", "1/2 pièce"] },
  "Quiche lorraine": { prepTime: 15, cookTime: 40, amounts: ["1 rouleau", "100 g", "2 pièces", "100 ml", "50 ml", "50 g", "1 g", "1 g"] },
  "Croque-monsieur gratiné": { prepTime: 8, cookTime: 12, amounts: ["4 tranches", "2 tranches", "50 g", "15 g", "150 ml", "15 g", "1 g"] },
  "Hachis parmentier": { prepTime: 20, cookTime: 35, amounts: ["250 g", "500 g", "100 ml", "30 g", "1 pièce", "100 ml", "50 g", "1 g"] },
  "Bœuf bourguignon facile": { prepTime: 25, cookTime: 125, amounts: ["300 g", "250 ml", "2 pièces", "1 pièce", "150 g", "2 gousses", "1 pièce", "15 g", "15 ml"] },
  "Soupe poireaux-pommes de terre": { prepTime: 10, cookTime: 30, amounts: ["2 pièces", "300 g", "1 pièce", "750 ml", "80 ml", "15 g", "2 g", "1 g"] },
  "Tarte tomate-moutarde": { prepTime: 10, cookTime: 30, amounts: ["1 rouleau", "3 pièces", "20 g", "60 g", "2 g", "10 ml"] },
  "Lasagnes à la bolognaise": { prepTime: 25, cookTime: 50, amounts: ["200 g", "250 g", "400 g", "1 pièce", "2 gousses", "400 ml", "30 g", "30 g", "80 g"] },
  "Spaghetti bolognaise": { prepTime: 15, cookTime: 25, amounts: ["180 g", "200 g", "300 g", "20 g", "1 pièce", "2 gousses", "2 g", "25 g"] },
  "Macaronis au fromage": { prepTime: 10, cookTime: 20, amounts: ["180 g", "250 ml", "20 g", "20 g", "100 g", "1 g"] },
  "Pâtes au thon et tomate": { prepTime: 10, cookTime: 15, amounts: ["180 g", "120 g", "300 g", "1 pièce", "1 gousse", "15 ml", "5 g"] },
  "Paella familiale": { prepTime: 20, cookTime: 35, amounts: ["180 g", "200 g", "120 g", "200 g", "80 g", "1 pièce", "200 g", "600 ml", "4 g"] },
  "Couscous aux légumes": { prepTime: 15, cookTime: 30, amounts: ["160 g", "200 g", "2 pièces", "1 pièce", "1 pièce", "200 g", "1 pièce", "4 g", "700 ml"] },
  "Fajitas de poulet": { prepTime: 12, cookTime: 13, amounts: ["250 g", "4 pièces", "1 pièce", "1 pièce", "1 pièce", "1/2 pièce", "4 g", "3 g"] },
  "Curry thaï de légumes": { prepTime: 15, cookTime: 20, amounts: ["250 ml", "20 g", "150 g", "1 pièce", "1 pièce", "150 g", "150 g", "10 ml"] },
  "Moussaka grecque": { prepTime: 25, cookTime: 55, amounts: ["2 pièces", "250 g", "300 g", "1 pièce", "2 gousses", "300 ml", "25 g", "25 g", "2 pièces", "60 g"] },
  "Falafels au four et sauce yaourt": { prepTime: 20, cookTime: 20, amounts: ["240 g", "1/2 pièce", "1 gousse", "10 g", "10 g", "4 g", "20 g", "125 g", "1/2 pièce"] },
  "Aubergines à la parmigiana": { prepTime: 20, cookTime: 45, amounts: ["2 pièces", "400 g", "40 g", "125 g", "2 gousses", "10 g", "20 ml", "2 g"] },
  "Courgettes farcies au riz": { prepTime: 15, cookTime: 35, amounts: ["2 pièces", "120 g", "1 pièce", "1 pièce", "1 gousse", "5 g", "50 g", "15 ml"] },
  "Blanquette de veau": { prepTime: 20, cookTime: 80, amounts: ["300 g", "2 pièces", "150 g", "1 pièce", "700 ml", "100 ml", "20 g", "20 g", "1/2 pièce"] },
  "Poulet citron-thym au four": { prepTime: 15, cookTime: 50, amounts: ["300 g", "400 g", "1 pièce", "3 g", "2 gousses", "20 ml", "1 g"] },
  "Fish and chips au four": { prepTime: 15, cookTime: 30, amounts: ["250 g", "400 g", "30 g", "1 pièce", "40 g", "20 ml", "1/2 pièce"] },
  "Cabillaud en papillote": { prepTime: 10, cookTime: 20, amounts: ["250 g", "1 pièce", "1/2 pièce", "1/2 pièce", "5 g", "15 ml", "1 g"] },
  "Crevettes à l'ail et au citron": { prepTime: 10, cookTime: 15, amounts: ["200 g", "2 gousses", "1/2 pièce", "5 g", "15 ml", "2 g", "150 g"] },
  "Salade niçoise": { prepTime: 15, cookTime: 10, amounts: ["120 g", "2 pièces", "2 pièces", "1/2 pièce", "80 g", "100 g", "30 g", "15 ml", "10 ml"] },
  "Omelette au fromage": { prepTime: 5, cookTime: 7, amounts: ["3 pièces", "20 ml", "40 g", "10 g", "5 g"] },
  "Crêpes classiques": { prepTime: 15, cookTime: 15, amounts: ["125 g", "250 ml", "2 pièces", "20 g", "20 g", "1 g"] },
  "Pain perdu à la cannelle": { prepTime: 5, cookTime: 10, amounts: ["4 tranches", "2 pièces", "100 ml", "15 g", "2 g", "15 g"] },
  "Porridge pomme-cannelle": { prepTime: 3, cookTime: 7, amounts: ["50 g", "200 ml", "1 pièce", "2 g", "10 g"] },
  "Gaufres maison": { prepTime: 10, cookTime: 15, amounts: ["150 g", "150 ml", "2 pièces", "40 g", "30 g", "5 g", "2 ml"] },
  "Mousse au chocolat": { prepTime: 20, cookTime: 5, amounts: ["150 g", "3 pièces", "20 g", "20 g"] },
  "Riz au lait vanillé": { prepTime: 5, cookTime: 40, amounts: ["100 g", "750 ml", "50 g", "2 ml", "1 g"] },
  "Crumble aux pommes": { prepTime: 15, cookTime: 30, amounts: ["4 pièces", "80 g", "60 g", "40 g", "30 g", "2 g", "30 g"] },
  "Gâteau au yaourt": { prepTime: 15, cookTime: 30, amounts: ["1 pot", "3 pots", "2 pots", "3 pièces", "1 pot", "1 sachet", "1/2 pièce"] },
  "Brownies au chocolat": { prepTime: 15, cookTime: 20, amounts: ["150 g", "100 g", "120 g", "2 pièces", "60 g", "50 g", "15 g"] },
  "Cookies aux pépites de chocolat": { prepTime: 15, cookTime: 10, amounts: ["180 g", "100 g", "80 g", "40 g", "1 pièce", "100 g", "4 g"] },
  "Flan pâtissier": { prepTime: 20, cookTime: 50, amounts: ["1 rouleau", "700 ml", "3 pièces", "120 g", "60 g", "2 ml", "100 ml"] },
  "Tarte fine aux pommes": { prepTime: 10, cookTime: 30, amounts: ["1 rouleau", "3 pièces", "20 g", "20 g", "2 g", "20 g"] },
  "Banana bread": { prepTime: 15, cookTime: 45, amounts: ["3 pièces", "200 g", "2 pièces", "80 g", "80 g", "5 g", "2 g", "50 g"] },
  "Muffins aux myrtilles": { prepTime: 15, cookTime: 20, amounts: ["150 g", "180 g", "120 ml", "1 pièce", "60 g", "80 g", "5 g", "1/2 pièce"] },
  "Salade grecque": { prepTime: 15, cookTime: 0, amounts: ["2 pièces", "1/2 pièce", "1/2 pièce", "1/2 pièce", "100 g", "40 g", "20 ml", "2 g"] },
  "Quiche épinards et chèvre": { prepTime: 15, cookTime: 35, amounts: ["1 rouleau", "150 g", "100 g", "3 pièces", "150 ml", "50 ml", "1 g"] },
  "Croque-madame": { prepTime: 10, cookTime: 15, amounts: ["4 tranches", "2 tranches", "50 g", "2 pièces", "20 g", "200 ml", "20 g"] },
  "Gratin de chou-fleur": { prepTime: 15, cookTime: 30, amounts: ["1 pièce", "300 ml", "25 g", "25 g", "70 g", "1 g", "1 g"] },
  "Endives au jambon": { prepTime: 15, cookTime: 40, amounts: ["4 pièces", "4 tranches", "300 ml", "25 g", "25 g", "60 g", "1 g"] },
  "Velouté de potimarron": { prepTime: 10, cookTime: 30, amounts: ["500 g", "200 g", "1 pièce", "700 ml", "100 ml", "15 ml", "1 g"] },
  "Salade de lentilles et feta": { prepTime: 15, cookTime: 15, amounts: ["160 g", "80 g", "1 pièce", "1/2 pièce", "5 g", "1/2 pièce", "15 ml", "1 g"] },
  "Galettes de pommes de terre": { prepTime: 15, cookTime: 15, amounts: ["500 g", "1 pièce", "30 g", "1/2 pièce", "30 ml", "2 g", "1 g"] },
  "Pommes de terre sautées à l'ail": { prepTime: 10, cookTime: 25, amounts: ["500 g", "2 gousses", "5 g", "15 ml", "15 g", "2 g", "1 g"] },
  "Tomates mozzarella au basilic": { prepTime: 10, cookTime: 0, amounts: ["2 pièces", "125 g", "8 feuilles", "15 ml", "5 ml", "1 g"] },
  "Poulet basquaise": { prepTime: 15, cookTime: 40, amounts: ["250 g", "1 pièce", "1 pièce", "300 g", "1 pièce", "2 gousses", "15 ml", "150 g"] },
  "Porc à la moutarde": { prepTime: 10, cookTime: 25, amounts: ["250 g", "20 g", "100 ml", "1/2 pièce", "100 ml", "15 ml", "1 g", "150 g"] },
  "Steak frites maison": { prepTime: 10, cookTime: 30, amounts: ["2 pièces", "500 g", "20 ml", "20 g", "1 gousse", "2 g", "1 g"] },
  "Agneau rôti au romarin": { prepTime: 15, cookTime: 65, amounts: ["300 g", "400 g", "2 pièces", "2 gousses", "2 g", "20 ml", "2 g", "1 g"] },
  "Saumon teriyaki maison": { prepTime: 10, cookTime: 20, amounts: ["250 g", "30 ml", "15 g", "5 g", "150 g", "5 g", "10 ml"] },
  "Tomates farcies au thon": { prepTime: 15, cookTime: 30, amounts: ["4 pièces", "120 g", "100 g", "1 pièce", "5 g", "1/2 pièce", "15 ml", "1 g"] },
  "Crevettes curry-coco": { prepTime: 10, cookTime: 20, amounts: ["200 g", "200 ml", "8 g", "1 pièce", "1 gousse", "150 g", "15 ml", "1/2 pièce"] },
  "Quiche saumon-poireau": { prepTime: 15, cookTime: 40, amounts: ["1 rouleau", "150 g", "1 pièce", "3 pièces", "150 ml", "50 ml", "1 g"] },
  "Gratin de pâtes au jambon": { prepTime: 10, cookTime: 25, amounts: ["180 g", "100 g", "250 ml", "20 g", "20 g", "60 g", "1 g"] },
  "Soupe minestrone": { prepTime: 15, cookTime: 30, amounts: ["100 g", "150 g", "1 pièce", "1 pièce", "1 pièce", "300 g", "1 pièce", "700 ml", "2 g"] },
  "Taboulé frais": { prepTime: 20, cookTime: 5, amounts: ["150 g", "2 pièces", "1/2 pièce", "1 pièce", "15 g", "10 g", "20 ml", "1/2 pièce"] },
  "Salade de chèvre chaud": { prepTime: 10, cookTime: 5, amounts: ["100 g", "100 g", "4 tranches", "15 g", "30 g", "15 ml", "10 ml"] },
  "Curry de patate douce et pois chiches": { prepTime: 15, cookTime: 25, amounts: ["300 g", "240 g", "200 ml", "300 g", "1 pièce", "2 gousses", "8 g", "150 g"] },
  "Riz cantonais maison": { prepTime: 10, cookTime: 15, amounts: ["200 g", "2 pièces", "100 g", "80 g", "1 pièce", "20 ml", "10 ml"] },
  "Nouilles sautées aux légumes": { prepTime: 10, cookTime: 15, amounts: ["150 g", "150 g", "1 pièce", "100 g", "20 ml", "5 g", "10 ml", "5 g"] },
  "Soupe miso au tofu": { prepTime: 10, cookTime: 10, amounts: ["120 g", "20 g", "1 feuille", "100 g", "1/2 pièce", "10 ml", "600 ml"] },
  "Bowl de saumon et avocat": { prepTime: 15, cookTime: 15, amounts: ["200 g", "150 g", "1 pièce", "1/2 pièce", "15 ml", "1/2 pièce", "5 g"] },
  "Bœuf sauté au brocoli": { prepTime: 15, cookTime: 15, amounts: ["200 g", "200 g", "1 pièce", "20 ml", "5 g", "1 gousse", "10 ml", "150 g"] },
  "Aubergines farcies au quinoa": { prepTime: 20, cookTime: 35, amounts: ["2 pièces", "120 g", "1 pièce", "1 pièce", "60 g", "5 g", "15 ml"] },
  "Poivrons farcis au bœuf et riz": { prepTime: 15, cookTime: 40, amounts: ["2 pièces", "200 g", "120 g", "200 g", "1 pièce", "1 gousse", "50 g"] },
  "Patate douce rôtie aux pois chiches": { prepTime: 10, cookTime: 30, amounts: ["300 g", "240 g", "4 g", "4 g", "15 ml", "100 g", "1/2 pièce"] },
  "Purée de pois cassés": { prepTime: 10, cookTime: 55, amounts: ["180 g", "1 pièce", "1 pièce", "700 ml", "80 ml", "1 g"] },
  "Haricots blancs à la tomate": { prepTime: 10, cookTime: 20, amounts: ["240 g", "300 g", "1 pièce", "2 gousses", "2 g", "15 ml", "1 g"] },
  "Cake salé courgette-fromage": { prepTime: 15, cookTime: 40, amounts: ["1 pièce", "180 g", "2 pièces", "100 ml", "80 g", "50 ml", "5 g"] },
  "Tarte au thon et à la tomate": { prepTime: 15, cookTime: 30, amounts: ["1 rouleau", "140 g", "2 pièces", "15 g", "2 pièces", "100 ml", "1 g"] },
  "Pizza margherita maison": { prepTime: 60, cookTime: 15, amounts: ["250 g", "5 g", "200 g", "125 g", "8 feuilles", "15 ml", "3 g"] },
  "Bolognaise de lentilles": { prepTime: 15, cookTime: 30, amounts: ["150 g", "180 g", "300 g", "1 pièce", "1 pièce", "2 gousses", "2 g", "15 ml"] },
  "Tortilla espagnole": { prepTime: 15, cookTime: 25, amounts: ["500 g", "5 pièces", "1 pièce", "40 ml", "2 g", "1 g"] },
  "Gaspacho andalou": { prepTime: 15, cookTime: 0, amounts: ["500 g", "1/2 pièce", "1/2 pièce", "1 gousse", "1 tranche", "10 ml", "20 ml", "2 g"] },
  "Risotto aux asperges": { prepTime: 10, cookTime: 30, amounts: ["160 g", "200 g", "1 pièce", "650 ml", "40 g", "20 g", "15 ml"] },
  "Clafoutis aux cerises": { prepTime: 15, cookTime: 35, amounts: ["300 g", "3 pièces", "250 ml", "80 g", "80 g", "20 g", "2 ml"] },
  "Gâteau moelleux au citron": { prepTime: 15, cookTime: 30, amounts: ["1 pièce", "180 g", "2 pièces", "140 g", "80 g", "5 g", "125 g"] },
  "Tarte poire-amande": { prepTime: 20, cookTime: 35, amounts: ["1 rouleau", "2 pièces", "80 g", "2 pièces", "60 g", "70 g", "20 g"] },
  "Pancakes banane-avoine": { prepTime: 10, cookTime: 10, amounts: ["1 pièce", "80 g", "2 pièces", "100 ml", "4 g", "2 g", "10 ml"] },
  "Fondant au chocolat": { prepTime: 10, cookTime: 15, amounts: ["150 g", "100 g", "2 pièces", "80 g", "40 g"] },
  "Sorbet mangue-citron vert": { prepTime: 15, cookTime: 0, amounts: ["300 g", "1 pièce", "80 g", "100 ml"] },
  "Panna cotta vanille-framboise": { prepTime: 15, cookTime: 5, amounts: ["400 ml", "50 g", "2 ml", "3 feuilles", "100 g"] },
  "Granola maison aux fruits secs": { prepTime: 10, cookTime: 20, amounts: ["150 g", "30 g", "30 g", "30 g", "20 ml", "30 g", "20 g"] },
  "Overnight oats aux fruits rouges": { prepTime: 10, cookTime: 0, amounts: ["50 g", "100 ml", "100 g", "50 g", "50 g", "10 g", "10 g"] },
  "Pudding de chia à la mangue": { prepTime: 10, cookTime: 0, amounts: ["25 g", "200 ml", "1 pièce", "10 g", "1/2 pièce"] },
  "Smoothie mangue-coco": { prepTime: 5, cookTime: 0, amounts: ["1 pièce", "150 ml", "1 pièce", "1/2 pièce", "5 g"] },
  "Œufs brouillés aux champignons": { prepTime: 5, cookTime: 10, amounts: ["3 pièces", "100 g", "10 g", "20 ml", "5 g", "1 g"] },
  "Soupe de carottes au cumin": { prepTime: 10, cookTime: 25, amounts: ["500 g", "1 pièce", "4 g", "750 ml", "15 ml", "2 g", "1 g"] },
  "Gratin de brocoli et pommes de terre": { prepTime: 15, cookTime: 35, amounts: ["250 g", "400 g", "150 ml", "70 g", "1 gousse", "1 g"] },
  "Salade de riz au thon et maïs": { prepTime: 15, cookTime: 10, amounts: ["160 g", "120 g", "100 g", "1 pièce", "1/2 pièce", "1/2 pièce", "15 ml", "5 g"] },
  "Omelette aux épinards et feta": { prepTime: 8, cookTime: 10, amounts: ["3 pièces", "100 g", "60 g", "1/2 pièce", "10 ml", "1 g"] },
  "Tofu sauté au gingembre": { prepTime: 12, cookTime: 18, amounts: ["200 g", "20 ml", "8 g", "1 gousse", "1 pièce", "150 g", "10 ml"] },
  "Sardines grillées au citron": { prepTime: 10, cookTime: 20, amounts: ["300 g", "1 pièce", "1 gousse", "5 g", "15 ml", "400 g", "1 g"] },
  "Poires pochées au chocolat": { prepTime: 10, cookTime: 25, amounts: ["2 pièces", "100 g", "50 g", "1 g", "500 ml"] },
  "Milkshake banane-vanille": { prepTime: 5, cookTime: 0, amounts: ["1 pièce", "200 ml", "2 ml", "10 g", "100 g"] },
  "Pâtes au poulet et crème": { prepTime: 10, cookTime: 15, amounts: ["180 g", "200 g", "100 ml", "1 pièce", "1 gousse", "15 ml", "30 g", "2 g", "1 g"] },
  "Soupe de poisson bretonne": { prepTime: 12, cookTime: 28, amounts: ["300 g", "120 g", "1 pièce", "300 g", "200 g", "2 gousses", "500 ml", "15 ml", "5 g"] },
  "Curry de crevettes au lait de coco": { prepTime: 8, cookTime: 17, amounts: ["200 g", "200 ml", "8 g", "1 pièce", "2 gousses", "10 g", "150 g", "15 ml", "1/2 pièce"] },
  "Salade de pâtes au thon": { prepTime: 12, cookTime: 8, amounts: ["160 g", "120 g", "2 pièces", "1/2 pièce", "80 g", "15 ml", "1/2 pièce", "5 g"] },
  "Gratin de courgettes": { prepTime: 12, cookTime: 28, amounts: ["4 pièces", "3 pièces", "100 ml", "80 g", "1 pièce", "1 gousse", "15 ml", "1 g"] },
  "Biryani de poulet": { prepTime: 20, cookTime: 40, amounts: ["300 g", "180 g", "1 pièce", "100 g", "8 g", "10 g", "2 gousses", "15 ml", "1 pincée"] },
  "Riz au poulet et légumes": { prepTime: 10, cookTime: 20, amounts: ["150 g", "200 g", "1 pièce", "80 g", "1 pièce", "15 ml", "15 ml", "2 g"] },
  "Tajine de poulet aux citrons confits": { prepTime: 15, cookTime: 55, amounts: ["600 g", "1 pièce", "80 g", "1 pièce", "2 gousses", "10 g", "4 g", "15 ml", "400 ml"] },
  "Poulet au curry et riz": { prepTime: 10, cookTime: 25, amounts: ["250 g", "8 g", "200 ml", "1 pièce", "2 gousses", "150 g", "15 ml", "2 g"] },
  "Soupe de courge butternut": { prepTime: 12, cookTime: 28, amounts: ["500 g", "200 g", "1 pièce", "600 ml", "80 ml", "15 ml", "1 g"] },
  "Crème brûlée à la vanille": { prepTime: 15, cookTime: 45, amounts: ["400 ml", "4 pièces", "60 g", "2 ml"] },
  "Tarte au citron meringuée": { prepTime: 20, cookTime: 40, amounts: ["1 rouleau", "3 pièces", "150 g", "3 pièces", "80 g", "20 g"] },
  "Gratin de pâtes aux légumes": { prepTime: 12, cookTime: 28, amounts: ["180 g", "1 pièce", "1 pièce", "150 g", "250 ml", "20 g", "20 g", "80 g"] },
  "Poulet tandoori au four": { prepTime: 25, cookTime: 25, amounts: ["600 g", "150 g", "8 g", "10 g", "2 gousses", "1 pièce", "15 ml", "150 g"] },
  "Poulet tikka masala": { prepTime: 20, cookTime: 25, amounts: ["400 g", "150 g", "8 g", "10 g", "3 gousses", "400 g", "200 ml", "1 pièce", "15 ml", "180 g", "10 g", "2 g", "1 g"] },
  "Carbonade flamande": { prepTime: 50, cookTime: 100, amounts: ["700 g", "4 pièces", "500 ml", "4 tranches", "30 g", "20 g", "15 ml", "300 ml", "2 g", "1 pièce", "30 g", "2 g", "1 g"] },
  "Moussaka": { prepTime: 26, cookTime: 54, amounts: ["3 pièces", "400 g", "300 g", "2 pièces", "3 gousses", "400 ml", "40 g", "30 g", "2 pièces", "80 g", "2 g", "30 ml", "2 g", "1 g"] },
  "Poke bowl au saumon": { prepTime: 10, cookTime: 15, amounts: ["200 g", "250 g", "1 pièce", "1 pièce", "1 pièce", "80 g", "20 ml", "30 ml", "10 ml", "5 g", "20 g", "5 g"] },
  "Soupe de poissons à la rouille": { prepTime: 15, cookTime: 30, amounts: ["500 g", "750 ml", "200 g", "2 pièces", "4 gousses", "1 pincée", "20 ml", "4 tranches", "60 g", "2 g", "1 g"] },
  "Tarte tatin": { prepTime: 20, cookTime: 40, amounts: ["6 pièces", "1 rouleau", "80 g", "120 g", "2 g"] },
  "Boeuf bourguignon": { prepTime: 50, cookTime: 100, amounts: ["600 g", "500 ml", "3 pièces", "2 pièces", "200 g", "3 gousses", "1 cube", "20 g", "30 ml", "100 g", "2 g", "1 g", "2 g", "1 pièce"] },
  "Tiramisu": { prepTime: 10, cookTime: 20, amounts: ["500 g", "4 pièces", "80 g", "200 ml", "24 pièces", "20 g", "30 ml"] },
  "Cassoulet": { prepTime: 60, cookTime: 120, amounts: ["400 g", "4 cuisses", "300 g", "200 g", "200 g", "2 pièces", "4 gousses", "500 ml", "2 g", "1 pièce", "60 g", "2 g", "1 g"] },
  "Quiche lorraine": { prepTime: 18, cookTime: 37, amounts: ["1 rouleau", "100 g", "3 pièces", "150 ml", "100 ml", "80 g", "1 g", "1 g", "2 g"] },
  "Gratin dauphinois": { prepTime: 25, cookTime: 50, amounts: ["800 g", "250 ml", "150 ml", "2 gousses", "1 g", "2 g", "1 g", "20 g"] },
  "Poulet basquaise": { prepTime: 18, cookTime: 37, amounts: ["800 g", "2 pièces", "1 pièce", "300 g", "2 pièces", "3 gousses", "30 ml", "200 g", "2 g", "2 g", "1 g"] },
  "Salade niçoise": { prepTime: 10, cookTime: 15, amounts: ["160 g", "3 pièces", "3 pièces", "1 pièce", "100 g", "150 g", "60 g", "30 ml", "15 ml", "4 filets", "2 g", "1 g"] },
  "Crêpes sucrées": { prepTime: 10, cookTime: 20, amounts: ["125 g", "250 ml", "2 pièces", "30 g", "20 g", "1 pincée", "2 ml"] },
  "Goulash hongrois": { prepTime: 40, cookTime: 80, amounts: ["600 g", "3 pièces", "15 g", "200 g", "2 pièces", "3 gousses", "500 ml", "20 ml", "400 g", "2 pièces", "80 ml", "2 g", "1 g"] },
  "Choucroute garnie": { prepTime: 30, cookTime: 60, amounts: ["800 g", "300 g", "200 g", "600 g", "2 pièces", "200 ml", "5 baies", "2 pièces", "30 g", "2 g", "1 g"] },
  "Risotto aux fruits de mer": { prepTime: 13, cookTime: 27, amounts: ["180 g", "150 g", "200 g", "150 g", "700 ml", "100 ml", "1 pièce", "2 gousses", "40 g", "20 g", "15 ml", "5 g", "2 g", "1 g"] },
  "Pad thaï au poulet": { prepTime: 10, cookTime: 20, amounts: ["200 g", "300 g", "2 pièces", "100 g", "3 tiges", "40 g", "20 ml", "15 ml", "15 g", "10 g", "1 pièce", "15 ml", "2 gousses"] },
  "Sushi bowl": { prepTime: 10, cookTime: 20, amounts: ["200 g", "200 g", "1 pièce", "1 pièce", "1 pièce", "20 ml", "30 ml", "10 g", "5 g", "5 g", "20 g"] },
  "Tajine d'agneau aux pruneaux": { prepTime: 30, cookTime: 60, amounts: ["700 g", "150 g", "2 pièces", "3 gousses", "15 g", "3 g", "20 g", "60 g", "20 ml", "400 ml", "10 g", "2 g", "1 g"] },
  "Poulet au citron et olives": { prepTime: 20, cookTime: 40, amounts: ["800 g", "2 pièces", "100 g", "2 pièces", "3 gousses", "10 g", "1 pincée", "400 ml", "20 ml", "10 g", "2 g", "1 g"] },
  "Gâteau au chocolat": { prepTime: 15, cookTime: 30, amounts: ["200 g", "120 g", "150 g", "4 pièces", "100 g", "30 g", "6 g", "1 pincée"] },
  "Soupe à l'oignon": { prepTime: 16, cookTime: 34, amounts: ["6 pièces", "40 g", "15 g", "1 L", "100 ml", "4 tranches", "80 g", "2 g", "2 g", "1 g"] },
  "Couscous royal": { prepTime: 30, cookTime: 60, amounts: ["300 g", "300 g", "300 g", "200 g", "240 g", "3 pièces", "2 pièces", "2 pièces", "200 g", "2 pièces", "3 gousses", "4 g", "6 g", "1 L", "20 ml"] },
  "Crème brûlée": { prepTime: 20, cookTime: 40, amounts: ["400 ml", "5 pièces", "60 g", "2 gousses", "40 g"] },
  "Pad thaï aux crevettes": { prepTime: 10, cookTime: 20, amounts: ["200 g", "250 g", "2 pièces", "100 g", "3 tiges", "40 g", "20 ml", "15 ml", "15 g", "10 g", "1 pièce", "15 ml"] },
  "Paella valencienne": { prepTime: 18, cookTime: 37, amounts: ["300 g", "400 g", "200 g", "300 g", "100 g", "2 pièces", "200 g", "800 ml", "5 g", "1 pincée", "3 gousses", "30 ml", "1 pièce"] },
  "Mousse au chocolat": { prepTime: 10, cookTime: 15, amounts: ["200 g", "4 pièces", "60 g", "30 g", "1 pincée"] },
  "Bœuf bourguignon": { prepTime: 50, cookTime: 100, amounts: ["600 g", "500 ml", "3 pièces", "2 pièces", "200 g", "3 gousses", "1 pièce", "20 g", "30 ml", "100 g", "2 g", "1 g", "2 g", "1 pièce"] },
  "Ratatouille niçoise": { prepTime: 16, cookTime: 34, amounts: ["2 pièces", "1 pièce", "4 pièces", "1 pièce", "1 pièce", "2 pièces", "3 gousses", "40 ml", "2 g", "1 pièce", "2 g", "1 g", "10 g"] },
  "Poulet au paprika et riz": { prepTime: 10, cookTime: 20, amounts: ["400 g", "8 g", "1 pièce", "2 gousses", "200 g", "15 ml", "2 g", "1 g"] },
  "Salade de concombre et yaourt": { prepTime: 5, cookTime: 5, amounts: ["1 pièce", "200 g", "2 gousses", "5 g", "15 ml", "1/2 pièce", "2 g", "1 g"] },
  "Omelette au fromage et herbes": { prepTime: 5, cookTime: 5, amounts: ["4 pièces", "50 ml", "80 g", "5 g", "5 g", "15 g", "2 g", "1 g"] },
  "Pâtes à l'ail et huile d'olive": { prepTime: 5, cookTime: 10, amounts: ["180 g", "4 gousses", "30 ml", "5 g", "1 g", "2 g", "1 g"] },
  "Soupe miso aux légumes": { prepTime: 6, cookTime: 14, amounts: ["30 g", "200 g", "5 g", "1 pièce", "1 pièce", "750 ml", "15 ml"] },
  "Curry de légumes au lait de coco": { prepTime: 10, cookTime: 20, amounts: ["250 ml", "8 g", "1 pièce", "1 pièce", "1 pièce", "1 pièce", "2 gousses", "180 g"] },
  "Salade de pommes de terre": { prepTime: 8, cookTime: 17, amounts: ["500 g", "1 pièce", "40 g", "15 g", "15 ml", "15 ml", "5 g"] },
  "Tarte aux légumes rôtis": { prepTime: 15, cookTime: 30, amounts: ["1 rouleau", "1 pièce", "1 pièce", "1 pièce", "2 pièces", "20 ml", "2 g"] },
  "Bouillon de légumes maison": { prepTime: 20, cookTime: 40, amounts: ["1 pièce", "1 pièce", "2 branches", "1 pièce", "2 gousses", "1 pièce", "2 g", "2 g", "1 g"] },
  "Poulet au miel et moutarde": { prepTime: 11, cookTime: 24, amounts: ["400 g", "20 g", "20 g", "15 ml", "2 gousses", "2 g", "1 g", "180 g"] },
  "Salade de lentilles et légumes": { prepTime: 10, cookTime: 20, amounts: ["160 g", "1 pièce", "1 pièce", "2 pièces", "5 g", "1/2 pièce", "15 ml", "2 g", "1 g"] },
  "Crêpes salées au fromage": { prepTime: 8, cookTime: 17, amounts: ["125 g", "250 ml", "2 pièces", "80 g", "20 g", "2 g"] },
  "Soupe de brocoli et cheddar": { prepTime: 10, cookTime: 20, amounts: ["400 g", "1 pièce", "2 gousses", "500 ml", "80 g", "120 ml", "15 g", "1 g"] },
  "Poulet au citron et ail": { prepTime: 18, cookTime: 37, amounts: ["600 g", "1 pièce", "4 gousses", "20 ml", "2 g", "500 g", "2 g", "1 g"] },
  "Salade de riz au thon": { prepTime: 8, cookTime: 17, amounts: ["180 g", "120 g", "2 pièces", "80 g", "2 pièces", "15 ml", "1/2 pièce", "5 g"] },
  "Curry de pois chiches et épinards": { prepTime: 10, cookTime: 20, amounts: ["240 g", "150 g", "200 ml", "200 g", "1 pièce", "2 gousses", "8 g", "150 g"] },
  "Gratin de brocoli": { prepTime: 13, cookTime: 27, amounts: ["500 g", "200 ml", "20 g", "20 g", "80 g", "1 g", "1 g"] },
  "Poulet au gingembre et soja": { prepTime: 10, cookTime: 20, amounts: ["400 g", "15 g", "20 ml", "2 gousses", "15 g", "10 ml", "180 g", "1 pièce"] },
  "Soupe de pois cassés": { prepTime: 15, cookTime: 30, amounts: ["200 g", "1 pièce", "1 pièce", "2 gousses", "750 ml", "1 pièce", "2 g", "1 g"] },
  "Salade de quinoa aux légumes": { prepTime: 8, cookTime: 17, amounts: ["150 g", "1 pièce", "1 pièce", "2 pièces", "1/2 pièce", "1/2 pièce", "15 ml", "5 g"] },
  "Pâtes au saumon et crème": { prepTime: 8, cookTime: 17, amounts: ["180 g", "250 g", "100 ml", "1 pièce", "2 gousses", "5 g", "2 g", "1 g"] },
  "Gratin de pommes de terre au fromage": { prepTime: 16, cookTime: 34, amounts: ["600 g", "150 ml", "30 g", "100 g", "2 gousses", "1 g", "1 g"] },
  "Soupe de tomates rôtis": { prepTime: 13, cookTime: 27, amounts: ["600 g", "1 pièce", "3 gousses", "500 ml", "15 ml", "10 g", "2 g", "1 g"] },
  "Poulet au curry rouge": { prepTime: 11, cookTime: 24, amounts: ["400 g", "20 g", "200 ml", "1 pièce", "10 g", "150 g", "10 ml"] },
  "Salade de chou et carottes": { prepTime: 5, cookTime: 10, amounts: ["200 g", "2 pièces", "15 ml", "15 ml", "15 g", "10 g", "2 g", "1 g"] },
  "Riz au lait à la cannelle": { prepTime: 13, cookTime: 27, amounts: ["150 g", "500 ml", "40 g", "2 g", "2 ml"] },
  "Muffins au chocolat": { prepTime: 10, cookTime: 20, amounts: ["180 g", "40 g", "120 g", "2 pièces", "120 ml", "60 g", "6 g", "100 g"] },
};

RECIPES_DB.forEach(recipe => {
  const details = RECIPE_DETAILS_DB[recipe.name];
  recipe.prepTime = details.prepTime;
  recipe.cookTime = details.cookTime;
  recipe.ingredientAmounts = details.amounts;
});

// =======================
//  MENUS (partie 3/5)
// =======================
const MENUS_DB = [
  {
    id: "menu-01",
    name: "Menu léger - Express",
    type: "Déjeuner",
    meals: [
      { role: "entrée", recipe: "Salade de poulet" },
      { role: "plat", recipe: "Riz sauté aux légumes" },
      { role: "dessert", recipe: "Yaourt nature aux fruits" }
    ],
    tags: ["léger","rapide"]
  },
  {
    id: "menu-02",
    name: "Menu réconfort",
    type: "Dîner",
    meals: [
      { role: "plat", recipe: "Poulet rôti aux herbes" },
      { role: "accompagnement", recipe: "Purée de pommes de terre" },
      { role: "dessert", recipe: "Pancakes rapides" }
    ],
    tags: ["confort","famille"]
  },
  {
    id: "menu-03",
    name: "Menu végétarien",
    type: "Déjeuner",
    meals: [
      { role: "entrée", recipe: "Soupe de lentilles" },
      { role: "plat", recipe: "Quinoa bowl légumes rôtis" },
      { role: "dessert", recipe: "Salade de fruits frais" }
    ],
    tags: ["végétarien","santé"]
  },
  {
    id: "menu-04",
    name: "Petit déjeuner énergétique",
    type: "Petit déjeuner",
    meals: [
      { role: "plat", recipe: "Tartines avocat œuf" },
      { role: "boisson", recipe: "Smoothie banane et fraise" }
    ],
    tags: ["énergie","petit déjeuner"]
  },
  // Modèle générique : utile pour génération automatique par l'app
  {
    id: "template-standard",
    name: "Template quotidien",
    type: "Template",
    meals: [
      { role: "petit_dej", recipe: null },
      { role: "dejeuner", recipe: null },
      { role: "diner", recipe: null },
      { role: "snack", recipe: null }
    ],
    tags: ["template"]
  }
];
// ================================
//  FILTRES / MÉTADONNÉES (partie 4/5)
// ================================
const META = {
  types: ["Entrée","Plat","Dessert","Boisson","Snack","Accompagnement","Soupe","Salade","Petit déjeuner"],
  cuisines: ["Française","Italienne","Asiatique","Indienne","Mexicaine","Méditerranéenne","Américaine","Végétarienne","Vegan"],
  tagsCommon: ["rapide","économique","festif","santé","confort","famille","épicé","sucré","salé"],
  diets: ["végétarien","vegan","sans-gluten","sans-lactose","keto","paléo","halal"],
  allergens: [
    "Arachides","Fruits à coque","Œufs","Lait","Poissons","Crustacés","Mollusques","Blé","Gluten","Soja","Sésame","Moutarde","Sulfites"
  ],
  utensils: [
    "Casserole","Poêle","Four","Mixeur","Robot","Saladier","Spatule","Cuillère en bois","Fouet","Planche à découper",
    "Couteau","Presse-agrume","Mandoline","Mixeur plongeant","Râpe","Passoire","Cuit-vapeur"
  ]
};
// ================================
//  EXPORT GLOBAL (partie 5/5)
// ================================
window.DB = {
  ingredients: INGREDIENTS_DB,
  recipes: RECIPES_DB,
  menus: MENUS_DB,
  meta: META
};
