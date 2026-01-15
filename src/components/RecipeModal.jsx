import { useEffect, useState } from 'react';
import './RecipeModal.css';
import { searchYouTubeVideo } from '../utils/youtubeApi';

function RecipeModal({ recipe, matchScore, onClose }) {
  const [videoData, setVideoData] = useState(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(true);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Fetch YouTube video
  useEffect(() => {
    const fetchVideo = async () => {
      setIsLoadingVideo(true);
      const searchQuery = recipe.koreanName ? `${recipe.koreanName} 레시피` : `${recipe.name} recipe`;
      const video = await searchYouTubeVideo(searchQuery);
      setVideoData(video);
      setIsLoadingVideo(false);
    };

    fetchVideo();
  }, [recipe]);

  if (!recipe) return null;

  // Create YouTube search URL with Korean name + 레시피
  const searchQuery = recipe.koreanName ? `${recipe.koreanName} 레시피` : `${recipe.name} recipe`;
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;

  // Determine badge class
  const getBadgeClass = (percentage) => {
    if (percentage >= 80) return 'badge-green';
    if (percentage >= 70) return 'badge-yellow';
    if (percentage >= 50) return 'badge-orange';
    return 'badge-red';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-header">
          <div className="modal-title">
            <h2>{recipe.name}</h2>
            {recipe.koreanName && <p className="modal-korean-name">{recipe.koreanName}</p>}
          </div>
          <div className={`match-badge ${getBadgeClass(matchScore.matchPercentage)}`}>
            {matchScore.matchPercentage}% Match
          </div>
        </div>

        <div className="modal-meta">
          <span>⏱ {recipe.totalTime} min</span>
          <span>👥 {recipe.servings} servings</span>
          <span>📊 {recipe.difficulty}</span>
        </div>

        {/* YouTube Video Section */}
        <div className="modal-youtube">
          <h3>Watch Recipe Video</h3>

          {isLoadingVideo ? (
            <div className="youtube-loading">
              <div className="loading-spinner"></div>
              <p>Loading video...</p>
            </div>
          ) : videoData ? (
            <div className="youtube-video-container">
              <iframe
                width="100%"
                height="400"
                src={videoData.embedUrl}
                title={videoData.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="video-info">
                <h4>{videoData.title}</h4>
                <p className="channel-name">{videoData.channelTitle}</p>
              </div>
              <a
                href={youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-link-small"
              >
                🔍 Search more videos
              </a>
            </div>
          ) : (
            <a
              href={youtubeSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-preview"
            >
              <div className="youtube-play-button">
                <svg viewBox="0 0 68 48" width="68" height="48">
                  <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f00"></path>
                  <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                </svg>
              </div>
              <div className="youtube-preview-text">
                <h4>Watch "{recipe.koreanName || recipe.name}" Recipe Video</h4>
                <p>Search: {searchQuery}</p>
                <span className="youtube-cta">Click to watch on YouTube →</span>
              </div>
            </a>
          )}
        </div>

        <div className="modal-body">
          <div className="modal-ingredients">
            <h3>Ingredients</h3>
            <div className="modal-summary">
              <p><strong>Your Ingredients:</strong> {matchScore.userIngredientMatchCount} / {matchScore.totalRequired}</p>
              {matchScore.basicOnlyMatchCount > 0 && (
                <p className="basic-count-modal">
                  <strong>Basic Ingredients:</strong> {matchScore.basicOnlyMatchCount}
                </p>
              )}
              {matchScore.missingCount > 0 && (
                <p className="missing-count">
                  <strong>Missing:</strong> {matchScore.missingCount} ingredient{matchScore.missingCount !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <ul>
              {recipe.ingredients.map((ing, index) => {
                const isMatchedByUser = matchScore.userIngredientsMatched && matchScore.userIngredientsMatched.includes(ing.name);
                const isMatchedByBasic = matchScore.basicIngredientsMatched && matchScore.basicIngredientsMatched.includes(ing.name);
                const isMatched = isMatchedByUser || isMatchedByBasic;

                return (
                  <li key={index} className={`${isMatched ? 'matched' : 'missing'} ${isMatchedByUser ? 'user-match-modal' : ''}`}>
                    <span className="ingredient-icon">{isMatched ? '✓' : '⚠'}</span>
                    <span className="ing-name">
                      {ing.name}
                      {isMatchedByUser && <span className="user-label-modal">you have</span>}
                      {!isMatchedByUser && isMatchedByBasic && <span className="basic-label-modal">basic</span>}
                    </span>
                    <span className="ing-amount">{ing.amount}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="modal-instructions">
            <h3>Instructions</h3>
            <ol>
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          {recipe.tags && recipe.tags.length > 0 && (
            <div className="modal-tags">
              {recipe.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;
