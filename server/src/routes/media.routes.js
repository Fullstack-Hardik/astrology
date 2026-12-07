const express = require('express');
const websiteMedia = require('../config/websiteMedia');

const router = express.Router();

/**
 * Public endpoint returning centralized Cloudinary CDN URLs for website media.
 * Cached by browsers/CDNs to avoid repeated API calls.
 */
router.get('/website', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  res.status(200).json({
    success: true,
    data: websiteMedia,
  });
});

module.exports = router;
