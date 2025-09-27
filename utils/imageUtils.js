/**
 * Utility functions for handling images in production and development
 */

/**
 * Convert file path to full URL
 * @param {string} filePath - The file path (e.g., "uploads/image.jpg")
 * @param {Object} req - Express request object
 * @returns {string} Full URL to the image
 */
export const getImageUrl = (filePath, req) => {
  if (!filePath) return null;
  
  // If it's already a full URL, return as is
  if (filePath.startsWith('http')) {
    return filePath;
  }
  
  // Remove any leading slashes or backslashes and normalize
  const normalizedPath = filePath.replace(/^[\/\\]+/, '').replace(/\\/g, '/');
  
  // Construct full URL
  const baseUrl = req.baseUrl || `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/${normalizedPath}`;
};

/**
 * Process image fields in an object to convert paths to URLs
 * @param {Object} obj - Object containing image fields
 * @param {Array} imageFields - Array of field names that contain image paths
 * @param {Object} req - Express request object
 * @returns {Object} Object with image paths converted to URLs
 */
export const processImageUrls = (obj, imageFields, req) => {
  if (!obj || !req) return obj;
  
  const processed = { ...obj };
  
  imageFields.forEach(field => {
    if (processed[field]) {
      if (Array.isArray(processed[field])) {
        // Handle array of images
        processed[field] = processed[field].map(path => getImageUrl(path, req));
      } else {
        // Handle single image
        processed[field] = getImageUrl(processed[field], req);
      }
    }
  });
  
  return processed;
};

/**
 * Normalize file path for consistent storage
 * @param {string} filePath - The file path from multer
 * @returns {string} Normalized path for storage
 */
export const normalizeFilePath = (filePath) => {
  if (!filePath) return null;
  return filePath.replace(/\\/g, '/');
};