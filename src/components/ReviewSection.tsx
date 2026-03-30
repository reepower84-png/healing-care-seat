"use client";

export default function ReviewSection() {
  const reviews = [
    {
      name: "김*현",
      age: "40대",
      type: "직장인",
      rating: 5,
      title: "사무실에서 매일 쓰고 있어요",
      content:
        "IT회사에서 하루 10시간 이상 앉아서 일하는데, 엉덩이랑 허리 통증이 심했어요. 힐링케어 시트 쓴 지 2주 됐는데 확실히 오래 앉아있어도 예전보다 훨씬 편해졌어요. 동료들도 관심 갖더라고요.",
      verified: true,
    },
    {
      name: "이*진",
      age: "30대",
      type: "출산 후 사용",
      rating: 5,
      title: "산후 케어에 정말 도움됐어요",
      content:
        "출산 후 앉아있기가 너무 힘들었는데, 이 방석 덕분에 수유할 때도 한결 편안해졌어요. 원적외선이 따뜻하게 느껴져서 좋았고, 돌출 구조 덕분에 압박감이 확 줄었어요.",
      verified: true,
    },
    {
      name: "박*수",
      age: "50대",
      type: "장거리 운전자",
      rating: 5,
      title: "택시 운전 20년, 이 방석이 최고입니다",
      content:
        "택시 운전을 오래 해서 아래쪽이 항상 불편했는데, 이 방석을 운전석에 놓고 나서 장시간 운전해도 예전처럼 심하게 아프지 않아요. 원적외선 효과인지 따뜻하고 편안합니다.",
      verified: true,
    },
    {
      name: "정*미",
      age: "40대",
      type: "재택근무자",
      rating: 5,
      title: "재택근무 필수템이 됐어요",
      content:
        "집에서 일하면서 식탁 의자에 앉아있으니 엉덩이가 너무 아팠어요. 힐링케어 시트 올려놓으니 쿠션감도 좋고 원적외선 때문인지 몸이 따뜻해지는 느낌이에요. 남편 것도 추가 구매했어요.",
      verified: true,
    },
    {
      name: "최*호",
      age: "30대",
      type: "치질 불편 사용자",
      rating: 5,
      title: "앉는 게 두렵지 않아졌어요",
      content:
        "치질 때문에 앉아있는 것 자체가 고통이었는데, 중간에 돌출 구조가 있어서 직접적인 압박이 없어요. 사무실에서 하루 종일 써도 예전처럼 심하게 불편하지 않아서 삶의 질이 올라갔어요.",
      verified: true,
    },
    {
      name: "한*영",
      age: "50대",
      type: "회음부 불편 사용자",
      rating: 4,
      title: "따뜻한 케어가 좋아요",
      content:
        "회음부 쪽이 오래 앉으면 불편했는데, 원적외선이 은근히 따뜻하게 전달되는 느낌이 있어요. 완전히 해결된 건 아니지만 확실히 일상이 편해졌습니다. 꾸준히 사용 중이에요.",
      verified: true,
    },
    {
      name: "송*라",
      age: "30대",
      type: "수험생 학부모",
      rating: 5,
      title: "공부하는 아들한테 사줬어요",
      content:
        "고3 아들이 하루 12시간 넘게 앉아서 공부하는데 엉덩이가 아프다고 해서 사줬어요. 쿠션감이 좋아서 오래 앉아도 편하다고 하고, 따뜻해서 겨울에도 좋다고 하네요. 저도 하나 더 살 예정이에요.",
      verified: true,
    },
    {
      name: "오*준",
      age: "40대",
      type: "버스 기사",
      rating: 5,
      title: "동료 기사님들한테도 추천했습니다",
      content:
        "시내버스 운전을 15년째 하고 있는데, 항상 아래쪽이 눌리는 느낌이었어요. 힐링케어 시트 깔고 나서 확실히 운전 후 몸이 덜 피곤해요. 동료 기사님 3분한테 추천했더니 다들 만족하세요.",
      verified: true,
    },
    {
      name: "윤*희",
      age: "40대",
      type: "산후조리 사용",
      rating: 5,
      title: "둘째 출산 후 필수템이었어요",
      content:
        "첫째 때는 이런 제품 몰랐는데, 둘째 출산 후에 지인 추천으로 구매했어요. 수유 의자에 올려놓고 쓰는데 회음부 압박이 거의 없어서 정말 편했어요. 주변 임산부들한테 꼭 추천해요.",
      verified: true,
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${i < rating ? "star-filled" : "text-gray-300"}`}
      >
        ★
      </span>
    ));
  };

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Reviews
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-navy mt-3 mb-6">
            실제 사용자{" "}
            <span className="text-primary">성공 사례</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            힐링케어 시트를 먼저 경험한 분들의 솔직한 이야기입니다.
          </p>

          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="text-5xl font-black text-navy">4.9</div>
            <div className="text-left">
              <div className="flex">{renderStars(5)}</div>
              <p className="text-gray-500 text-sm mt-1">
                구매 고객 후기 기반
              </p>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review) => (
            <div
              key={review.name + review.type}
              className="bg-warm-gray rounded-2xl p-4 sm:p-6 border border-warm-border card-hover"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-navy text-sm">
                      {review.name}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {review.age} · {review.type}
                    </div>
                  </div>
                </div>
                {review.verified && (
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                    구매인증
                  </span>
                )}
              </div>

              {/* Stars */}
              <div className="flex mb-3">{renderStars(review.rating)}</div>

              {/* Content */}
              <h4 className="font-bold text-navy mb-2">{review.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {review.content}
              </p>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "2,847+", label: "누적 판매량" },
            { num: "98%", label: "재구매 의향" },
            { num: "4.9", label: "평균 평점" },
            { num: "92%", label: "만족도" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-navy rounded-xl p-6 text-center"
            >
              <div className="text-xl sm:text-2xl md:text-3xl font-black text-primary mb-1">
                {stat.num}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
