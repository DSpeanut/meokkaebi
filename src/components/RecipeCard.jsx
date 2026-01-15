function RecipeCard({ recipe, matchScore, onClick }) {
  // Determine badge color based on match percentage
  const getBadgeClass = (percentage) => {
    if (percentage >= 80) return 'badge-green';
    if (percentage >= 50) return 'badge-yellow';
    return 'badge-orange';
  };

  return (
    <div className="recipe-card" onClick={onClick}>
      <div className="recipe-header">
        <div className="recipe-title">
          <h3>{recipe.name}</h3>
          {recipe.koreanName && <p className="korean-name">{recipe.koreanName}</p>}
        </div>
        <div className={`match-badge ${getBadgeClass(matchScore.matchPercentage)}`}>
          {matchScore.matchPercentage}% Match
        </div>
      </div>

      <div className="recipe-meta">
        <span>⏱ {recipe.totalTime} min</span>
        <span>👥 {recipe.servings} servings</span>
        <span>📊 {recipe.difficulty}</span>
      </div>

      <div className="recipe-ingredients">
        <h4>Ingredients:</h4>
        <ul>
          {recipe.ingredients.map((ing, index) => {
            const isMatched = matchScore.matchedIngredients.includes(ing.name);
            const isBasic = matchScore.basicIngredientsMatched && matchScore.basicIngredientsMatched.includes(ing.name);
            return (
              <li key={index} className={isMatched ? 'matched' : 'missing'}>
                <span className="ingredient-icon">{isMatched ? '✓' : '⚠'}</span>
                <span>
                  {ing.name} - {ing.amount}
                  {isBasic && <span className="basic-label">basic</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="recipe-summary">
        <p>
          <strong>Matched:</strong> {matchScore.matchedCount} / {matchScore.totalRequired} ingredients
        </p>
        {matchScore.missingCount > 0 && (
          <p className="missing-count">
            <strong>Missing:</strong> {matchScore.missingCount} ingredient{matchScore.missingCount !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      <button className="expand-button" onClick={(e) => { e.stopPropagation(); onClick(); }}>
        View Full Recipe →
      </button>
    </div>
  );
}

export default RecipeCard;
