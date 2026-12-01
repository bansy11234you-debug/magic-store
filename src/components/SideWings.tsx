import { ALCHEMY_INGREDIENTS, type AlchemyIngredient } from '../data/magicMarketData';
import { getCauldronBgClass } from '../utils/magicMarketLogic';

interface SideWingsProps {
  selectedIngredients: AlchemyIngredient[];
  isBrewing: boolean;
  fortuneText: string;
  onAddIngredient: (ingredient: AlchemyIngredient) => void;
  onResetAlchemy: () => void;
  onBrewPotion: () => void;
  onDrawFortune: () => void;
}

export function SideWings({
  selectedIngredients,
  isBrewing,
  fortuneText,
  onAddIngredient,
  onResetAlchemy,
  onBrewPotion,
  onDrawFortune,
}: SideWingsProps) {
  const lastEmoji = selectedIngredients[selectedIngredients.length - 1]?.emoji;
  const cauldronClass = `${getCauldronBgClass(lastEmoji)}${isBrewing ? ' cauldron-shaking' : ''}`;

  return (
    <>
      {/* 왼쪽 날개 (와이드 화면 전용) */}
      <aside className="side-wing left-wing" aria-label="비밀 연금술 및 운세 위젯">
        <div className="wing-float-1 wing-widget-card bg-white/95 backdrop-blur-sm border-2 border-pink-300 rounded-3xl p-3.5 shadow-lg text-center relative overflow-hidden">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">
              🧪 비밀 연금술
            </span>
            <button
              type="button"
              onClick={onResetAlchemy}
              className="text-[10px] text-purple-400 hover:text-pink-600 transition-colors cursor-pointer"
              title="비우기"
              aria-label="가마솥 비우기"
            >
              <i className="fa-solid fa-rotate-left" aria-hidden="true"></i> 비우기
            </button>
          </div>

          <div className="my-2 relative flex justify-center">
            <div id="mini-cauldron-box" className={cauldronClass}>
              <span id="cauldron-emoji" className="select-none transition-transform">
                🍲
              </span>
              <span
                id="alchemy-bubble"
                className={`absolute -top-2 text-xl transition-all pointer-events-none ${
                  isBrewing ? 'opacity-100 animate-ping' : 'opacity-0'
                }`}
              >
                ✨
              </span>
            </div>
          </div>

          <div className="bg-pink-50/80 rounded-xl p-1.5 border border-pink-200/60 mb-2">
            <p className="text-[10px] font-bold text-purple-900 mb-0.5">
              솥에 넣은 재료 (<span id="ingredient-count">{selectedIngredients.length}</span>/2)
            </p>
            <div
              id="pot-slots"
              className="flex justify-center space-x-1.5 text-xs min-h-[22px] items-center"
            >
              {selectedIngredients.length === 0 ? (
                <span className="text-purple-300 text-[11px]">재료를 골라주세요</span>
              ) : (
                selectedIngredients.map((item, idx) => (
                  <span
                    key={`${item.emoji}-${idx}`}
                    className="bg-white px-2 py-0.5 rounded-full shadow-2xs border border-pink-200 text-xs animate-bounce"
                  >
                    {item.emoji} {item.name.split(' ')[0]}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 mb-2">
            {ALCHEMY_INGREDIENTS.map((ing) => {
              const btnStyle =
                ing.emoji === '🐸'
                  ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200'
                  : ing.emoji === '🪶'
                    ? 'bg-blue-50 hover:bg-blue-100 border-blue-200'
                    : ing.emoji === '🍄'
                      ? 'bg-purple-50 hover:bg-purple-100 border-purple-200'
                      : 'bg-amber-50 hover:bg-amber-100 border-amber-200';
              return (
                <button
                  key={ing.name}
                  type="button"
                  onClick={() => onAddIngredient(ing)}
                  className={`p-1.5 ${btnStyle} border rounded-xl text-sm transition-transform active:scale-90 cursor-pointer`}
                  title={ing.name}
                  aria-label={`재료 추가: ${ing.name}`}
                >
                  {ing.emoji}
                </button>
              );
            })}
          </div>

          <button
            id="stir-btn"
            type="button"
            onClick={onBrewPotion}
            className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1 active:scale-95 cursor-pointer"
          >
            <span>🥄 마법약 저어보기</span>
          </button>
        </div>

        <div className="wing-float-2 wing-widget-card bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-3xl p-3.5 shadow-sm text-center">
          <div className="text-2xl mb-1 crystal-glow">🔮</div>
          <h5 className="title-font text-xs font-bold text-purple-900">오늘의 마법 운세</h5>
          <p
            id="fortune-text"
            className="text-[11px] text-purple-800 font-medium my-2 bg-white/80 p-2 rounded-xl border border-purple-100 min-h-[42px] flex items-center justify-center leading-snug"
          >
            {fortuneText}
          </p>
          <button
            type="button"
            onClick={onDrawFortune}
            className="w-full py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold rounded-xl shadow-xs transition-all cursor-pointer"
          >
            운세 점치기 🪄
          </button>
        </div>

        <div className="wing-float-3 wing-widget-card bg-gradient-to-br from-amber-100 to-yellow-100 border border-amber-300 rounded-3xl p-3 shadow-sm text-center">
          <span className="text-[9px] font-extrabold text-amber-800 bg-amber-200/80 px-1.5 py-0.5 rounded-full">
            SPONSORED
          </span>
          <div className="text-2xl my-0.5 broom-anim">🧹💨</div>
          <h6 className="title-font text-xs font-bold text-amber-950">야간 비행 빗자루 렌탈</h6>
          <p className="text-[10px] text-amber-900/80 mt-0.5 leading-tight font-medium">
            달빛 수호자 회원 30% 페이백!
          </p>
        </div>
      </aside>

      {/* 오른쪽 날개 (Right Wing) */}
      <aside className="side-wing right-wing" aria-label="부엉이 우체국 및 빠른 메뉴">
        <div className="wing-float-4 wing-widget-card bg-white/90 backdrop-blur-sm border-2 border-amber-200 rounded-3xl p-4 shadow-md text-center">
          <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
            LIVE 우체국
          </span>
          <div className="text-3xl my-2 owl-tilt">🦉</div>
          <h5 className="title-font text-xs font-bold text-purple-950">부엉이 비행 상황</h5>
          <div className="bg-amber-50 p-2 rounded-xl border border-amber-100 my-2 text-[10px] text-amber-900 font-semibold text-left space-y-1">
            <div className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>
                상공 비행 부엉이: <strong>7마리</strong>
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              <span>
                창가 대기중: <strong>3마리</strong>
              </span>
            </div>
          </div>
          <p className="text-[10px] text-purple-900/60 font-medium">창문을 살짝 열어두세요!</p>
        </div>

        <div className="wing-float-5 wing-widget-card bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-3xl p-4 shadow-md text-center border border-amber-300">
          <span className="text-[9px] font-extrabold text-purple-950 bg-amber-400 px-2 py-0.5 rounded-full">
            SPECIAL EVENT
          </span>
          <div className="text-2xl my-1 animate-pulse">✨⭐</div>
          <h6 className="title-font text-xs font-bold text-amber-300">대마법사 패키지</h6>
          <p className="text-[10px] text-purple-200 mt-1 leading-tight">
            별사탕 100개 충전 시 한정판 깃털 펜촉 선물!
          </p>
          <a
            href="#packages"
            className="inline-block mt-2 w-full py-1.5 bg-amber-400 hover:bg-amber-300 text-purple-950 text-[11px] font-extrabold rounded-xl transition-colors"
          >
            충전하러 가기 🚀
          </a>
        </div>

        <div className="wing-float-6 wing-widget-card bg-white/90 backdrop-blur-sm border border-pink-100 rounded-3xl p-3 shadow-sm flex flex-col gap-1.5 text-xs font-bold">
          <a
            href="#products"
            className="p-2 text-center rounded-xl hover:bg-pink-50 text-purple-800 transition-colors"
          >
            🛍️ 소품 보기
          </a>
          <a
            href="#packages"
            className="p-2 text-center rounded-xl hover:bg-pink-50 text-purple-800 transition-colors"
          >
            ⭐ 별사탕 충전
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 transition-colors cursor-pointer"
          >
            ⬆️ 맨 위로
          </button>
        </div>
      </aside>
    </>
  );
}
