const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
    <div className="text-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-green-200 rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-4 border-green-500 rounded-full animate-ping"></div>
      </div>
      <p className="mt-4 text-green-600 font-medium">कृषी मार्केट लोड होत आहे...</p>
    </div>
  </div>
);

export default LoadingSpinner;