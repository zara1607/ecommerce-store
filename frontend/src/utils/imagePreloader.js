// This helps preload images progressively
export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(src);
    img.onerror = () => reject(src);
  });
};

export const preloadImages = (sources, batchSize = 3) => {
  const results = [];
  const batches = [];
  
  for (let i = 0; i < sources.length; i += batchSize) {
    batches.push(sources.slice(i, i + batchSize));
  }
  
  return batches.reduce(async (promise, batch) => {
    await promise;
    const batchPromises = batch.map(src => preloadImage(src).catch(() => null));
    const batchResults = await Promise.all(batchPromises);
    results.push(...batchResults);
    return results;
  }, Promise.resolve([]));
};

export const preloadProductImages = (products, limit = 6) => {
  const imageUrls = products
    .slice(0, limit)
    .map(p => p.images?.[0])
    .filter(Boolean);
  
  if (imageUrls.length > 0) {
    preloadImages(imageUrls, 2).catch(() => {});
  }
};