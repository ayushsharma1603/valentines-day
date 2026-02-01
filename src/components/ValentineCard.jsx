"use client";
import React, { useState, useRef } from "react";

export default function ValentineCard() {
  const [yesScale, setYesScale] = useState(1);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [showSuccess, setShowSuccess] = useState(false);
  const noRef = useRef(null);
  const cardRef = useRef(null);

  const handleYes = () => {
    setShowSuccess(true);
  };

  const trackCursor = e => {
    if (!noRef.current || !cardRef.current) return;

    const cardRect = cardRef.current.getBoundingClientRect();
    const rect = noRef.current.getBoundingClientRect();

    // cursor position only inside card
    const cursorX = e.clientX;
    const cursorY = e.clientY;

    const btnX = rect.left + rect.width / 2;
    const btnY = rect.top + rect.height / 2;

    const dx = btnX - cursorX;
    const dy = btnY - cursorY;

    const distance = Math.hypot(dx, dy);
    const SAFE_DISTANCE = 100;

    if (distance < SAFE_DISTANCE) {
      setYesScale(prev => prev + 0.04);

      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * (SAFE_DISTANCE - distance);
      const moveY = Math.sin(angle) * (SAFE_DISTANCE - distance);

      setNoPosition(prev => ({
        x: prev.x + moveX,
        y: prev.y + moveY,
      }));
    }
  };

  return (
    <div className="min-h-screen flex items-center overflow-hidden justify-center bg-pink-200">
      <div
        ref={cardRef}
        onMouseMove={trackCursor}
        className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-[600px] text-center relative overflow-visible"
      >
        {/* SUCCESS VIEW */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-out
      ${showSuccess ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}
    `}
        >
          <h1 className="text-2xl font-bold text-pink-600 mb-6">
            Yay I knew it !!!!
          </h1>

          <div className="flex items-center my-10 justify-center w-full">
            <img className="w-40 h-40" src="/success.gif" />
          </div>

          <h1 className="text-2xl font-bold text-pink-600 mb-6">
            Love you so much!
          </h1>
        </div>

        {/* QUESTION VIEW */}
        <div
          className={`transition-all duration-700 ease-out
      ${showSuccess ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}
    `}
        >
          <h1 className="text-2xl font-bold text-pink-600 mb-6">
            Will you be my Valentine? 💝
          </h1>

          <div className="flex items-center my-10 justify-center w-full">
            <img className="rounded-full w-40 h-40" src="/valetine.gif" />
          </div>

          <div className="flex justify-between gap-6 relative">
            {/* YES */}
            <button
              onClick={handleYes}
              style={{ transform: `scale(${yesScale})` }}
              className="px-6 py-2 rounded-xl bg-pink-600 text-white font-semibold transition-transform duration-200"
            >
              Yes
            </button>

            {/* NO */}
            <button
              ref={noRef}
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
              }}
              className="px-6 py-2 rounded-xl bg-pink-300 text-pink-900 font-semibold transition-transform duration-75"
            >
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
