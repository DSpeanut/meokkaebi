function RecipeCard({ recipe, matchScore, onClick }) {
  // Determine badge color based on match percentage
  const getBadgeClass = (percentage) => {
    if (percentage >= 80) return 'badge-green';
    if (percentage >= 70) return 'badge-yellow';
    if (percentage >= 50) return 'badge-orange';
    return 'badge-red';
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
            const isMatchedByUser = matchScore.userIngredientsMatched && matchScore.userIngredientsMatched.includes(ing.name);
            const isMatchedByBasic = matchScore.basicIngredientsMatched && matchScore.basicIngredientsMatched.includes(ing.name);
            const isMatched = isMatchedByUser || isMatchedByBasic;

            return (
              <li key={index} className={`${isMatched ? 'matched' : 'missing'} ${isMatchedByUser ? 'user-match' : ''}`}>
                <span className="ingredient-icon">{isMatched ? '✓' : '⚠'}</span>
                <span>
                  {ing.name} - {ing.amount}
                  {isMatchedByUser && <span className="user-label">you have</span>}
                  {!isMatchedByUser && isMatchedByBasic && <span className="basic-label">basic</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="recipe-summary">
        <p>
          <strong>Your Ingredients:</strong> {matchScore.userIngredientMatchCount} / {matchScore.totalRequired}
        </p>
        {matchScore.basicOnlyMatchCount > 0 && (
          <p className="basic-count">
            <strong>Basic Ingredients:</strong> {matchScore.basicOnlyMatchCount}
          </p>
        )}
        {matchScore.missingCount > 0 && (
          <p className="missing-count">
            <strong>Missing:</strong> {matchScore.missingCount}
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
