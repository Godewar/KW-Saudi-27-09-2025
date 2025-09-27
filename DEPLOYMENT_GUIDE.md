# Deployment Guide for Image Serving

## Issues Fixed

1. **Static File Serving**: Updated to use absolute paths instead of relative paths
2. **Image URL Construction**: Added utility functions to generate proper URLs for images
3. **Path Normalization**: Ensured consistent forward slashes in file paths
4. **CORS Configuration**: Added production URL to CORS whitelist

## Environment Variables for Production

Add these environment variables in your Render dashboard:

```
NODE_ENV=production
BASE_URL=https://kw-saudi.onrender.com
PORT=5000
MONGO_URI=mongodb+srv://lokeshgodewar607:3W2PXBZMQIbSYur6@cluster0.eam1odx.mongodb.net/kw-admin-dashboard?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

## File Structure Requirements

Ensure the following structure is maintained:
```
Backend-lokesh/
├── uploads/          # This directory will be created automatically
├── server.js         # Main entry point
├── index.js          # Alternative entry point
├── utils/
│   └── imageUtils.js # Image utility functions
└── middlewares/
    └── upload.js     # Updated upload middleware
```

## Testing Image URLs

After deployment, image URLs should look like:
```
https://kw-saudi.onrender.com/uploads/1758818954464-779902467.png
```

Instead of just:
```
uploads/1758818954464-779902467.png
```

## API Response Changes

All API responses that include images will now return full URLs instead of relative paths:

**Before:**
```json
{
  "contentImage": "uploads/image.jpg"
}
```

**After:**
```json
{
  "contentImage": "https://kw-saudi.onrender.com/uploads/image.jpg"
}
```

This ensures images work correctly both in development and production environments.