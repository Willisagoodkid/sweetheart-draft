/* Everything the shop may want to change lives in this file: names, prices, allergens, photos, hours.
   Later this file is replaced by live data from the shop's Wix dashboard. */
const SHOP={phone:"0426 667 005",tel:"+61426667005",email:"sweetheartbynaama@gmail.com",street:"154 Hawthorn Road",suburb:"Caulfield North VIC 3161",
 hours:[["Monday to Friday","7 am to 3 pm"],["Saturday","Closed"],["Sunday","7 am to 3 pm"]],
 maps:"https://www.google.com/maps/search/?api=1&query=154+Hawthorn+Road+Caulfield+North+VIC+3161",
 instagram:"https://www.instagram.com/sweetheartbynaama/",facebook:"https://www.facebook.com/p/Sweetheart-Patisserie-61569562673561/"};

const A="Eggs, wheat, dairy",T="Wheat, eggs, tree nuts";
/* First-screen doughnuts. box = where the cut-out sits inside its photo: x, y, width, height (fractions), photo width / height. */
const DATA=[
 ["strawberry","Strawberry vanilla","#f3b1ab",6.5,A,"A wreath of vanilla cream holding a pool of strawberry.",[.1417,.1042,.7639,.8602,1.2109],["A pool of strawberry","Bright, glossy and spooned right into the middle."],["Vanilla cream","Piped in one turn, so it stands up around the fruit."]],
 ["pistachio","Pistachio","#bcd3a2",6.5,T,"A biscuit ring, pistachio cream and plenty of crunch.",[.1443,.1576,.7446,.8386,1.1093],["A biscuit ring","With a last twist of cream in the centre."],["Glaze and pistachio","Chopped nuts and red flecks, set in a clear glaze."]],
 ["choc","Chocolate sprinkle","#bba7e2",6.5,A,"Dark glaze, every colour of sprinkle and a hat to match.",[.0412,.0699,.9244,.8526,1.1093],["A tiny second doughnut","Dipped and sprinkled, just like the big one."],["Chocolate pastry cream","Soft and milky between two layers of glaze."]],
 ["mango","Mango vanilla","#f9d27c",6.5,A,"Vanilla cream with a slice of mango on top.",[.0934,.1004,.7786,.7903,1.2109],["A slice of mango","Cut thick and laid over the cream."],["Vanilla cream","Smooth folds under a sharp, sunny fruit."]],
 ["oreo","Cookies and cream","#b9c6de",6.5,T,"Cookie crumbs, vanilla cream and a dipped cookie.",[.1539,.3024,.7309,.6671,.9492],["A dipped cookie","A whole one, half under white icing."],["Crumbs all over","Pressed into the glaze while it is still wet."]],
 ["redvelvet","Red velvet","#ee9aa0",6.5,T,"Pink glaze, cream and a cube of red velvet cake.",[.0615,.3405,.7482,.6315,.8882],["A cube of cake","Red velvet, with a little gold on top."],["Drips of glaze","With crumbs of the same cake scattered through."]],
 ["tiramisu","Tiramisu","#dec3a4",6.5,A,"A tall swirl, a dusting of cocoa and a chocolate heart.",[.122,.0953,.7346,.7891,1.0102],["A chocolate heart","Sitting on the very top of the swirl."],["Cream and cocoa","Dusted so it settles into every fold."]],
 ["matcha","Matcha berry","#cbd9a0",6.5,T,"Matcha cream and fresh strawberry on a sugared bun.",[.1175,.4206,.8058,.5654,.7459],["Fresh strawberry","Two cut pieces, sharp against the tea."],["Matcha cream","Soft green and piped in a single swirl."]],
 ["passion","Passionfruit vanilla","#e8d27a",6.5,A,"Vanilla cream and passionfruit, seeds and all.",[.1217,.0801,.7775,.8551,1.2109],["Passionfruit, seeds in","Tart enough to cut straight through the cream."],["Vanilla cream","A thick ring that keeps the fruit in place."]],
 ["hazelnut","Hazelnut","#cda37c",6.5,T,"Chocolate glaze and a half-dipped biscuit, dusted in gold.",[.1409,.1677,.7732,.784,1.1093],["A half-dipped biscuit","One side plain, one side chocolate."],["Gold on dark glaze","Poured thick, then dusted before it sets."]],
 ["jam","Strawberry jam","#f1c5d2",5,A,"The classic. Icing sugar and a proper spoon of jam.",[.1228,.1982,.7629,.7306,1.2109],["Strawberry jam","A single shining drop to show what is inside."],["Icing sugar","A heavy snowfall. Wear something pale."]]
].map(([id,name,c,price,has,line,box,s1,s2])=>({id,name,c,price,has,line,box,s1,s2}));

/* Full menu: [name, price, contains, description, photo]. eatIn = served at the table only. */
const MENU=[
 {name:"Pastry",items:[
  ["Plain croissant",7],["Cinnamon buns, box of two",16,"","With cream cheese frosting.","cinnamon"],["Chocolate rugelach, box of four",16],["Sweet cheese danish",8,"","","danish"],
  ["Cheese puff pastry",9,"Wheat, eggs, sesame, dairy","","cheesepuff"],["Potato and onion puff pastry",9,"Wheat, eggs, sesame, dairy"],["Potato and mushroom puff pastry",9,"Wheat, eggs, sesame, dairy"],
  ["Shakshuka croissant",9,"Dairy, wheat, eggs","Feta, egg and shakshuka sauce."],["Roasted vegetable croissant",9,"Dairy, wheat, eggs","Eggplant, tomato, capsicum, feta and pesto."],["Leek, sweet potato and feta croissant",9,"Dairy, wheat, eggs"],["Quiche, 8 inch",60,"Wheat, eggs, dairy"]]},
 {name:"Cakes",items:[
  ["Birthday cake, 8 inch",150,"","Smooth buttercream, vanilla or chocolate sponge, in the style you like.","birthday"],["Number cake, one number",99,"Dairy, wheat, eggs, tree nuts","Two shortbread layers with fruit or chocolates. About 10 to 12 serves.","number"],
  ["Cheesecake, 8 inch",75,"Dairy, eggs, wheat","","cheesecake"],["Honey cake and apple crumble, 8 inch",35,"Dairy free. Wheat, eggs","","honey"],["Honey cake, 8 inch",35,"Dairy free. Wheat, eggs"],["Chocolate babka",24,"Dairy free. Eggs, wheat","","babka"],["Cinnamon babka",24,"Dairy free. Wheat, eggs"],
  ["Cinnamon cake with cream frosting, 8 inch",65,"Wheat, eggs, dairy"],["Orange and coconut log",22,"Dairy free. Eggs, tree nuts"],["Maple and nut log",22,"Dairy free. Eggs, tree nuts"],["Poppyseed and coconut log",22,"Dairy free. Eggs, tree nuts"],["Small gift basket",65,"Dairy, wheat","Handmade cookies, a honey cake log and a small bottle of wine."]]},
 {name:"Breakfast",eatIn:true,items:[
  ["Sweetheart breakfast",27,"","Omelette, scrambled or fried eggs, pesto cream and tuna dips, chopped salad and bread."],["Salmon and egg deluxe",26,"Dairy, fish, eggs","Poached eggs, smoked salmon, sweet potato rosti and greens."],["Burekas pinukim",25,"","Cheese puff pastry, pesto, roasted eggplant, boiled egg, tomato and pickles."],
  ["Classic eggs benedict",25,"","Hash browns, whipped dill cream cheese, spinach, pickled onion and hollandaise."],["Brunch on a waffle",25,"","Soft scrambled eggs, avocado, melted cheddar and maple."],["Avo toast",24,"","Poached egg, marinated feta, cherry tomato and beetroot hummus. Extra egg $4."],
  ["Quiche of the day and small salad",20,"Wheat, eggs, dairy"],["Eggs on toast",16,"","Scrambled or fried, with a buttered bagel."],["Chia pudding",9,"","Coconut and almond milk, homemade granola and maple."]]},
 {name:"Salads",eatIn:true,items:[["Niçoise salad",22,"","Potatoes, green beans, tomato, boiled egg, tuna dip and mustard dressing."],["Quinoa and chickpea salad",22,"","Rocket, sweet potato, pear and tahini dressing."],["Israeli salad",22,"","Tomato, cucumber, capsicum, feta and lemon za'atar dressing."]]},
 {name:"Sandwiches",photo:"sandwich",items:[["Tuna pretzel roll",16,"","Tuna dip, mixed leaves and mayonnaise."],["Balkan pretzel roll",16,"","Eggplant, pesto cream, feta and mixed leaves."],["Egg pretzel roll",16,"","Egg dip, mixed leaves, aioli and capsicum spread."]]}
];
const CATERING=[
 ["Savoury",["Mini pretzel rolls, from 10 per flavour","Mini focaccias, from 10 per flavour","Mini puff pastries, from 20","Round quiches, 8 inch","Classic Israeli, quinoa or niçoise salad"]],
 ["Baked",["Rugelach, from 20","Chocolate or cinnamon danishes, from 20","Raspberry or chocolate muffins, from 20","Mini cinnamon scrolls, from 20"]],
 ["Sweet",["Mini cakes and slices, from 20 each","Mini pavlovas, from 20","Chocolate balls, from 20","Biscuit trays of 25, 56 or 95","Breakfast cups with granola, from 20","Babka, almond and fudge cakes"]]
];
const SLIDES=[["tarts","Mini tarts"],["birthday","Birthday cakes"],["minis","Mini desserts"],["number","Number cakes"],["cinnamon","Cinnamon buns"],["honey","Honey cake"],["sandwich","Pretzel rolls"],["babka","Chocolate babka"],["cheesecake","Cheesecake"],["danish","Sweet cheese danish"]];
