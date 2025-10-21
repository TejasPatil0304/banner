import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Toast from './components/Toast';
import ConfirmationModal from './components/ConfirmationModal';
import Sidebar from './components/Sidebar';
import LoadingSpinner from './components/LoadingSpinner';
import { useNewsManagement } from './hooks/useNewsManagement';

export default function News() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState('news');

  const {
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
  } = useNewsManagement();

  // Client-side check for hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle tab navigation
  useEffect(() => {
    if (activeTab === 'banners') {
      router.push('/Dashboard');
    } else if (activeTab === 'notifications') {
      router.push('/Notifications');
    }
  }, [activeTab, router]);

  // Set active tab based on current route when component mounts
  useEffect(() => {
    setActiveTab('news');
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('loginTime');
    router.push('/');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col ml-64">
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/60 p-6 sticky top-0 z-40">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                बातम्या व्यवस्थापन
              </h1>
              <p className="text-gray-600 mt-1">सर्व बातम्यांचे व्यवस्थापन</p>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2.5 rounded-xl font-bold hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                लॉगआउट
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                  बातम्या व्यवस्थापन
                </h2>
                <button 
                  onClick={openCreateNewsModal}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  नवीन बातमी
                </button>
              </div>
              
              {newsLoading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-10 w-10 border-4 border-green-200 border-t-green-500"></div>
                  <span className="ml-3 text-gray-600">बातम्या लोड होत आहेत...</span>
                </div>
              ) : newsData.length > 0 ? (
                <div className="grid gap-4">
                  {newsData.map((news) => (
                    <div key={news.id || news._id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-900">{news.title || 'शीर्षक नाही'}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          news.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {news.isActive ? 'सक्रिय' : 'निष्क्रिय'}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{news.description || 'वर्णन उपलब्ध नाही'}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>तारीख: {news.publishDate || news.createdAt || 'N/A'}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => openEditNewsModal(news)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            एडिट
                          </button>
                          <button 
                            onClick={() => deleteNews(news.id || news._id)}
                            className="text-red-600 hover:text-red-800 font-medium"
                          >
                            डिलीट
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-5xl mb-3 opacity-60">📰</div>
                  <p className="text-lg font-semibold mb-2">कोणत्याही बातम्या उपलब्ध नाहीत</p>
                  <p className="text-gray-400 mb-4">पहिली बातमी तयार करून प्रारंभ करा</p>
                  <button 
                    onClick={openCreateNewsModal}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    पहिली बातमी तयार करा
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}