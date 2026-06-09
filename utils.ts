export const getYouTubeId = (url: string) => {
  if (!url) return null;
  
  try {
    // 1. Handle full iframe strings (if user pastes embed code)
    if (url.includes('<iframe')) {
      const srcMatch = url.match(/src\s*=\s*["']([^"']+)["']/);
      if (srcMatch && srcMatch[1]) url = srcMatch[1];
    }

    // 2. Handle URL objects
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;

    // Handle youtube.com and youtube-nocookie.com
    if (hostname.includes('youtube.com') || hostname.includes('youtube-nocookie.com')) {
      // Handle Shorts
      if (urlObj.pathname.startsWith('/shorts/')) {
        const path = urlObj.pathname.split('/');
        return path[2] || null;
      }
      // Handle Embeds
      if (urlObj.pathname.startsWith('/embed/')) {
        const path = urlObj.pathname.split('/');
        return path[2] || null;
      }
      // Handle Standard Watch
      if (urlObj.searchParams.has('v')) {
        return urlObj.searchParams.get('v');
      }
    }
    
    // Handle youtu.be (short links)
    if (hostname === 'youtu.be') {
      return urlObj.pathname.slice(1);
    }

    return null;

  } catch (e) {
    // 3. Fallback Regex for partial strings or weird formats
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?"'\s]*).*/;
    const match = url.match(regExp);
    return (match && match[2]) ? match[2] : null;
  }
};

export const getYouTubeThumbnail = (url: string) => {
  const id = getYouTubeId(url);
  // Using maxresdefault for best quality. 
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : '';
};

// Cache to prevent duplicate requests
const statsCache = new Map<string, Promise<string | null>>();

export const formatCount = (count: number, suffix: string = ''): string => {
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(count) + suffix;
};

const fetchWithTimeout = async (url: string, timeout = 5000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

export const getVideoStats = async (urlOrId: string): Promise<string | null> => {
  const videoId = getYouTubeId(urlOrId);
  if (!videoId) return null;

  if (statsCache.has(videoId)) {
    return statsCache.get(videoId)!;
  }

  const fetchPromise = (async () => {
    // Strategy: RYD First (fastest/most reliable for view counts), then Piped instances
    
    // 1. Return YouTube Dislike API
    try {
      const response = await fetchWithTimeout(`https://returnyoutubedislikeapi.com/votes?videoId=${videoId}`);
      if (response.ok) {
        const data = await response.json();
        if (typeof data.viewCount === 'number') {
          return formatCount(data.viewCount, ' Views');
        }
      }
    } catch (e) {
      console.warn(`RYD fetch failed for ${videoId}`, e);
    }

    // 2. Fallback: Piped API (Kavin)
    try {
      const response = await fetchWithTimeout(`https://pipedapi.kavin.rocks/streams/${videoId}`);
      if (response.ok) {
        const data = await response.json();
        if (typeof data.views === 'number') {
          return formatCount(data.views, ' Views');
        }
      }
    } catch (e) {
       // Ignore
    }

    // 3. Fallback: Piped API (Drgns)
    try {
      const response = await fetchWithTimeout(`https://pipedapi.drgns.space/streams/${videoId}`);
      if (response.ok) {
        const data = await response.json();
        if (typeof data.views === 'number') {
          return formatCount(data.views, ' Views');
        }
      }
    } catch (e) {
      // Ignore
    }

    return null;
  })();

  statsCache.set(videoId, fetchPromise);
  return fetchPromise;
};