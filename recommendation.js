/**
 * Content-Based Filtering & Cosine Similarity Engine
 * Vegetable Marketplace - TaniDirect
 */

// Vocabulary tags for TF-IDF / Tag Encoding
const FEATURE_TAGS = [
  'segar', 'organik', 'hidroponik', 'bebas-pestisida', 'lokal', 
  'superfood', 'vitamin', 'premium', 'murah', 'pedas', 'manis', 'renyah'
];

const CATEGORIES = ['Daun', 'Buah', 'Umbi', 'Lainnya'];

/**
 * Converts a vegetable product object into a normalized numerical feature vector
 * Vector format:
 * [ ...CategoryOneHot(4), OrganicStatus(1), GradeScore(1), FreshnessScore(1), NormalizedPriceScore(1), ...TagVector(12) ]
 */
function buildFeatureVector(product) {
  const vector = [];
  const breakdown = {};

  // 1. Category One-Hot Encoding (Weight factor: 2.0 for higher categorical importance)
  const catWeight = 2.0;
  CATEGORIES.forEach(cat => {
    const isCat = (product.category || '').toLowerCase() === cat.toLowerCase();
    const val = isCat ? 1.0 * catWeight : 0.0;
    vector.push(val);
    breakdown[`Cat:${cat}`] = val;
  });

  // 2. Organic Status (Weight factor: 1.5)
  const organicVal = (product.isOrganic ? 1.0 : 0.0) * 1.5;
  vector.push(organicVal);
  breakdown['IsOrganic'] = organicVal;

  // 3. Grade Quality Score (Weight factor: 1.5)
  let gradeVal = 0.4;
  if (product.grade === 'A') gradeVal = 1.0;
  else if (product.grade === 'B') gradeVal = 0.7;
  gradeVal *= 1.5;
  vector.push(gradeVal);
  breakdown['GradeScore'] = gradeVal;

  // 4. Freshness Score (0.0 to 1.0)
  const freshnessVal = (product.freshnessScore || 0.9) * 1.2;
  vector.push(freshnessVal);
  breakdown['Freshness'] = freshnessVal;

  // 5. Inverted Normalized Price (Lower price / comparable price range tier)
  const maxPrice = 50000;
  const normPrice = Math.max(0, 1 - (product.price / maxPrice)) * 1.0;
  vector.push(normPrice);
  breakdown['NormalizedPrice'] = normPrice;

  // 6. Tag Multi-Hot Vector (Weight factor: 1.0 per tag match)
  const productTags = Array.isArray(product.tags) ? product.tags.map(t => t.toLowerCase()) : [];
  FEATURE_TAGS.forEach(tag => {
    const hasTag = productTags.includes(tag);
    const val = hasTag ? 1.0 : 0.0;
    vector.push(val);
    breakdown[`Tag:${tag}`] = val;
  });

  return { vector, breakdown };
}

/**
 * Calculates Cosine Similarity between two feature vectors A and B
 * Formula: CosineSim(A, B) = (A • B) / (||A|| * ||B||)
 */
function calculateCosineSimilarity(vectorA, vectorB) {
  if (!vectorA || !vectorB || vectorA.length !== vectorB.length) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];
    normA += vectorA[i] * vectorA[i];
    normB += vectorB[i] * vectorB[i];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) return 0;

  const similarity = dotProduct / (normA * normB);
  // Restrict bounds to [0, 1]
  return Math.min(1.0, Math.max(0.0, similarity));
}

/**
 * Returns top N similar products for a given target product
 */
function getRecommendationsForProduct(targetProduct, allProducts, limit = 4) {
  if (!targetProduct || !allProducts || !allProducts.length) return [];

  const targetVec = buildFeatureVector(targetProduct).vector;

  const scoredProducts = allProducts
    .filter(p => p.id !== targetProduct.id)
    .map(p => {
      const vecB = buildFeatureVector(p).vector;
      const score = calculateCosineSimilarity(targetVec, vecB);
      return {
        product: p,
        similarityScore: score,
        percentage: Math.round(score * 100)
      };
    });

  // Sort descending by similarity score
  scoredProducts.sort((a, b) => b.similarityScore - a.similarityScore);

  return scoredProducts.slice(0, limit);
}

/**
 * Returns step-by-step mathematical breakdown for Cosine Similarity between 2 products
 * Used for the interactive Algorithm Inspection Modal!
 */
function getVectorExplanation(productA, productB) {
  const { vector: vecA, breakdown: breakdownA } = buildFeatureVector(productA);
  const { vector: vecB, breakdown: breakdownB } = buildFeatureVector(productB);

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  const componentContributions = [];
  const keys = Object.keys(breakdownA);

  for (let i = 0; i < vecA.length; i++) {
    const termA = vecA[i];
    const termB = vecB[i];
    const productVal = termA * termB;

    dotProduct += productVal;
    normA += termA * termA;
    normB += termB * termB;

    if (productVal > 0 || termA > 0 || termB > 0) {
      componentContributions.push({
        feature: keys[i] || `Feature ${i}`,
        valA: termA.toFixed(2),
        valB: termB.toFixed(2),
        product: productVal.toFixed(2)
      });
    }
  }

  const sqrtNormA = Math.sqrt(normA);
  const sqrtNormB = Math.sqrt(normB);
  const cosineSim = (sqrtNormA === 0 || sqrtNormB === 0) ? 0 : dotProduct / (sqrtNormA * sqrtNormB);

  return {
    productA,
    productB,
    dotProduct: dotProduct.toFixed(3),
    normA: sqrtNormA.toFixed(3),
    normB: sqrtNormB.toFixed(3),
    cosineSimilarity: cosineSim,
    percentage: (cosineSim * 100).toFixed(1),
    componentContributions
  };
}

// Export functions to global scope for browser script usage
window.CosineEngine = {
  buildFeatureVector,
  calculateCosineSimilarity,
  getRecommendationsForProduct,
  getVectorExplanation,
  FEATURE_TAGS,
  CATEGORIES
};
