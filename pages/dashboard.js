import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Toast from './components/Toast';
import ConfirmationModal from './components/ConfirmationModal';
import Sidebar from './components/Sidebar';
import LoadingSpinner from './components/LoadingSpinner';
import BannerModal from './components/BannerModal';
import { useBannerManagement } from './hooks/useBannerManagement';

export default function Dashboard() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  
  const {
    // Banner State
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
    
    // Banner Functions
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
  } = useBannerManagement();

  // Client-side check for hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Render Banners Tab
  const renderBanners = () => (
    <>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="text-2xl font-bold text-gray-900">{stats.totalBanners}</div>
              <div className="text-gray-600 text-xs mt-1">एकूण बॅनर</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-base shadow-lg">
              🖼️
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="text-2xl font-bold text-green-600">{stats.activeBanners}</div>
              <div className="text-gray-600 text-xs mt-1">सक्रिय बॅनर</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-base shadow-lg">
              ✅
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="text-2xl font-bold text-purple-600">{stats.totalViews.toLocaleString()}</div>
              <div className="text-gray-600 text-xs mt-1">एकूण दृश्ये</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-base shadow-lg">
              👁️
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="text-2xl font-bold text-orange-600">{stats.totalClicks}</div>
              <div className="text-gray-600 text-xs mt-1">एकूण क्लिक</div>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-base shadow-lg">
              🎯
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 mb-4 p-4 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-900 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
            सर्व बॅनर ({filteredBanners.length})
          </h2>
          <label className="flex items-center gap-2 text-xs text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <input
              type="checkbox"
              checked={showInactiveBanners}
              onChange={(e) => setShowInactiveBanners(e.target.checked)}
              className="rounded border-gray-300 text-green-500 focus:ring-green-500"
            />
            <span className="group-hover:text-gray-900 transition-colors">निष्क्रिय बॅनर दाखवा</span>
          </label>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={openCreateModal}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 group text-sm" 
          >
            <span className="text-base group-hover:scale-110 transition-transform">➕</span>
            नवीन बॅनर
          </button>
          <button 
            onClick={fetchBanners}
            disabled={bannersLoading}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:from-gray-400 disabled:to-gray-500 disabled:transform-none flex items-center gap-2 group text-sm" 
          >
            {isClient ? (
              <span className="text-base group-hover:rotate-180 transition-transform">
                {bannersLoading ? '⏳' : '🔄'}
              </span>
            ) : (
              <span className="text-base">🔄</span>
            )}
            रिफ्रेश
          </button>
        </div>
      </div>

      {/* Banners Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">पूर्वावलोकन</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">शीर्षक</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">उपशीर्षक</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">बॅज</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">क्रम</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">विश्लेषण</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">क्रिया</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bannersLoading ? (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="animate-spin rounded-full h-10 w-10 border-4 border-green-200 border-t-green-500 mb-3"></div>
                      <span className="text-gray-600 text-base">बॅनर लोड होत आहेत...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredBanners.length > 0 ? (
                filteredBanners.map((banner, index) => (
                  <tr key={banner._id || banner.id} className="hover:bg-green-50/50 transition-colors group">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900">
                      <div className="w-7 h-7 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-xs shadow-md">
                        {index + 1}
                      </div>
                    </td>
                    
                    {/* Preview */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div 
                        className="w-14 h-8 rounded-lg flex items-center justify-center text-white text-base shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                        style={{ 
                          background: banner.gradientColors 
                            ? `linear-gradient(135deg, ${banner.gradientColors[0]}, ${banner.gradientColors[1]})`
                            : banner.backgroundColor 
                            ? banner.backgroundColor
                            : 'linear-gradient(135deg, #667eea, #764ba2)'
                        }}
                      >
                        {banner.emoji || banner.icon || '🎯'}
                      </div>
                    </td>
                    
                    {/* Title */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {banner.title || '—'}
                    </td>
                    
                    {/* Subtitle */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                      {banner.subtitle || banner.description || '—'}
                    </td>
                    
                    {/* Badge */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      {banner.badge ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm">
                          {banner.badge}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    
                    {/* Order */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center gap-1 bg-gray-100 rounded-md p-1 w-fit">
                        <button 
                          onClick={() => moveBannerOrder(banner._id || banner.id, 'up')}
                          disabled={index === 0}
                          className="p-1 rounded-md bg-white shadow-sm hover:bg-green-50 hover:text-green-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white text-xs" 
                          title="वर सरकवा"
                        >
                          ⬆️
                        </button>
                        <span className="mx-1 font-bold text-gray-700 min-w-5 text-center text-xs">{banner.order || banner.position || index + 1}</span>
                        <button 
                          onClick={() => moveBannerOrder(banner._id || banner.id, 'down')}
                          disabled={index === filteredBanners.length - 1}
                          className="p-1 rounded-md bg-white shadow-sm hover:bg-green-50 hover:text-green-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white text-xs" 
                          title="खाली सरकवा"
                        >
                          ⬇️
                        </button>
                      </div>
                    </td>
                    
                    {/* Analytics */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="space-y-1 min-w-28">
                        <div className="flex justify-between gap-2 items-center bg-blue-50 rounded-md px-2 py-1 text-xs">
                          <span className="text-gray-500">दृश्ये:</span>
                          <span className="font-bold text-blue-600">{banner.views || banner.impressions || 0}</span>
                        </div>
                        <div className="flex justify-between gap-2 items-center bg-green-50 rounded-md px-2 py-1 text-xs">
                          <span className="text-gray-500">क्लिक:</span>
                          <span className="font-bold text-green-600">{banner.clicks || 0}</span>
                        </div>
                        <div className="flex justify-between gap-2 items-center bg-purple-50 rounded-md px-2 py-1 text-xs">
                          <span className="text-gray-500">CTR:</span>
                          <span className="font-bold text-purple-600">{calculateCTR(banner.views || banner.impressions, banner.clicks)}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* Actions with Corrected Toggle Switch */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex gap-2 items-center">
                        {/* Toggle Switch for Status - Corrected Direction */}
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={banner.isActive}
                            onChange={() => toggleBannerStatus(banner._id || banner.id, banner.isActive)}
                            className="sr-only peer"
                          />
                          <div className={`w-10 h-5 rounded-full peer relative transition-colors duration-300 ${
                            banner.isActive 
                              ? 'bg-green-500' 
                              : 'bg-red-500'
                          }`}>
                            <div className={`absolute top-[2px] bg-white w-4 h-4 rounded-full transition-transform duration-300 ${
                              banner.isActive 
                                ? 'left-[22px]'  // Right side for active
                                : 'left-[2px]'   // Left side for inactive
                            }`}></div>
                          </div>
                        </label>

                        {/* Edit Button */}
                        <button 
                          onClick={() => openEditModal(banner)}
                          className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg flex items-center justify-center hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg transform hover:scale-110 group text-xs" 
                          title="एडिट करा"
                        >
                          <span className="group-hover:scale-110 transition-transform">✏️</span>
                        </button>

                        {/* Delete Button */}
                        <button 
                          onClick={() => deleteBanner(banner._id || banner.id)}
                          className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg flex items-center justify-center hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg transform hover:scale-110 group text-xs"
                          title="डिलीट करा"
                        >
                          <span className="group-hover:scale-110 transition-transform">🗑️</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <div className="text-gray-500">
                      <div className="text-5xl mb-3 opacity-60">🎯</div>
                      <p className="text-lg font-semibold mb-2">कोणतेही बॅनर उपलब्ध नाहीत</p>
                      <p className="text-gray-400 mb-4 text-sm">पहिला बॅनर तयार करून प्रारंभ करा</p>
                      <button 
                        onClick={openCreateModal}
                        className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 mx-auto group text-sm" 
                      >
                        <span className="text-base group-hover:scale-110 transition-transform">➕</span>
                        पहिला बॅनर तयार करा
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-64">
        {toast.show && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => showToast('', 'success')} 
          />
        )}

        <ConfirmationModal
          isOpen={confirmModal.show}
          onClose={closeConfirmation}
          onConfirm={() => {
            confirmModal.onConfirm?.();
            closeConfirmation();
          }}
          title={confirmModal.title}
          message={confirmModal.message}
          type={confirmModal.type}
        />

        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/60 p-6 sticky top-0 z-40">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                बॅनर व्यवस्थापन
              </h1>
              <p className="text-gray-600 mt-1">सर्व बॅनरचे व्यवस्थापन</p>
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
            {renderBanners()}
          </div>
        </div>

        <BannerModal
          showBannerModal={showBannerModal}
          setShowBannerModal={setShowBannerModal}
          modalMode={modalMode}
          bannerForm={bannerForm}
          setBannerForm={setBannerForm}
          handleBannerSubmit={handleBannerSubmit}
        />
      </div>
    </div>
  );
}