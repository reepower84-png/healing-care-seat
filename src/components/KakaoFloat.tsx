"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function KakaoFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="http://pf.kakao.com/_GJQxmb/chat"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카카오톡 상담"
      className="fixed bottom-28 lg:bottom-8 right-4 md:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all overflow-hidden"
    >
      <Image
        src="/카톡_원형_로고.png"
        alt="카카오톡 상담"
        width={64}
        height={64}
        className="w-full h-full object-cover"
      />
    </a>
  );
}
