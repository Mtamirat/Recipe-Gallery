Project Overview
This project is a Recipe Gallery built with React using Vite. The goal of the assignment was to practice rendering static data using React’s map() function. The application displays a collection of recipes in a gallery layout. Each recipe card includes the recipe title, image, and a list of ingredients.
This project focuses on list rendering in React without using state management or interactivity.

Features
Displays a list of recipes using React components
Uses the map() function to render recipe cards
Each recipe includes:
Title
Image
Ingredient list
Uses unique keys for efficient rendering
Simple responsive layout

Technologies Used
React
Vite
JavaScript (ES6)
JSX
CSS

Test Cases
Normal Test Cases
Test Case 1: Recipes Display
Run the program
Verify that all recipe cards appear in the gallery.
Expected Result:
All recipes render correctly.
Test Case 2: Ingredients List
Check each recipe card.
Expected Result:
Each recipe displays its ingredient list.
Test Case 3: Images Render
Verify that each recipe includes an image.
Expected Result:
Images load and display correctly.
Edge Test Cases
Test Case 4: Empty Recipe List
const recipes = [];
Expected Result:
The application loads without errors but displays no recipes.
Test Case 5: Missing Ingredients
ingredients: []
Expected Result:
The recipe still renders but no ingredients appear.
Test Case 6: Missing Image
Remove the image URL.
Expected Result:
The card still renders with title and ingredients.
