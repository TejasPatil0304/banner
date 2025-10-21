const Toast = ({ message, type = 'success', onClose }) => {
  const bgColor = {
    success: 'bg-gradient-to-r from-green-500 to-green-600',
    error: 'bg-gradient-to-r from-red-500 to-red-600',
    warning: 'bg-gradient-to-r from-orange-500 to-orange-600',
    info: 'bg-gradient-to-r from-blue-500 to-blue-600'
  };

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  };

  const titles = {
    success: 'यशस्वी',
    error: 'त्रुटी',
    warning: 'सावधान',
    info: 'माहिती'
  };

  return (
    <div className={`fixed top-4 right-4 ${bgColor[type]} text-white p-4 rounded-xl shadow-2xl flex items-start gap-3 animate-slide-in z-50 min-w-80 max-w-md border-l-4 ${type === 'success' ? 'border-l-green-300' : type === 'error' ? 'border-l-red-300' : type === 'warning' ? 'border-l-orange-300' : 'border-l-blue-300'}`}>
      <div className="flex-shrink-0 text-xl mt-0.5">
        {icons[type]}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-sm mb-1">{titles[type]}</h4>
        <p className="text-sm opacity-90">{message}</p>
      </div>
      <button 
        onClick={onClose}
        className="flex-shrink-0 text-white hover:text-gray-200 text-lg font-bold transition-colors"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;