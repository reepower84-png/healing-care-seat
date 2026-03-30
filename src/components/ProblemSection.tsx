"use client";

export default function ProblemSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="problem" className="py-20 md:py-28 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Problem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            당신이 모르는 사이,
            <br />
            <span className="text-primary">몸은 이미 신호를 보내고 있습니다</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            장시간 착석 → 혈류 저하 → 불편감 증가. 이 악순환은 매일 반복됩니다.
          </p>
        </div>

        {/* Flow Infographic */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            {
              step: "01",
              title: "장시간 착석",
              desc: "하루 평균 8시간 이상 앉아있는 현대인",
              icon: "🪑",
              color: "bg-blue-50 border-blue-200",
            },
            {
              step: "02",
              title: "압박 집중",
              desc: "체중이 회음부·엉덩이에 집중 압박",
              icon: "⚠️",
              color: "bg-yellow-50 border-yellow-200",
            },
            {
              step: "03",
              title: "혈류 저하",
              desc: "혈액순환 저하로 불편감 시작",
              icon: "🩸",
              color: "bg-red-50 border-red-200",
            },
            {
              step: "04",
              title: "불편감 악화",
              desc: "만성 불편함으로 삶의 질 저하",
              icon: "😣",
              color: "bg-gray-50 border-gray-200",
            },
          ].map((item, i) => (
            <div key={item.step} className="relative">
              <div
                className={`${item.color} border rounded-2xl p-6 text-center h-full card-hover`}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-primary font-black text-sm mb-2">
                  STEP {item.step}
                </div>
                <h3 className="font-bold text-navy text-xl mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
              {i < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-primary text-2xl font-bold z-10">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-4xl mx-auto mb-12">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="bg-navy text-white font-bold text-center">
                  <th className="p-3 md:p-4 border-r border-navy-light text-xs md:text-base">비교항목</th>
                  <th className="p-3 md:p-4 border-r border-navy-light text-xs md:text-base">일반 방석</th>
                  <th className="p-3 md:p-4 bg-primary text-xs md:text-base">힐링케어 시트</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["압력 분산", "단순 쿠션 효과", "돌출 구조로 핵심부위 압박 완화"],
                  ["원적외선", "없음", "원적외선 소재 적용"],
                  ["혈류 케어", "효과 미미", "순환 케어 구조 설계"],
                  ["민감부위 보호", "전면 압박", "중공 구조로 직접 압박 최소화"],
                  ["장시간 착석", "시간 경과 시 불편", "장시간에도 쾌적한 착석감"],
                ].map((row) => (
                  <tr key={row[0]} className="text-center table-stripe">
                    <td className="p-3 md:p-4 font-semibold text-navy border-r border-gray-100 text-xs md:text-base">
                      {row[0]}
                    </td>
                    <td className="p-3 md:p-4 text-gray-500 border-r border-gray-100 text-xs md:text-base">
                      {row[1]}
                    </td>
                    <td className="p-3 md:p-4 text-primary font-semibold text-xs md:text-base">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empathy Copy */}
        <div className="text-center">
          <p className="text-xl md:text-2xl font-bold text-navy mb-4">
            &ldquo;나의 얘기네...&rdquo; 라고 느끼셨다면
          </p>
          <p className="text-gray-600 mb-8">
            지금 바꾸지 않으면 내일도 같은 불편함이 반복됩니다.
          </p>
          <button
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all cursor-pointer"
          >
            지금 상담 받아보기
          </button>
        </div>
      </div>
    </section>
  );
}
