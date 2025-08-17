const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-[#212A3D] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-[#EFF5E4] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <div className="absolute inset-0 w-16 h-16 border-2 border-[#EFF5E4]/30 border-b-transparent rounded-full animate-spin mx-auto mt-1 ml-1"></div>
        </div>
        <div className="text-[#EFF5E4] text-2xl font-light tracking-widest animate-pulse">
          Loading Portfolio
        </div>
        <div className="mt-4 flex justify-center space-x-1">
          <div className="w-2 h-2 bg-[#EFF5E4] rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-[#EFF5E4] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-[#EFF5E4] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;