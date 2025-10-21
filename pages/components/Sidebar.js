import Link from 'next/link';
import { useRouter } from 'next/router';

const Sidebar = () => {
  const router = useRouter();
  const currentPath = router.pathname;

  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'डॅशबोर्ड', path: '/Dashboard' },
    { id: 'banners', icon: '🖼️', label: 'बॅनर', path: '/dashboard' },
    { id: 'news', icon: '📰', label: 'बातम्या', path: '/News' },
    { id: 'notifications', icon: '🔔', label: 'सूचना', path: '/Notifications' },
    { id: 'analytics', icon: '📈', label: 'विश्लेषण', path: '#' },
    { id: 'users', icon: '👥', label: 'वापरकर्ते', path: '#' },
    { id: 'settings', icon: '⚙️', label: 'सेटिंग्ज', path: '#' },
  ];

  // Determine active tab based on current path
  const getActiveTab = () => {
    if (currentPath === '/dashboard') return 'banners';
    if (currentPath === '/News') return 'news';
    if (currentPath === '/Notifications') return 'notifications';
    return 'banners';
  };

  const activeTab = getActiveTab();

  const handleTabClick = (item) => {
    if (item.path === '#') {
      return; // Disabled items
    }
    // Direct navigation without state
    router.push(item.path);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen p-4 flex flex-col fixed left-0 top-0 z-30">
      <div className="flex items-center gap-3 mb-8 p-4 border-b border-gray-200 pb-6">
        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
          कृ
        </div>
        <div>
          <h1 className="text-lg font-bold text-green-600">कृषी मार्केट</h1>
          <p className="text-gray-500 text-sm">एडमिन पॅनेल</p>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left group ${
              activeTab === item.id 
                ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-200 shadow-sm' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            } ${item.path === '#' ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
            disabled={item.path === '#'}
          >
            <span className={`text-xl transition-transform group-hover:scale-110 ${
              activeTab === item.id ? 'text-green-600' : 'text-gray-500'
            }`}>{item.icon}</span>
            <span className="font-medium">{item.label}</span>
            {activeTab === item.id && (
              <div className="ml-auto w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
            अ
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">अडमिन</p>
            <p className="text-xs text-gray-500">व्यवस्थापक</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;