// ==========================
//  INGREDIENTS (partie 1/5)
// ==========================
const INGREDIENTS_DB = [
  // Légumes (exemples courants + variétés)
  "Carotte","Pomme de terre","Courgette","Poivron rouge","Poivron vert","Tomate","Tomate cerise",
  "Oignon jaune","Oignon rouge","Échalote","Ail","Brocoli","Chou-fleur","Épinards","Roquette",
  "Laitue","Concombre","Batavia","Frisée","Endive","Fenouil","Céleri","Céleri-rave","Navet","Betterave",
  "Patate douce","Aubergine","Champignon de Paris","Champignons shiitake","Asperge","Maïs",
  "Haricots verts","Petits pois","Pois mange-tout","Courge","Potimarron","Kale","Chou frisé",

  // Fruits
  "Pomme","Poire","Banane","Orange","Mandarine","Clémentine","Pamplemousse","Citron","Citron vert",
  "Fraise","Framboise","Myrtille","Mûre","Raisin","Kiwi","Ananas","Mangue","Papaye","Abricot",
  "Pêche","Nectarine","Prune","Melon","Pastèque","Avocat","Tomatillo",

  // Viandes & volailles
  "Poulet","Filet de poulet","Cuisses de poulet","Dinde","Canard","Porc","Filet de porc","Bœuf",
  "Bœuf haché","Steak","Agneau","Veau","Charcuterie","Jambon","Bacon","Lardons",

  // Poissons & fruits de mer
  "Saumon","Thon","Cabillaud","Colin","Maquereau","Sardine","Truite","Crevettes","Crevette rose",
  "Langoustine","Moules","Coquilles Saint-Jacques","Calamars","Seiche","Palourde",

  // Féculents / céréales
  "Riz blanc","Riz complet","Basmati","Jasmin","Pâtes sèches","Pâtes fraîches","Spaghetti","Penne",
  "Riz sauvage","Riz arborio","Quinoa","Couscous","Boulgour","Orge","Semoule","Pain","Pain complet","Baguette",
  "Tortilla","Polenta","Pommes de terre (purée)","Nouilles",

  // Légumineuses
  "Lentilles vertes","Lentilles corail","Pois chiches","Haricots rouges","Haricots blancs","Soja",
  "Fèves","Pois cassés","Haricots noirs",

  // Produits laitiers & substituts
  "Lait","Lait d'amande","Lait de soja","Beurre","Crème fraîche","Fromage râpé","Parmesan",
  "Fromage de chèvre","Ricotta","Mozzarella","Yaourt nature","Fromage blanc","Fromage frais",

  // Œufs & substituts
  "Œufs","Blanc d'œuf","Jaune d'œuf","Tofu",

  // Épices, condiments & aromates
  "Sel","Poivre noir","Paprika","Cumin","Curcuma","Gingembre","Cannelle","Noix de muscade",
  "Coriandre (moulu)","Coriandre fraîche","Basilic frais","Thym","Romarin","Laurier",
  "Persil","Ciboulette","Menthe","Origan","Piment","Flocons de piment","Sriracha","Bouillon cube",

  // Huiles & vinaigres & sauces
  "Huile d'olive","Huile de tournesol","Huile de sésame","Vinaigre balsamique","Vinaigre de cidre",
  "Sauce soja","Sauce poisson","Ketchup","Moutarde","Mayonnaise","Aïoli","Tahini",

  // Sucre, farines & produits de boulangerie
  "Farine de blé","Farine de riz","Sucre","Cassonade","Sucre glace","Levure chimique","Levure de boulanger",
  "Poudre à lever","Bicarbonate de soude","Chocolat noir","Cacao en poudre",

  // Conserves & bocaux
  "Tomates concassées (boîte)","Concentré de tomate","Maïs en boîte","Pois chiches en boîte",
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
  "Miel","Sirop d'érable","Confiture","Gelée","Fromage fondu","Crème liquide","Crème épaisse",
  "Gélatine","Agar-agar","Chapelure","Moutarde à l'ancienne","Sauce Worcestershire"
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
    steps: [
      "Couper les légumes en petits dés et les faire revenir.",
      "Battre les œufs avec le lait, verser sur les légumes et cuire l'omelette."
    ],
    tags: ["rapide","végétarien"],
    allergens: ["Œufs","Lait"]
  },
  {
    name: "Riz sauté aux légumes",
    ingredients: ["Riz blanc","Carotte","Oignon","Courgette","Petits pois","Sauce soja","Huile d'olive","Sel"],
    time: 20,
    estimatedCostPerPerson: 2.25,
    utensils: ["Casserole","Poêle","Spatule"],
    steps: [
      "Cuire le riz et laisser refroidir.",
      "Faire sauter les légumes, ajouter le riz et la sauce soja, mélanger."
    ],
    tags: ["végétarien","vegan","asiatique"],
    allergens: ["Soja"]
  },
  {
    name: "Saumon grillé au four",
    ingredients: ["Saumon","Citron","Huile d'olive","Sel","Poivre","Aneth"],
    time: 25,
    estimatedCostPerPerson: 6.5,
    utensils: ["Four","Plaque","Papier cuisson"],
    steps: [
      "Préchauffer le four à 200°C.",
      "Assaisonner le saumon, ajouter un filet de citron et cuire 12-15 min."
    ],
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
    steps: [
      "Toaster le pain, écraser l'avocat avec citron, assaisonner.",
      "Cuire l'œuf (au plat ou pochée) et déposer sur la tartine."
    ],
    tags: ["petit déjeuner","rapide"],
    allergens: ["Œufs"]
  },
  {
    name: "Poulet rôti aux herbes",
    ingredients: ["Poulet","Huile d'olive","Thym","Romarin","Sel","Poivre","Ail","Citron"],
    time: 90,
    estimatedCostPerPerson: 5.5,
    utensils: ["Four","Plat à rôtir"],
    steps: [
      "Préchauffer le four à 180°C.",
      "Assaisonner le poulet avec herbes et cuire 1h-1h15 selon la taille."
    ],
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
    steps: [
      "Mélanger les ingrédients pour obtenir une pâte.",
      "Cuire des petits disques à la poêle jusqu'à dorure."
    ],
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
  }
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
  "Compote pomme-cannelle": { prepTime: 8, cookTime: 17, amounts: ["4 pièces", "2 g", "1/2 pièce"] }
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
    "Arachides","Fruits à coque","Œufs","Lait","Poissons","Crustacés","Blé","Gluten","Soja","Sésame","Moutarde","Sulfites"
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
