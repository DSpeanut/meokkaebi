const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

/**
 * Search YouTube for videos and return the top result
 * @param {string} query - Search query
 * @returns {Promise<Object|null>} Video data or null if not found
 */
export async function searchYouTubeVideo(query) {
  if (!YOUTUBE_API_KEY) {
    console.error('YouTube API key not found');
    return null;
  }

  try {
    const url = `${YOUTUBE_API_BASE}/search?` + new URLSearchParams({
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults: 1,
      key: YOUTUBE_API_KEY,
      relevanceLanguage: 'ko',
      regionCode: 'KR'
    });

    const response = await fetch(url);

    if (!response.ok) {
      console.error('YouTube API error:', response.status);
      return null;
    }

    const data = await response.json();

    if (data.items && data.items.length > 0) {
      const video = data.items[0];
      return {
        videoId: video.id.videoId,
        title: video.snippet.title,
        channelTitle: video.snippet.channelTitle,
        thumbnail: video.snippet.thumbnails.high.url,
        embedUrl: `https://www.youtube.com/embed/${video.id.videoId}`
      };
    }

    return null;
  } catch (error) {
    console.error('Error fetching YouTube video:', error);
    return null;
  }
}
