"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function PurchaseSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const totalSeconds =
          prev.hours * 3600 + prev.minutes * 60 + prev.seconds - 1;
        if (totalSeconds <= 0) {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
        return {
          hours: Math.floor(totalSeconds / 3600),
          minutes: Math.floor((totalSeconds % 3600) / 60),
          seconds: totalSeconds % 60,
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="purchase" className="py-20 md:py-28 bg-navy">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Special Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 mb-6">
            지금이{" "}
            <span className="text-primary">가장 좋은 기회</span>입니다
          </h2>
          <p className="text-gray-400 text-lg">
            한정 수량 특별 할인가로 만나보세요.
          </p>
        </div>

        {/* Timer */}
        <div className="flex justify-center gap-4 mb-12">
          {[
            { val: timeLeft.hours, label: "시간" },
            { val: timeLeft.minutes, label: "분" },
            { val: timeLeft.seconds, label: "초" },
          ].map((t) => (
            <div key={t.label} className="text-center">
              <div className="bg-primary/20 rounded-xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-2">
                <span className="text-primary text-2xl sm:text-3xl font-black">
                  {String(t.val).padStart(2, "0")}
                </span>
              </div>
              <span className="text-gray-400 text-sm">{t.label}</span>
            </div>
          ))}
        </div>

        {/* Pricing Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl mx-auto mb-12">
          {/* FOMO Banner */}
          <div className="bg-red-500 text-white text-center py-3 font-bold text-sm">
            🔥 오늘 한정 특별가 · 남은 수량 37개
          </div>

          {/* Product Image */}
          <div className="px-8 pt-8 md:px-12 md:pt-12">
            <Image
              src="/20260330_171652.jpg"
              alt="힐링케어 시트 제품"
              width={600}
              height={400}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-black text-navy mb-2">
                힐링케어 시트 프리미엄
              </h3>
              <p className="text-gray-500">
                원적외선 돌출 구조 기능성 좌석 케어 방석
              </p>
            </div>

            {/* Price */}
            <div className="text-center mb-8">
              <div className="text-gray-400 line-through text-xl mb-1">
                정가 248,000원
              </div>
              <div className="flex items-center justify-center gap-3">
                <span className="bg-red-500 text-white font-black text-lg px-3 py-1 rounded-lg">
                  20% OFF
                </span>
                <span className="text-3xl sm:text-4xl md:text-5xl font-black text-navy">
                  198,000
                  <span className="text-base sm:text-xl">원</span>
                </span>
              </div>
              <p className="text-primary font-semibold mt-2">
                50,000원 할인 적용가
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {[
                "원적외선 방출 특수 소재 적용",
                "옥구 돌출 구조 설계",
                "3중 압력 분산 시스템",
                "항균·탈취 기능성 커버",
                "3일 체험 후 불만족 시 전액 환불",
                "무료 배송 (주문 후 1~2일 이내 발송)",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={scrollToContact}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black text-xl py-5 rounded-xl shadow-lg transition-all animate-pulse-glow cursor-pointer"
            >
              지금 바로 구매 문의하기
            </button>

            {/* Risk Reversal */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span>🛡️</span>
                <span>3일 체험 환불</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🚚</span>
                <span>무료 배송</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📦</span>
                <span>안전 포장</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { icon: "🔒", text: "안전결제" },
            { icon: "📋", text: "시험성적서 보유" },
            { icon: "🏭", text: "국내 생산" },
            { icon: "💯", text: "품질 보증" },
          ].map((badge) => (
            <div
              key={badge.text}
              className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
            >
              <div className="text-2xl mb-2">{badge.icon}</div>
              <div className="text-gray-400 text-sm">{badge.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
