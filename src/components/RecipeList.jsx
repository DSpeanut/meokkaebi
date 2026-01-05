import RecipeCard from './RecipeCard';

function RecipeList({ recipes, selectedIngredients, onRecipeClick }) {
  // Handle empty state when no ingredients selected
  if (selectedIngredients.length === 0) {
    return (
      <div className="recipe-list-empty">
        <h2>Add ingredients to find recipes</h2>
        <p>Start by adding ingredients you have, and we'll suggest Korean recipes you can make!</p>
      </div>
    );
  }

  // Handle no matches state
  if (recipes.length === 0) {
    return (
      <div className="recipe-list-empty">
        <h2>No recipes found</h2>
        <p>Try adding different ingredients or removing some to see more options.</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      <h2>Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            matchScore={recipe.matchScore}
            onClick={() => onRecipeClick(recipe)}
          />
        ))}
      </div>
    </div>
  );
}

export default RecipeList;
