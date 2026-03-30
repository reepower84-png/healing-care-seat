"use client";

export default function TrustSection() {
  return (
    <section id="trust" className="py-20 md:py-28 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Trust & Quality
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            검증된 품질,{" "}
            <span className="text-primary">신뢰할 수 있는 제품</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            힐링케어 시트는 엄격한 품질 기준을 통과한 제품입니다.
          </p>
        </div>

        {/* Trust Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Test Certificate */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy text-xl mb-3">
              원적외선 시험성적서
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              공인 시험기관을 통해 원적외선 방출 성능을 검증받았습니다.
              4~14μm 파장대의 원적외선이 안정적으로 방출됨을 확인하였습니다.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700 font-medium">
              공인기관 시험 성적서 보유
            </div>
          </div>

          {/* Material */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy text-xl mb-3">
              프리미엄 소재
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              피부에 닿는 부분은 항균·탈취 기능이 있는 고급 원단을 사용하였으며,
              내부 소재는 원적외선 방출 특수 소재를 적용하였습니다.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700 font-medium">
              항균·탈취 기능성 원단
            </div>
          </div>

          {/* Manufacturing */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="font-bold text-navy text-xl mb-3">
              국내 제조 공정
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              국내 전문 제조시설에서 엄격한 품질관리 하에 생산됩니다.
              각 공정마다 품질 검사를 거쳐 완성품의 신뢰성을 확보합니다.
            </p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-sm text-purple-700 font-medium">
              국내 생산 · 엄격한 QC 관리
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <svg
                className="w-5 h-5 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-navy mb-2">안내사항</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                본 제품은 의료기기가 아닙니다. 제품의 원적외선 기능은 착석 시
                편안함과 케어에 도움을 줄 수 있는 구조로 설계되었으며,
                특정 질환의 치료나 예방을 목적으로 하지 않습니다.
                건강 관련 문제가 있으시다면 전문 의료기관과 상담하시기 바랍니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
