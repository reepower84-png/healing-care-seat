"use client";

export default function ScenarioSection() {
  const scenarios = [
    {
      icon: "🏢",
      title: "사무실",
      desc: "하루 종일 회의와 업무에 집중해야 하는 사무실. 의자 위에 올려두면 자연스럽게 원적외선 케어가 시작됩니다.",
      benefit: "업무 집중력 향상에 도움",
      visual: "bg-gradient-to-br from-blue-100 to-blue-50",
    },
    {
      icon: "🚗",
      title: "차량 운전석",
      desc: "장거리 운전, 택시·버스 기사님. 운전석에 설치하면 운전 중에도 쾌적한 착석 환경을 유지할 수 있습니다.",
      benefit: "장거리 운전 피로감 완화에 도움",
      visual: "bg-gradient-to-br from-green-100 to-green-50",
    },
    {
      icon: "🏠",
      title: "재택근무",
      desc: "집에서 오래 앉아 일하는 재택근무자. 거실 의자, 바닥 좌식 어디든 활용 가능합니다.",
      benefit: "편안한 재택 환경 조성",
      visual: "bg-gradient-to-br from-amber-100 to-amber-50",
    },
    {
      icon: "📚",
      title: "학습·독서",
      desc: "수험생, 자격증 준비생도 장시간 착석이 일상. 공부에만 집중할 수 있는 착석 환경을 만듭니다.",
      benefit: "학습 집중 시간 연장에 도움",
      visual: "bg-gradient-to-br from-purple-100 to-purple-50",
    },
  ];

  return (
    <section id="scenario" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Use Cases
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            어디서든,{" "}
            <span className="text-primary">앉는 순간 케어 시작</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            기능 설명보다 중요한 것은 실제 사용 장면입니다.
            <br />
            힐링케어 시트는 당신의 일상 어디에나 함께합니다.
          </p>
        </div>

        {/* Scenario Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {scenarios.map((scenario) => (
            <div
              key={scenario.title}
              className="group rounded-2xl overflow-hidden border border-gray-100 card-hover"
            >
              {/* Visual Area */}
              <div
                className={`${scenario.visual} h-48 flex items-center justify-center relative`}
              >
                <span className="text-7xl group-hover:scale-110 transition-transform">
                  {scenario.icon}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-navy text-xl mb-3">
                  {scenario.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {scenario.desc}
                </p>
                <div className="bg-primary/5 text-primary font-semibold text-sm px-4 py-2 rounded-lg">
                  {scenario.benefit}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Copy */}
        <div className="mt-16 text-center bg-navy rounded-2xl p-8 md:p-12">
          <p className="text-white text-xl md:text-2xl font-bold mb-3">
            &ldquo;방석을 바꾸는 것이 아니라,
            <span className="text-primary"> 앉아있는 환경을 바꾸는 선택</span>
            입니다.&rdquo;
          </p>
          <p className="text-gray-400">
            힐링케어 시트 하나로 사무실, 차량, 집 어디서든 케어를 시작하세요.
          </p>
        </div>
      </div>
    </section>
  );
}
