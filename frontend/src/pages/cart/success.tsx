import React, { useState, useEffect } from "react";
import { CheckCircle, ArrowLeft, Package, Clock } from "lucide-react";

const AnimatedTick = ({
  onComplete,
  title = "Order Placed Successfully!",
  subtitle = "Thank you for your purchase",
  autoNavigate = true,
  navigationDelay = 5000,
}) => {
  const [showTick, setShowTick] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const tickTimer = setTimeout(() => setShowTick(true), 300);
    const contentTimer = setTimeout(() => setShowContent(true), 1200);
    const particlesTimer = setTimeout(() => setShowParticles(true), 800);

    let navigationTimer;
    if (autoNavigate && onComplete) {
      navigationTimer = setTimeout(onComplete, navigationDelay);
    }

    return () => {
      clearTimeout(tickTimer);
      clearTimeout(contentTimer);
      clearTimeout(particlesTimer);
      if (navigationTimer) clearTimeout(navigationTimer);
    };
  }, [autoNavigate, navigationDelay, onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 flex items-center justify-center p-4">
      {showParticles && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <div className="w-2 h-2 bg-[#0071CE]/60 rounded-full opacity-60"></div>
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 text-center">
        <div
          className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl
          border border-white/20 max-w-md mx-auto transform transition-all duration-1000 ease-out
          ${showContent ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
        >
          <div className="relative mb-8">
            <div
              className={`w-24 h-24 mx-auto rounded-full bg-[#0071CE]
              flex items-center justify-center shadow-lg transform transition-all duration-700 ease-out
              ${showTick ? "scale-100 rotate-0" : "scale-0 rotate-180"}`}
            >
              <CheckCircle
                className={`w-12 h-12 text-white transform transition-all duration-500 ease-out delay-300
                ${showTick ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
              />
            </div>

            <div
              className={`absolute inset-0 w-24 h-24 mx-auto rounded-full border-4 border-[#FFC120]
              transform transition-all duration-1000 ease-out
              ${showTick ? "scale-150 opacity-0" : "scale-100 opacity-100"}`}
            ></div>

            <div
              className={`absolute inset-0 w-24 h-24 mx-auto rounded-full border-2 border-[#80BFFF]
              transform transition-all duration-1000 ease-out delay-200
              ${showTick ? "scale-200 opacity-0" : "scale-100 opacity-100"}`}
            ></div>
          </div>

          <div
            className={`transform transition-all duration-800 ease-out delay-500
            ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
              {title}
            </h1>
            <p className="text-gray-600 mb-6 text-lg">{subtitle}</p>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#0071CE]" />
                  <span>
                    Order ID: #ORD-
                    {Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-[#0071CE]" />
                <span>Estimated delivery: 3‑5 business days</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={onComplete}
                className="w-full bg-[#0071CE] hover:bg-[#005DAA] text-white py-3 px-6 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                Continue Shopping
              </button>

              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4 text-[#0071CE]" />
                View Order Details
              </button>
            </div>
          </div>
        </div>

        {autoNavigate && (
          <div
            className={`mt-6 text-sm text-gray-500 transform transition-all duration-500 delay-1000
            ${showContent ? "opacity-100" : "opacity-0"}`}
          >
            Redirecting to cart in {Math.ceil(navigationDelay / 1000)} seconds…
          </div>
        )}
      </div>
    </div>
  );
};

export default AnimatedTick;
