/**
 * Project Signature: koraplus
 */
export const getYouTubeId = (url: string) => {
  if (!url) return null;
  if (url.includes('v=')) return url.split('v=')[1]?.split('&')[0];
  if (url.includes('youtu.be/')) return url.split('youtu.be/')[1]?.split('?')[0];
  return null;
};

export const getYouTubeThumbnail = (url: string) => {
  const id = getYouTubeId(url);
  if (!id) return null;
  // hqdefault is the most reliable fallback that exists for almost all videos
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};
