import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9998] bg-white flex flex-col items-center justify-center">
      <div className="flex flex-col items-center px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/al-khuzi-logo-gold.png"
          alt="AL-KHUZI"
          width={650}
          height={505}
          loading="eager"
          className="h-24 sm:h-28 w-auto object-contain select-none"
        />
        <div className="mt-5 w-44 sm:w-52 h-[5px] rounded-full bg-[#EFE4D2] overflow-hidden relative">
          <div className="h-full rounded-full bg-gradient-to-r from-[#9C7A45] via-[#C8A662] to-[#9C7A45] animate-preloader-slide" />
        </div>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9C7A45]/80 select-none">
          LOADING...
        </p>
      </div>
    </div>
  );
}
