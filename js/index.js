function $(element){
    return document.getElementById(element);
}
function getRandomMeal(){
    const index = Math.floor(Math.random() * meals.length)
    return meals[index];
}

function renderIngredients(meal){
    let box = '';
    for(let i = 0; i < meal.ingredients.length; i++){
        box += `<p>${i + 1}. ${meal.ingredients[i]}</p>`;
    }
    mealIngredients.innerHTML = box;
}

function renderInstructions(meal){
    let box = '';
    for(let i = 0; i < meal.instructions.length; i++){
        box += `<p>${i + 1}. ${meal.instructions[i]}</p>`;
    }
    mealInstructions.innerHTML = box;
}

function renderNutrition(meal){
    let box = '';
    for(let key in meal.nutrition){
        box += `
            <div class="col-4">
              <div class="nutrition-item">
                <p class="nutrition-value">${meal.nutrition[key]}</p>
                <p class="nutrition-label">${key}</p>
              </div>
            </div>`;
    }
    mealNutrition.innerHTML = box;
}

function renderChefTips(meal){
    let box = '';
    for(let i = 0; i < meal.chefTips.length; i++){
        box += `<p>${meal.chefTips[i]}</p>`;
    }
    chefTips.innerHTML = box;
}

function renderMeal(meal){
    mealName.textContent = meal.name;
    mealDescription.textContent = meal.description;
    mealImage.src = meal.img;
    mealRating.textContent = meal.review;
    mealReviews.textContent = meal.totalReviews;
    mealPrepTime.textContent = meal.prepTime + " min";
    mealCookTime.textContent = meal.cookTime + " min";
    mealServings.textContent = meal.servings + " people";
    mealDifficulty.textContent = meal.difficulty;
    mealKitchen.textContent = meal.kitchen;

    $("extended-banner").classList.toggle("d-none", !meal.extendedPreparationTime);

    renderIngredients(meal);
    renderInstructions(meal);
    renderNutrition(meal);
    renderChefTips(meal);
}

function showRandomMeal(){
    const meal = getRandomMeal();
    renderMeal(meal);
}

var mealName = $("mealName");
var mealDescription = $("mealDescription");
var mealImage = $("mealImage");
var mealRating = $("mealRating");
var mealReviews = $("mealReviews");
var mealPrepTime = $("mealPrepTime");
var mealCookTime = $("mealCookTime");
var mealServings = $("mealServings");
var mealDifficulty = $("mealDifficulty");
var mealKitchen = $("mealKitchen");
var mealIngredients = $("mealIngredients");
var mealInstructions = $("mealInstructions");
var mealNutrition = $("mealNutrition");
var chefTips = $("chefTips");


var meals = [
    {
    name : "French Onion Soup",
    description : "Rich beef with caramelized onions and melted cheese",
    img : "assests/french-onions.jpeg",
    review : 4.7,
    totalReviews : 267,
    prepTime : 15,
    cookTime : 60,
    servings : 4,
    difficulty : "Intermediate",
    kitchen: "Mediterranean",
    extendedPreparationTime : true,
    ingredients : [
        "4 large onions, thinly sliced",
        "4 tablespoons butter",
        "1 liter beef broth",
        "1/2 cup white wine",
        "2 bay leaves",
        "Fresh thyme",
        "Baguette slices",
        "200g Gruyère cheese, grated"
    ],
    instructions : [
        "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
        "Add white wine and deglaze the pot, scraping up brown bits.",
        "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
        "Meanwhile, toast baguette slices until golden.",
        "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
        "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition : {
        calories : "380 kcal",
        protein : "18g",
        carbs : "36g",
        fat : "18g",
        fiber : "4g",
        sodium : "980mg"
    },
    chefTips : [
        "Patience is key - don't rush the onion caramelization",
        "Use good quality beef broth for best flavor",
        "Gruyère can be substituted with Swiss cheese",
        "Watch carefully when broiling to avoid burning"
    ]
    },
    {
    name : "Classic Beef Burger",
    description : "Rich beef with caramelized onions and melted cheese",
    img : "assests/burger.jpg",
    review : 4.7,
    totalReviews : 267,
    prepTime : 15,
    cookTime : 60,
    servings : 4,
    difficulty : "Intermediate",
    kitchen: "Mediterranean",
    extendedPreparationTime : true,
    ingredients : [
        "4 large onions, thinly sliced",
        "4 tablespoons butter",
        "1 liter beef broth",
        "1/2 cup white wine",
        "2 bay leaves",
        "Fresh thyme",
        "Baguette slices",
        "200g Gruyère cheese, grated"
    ],
    instructions : [
        "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
        "Add white wine and deglaze the pot, scraping up brown bits.",
        "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
        "Meanwhile, toast baguette slices until golden.",
        "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
        "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition : {
        calories : "380 kcal",
        protein : "18g",
        carbs : "36g",
        fat : "18g",
        fiber : "4g",
        sodium : "980mg"
    },
    chefTips : [
        "Patience is key - don't rush the onion caramelization",
        "Use good quality beef broth for best flavor",
        "Gruyère can be substituted with Swiss cheese",
        "Watch carefully when broiling to avoid burning"
    ]
    },
    {
    name : "Classic Beef Burger",
    description : "Juicy homemade burger with all the fixings",
    img : "assests/burger.jpg",
    review : 4.6,
    totalReviews : 421,
    prepTime : 15,
    cookTime : 20,
    servings : 4,
    difficulty : "Easy",
    kitchen: "American",
    extendedPreparationTime : false,
    ingredients : [
        "500g ground beef (80/20)",
        "4 burger buns",
        "4 slices cheddar cheese",
        "Lettuce leaves",
        "Tomato slices",
        "Red onion, sliced",
        "Pickles",
        "Burger sauce or condiments"
    ],
    instructions : [
        "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
        "Season patties generously with salt and pepper on both sides.",
        "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
        "Add cheese slices in the last minute of cooking and cover to melt.",
        "Toast burger buns lightly on the grill or in a pan.",
        "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition : {
        calories : "650 kcal",
        protein : "38g",
        carbs : "42g",
        fat : "35g",
        fiber : "2g",
        sodium : "920mg"
    },
    chefTips : [
        "Don't press down on burgers while cooking - keeps them juicy",
        "Make indent in center to prevent burger from puffing up",
        "Let patties rest for 2-3 minutes before serving",
        "Toast buns for better texture and flavor"
    ]
    },
    {
    name : "Chicken Stir-Fry",
    description : "Quick and healthy stir-fry with colorful vegetables",
    img : "assests/rice.jpg",
    review : 4.5,
    totalReviews : 324,
    prepTime : 15,
    cookTime : 15,
    servings : 4,
    difficulty : "Easy",
    kitchen: "Asian",
    extendedPreparationTime : false,
    ingredients : [
        "500g chicken breast, sliced",
        "2 bell peppers, sliced",
        "1 broccoli head, florets",
        "2 carrots, julienned",
        "3 tablespoons soy sauce",
        "2 tablespoons oyster sauce",
        "1 tablespoon sesame oil",
        "2 cloves garlic, minced",
        "Fresh ginger, grated"
    ],
    instructions : [
        "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
        "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
        "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
        "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
        "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
        "Serve immediately over steamed rice or noodles."
    ],
    nutrition : {
        calories : "320 kcal",
        protein : "34g",
        carbs : "18g",
        fat : "12g",
        fiber : "5g",
        sodium : "840mg"
    },
    chefTips : [
        "Cut all ingredients before starting to cook",
        "Keep heat high for authentic stir-fry texture",
        "Don't overcrowd the wok or vegetables will steam",
        "Add cashews or peanuts for extra crunch"
    ]
    },
    {
    name : "Pad Thai",
    description : "Popular Thai stir-fried noodles with shrimp and peanuts",
    img : "assests/seafood.jpg",
    review : 4.8,
    totalReviews : 445,
    prepTime : 20,
    cookTime : 15,
    servings : 2,
    difficulty : "Intermediate",
    kitchen: "Asian",
    extendedPreparationTime : false,
    ingredients : [
        "200g rice noodles",
        "200g shrimp, peeled",
        "2 eggs",
        "3 tablespoons tamarind paste",
        "2 tablespoons fish sauce",
        "1 tablespoon palm sugar",
        "Bean sprouts",
        "Crushed peanuts",
        "Lime wedges and cilantro"
    ],
    instructions : [
        "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
        "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
        "Heat wok over high heat. Scramble eggs and set aside.",
        "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
        "Add scrambled eggs and bean sprouts. Toss everything together.",
        "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition : {
        calories :"540 kcal",
        protein : "32g",
        carbs :"62g",
        fat : "16g",
        fiber : "4g",
        sodium : "1120mg"
    },
    chefTips : [
        "Don't oversoak noodles or they'll be mushy",
        "Cook on high heat for authentic wok flavor",
        "Balance sweet, sour, and salty flavors",
        "Prepare all ingredients before starting to cook"
    ]
    },
    {
    name : "Mediterranean Quinoa Bowl",
    description : "Healthy bowl with quinoa, vegetables, and tahini dressing",
    img : "assests/salad.jpg",
    review : 4.5,
    totalReviews : 156,
    prepTime : 20,
    cookTime : 35,
    servings : 2,
    difficulty : "Easy",
    kitchen: "Mediterranean",
    extendedPreparationTime : true,
    ingredients : [
        "1 cup quinoa",
        "Cherry tomatoes, halved",
        "Cucumber, diced",
        "Red onion, sliced",
        "Kalamata olives",
        "Feta cheese, crumbled",
        "Fresh parsley",
        "Tahini dressing"
    ],
    instructions : [
        "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
        "While quinoa cooks, prepare all vegetables and set aside.",
        "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
        "Fluff cooked quinoa with a fork and let cool slightly.",
        "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
        "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition : {
        calories :"480 kcal",
        protein : "18g",
        carbs :"58g",
        fat : "20g",
        fiber : "10g",
        sodium : "540mg"
    },
    chefTips : [
        "Rinse quinoa well to remove bitter coating",
        "Let quinoa cool before adding fresh ingredients",
        "Make extra tahini dressing - it keeps well in the fridge",
        "Add grilled chicken or chickpeas for extra protein"
    ]
    },
    {
    name : "Caprese Sandwich",
    description : "Fresh Italian sandwich with mozzarella, tomato, and basil",
    img : "assests/sandwich.jpg",
    review : 4.5,
    totalReviews : 189,
    prepTime : 10,
    cookTime : 5,
    servings : 2,
    difficulty : "Easy",
    kitchen: "Italian",
    extendedPreparationTime : true,
    ingredients : [
        "1 ciabatta bread",
        "200g fresh mozzarella, sliced",
        "2 large tomatoes, sliced",
        "Fresh basil leaves",
        "3 tablespoons pesto",
        "2 tablespoons balsamic glaze",
        "Olive oil",
        "Salt and pepper"
    ],
    instructions : [
        "Slice ciabatta bread in half horizontally.",
        "Toast bread lightly until just crispy.",
        "Spread pesto on both sides of bread.",
        "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
        "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
        "Close sandwich, cut in half, and serve immediately."
    ],
    nutrition : {
        calories :"480 kcal",
        protein : "22g",
        carbs :"48g",
        fat : "22g",
        fiber : "3g",
        sodium : "680mg"
    },
    chefTips : [
        "Use ripe, in-season tomatoes for best flavor",
        "Buffalo mozzarella is traditional but harder to slice",
        "Toast bread lightly - not too crispy",
        "Add prosciutto or salami for a heartier sandwich"
    ]
    }];

document.addEventListener("DOMContentLoaded", showRandomMeal);
$("try-another-btn").addEventListener("click", showRandomMeal);