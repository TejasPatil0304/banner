import { useState, useEffect } from 'react';

const BannerModal = ({ 
  showBannerModal, 
  setShowBannerModal, 
  modalMode, 
  bannerForm, 
  setBannerForm, 
  handleBannerSubmit 
}) => {
  const [selectedEmoji, setSelectedEmoji] = useState(bannerForm.emoji || '🔥');
  const [selectedGradient, setSelectedGradient] = useState(bannerForm.gradientColors || ['#FF5722', '#FF7043']);

  const emojis = ['🔥', '🎯', '🚀', '⭐', '💎', '🎨', '🌈', '✨', '🎉', '💡', '📱', '🛒'];
  
  const gradients = [
    { name: 'Orange', colors: ['#FF5722', '#FF7043'] },
    { name: 'Blue', colors: ['#2196F3', '#21CBF3'] },
    { name: 'Green', colors: ['#4CAF50', '#8BC34A'] },
    { name: 'Purple', colors: ['#9C27B0', '#E91E63'] },
    { name: 'Teal', colors: ['#009688', '#4DB6AC'] },
    { name: 'Red', colors: ['#F44336', '#FF9800'] },
    { name: 'Indigo', colors: ['#3F51B5', '#7986CB'] },
    { name: 'Pink', colors: ['#E91E63', '#F06292'] }
  ];

  useEffect(() => {
    if (showBannerModal) {
      setSelectedEmoji(bannerForm.emoji || '🔥');
      setSelectedGradient(bannerForm.gradientColors || ['#FF5722', '#FF7043']);
    }
  }, [showBannerModal, bannerForm]);

  const handleEmojiSelect = (emoji) => {
    setSelectedEmoji(emoji);
    setBannerForm({ ...bannerForm, emoji });
  };

  const handleGradientSelect = (colors) => {
    setSelectedGradient(colors);
    setBannerForm({ ...bannerForm, gradientColors: colors });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleBannerSubmit();
  };

  if (!showBannerModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white shrink-0">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold font-sans">
              {modalMode === 'create' ? 'नवीन बॅनर तयार करा' : 'बॅनर संपादित करा'}
            </h2>
            <button 
              onClick={() => setShowBannerModal(false)}
              className="text-white hover:text-gray-200 text-xl transition-all"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Compact Preview Section */}
        <div className="p-4 border-b border-gray-200 bg-gray-50 shrink-0">
          <div 
            className="w-full h-20 rounded-xl flex items-center justify-between p-4 text-white shadow-lg"
            style={{ 
              background: `linear-gradient(135deg, ${selectedGradient[0]}, ${selectedGradient[1]})`
            }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl bg-white bg-opacity-20 p-2 rounded-xl">
                {selectedEmoji}
              </div>
              <div className="flex flex-col">
                <h4 className="text-sm font-bold font-sans leading-tight">
                  {bannerForm.title || 'बॅनर शीर्षक'}
                </h4>
                <p className="text-white text-opacity-90 text-xs font-sans">
                  {bannerForm.subtitle || 'उपशीर्षक'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {bannerForm.badge && (
                <span className="bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded-full text-xs font-bold font-sans">
                  {bannerForm.badge}
                </span>
              )}
              <button className="bg-white text-gray-800 px-3 py-1 rounded-lg text-xs font-bold font-sans hover:bg-gray-100 transition-all">
                {bannerForm.buttonText || 'बटण'}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Form Section */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-sans">
                    शीर्षक *
                  </label>
                  <input
                    type="text"
                    required
                    value={bannerForm.title}
                    onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm font-sans"
                    placeholder="बॅनरचे शीर्षक"
                  />
                </div>

                {/* Subtitle */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-sans">
                    उपशीर्षक
                  </label>
                  <textarea
                    value={bannerForm.subtitle}
                    onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none text-sm font-sans"
                    placeholder="बॅनरचे उपशीर्षक"
                  />
                </div>

                {/* Badge */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-sans">
                    बॅज टेक्स्ट
                  </label>
                  <input
                    type="text"
                    value={bannerForm.badge}
                    onChange={(e) => setBannerForm({ ...bannerForm, badge: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm font-sans"
                    placeholder="NEW, SALE, OFFER"
                  />
                </div>

                {/* Button Text */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-sans">
                    बटण मजकूर
                  </label>
                  <input
                    type="text"
                    value={bannerForm.buttonText}
                    onChange={(e) => setBannerForm({ ...bannerForm, buttonText: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm font-sans"
                    placeholder="बटणावरील मजकूर"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Emoji Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    इमोजी निवडा
                  </label>
                  <div className="grid grid-cols-6 gap-1">
                    {emojis.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => handleEmojiSelect(emoji)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all ${
                          selectedEmoji === emoji 
                            ? 'bg-green-500 text-white shadow-md' 
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        {emoji}
                    </button>
                    ))}
                  </div>
                </div>

                {/* Gradient Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-sans">
                    रंग संयोजन
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {gradients.map((gradient, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleGradientSelect(gradient.colors)}
                        className={`h-8 rounded-lg transition-all ${
                          JSON.stringify(selectedGradient) === JSON.stringify(gradient.colors) 
                            ? 'ring-2 ring-green-500 ring-offset-1' 
                            : 'hover:ring-1 hover:ring-gray-300'
                        }`}
                        style={{ 
                          background: `linear-gradient(135deg, ${gradient.colors[0]}, ${gradient.colors[1]})`
                        }}
                        title={gradient.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Target URL - Not Required */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 font-sans">
                    लिंक URL (ऐच्छिक)
                  </label>
                  <input
                    type="text"
                    value={bannerForm.targetUrl}
                    onChange={(e) => setBannerForm({ ...bannerForm, targetUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm font-sans"
                    placeholder="https://example.com किंवा कोणताही text"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    URL किंवा कोणताही text असू शकतो
                  </p>
                </div>

                {/* Status */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 font-sans">
                    <input
                      type="checkbox"
                      checked={bannerForm.isActive}
                      onChange={(e) => setBannerForm({ ...bannerForm, isActive: e.target.checked })}
                      className="rounded border-gray-300 text-green-500 focus:ring-green-500"
                    />
                    <span>बॅनर सक्रिय करा</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 mt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setShowBannerModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all text-sm font-sans"
              >
                रद्द करा
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all text-sm font-sans"
              >
                {modalMode === 'create' ? 'बॅनर तयार करा' : 'जतन करा'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BannerModal;