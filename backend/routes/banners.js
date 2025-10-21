const express = require('express');
const router = express.Router();
const axios = require('axios');
const { authenticateToken } = require('./auth');

// ------------------------- GET ALL BANNERS (ACTIVE + INACTIVE) -------------------------
router.get('/', authenticateToken, async (req, res) => {
  try {
    // Check if 3 minutes passed since login
    const currentTime = Date.now();
    const timeSinceLogin = currentTime - req.user.loginTime;
    const threeMinutes = 3 * 60 * 1000;

    if (timeSinceLogin >= threeMinutes) {
      return res.status(403).json({ error: 'Session expired' });
    }

    // Get authorization token from frontend
    const authToken = req.headers.authorization?.replace('Bearer ', '') || req.user.accessToken;

    console.log('🔄 Fetching ALL banners from admin endpoint...');

    // FIX: Use ADMIN endpoint to get ALL banners (active + inactive)
    const adminResponse = await axios.get(
      'https://apikm.kwskit.com/api/admin/banners',
      {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('✅ Admin banners fetched:', adminResponse.data?.length || 0);

    // Also get public banners for views data
    let publicBanners = [];
    try {
      const publicResponse = await axios.get('https://apikm.kwskit.com/api/banners');
      publicBanners = publicResponse.data || [];
      console.log('✅ Public banners fetched for views:', publicBanners.length);
    } catch (publicError) {
      console.log('⚠️ Public API failed, using only admin data');
    }

    // Combine data - add views from public API to admin banners
    let combinedBanners = adminResponse.data || [];
    
    if (Array.isArray(combinedBanners) && publicBanners.length > 0) {
      combinedBanners = combinedBanners.map(adminBanner => {
        const publicBanner = publicBanners.find(pb => 
          pb.id === adminBanner.id || 
          pb._id === adminBanner._id ||
          pb.title === adminBanner.title
        );
        
        return {
          ...adminBanner,
          views: publicBanner?.views || adminBanner.views || 0,
          clicks: publicBanner?.clicks || adminBanner.clicks || 0,
          impressions: publicBanner?.impressions || adminBanner.impressions || 0
        };
      });
    }

    // Send the combined data to frontend
    res.json({
      success: true,
      message: 'All banners fetched successfully',
      data: combinedBanners
    });

  } catch (error) {
    console.error('❌ Banners API error:', error.response?.data || error.message);
    
    // Fallback to public API if admin fails
    try {
      console.log('🔄 Fallback: Trying public API...');
      const publicResponse = await axios.get('https://apikm.kwskit.com/api/banners');
      
      res.json({
        success: true,
        message: 'Active banners fetched successfully (admin API failed)',
        data: publicResponse.data
      });
    } catch (fallbackError) {
      res.status(500).json({ 
        success: false,
        error: 'Failed to fetch banners from both APIs',
        details: error.response?.data || error.message
      });
    }
  }
});

// ------------------------- GET BANNER ANALYTICS -------------------------
router.get('/analytics', authenticateToken, async (req, res) => {
  try {
    // Check session
    const currentTime = Date.now();
    const timeSinceLogin = currentTime - req.user.loginTime;
    const threeMinutes = 3 * 60 * 1000;

    if (timeSinceLogin >= threeMinutes) {
      return res.status(403).json({ error: 'Session expired' });
    }

    const authToken = req.headers.authorization?.replace('Bearer ', '') || req.user.accessToken;

    // Get ALL banners from admin endpoint
    const adminResponse = await axios.get(
      'https://apikm.kwskit.com/api/admin/banners',
      {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const allBanners = adminResponse.data || [];
    
    // Get public banners for views data
    let publicBanners = [];
    try {
      const publicResponse = await axios.get('https://apikm.kwskit.com/api/banners');
      publicBanners = publicResponse.data || [];
    } catch (publicError) {
      console.log('Public API failed for analytics');
    }

    // Calculate totals from ALL banners
    let totalViews = 0;
    let totalClicks = 0;

    allBanners.forEach(adminBanner => {
      const publicBanner = publicBanners.find(pb => 
        pb.id === adminBanner.id || 
        pb._id === adminBanner._id
      );
      
      totalViews += publicBanner?.views || adminBanner.views || 0;
      totalClicks += publicBanner?.clicks || adminBanner.clicks || 0;
    });

    const totalBanners = allBanners.length;
    const activeBanners = allBanners.filter(b => b.isActive).length;
    const overallCTR = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : 0;

    res.json({
      success: true,
      data: {
        totalBanners,
        activeBanners,
        inactiveBanners: totalBanners - activeBanners,
        totalViews,
        totalClicks,
        overallCTR: `${overallCTR}%`
      }
    });

  } catch (error) {
    console.error('Analytics API error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch analytics' 
    });
  }
});

// ------------------------- CREATE BANNER -------------------------
router.post('/admin/banners', authenticateToken, async (req, res) => {
  try {
    // Check session
    const currentTime = Date.now();
    const timeSinceLogin = currentTime - req.user.loginTime;
    const threeMinutes = 3 * 60 * 1000;

    if (timeSinceLogin >= threeMinutes) {
      return res.status(403).json({ error: 'Session expired' });
    }

    const authToken = req.headers.authorization?.replace('Bearer ', '') || req.user.accessToken;
    const bannerData = req.body;

    console.log('🔄 Creating new banner:', bannerData);

    // Try admin endpoint first
    let response;
    try {
      response = await axios.post(
        'https://apikm.kwskit.com/api/admin/banners',
        bannerData,
        {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
    } catch (adminError) {
      // Fallback to public endpoint
      console.log('Admin create failed, trying public endpoint...');
      response = await axios.post(
        'https://apikm.kwskit.com/api/banners',
        bannerData,
        {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
    }

    res.json({
      success: true,
      message: 'बॅनर यशस्वीरित्या तयार झाला',
      data: response.data
    });

  } catch (error) {
    console.error('Create banner error:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      success: false,
      error: 'बॅनर तयार करण्यात अयशस्वी',
      details: error.response?.data || error.message
    });
  }
});

// ------------------------- DELETE BANNER FROM EXTERNAL API -------------------------
router.delete('/admin/banners/:id', authenticateToken, async (req, res) => {
  try {
    const bannerId = req.params.id;
    
    // Check if 3 minutes passed since login
    const currentTime = Date.now();
    const timeSinceLogin = currentTime - req.user.loginTime;
    const threeMinutes = 3 * 60 * 1000;

    if (timeSinceLogin >= threeMinutes) {
      return res.status(403).json({ error: 'Session expired' });
    }

    // Get authorization token from frontend
    const authToken = req.headers.authorization?.replace('Bearer ', '') || req.user.accessToken;

    console.log('Deleting banner with ID:', bannerId);

    // Delete banner from external API
    const response = await axios.delete(
      `https://apikm.kwskit.com/api/admin/banners/${bannerId}`,
      {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('External API response:', response.status);

    // Send success response to frontend
    res.json({
      success: true,
      message: 'बॅनर यशस्वीरित्या डिलीट झाला',
      data: {
        id: bannerId,
        status: 'deleted'
      }
    });

  } catch (error) {
    console.error('Delete banner error:', error.response?.data || error.message);
    
    // Send detailed error response
    res.status(error.response?.status || 500).json({
      success: false,
      error: 'बॅनर डिलीट करण्यात अयशस्वी',
      details: error.response?.data || error.message
    });
  }
});

module.exports = router;