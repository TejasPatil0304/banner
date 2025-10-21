import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import useAxios from './useAxios';

export const useBannerManagement = () => {
  const router = useRouter();
  const axios = useAxios();
  
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const DASHBOARD_API_URL = process.env.NEXT_PUBLIC_DASHBOARD_API_URL;
  
  const [bannersData, setBannersData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bannersLoading, setBannersLoading] = useState(false);
  const [showInactiveBanners, setShowInactiveBanners] = useState(false);
  
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [currentBanner, setCurrentBanner] = useState(null);

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [confirmModal, setConfirmModal] = useState({ 
    show: false, 
    title: '', 
    message: '', 
    onConfirm: null,
    type: 'warning'
  });

  const [stats, setStats] = useState({
    totalBanners: 0,
    activeBanners: 0,
    totalViews: 0,
    totalClicks: 0
  });

  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    emoji: '🔥',
    gradientColors: ['#FF5722', '#FF7043'],
    buttonText: 'ऑफर पहा',
    badge: 'NEW',
    isActive: true,
    order: 1,
    targetUrl: '/offer'
  });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 5000);
  };

  const showConfirmation = (title, message, onConfirm, type = 'warning') => {
    setConfirmModal({
      show: true,
      title,
      message,
      onConfirm,
      type
    });
  };

  const closeConfirmation = () => {
    setConfirmModal({ 
      show: false, 
      title: '', 
      message: '', 
      onConfirm: null,
      type: 'warning' 
    });
  };

  // Fetch Banners from External API - ALL BANNERS (active + inactive)
  const fetchBanners = async () => {
    try {
      setBannersLoading(true);
      console.log('Fetching all banners from:', `${API_BASE_URL}/api/banners`);
      
      const res = await axios.get(`${API_BASE_URL}/api/banners`);
      
      console.log('Banners API Response:', res.data);
      
      let bannersArray = [];
      if (Array.isArray(res.data)) {
        bannersArray = res.data;
      } else if (res.data?.banners) {
        bannersArray = res.data.banners;
      } else if (res.data?.data) {
        bannersArray = res.data.data;
      } else if (res.data?.success && Array.isArray(res.data.data)) {
        bannersArray = res.data.data;
      }
      
      const validBanners = Array.isArray(bannersArray) ? bannersArray : [];
      
      // DEBUG: Check each banner's views count
      console.log('=== BANNERS DEBUG INFO ===');
      let totalViewsFromAPI = 0;
      let totalClicksFromAPI = 0;
      
      validBanners.forEach((banner, index) => {
        const views = banner.views || banner.impressions || banner.viewCount || banner.totalViews || 0;
        const clicks = banner.clicks || banner.clickCount || banner.totalClicks || 0;
        
        totalViewsFromAPI += views;
        totalClicksFromAPI += clicks;
        
        console.log(`Banner ${index + 1}:`, {
          id: banner._id || banner.id,
          title: banner.title,
          isActive: banner.isActive,
          views: views,
          clicks: clicks
        });
      });
      
      console.log('Total Views from API:', totalViewsFromAPI);
      console.log('Total Clicks from API:', totalClicksFromAPI);
      
      // Sort by order or position
      const sortedBanners = validBanners.sort((a, b) => {
        const orderA = a.order || a.position || 0;
        const orderB = b.order || b.position || 0;
        return orderA - orderB;
      });
      
      setBannersData(sortedBanners);
      
      console.log('Total banners fetched:', sortedBanners.length);
      console.log('Active banners:', sortedBanners.filter(b => b.isActive).length);
      console.log('Inactive banners:', sortedBanners.filter(b => !b.isActive).length);
      
    } catch (err) {
      console.error('Banners fetch error:', err);
      showToast('बॅनर लोड करताना त्रुटी', 'error');
      setBannersData([]);
    } finally {
      setBannersLoading(false);
    }
  };

  // FIX: Calculate stats from ALL banners (active + inactive)
  const calculateStats = (banners) => {
    // Always use ALL banners for stats calculation
    const allBanners = bannersData.length > 0 ? bannersData : banners;
    
    const totalBanners = allBanners.length;
    const activeBanners = allBanners.filter(b => b.isActive).length;
    
    // FIX: Count views and clicks from ALL banners (active + inactive)
    const totalViews = allBanners.reduce((sum, b) => {
      const views = b.views || b.impressions || b.viewCount || b.totalViews || 0;
      return sum + (typeof views === 'number' ? views : 0);
    }, 0);
    
    const totalClicks = allBanners.reduce((sum, b) => {
      const clicks = b.clicks || b.clickCount || b.totalClicks || 0;
      return sum + (typeof clicks === 'number' ? clicks : 0);
    }, 0);
    
    console.log('=== STATS CALCULATION ===');
    console.log('All banners count:', allBanners.length);
    console.log('Active banners:', activeBanners);
    console.log('Inactive banners:', allBanners.length - activeBanners);
    console.log('Total Views (all banners):', totalViews);
    console.log('Total Clicks (all banners):', totalClicks);
    
    setStats({
      totalBanners,
      activeBanners,
      totalViews,
      totalClicks
    });
  };

  const calculateCTR = (views, clicks) => {
    if (!views || views === 0) return '0%';
    const ctr = ((clicks / views) * 100);
    return isNaN(ctr) ? '0%' : ctr.toFixed(1) + '%';
  };

  const openCreateModal = () => {
    setModalMode('create');
    setCurrentBanner(null);
    setBannerForm({
      title: '',
      subtitle: '',
      emoji: '🔥',
      gradientColors: ['#FF5722', '#FF7043'],
      buttonText: 'ऑफर पहा',
      badge: 'NEW',
      isActive: true,
      order: bannersData.length + 1,
      targetUrl: '/offer'
    });
    setShowBannerModal(true);
  };

  const openEditModal = (banner) => {
    setModalMode('edit');
    setCurrentBanner(banner);
    setBannerForm({
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      emoji: banner.emoji || '🔥',
      gradientColors: banner.gradientColors || ['#FF5722', '#FF7043'],
      buttonText: banner.buttonText || 'ऑफर पहा',
      badge: banner.badge || 'NEW',
      isActive: banner.isActive !== undefined ? banner.isActive : true,
      order: banner.order || 1,
      targetUrl: banner.targetUrl || '/offer'
    });
    setShowBannerModal(true);
  };

  const handleBannerSubmit = async () => {
    try {
      if (modalMode === 'create') {
        const res = await axios.post(`${API_BASE_URL}/api/banners`, bannerForm, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (res.data) {
          showToast('बॅनर यशस्वीरित्या तयार झाला!', 'success');
          setShowBannerModal(false);
          fetchBanners(); // Refresh the list
        }
      } else {
        await updateBanner();
      }
    } catch (err) {
      console.error('Banner operation error:', err);
      showToast(`बॅनर ${modalMode === 'create' ? 'तयार' : 'अपडेट'} करताना त्रुटी`, 'error');
    }
  };

  const updateBanner = async () => {
    const bannerId = currentBanner._id || currentBanner.id;
    
    try {
      const res = await axios.put(`${API_BASE_URL}/api/banners/${bannerId}`, bannerForm, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (res.data) {
        showToast('बॅनर यशस्वीरित्या अपडेट झाला!', 'success');
        setShowBannerModal(false);
        fetchBanners(); // Refresh the list
        return;
      }
    } catch (err) {
      console.error('Update failed:', err);
      showToast('बॅनर अपडेट करताना त्रुटी', 'error');
    }
  };

  const deleteBanner = async (bannerId) => {
    showConfirmation(
      'बॅनर डिलीट करा',
      'तुम्हाला हा बॅनर खरोखर डिलीट करायचा आहे? ही क्रिया मागे घेता येणार नाही.',
      async () => {
        try {
          const res = await axios.delete(`${API_BASE_URL}/api/banners/${bannerId}`, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
            }
          });

          if (res.data?.success) {
            showToast('बॅनर यशस्वीरित्या डिलीट झाला!', 'success');
            fetchBanners(); // Refresh the list
          } else {
            throw new Error(res.data?.error || 'Delete failed');
          }

        } catch (err) {
          console.error('Delete banner error:', err);
          showToast('बॅनर डिलीट करताना त्रुटी', 'error');
        }
      },
      'danger'
    );
  };

  const toggleBannerStatus = async (bannerId, currentStatus) => {
    try {
      // First update local state immediately for better UX
      const updatedBanners = bannersData.map(banner => 
        (banner._id || banner.id) === bannerId 
          ? { ...banner, isActive: !currentStatus }
          : banner
      );
      setBannersData(updatedBanners);

      // Then make API call
      const res = await axios.patch(`${API_BASE_URL}/api/banners/${bannerId}/toggle`, 
        { isActive: !currentStatus },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (res.data) {
        showToast(`बॅनर ${!currentStatus ? 'सक्रिय' : 'निष्क्रिय'} केला!`, 'success');
        // Don't fetch again since we already updated locally
      } else {
        throw new Error('Toggle failed');
      }
    } catch (err) {
      console.error('Banner toggle error:', err);
      // Revert local state on error
      fetchBanners();
      showToast('बॅनर स्टेटस बदलताना त्रुटी', 'error');
    }
  };

  const moveBannerOrder = async (bannerId, direction) => {
    const currentIndex = bannersData.findIndex(b => (b._id || b.id) === bannerId);
    if ((direction === 'up' && currentIndex === 0) || 
        (direction === 'down' && currentIndex === bannersData.length - 1)) {
      return;
    }

    const newBanners = [...bannersData];
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    [newBanners[currentIndex], newBanners[newIndex]] = [newBanners[newIndex], newBanners[currentIndex]];
    
    const updatedBanners = newBanners.map((banner, index) => ({
      ...banner,
      order: index + 1
    }));
    
    setBannersData(updatedBanners);

    try {
      await axios.put(`${API_BASE_URL}/api/banners/reorder`, 
        { banners: updatedBanners },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        }
      );
      showToast('बॅनर ऑर्डर अपडेट केला!', 'success');
    } catch (err) {
      console.error('Reorder error:', err);
      fetchBanners(); // Refresh on error
      showToast('ऑर्डर बदलताना त्रुटी', 'error');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${DASHBOARD_API_URL}/api/auth/logout`, {}, { 
        withCredentials: true 
      });
      showToast('यशस्वीरित्या लॉगआउट केले', 'success');
    } catch (err) {
      console.error('Logout error:', err);
      showToast('लॉगआउट करताना त्रुटी', 'error');
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('loginTime');
      router.push('/');
    }
  };

  // FIX: Calculate stats whenever bannersData changes
  useEffect(() => {
    if (bannersData.length > 0) {
      calculateStats(bannersData);
    }
  }, [bannersData]);

  useEffect(() => {
    const loginTime = localStorage.getItem('loginTime');
    if (!loginTime) {
      router.push('/');
      return;
    }

    const sessionTimeout = setTimeout(() => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('loginTime');
      showToast('सेशन कालबाह्य झाला आहे', 'warning');
      router.push('/');
    }, 3600000);

    return () => clearTimeout(sessionTimeout);
  }, [router]);

  useEffect(() => {
    fetchBanners();
  }, []);

  // Filter banners based on showInactiveBanners checkbox
  const filteredBanners = showInactiveBanners 
    ? bannersData // Show all banners
    : bannersData.filter(banner => banner.isActive); // Show only active banners

  return {
    // State
    bannersLoading,
    showInactiveBanners,
    setShowInactiveBanners,
    showBannerModal,
    setShowBannerModal,
    modalMode,
    bannerForm,
    setBannerForm,
    toast,
    confirmModal,
    stats,
    filteredBanners,
    bannersData, // Export bannersData for debugging
    
    // Functions
    fetchBanners,
    calculateCTR,
    openCreateModal,
    openEditModal,
    handleBannerSubmit,
    deleteBanner,
    toggleBannerStatus,
    moveBannerOrder,
    handleLogout,
    showToast,
    showConfirmation,
    closeConfirmation
  };
};