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
  "Fraise","Framboise","Myrtille","Mûre","Raisin","Kiwi","Ananas","Mangue","Papaye","Abricot",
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
  "Miel","Sirop d'érable","Confiture","Gelée","Fromage fondu","Crème liquide","Crème épaisse",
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
  "Salade grecque": { prepTime: 15, cookTime: 0, amounts: ["2 pièces", "1/2 pièce", "1/2 pièce", "1/2 pièce", "100 g", "40 g", "20 ml", "2 g"] }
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
