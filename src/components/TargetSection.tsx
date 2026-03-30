"use client";

export default function TargetSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const targets = [
    {
      icon: "💼",
      title: "30~50대 장시간 착석 직장인",
      problem: "하루 8시간 이상 앉아 일하며 허리·엉덩이 불편감을 느끼는 분",
      solution:
        "사무실 의자 위에 간편하게 올려 사용. 업무 중 자연스러운 원적외선 케어로 착석 환경을 개선합니다.",
      stats: "직장인 80%가 착석으로 인한 불편감 경험",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: "🤱",
      title: "출산 후 케어 관심층",
      problem: "출산 후 회음부 불편감, 좌욕 필요성을 느끼는 산모분",
      solution:
        "좌욕의 원리를 적용한 돌출 구조로 민감 부위에 원적외선이 가깝게 닿아 산후 케어에 도움을 줄 수 있습니다.",
      stats: "산후 여성 70%가 회음부 불편 경험",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: "🩺",
      title: "회음부·하체 불편 사용자",
      problem: "회음부, 하체 부위의 만성적 불편감으로 일상이 힘든 분",
      solution:
        "중공 돌출 구조가 민감 부위의 직접 압박을 최소화하고, 원적외선이 깊은 케어를 돕습니다.",
      stats: "원적외선 케어 사용자 만족도 92%",
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      icon: "🚗",
      title: "치질 질환 및 항문 관련 불편 사용자",
      problem: "착석 시 통증과 불편감으로 집중력이 저하되는 분",
      solution:
        "중심부 압박을 최소화하는 설계로 편안한 착석을 도우며, 원적외선이 해당 부위 케어에 도움을 줄 수 있습니다.",
      stats: "성인 3명 중 1명이 관련 불편 경험",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <section id="target" className="py-20 md:py-28 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Who needs it
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            이런 분들께{" "}
            <span className="text-primary">꼭 필요합니다</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            힐링케어 시트는 다양한 착석 불편을 겪는 분들을 위해 설계되었습니다.
          </p>
        </div>

        {/* Target Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {targets.map((target) => (
            <div
              key={target.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div
                className={`bg-gradient-to-r ${target.color} p-6 text-white`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{target.icon}</span>
                  <h3 className="font-bold text-base sm:text-xl">{target.title}</h3>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="mb-4">
                  <div className="text-sm font-semibold text-red-500 mb-1">
                    고민
                  </div>
                  <p className="text-gray-700">{target.problem}</p>
                </div>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-primary mb-1">
                    솔루션
                  </div>
                  <p className="text-gray-700">{target.solution}</p>
                </div>
                <div className={`${target.bgColor} rounded-lg px-4 py-2`}>
                  <p className="text-sm font-medium text-gray-700">
                    📊 {target.stats}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6">
            해당되는 항목이 있으시다면, 지금 바로 상담을 받아보세요.
          </p>
          <button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all cursor-pointer"
          >
            나에게 맞는지 상담받기
          </button>
        </div>
      </div>
    </section>
  );
}
