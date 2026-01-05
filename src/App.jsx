import { useState, useEffect } from 'react';
import './App.css';
import IngredientInput from './components/IngredientInput';
import IngredientList from './components/IngredientList';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import recipesData from './data/recipes.json';
import { findMatchingRecipes } from './utils/recipeMatcher';

function App() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [allRecipes] = useState(recipesData.recipes);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Filter recipes whenever ingredients change
  useEffect(() => {
    if (selectedIngredients.length > 0) {
      const matches = findMatchingRecipes(allRecipes, selectedIngredients);
      setFilteredRecipes(matches);
    } else {
      setFilteredRecipes([]);
    }
  }, [selectedIngredients, allRecipes]);

  const handleAddIngredient = (ingredient) => {
    setSelectedIngredients([...selectedIngredients, ingredient]);
  };

  const handleRemoveIngredient = (ingredient) => {
    setSelectedIngredients(
      selectedIngredients.filter(ing => ing !== ingredient)
    );
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>What to Eat</h1>
        <p className="subtitle">Korean Recipe Finder</p>
      </header>

      <div className="container">
        <section className="ingredient-section">
          <h2>Add Ingredients</h2>
          <IngredientInput
            onAddIngredient={handleAddIngredient}
            existingIngredients={selectedIngredients}
          />
          <IngredientList
            ingredients={selectedIngredients}
            onRemoveIngredient={handleRemoveIngredient}
          />
        </section>

        <section className="recipe-section">
          <RecipeList
            recipes={filteredRecipes}
            selectedIngredients={selectedIngredients}
            onRecipeClick={handleRecipeClick}
          />
        </section>
      </div>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          matchScore={selectedRecipe.matchScore}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
