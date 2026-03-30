"use client";

export default function SolutionSection() {
  return (
    <section id="solution" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Solution
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            좌욕의 원리에서 착안한
            <br />
            <span className="text-primary">3중 케어 구조</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            단순한 방석이 아닙니다. 과학적 설계로 앉아있는 환경 자체를 바꿉니다.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: (
                <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="2">
                  <circle cx="24" cy="24" r="18" />
                  <path d="M24 12v24M12 24h24" />
                  <circle cx="24" cy="24" r="6" strokeDasharray="4 2" />
                </svg>
              ),
              title: "옥구 돌출 구조",
              desc: "중심부 돌출 설계로 원적외선이 민감 부위에 가깝게 닿아 케어 효과를 극대화합니다. 직접적인 압박 없이 케어를 돕는 구조입니다.",
              detail: "특허 출원 설계",
            },
            {
              icon: (
                <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="2">
                  <path d="M8 24c0-8 6-16 16-16s16 8 16 16" />
                  <path d="M12 24c0-6 5-12 12-12s12 6 12 12" strokeDasharray="4 2" />
                  <path d="M16 24c0-4 3.5-8 8-8s8 4 8 8" />
                  <path d="M20 36l4-12 4 12" />
                </svg>
              ),
              title: "원적외선 작동 원리",
              desc: "인체 체온과 유사한 파장대의 원적외선을 방출하여 심부 온열감을 전달합니다. 체내 깊숙이 온기가 전달되어 순환 케어에 도움을 줄 수 있습니다.",
              detail: "4~14μm 파장대 방출",
            },
            {
              icon: (
                <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="2">
                  <path d="M6 36h36" />
                  <path d="M10 36V28a4 4 0 014-4h20a4 4 0 014 4v8" />
                  <circle cx="24" cy="20" r="4" />
                  <path d="M16 28h16" strokeDasharray="3 2" />
                </svg>
              ),
              title: "압력 분산 설계",
              desc: "체중을 넓은 면적에 고르게 분산시켜 특정 부위에 가해지는 압박을 최소화합니다. 장시간 착석에도 쾌적한 착석감을 유지합니다.",
              detail: "체압 분산 최적화",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-warm-gray rounded-2xl p-8 border border-warm-border card-hover"
            >
              <div className="mb-6">{feature.icon}</div>
              <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
                {feature.detail}
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Structure Diagram */}
        <div className="bg-navy rounded-3xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-black text-center mb-10">
            일반 방석 vs <span className="text-primary">힐링케어 시트</span>{" "}
            구조 비교
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Normal Cushion */}
            <div className="bg-white/10 rounded-2xl p-6 md:p-8">
              <h4 className="text-lg font-bold text-gray-300 mb-6 text-center">
                일반 방석
              </h4>
              <div className="flex flex-col items-center gap-4">
                <div className="w-full h-16 bg-gray-500/30 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-500">
                  <span className="text-gray-400 text-sm">평면 구조</span>
                </div>
                <div className="space-y-2 w-full text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-red-400">✕</span> 전면 압박 발생
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-red-400">✕</span> 원적외선 없음
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-red-400">✕</span> 압력 분산 미흡
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-red-400">✕</span> 시간 경과 시 불편
                  </div>
                </div>
              </div>
            </div>

            {/* Healing Care Seat */}
            <div className="bg-primary/20 rounded-2xl p-6 md:p-8 border border-primary/30">
              <h4 className="text-lg font-bold text-primary mb-6 text-center">
                힐링케어 시트
              </h4>
              <div className="flex flex-col items-center gap-4">
                <div className="w-full h-16 bg-primary/20 rounded-xl flex items-center justify-center border-2 border-primary/40 relative overflow-hidden">
                  <div className="absolute w-8 h-8 bg-primary/40 rounded-full top-0 left-1/2 -translate-x-1/2 translate-y-1" />
                  <span className="text-primary text-sm font-medium relative z-10">
                    돌출 구조 + 원적외선
                  </span>
                </div>
                <div className="space-y-2 w-full text-sm">
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-primary">✓</span> 민감부위 압박 최소화
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-primary">✓</span> 원적외선 심부 케어
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-primary">✓</span> 3중 압력 분산 설계
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-primary">✓</span> 장시간 쾌적 착석
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
