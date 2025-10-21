import { useState, useEffect } from 'react';
import useAxios from './useAxios';

export const useNewsManagement = () => {
  const axios = useAxios();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  
  const [newsData, setNewsData] = useState([]);
  const [newsLoading, setNewsLoading] = useState(false);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [newsModalMode, setNewsModalMode] = useState('create');
  const [currentNews, setCurrentNews] = useState(null);

  const [newsForm, setNewsForm] = useState({
    title: '',
    description: '',
    content: '',
    imageUrl: '',
    isActive: true,
    publishDate: new Date().toISOString().split('T')[0],
    category: 'general'
  });

  // Fetch News from External API
  const fetchNews = async () => {
    try {
      setNewsLoading(true);
      const res = await axios.get(`${API_BASE_URL}/api/news`);
      
      let newsArray = [];
      if (Array.isArray(res.data)) {
        newsArray = res.data;
      } else if (res.data?.news) {
        newsArray = res.data.news;
      } else if (res.data?.data) {
        newsArray = res.data.data;
      } else if (res.data?.success && Array.isArray(res.data.data)) {
        newsArray = res.data.data;
      }
      
      const validNews = Array.isArray(newsArray) ? newsArray : [];
      setNewsData(validNews);
      
    } catch (err) {
      console.error('News fetch error:', err);
      setNewsData([]);
    } finally {
      setNewsLoading(false);
    }
  };

  const openCreateNewsModal = () => {
    setNewsModalMode('create');
    setCurrentNews(null);
    setNewsForm({
      title: '',
      description: '',
      content: '',
      imageUrl: '',
      isActive: true,
      publishDate: new Date().toISOString().split('T')[0],
      category: 'general'
    });
    setShowNewsModal(true);
  };

  const openEditNewsModal = (news) => {
    setNewsModalMode('edit');
    setCurrentNews(news);
    setNewsForm({
      title: news.title || '',
      description: news.description || '',
      content: news.content || '',
      imageUrl: news.imageUrl || '',
      isActive: news.isActive !== undefined ? news.isActive : true,
      publishDate: news.publishDate || new Date().toISOString().split('T')[0],
      category: news.category || 'general'
    });
    setShowNewsModal(true);
  };

  const handleNewsSubmit = async () => {
    try {
      if (newsModalMode === 'create') {
        const res = await axios.post(`${API_BASE_URL}/api/news`, newsForm, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (res.data) {
          setShowNewsModal(false);
          fetchNews();
        }
      } else {
        await updateNews();
      }
    } catch (err) {
      console.error('News operation error:', err);
    }
  };

  const updateNews = async () => {
    const newsId = currentNews._id || currentNews.id;
    
    try {
      const res = await axios.put(`${API_BASE_URL}/api/news/${newsId}`, newsForm, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (res.data) {
        setShowNewsModal(false);
        fetchNews();
      }
    } catch (err) {
      console.error('Update news failed:', err);
    }
  };

  const deleteNews = async (newsId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/news/${newsId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      fetchNews();
    } catch (err) {
      console.error('Delete news error:', err);
    }
  };

  const toggleNewsStatus = async (newsId, currentStatus) => {
    try {
      await axios.patch(`${API_BASE_URL}/api/news/${newsId}/toggle`, 
        { isActive: !currentStatus },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        }
      );
      fetchNews();
    } catch (err) {
      console.error('News toggle error:', err);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return {
    newsData,
    newsLoading,
    showNewsModal,
    setShowNewsModal,
    newsModalMode,
    newsForm,
    setNewsForm,
    fetchNews,
    openCreateNewsModal,
    openEditNewsModal,
    handleNewsSubmit,
    deleteNews,
    toggleNewsStatus
  };
};