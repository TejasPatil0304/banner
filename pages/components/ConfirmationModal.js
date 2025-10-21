const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = "होय", cancelText = "नाही", type = "warning" }) => {
  if (!isOpen) return null;

  const buttonColors = {
    warning: 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
    success: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
  };

  const icons = {
    warning: '⚠️',
    danger: '❌',
    success: '✅'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform animate-scale-in">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{icons[type]}</span>
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          </div>
          <p className="text-gray-600">{message}</p>
        </div>
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 transition-all font-medium shadow-sm"
          >
            {cancelText}
          </button>
          <button 
            onClick={onConfirm}
            className={`flex-1 px-4 py-3 text-white rounded-xl transition-all font-medium shadow-sm hover:shadow-md ${buttonColors[type]}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;