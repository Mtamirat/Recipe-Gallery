import React from "react";

const recipes = [
    {
      id: 1,
      title: "Spaghetti Carbonara",
      ingredients: ["Pasta", "Eggs", "Cheese", "Bacon"],
      image: "https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9"
    },
    {
      id: 2,
      title: "Chicken Salad",
      ingredients: ["Chicken", "Lettuce", "Tomatoes", "Dressing"],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
    },
    {
      id: 3,
      title: "Pancakes",
      ingredients: ["Flour", "Milk", "Eggs", "Syrup"],
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93"
    }
  ];

function RecipeGallery() {
  return (
    <div>
      <h1>Recipe Gallery</h1>

      {recipes.map((recipe) => (
        <div key={recipe.id}>
          <h2>{recipe.title}</h2>

          <img
            src={recipe.image}
            alt={recipe.title}
            width="200"
          />

          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

        </div>
      ))}
    </div>
  );
}

export default RecipeGallery;