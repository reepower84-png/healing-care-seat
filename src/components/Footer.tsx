export default function Footer() {
  return (
    <footer className="bg-navy-dark text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">HC</span>
              </div>
              <span className="text-white font-bold text-lg">
                힐링케어 시트
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              좌욕의 원리에서 착안한 원적외선 돌출 구조 기능성 방석.
              <br />
              앉아있는 환경을 바꾸는 프리미엄 웰니스 방석입니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">바로가기</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "제품 소개", id: "solution" },
                { label: "사용 후기", id: "reviews" },
                { label: "구매하기", id: "purchase" },
                { label: "문의하기", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">고객센터</h4>
            <ul className="space-y-2 text-sm">
              <li>상담시간: 평일 09:00 ~ 18:00</li>
              <li>점심시간: 12:00 ~ 13:00</li>
              <li>주말·공휴일 휴무</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p>
              &copy; {new Date().getFullYear()} 힐링케어 시트. All rights
              reserved.
            </p>
            <p className="text-xs text-gray-500">
              본 제품은 의료기기가 아니며, 질병의 치료·예방을 목적으로 하지
              않습니다.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom padding for mobile CTA */}
      <div className="h-16 lg:hidden" />
    </footer>
  );
}
