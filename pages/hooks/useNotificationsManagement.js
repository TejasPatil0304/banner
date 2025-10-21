import { useState, useEffect } from 'react';
import useAxios from './useAxios';

export const useNotificationsManagement = () => {
  const axios = useAxios();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  
  const [notificationsData, setNotificationsData] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [notificationsModalMode, setNotificationsModalMode] = useState('create');
  const [currentNotification, setCurrentNotification] = useState(null);

  const [notificationForm, setNotificationForm] = useState({
    title: '',
    message: '',
    type: 'info',
    isActive: true,
    targetUsers: 'all',
    expiryDate: ''
  });

  // Fetch Notifications from External API
  const fetchNotifications = async () => {
    try {
      setNotificationsLoading(true);
      const res = await axios.get(`${API_BASE_URL}/api/notifications`);
      
      let notificationsArray = [];
      if (Array.isArray(res.data)) {
        notificationsArray = res.data;
      } else if (res.data?.notifications) {
        notificationsArray = res.data.notifications;
      } else if (res.data?.data) {
        notificationsArray = res.data.data;
      } else if (res.data?.success && Array.isArray(res.data.data)) {
        notificationsArray = res.data.data;
      }
      
      const validNotifications = Array.isArray(notificationsArray) ? notificationsArray : [];
      setNotificationsData(validNotifications);
      
    } catch (err) {
      console.error('Notifications fetch error:', err);
      setNotificationsData([]);
    } finally {
      setNotificationsLoading(false);
    }
  };

  const openCreateNotificationModal = () => {
    setNotificationsModalMode('create');
    setCurrentNotification(null);
    setNotificationForm({
      title: '',
      message: '',
      type: 'info',
      isActive: true,
      targetUsers: 'all',
      expiryDate: ''
    });
    setShowNotificationsModal(true);
  };

  const openEditNotificationModal = (notification) => {
    setNotificationsModalMode('edit');
    setCurrentNotification(notification);
    setNotificationForm({
      title: notification.title || '',
      message: notification.message || '',
      type: notification.type || 'info',
      isActive: notification.isActive !== undefined ? notification.isActive : true,
      targetUsers: notification.targetUsers || 'all',
      expiryDate: notification.expiryDate || ''
    });
    setShowNotificationsModal(true);
  };

  const handleNotificationSubmit = async () => {
    try {
      if (notificationsModalMode === 'create') {
        const res = await axios.post(`${API_BASE_URL}/api/notifications`, notificationForm, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (res.data) {
          setShowNotificationsModal(false);
          fetchNotifications();
        }
      } else {
        await updateNotification();
      }
    } catch (err) {
      console.error('Notification operation error:', err);
    }
  };

  const updateNotification = async () => {
    const notificationId = currentNotification._id || currentNotification.id;
    
    try {
      const res = await axios.put(`${API_BASE_URL}/api/notifications/${notificationId}`, notificationForm, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (res.data) {
        setShowNotificationsModal(false);
        fetchNotifications();
      }
    } catch (err) {
      console.error('Update notification failed:', err);
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/notifications/${notificationId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      fetchNotifications();
    } catch (err) {
      console.error('Delete notification error:', err);
    }
  };

  const toggleNotificationStatus = async (notificationId, currentStatus) => {
    try {
      await axios.patch(`${API_BASE_URL}/api/notifications/${notificationId}/toggle`, 
        { isActive: !currentStatus },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            'Content-Type': 'application/json'
          }
        }
      );
      fetchNotifications();
    } catch (err) {
      console.error('Notification toggle error:', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return {
    notificationsData,
    notificationsLoading,
    showNotificationsModal,
    setShowNotificationsModal,
    notificationsModalMode,
    notificationForm,
    setNotificationForm,
    fetchNotifications,
    openCreateNotificationModal,
    openEditNotificationModal,
    handleNotificationSubmit,
    deleteNotification,
    toggleNotificationStatus
  };
};