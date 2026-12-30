import React from "react";
import { ImageIcon } from "lucide-react";

export function ProductImagePlaceholder({
  label = "Image Coming Soon",
  compact = false,
  className = "",
}: {
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF7F0] via-[#F5EDE0] to-[#EFE4D2]/70 text-[#9C7A45] select-none ${className}`}
    >
      <div
        className={`rounded-full bg-white/80 border border-[#D4B98A]/50 flex items-center justify-center shadow-2xs ${
          compact ? "w-7 h-7" : "w-12 h-12 mb-2"
        }`}
      >
        <ImageIcon
          className={`${compact ? "w-3.5 h-3.5" : "w-5 h-5"} text-[#9C7A45]/75`}
        />
      </div>
      {!compact && (
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9C7A45]/75 px-2 text-center">
          {label}
        </span>
      )}
    </div>
  );
}
