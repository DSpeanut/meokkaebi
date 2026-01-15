import { useState, useEffect } from 'react';
import './App.css';
import IngredientInput from './components/IngredientInput';
import IngredientList from './components/IngredientList';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import RecipeFilter from './components/RecipeFilter';
import recipesData from './data/recipes.json';
import { findMatchingRecipes } from './utils/recipeMatcher';

function App() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [allRecipes] = useState(recipesData.recipes);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    spicy: null, // null = all, true = spicy, false = non-spicy
    soup: null   // null = all, true = soup, false = non-soup
  });

  // Filter recipes whenever ingredients or filters change
  useEffect(() => {
    if (selectedIngredients.length > 0) {
      let matches = findMatchingRecipes(allRecipes, selectedIngredients);

      // Apply spicy filter
      if (filters.spicy !== null) {
        matches = matches.filter(recipe => recipe.isSpicy === filters.spicy);
      }

      // Apply soup filter
      if (filters.soup !== null) {
        matches = matches.filter(recipe => recipe.isSoup === filters.soup);
      }

      setFilteredRecipes(matches);
    } else {
      setFilteredRecipes([]);
    }
  }, [selectedIngredients, allRecipes, filters]);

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

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>먹깨비</h1>
        <p className="subtitle">Meokkaebi - Korean Recipe Finder</p>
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

        {selectedIngredients.length > 0 && (
          <section className="filter-section">
            <RecipeFilter filters={filters} onFilterChange={handleFilterChange} />
          </section>
        )}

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
