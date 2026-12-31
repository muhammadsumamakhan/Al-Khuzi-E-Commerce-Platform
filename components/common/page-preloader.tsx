"use client";

import React, { useEffect, useState } from "react";

export function PagePreloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let minTimeElapsed = false;
    let pageLoaded = document.readyState === "complete";
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      setFading(true);
      window.setTimeout(() => {
        setVisible(false);
      }, 360);
    };

    const tryDismiss = () => {
      if (minTimeElapsed && pageLoaded) {
        dismiss();
      }
    };

    const minTimer = window.setTimeout(() => {
      minTimeElapsed = true;
      tryDismiss();
    }, 850);

    // Safety cap so preloader never hangs on slow third-party resources
    const maxTimer = window.setTimeout(() => {
      dismiss();
    }, 1800);

    const handleLoad = () => {
      pageLoaded = true;
      tryDismiss();
    };

    if (!pageLoaded) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading AL-KHUZI"
      role="status"
      className={`fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center transition-opacity duration-300 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center px-6">
        {/* Golden Arabic Calligraphy Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/al-khuzi-logo-gold.png"
          alt="AL-KHUZI"
          width={650}
          height={505}
          loading="eager"
          decoding="sync"
          className="h-24 sm:h-28 w-auto object-contain select-none"
        />

        {/* Sleek Champagne Gold Progress Bar */}
        <div className="mt-5 w-44 sm:w-52 h-[5px] rounded-full bg-[#EFE4D2] overflow-hidden relative">
          <div className="h-full rounded-full bg-gradient-to-r from-[#9C7A45] via-[#C8A662] to-[#9C7A45] animate-preloader-slide" />
        </div>

        {/* Subtle LOADING... Label */}
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9C7A45]/80 select-none">
          LOADING...
        </p>
      </div>
    </div>
  );
}
