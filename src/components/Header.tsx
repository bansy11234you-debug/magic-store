import { WitchLogoSvg } from './WitchLogoSvg';

interface HeaderProps {
  userStars: number;
  cartCount: number;
  onToggleCart: () => void;
}

export function Header({ userStars, cartCount, onToggleCart }: HeaderProps) {
  return (
    <div
      id="site-header"
      className="sticky top-0 z-40 shadow-xs w-full max-w-full overflow-x-clip bg-white/95 backdrop-blur-md"
    >
      {/* 1. 최상단 부엉이 택배 안내 바 */}
      <div className="bg-amber-100 border-b border-amber-200 text-amber-900 px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-medium w-full">
        <div className="max-w-6xl mx-auto w-full flex justify-between items-center gap-2 min-w-0">
          <div className="flex items-center space-x-1.5 min-w-0 flex-1 overflow-hidden">
            <span className="text-sm shrink-0">🦉</span>
            <span className="font-bold text-amber-800 shrink-0 text-[11px] sm:text-xs">[부엉이 직배송]</span>
            <span className="hidden sm:inline text-amber-900/80 truncate">
              주문 확정 시 마법 영수증을 품에 안고 당신의 창가로 날아갑니다.
            </span>
            <span className="sm:hidden text-amber-900/80 truncate text-[11px] min-w-0">
              창가로 비행 배달!
            </span>
          </div>

          {/* 모바일 전용 바로가기 */}
          <nav aria-label="모바일 빠른 이동" className="flex sm:hidden items-center space-x-1.5 shrink-0 text-[11px] font-bold whitespace-nowrap">
            <a href="#products" className="hover:text-pink-600 transition-colors">
              ✨ 소품
            </a>
            <span className="text-amber-300">|</span>
            <a href="#packages" className="hover:text-pink-600 transition-colors">
              ⭐ 별사탕
            </a>
          </nav>

          {/* PC 전용 바로가기 */}
          <nav aria-label="주요 섹션 이동" className="hidden sm:flex items-center space-x-3 shrink-0 text-xs font-bold">
            <a
              href="#bento-highlight"
              className="hover:text-pink-600 transition-colors flex items-center space-x-1"
            >
              <span>🍱</span> <span>이달의 벤토 상품</span>
            </a>
            <span className="text-amber-300">|</span>
            <a href="#products" className="hover:text-pink-600 transition-colors flex items-center space-x-1">
              <span>✨</span> <span>마법 소품</span>
            </a>
            <span className="text-amber-300">|</span>
            <a href="#packages" className="hover:text-pink-600 transition-colors flex items-center space-x-1">
              <span>⭐</span> <span>별사탕 보관소</span>
            </a>
          </nav>
        </div>
      </div>

      {/* 2. 헤더 & 로고 */}
      <header className="border-b border-pink-100 w-full">
        <div className="max-w-6xl mx-auto w-full px-3 sm:px-4 py-2 sm:py-2.5 flex justify-between items-center gap-2 min-w-0">
          <button
            type="button"
            className="flex items-center space-x-2 sm:space-x-3 cursor-pointer min-w-0 text-left"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="마법마켓 맨 위로 이동"
          >
            <div className="relative w-9 h-9 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-pink-300 shadow-sm witch-float bg-gradient-to-b from-purple-100 to-pink-100 flex items-center justify-center shrink-0">
              <WitchLogoSvg />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="title-font text-lg sm:text-2xl font-bold text-pink-600 tracking-wide truncate">
                  마법마켓
                </span>
                <span className="hidden sm:inline text-[10px] font-bold bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">
                  Magic
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-purple-900/60 font-medium truncate">비밀 소품점</p>
            </div>
          </button>

          {/* 우측 별사탕 잔액 & 장바구니 버튼 */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            <div
              className="bg-amber-50 border border-amber-200 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center space-x-1 text-[11px] sm:text-xs font-bold shadow-2xs whitespace-nowrap"
              data-testid="star-balance"
            >
              <span className="text-amber-500 text-xs sm:text-sm">⭐</span>
              <span className="hidden sm:inline text-amber-900">내 별사탕:</span>
              <span id="user-star-count" className="text-pink-600 font-extrabold">
                {userStars}
              </span>
              개
            </div>

            <button
              type="button"
              onClick={onToggleCart}
              aria-label={`장바구니 열기 (${cartCount}개 담김)`}
              className="relative bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full font-bold text-xs flex items-center space-x-1.5 transition-all shadow-sm active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
              <span className="hidden sm:inline">장바구니</span>
              <span
                id="cart-count"
                className="bg-white text-pink-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-xs"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
