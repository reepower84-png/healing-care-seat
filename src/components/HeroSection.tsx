"use client";

import Image from "next/image";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block bg-primary/20 text-primary-light px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              좌욕의 원리에서 착안한 새로운 착석 케어
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 animate-fade-in-up delay-100">
              하루 8시간,
              <br />
              <span className="text-primary">당신의 몸은</span>
              <br />
              압박받고 있습니다.
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-in-up delay-200">
              앉아있는 시간이 길다면, 불편함은 이미 시작된 상태입니다.
              <br className="hidden sm:block" />
              방석을 바꾸는 것이 아니라{" "}
              <strong className="text-white">
                앉아있는 환경을 바꾸는 선택
              </strong>
              입니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
              <button
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary-dark text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all animate-pulse-glow cursor-pointer"
              >
                무료 상담 신청하기
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("solution")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="border-2 border-white/30 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:bg-white/10 transition-all cursor-pointer"
              >
                제품 알아보기
              </button>
            </div>
          </div>

          {/* Product Visual */}
          <div className="flex justify-center animate-fade-in-up delay-200">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />

              {/* Product Image */}
              <div className="relative w-full h-full bg-gradient-to-br from-white/10 to-white/5 rounded-3xl border border-white/20 flex items-center justify-center p-6 backdrop-blur-sm">
                <Image
                  src="/KakaoTalk_20240801_143726355_01-removebg-preview.png"
                  alt="힐링케어 시트 제품 이미지"
                  width={400}
                  height={400}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 animate-fade-in-up delay-400">
          {[
            {
              icon: "🔴",
              title: "원적외선 케어",
              desc: "체온과 유사한 원적외선으로 깊은 케어",
            },
            {
              icon: "🛡️",
              title: "중심 압박 완화 설계",
              desc: "돌출 구조로 민감 부위 압박 최소화",
            },
            {
              icon: "🔄",
              title: "순환 케어 구조",
              desc: "혈류 순환에 도움을 주는 설계",
            },
          ].map((point) => (
            <div
              key={point.title}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center"
            >
              <div className="text-3xl mb-3">{point.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">
                {point.title}
              </h3>
              <p className="text-gray-300 text-sm">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
