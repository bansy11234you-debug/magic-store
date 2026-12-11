import type { AlchemyRecipe, MagicProduct } from '../data/magicMarketData';
import type { ReceiptSummary } from '../utils/magicMarketLogic';
import { calculateCartTotal } from '../utils/magicMarketLogic';
import { ProductIcon } from './ProductIcon';

interface DetailModalProps {
  product: MagicProduct | null;
  onClose: () => void;
  onAddToCart: (id: number) => void;
}

export function DetailModal({ product, onClose, onAddToCart }: DetailModalProps) {
  if (!product) return null;

  return (
    <div
      id="detail-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} 상세 정보`}
      data-modal-root="true"
      className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-modal-scroll="true"
        className="bg-white border-2 border-pink-200 rounded-3xl max-w-md w-full max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-6 relative shadow-2xl animate-[fadeIn_0.2s_ease-out]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="상세보기 닫기"
          className="absolute top-4 right-4 text-purple-400 hover:text-purple-700 text-xl transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <div id="modal-content" className="space-y-4">
          <div className="text-center">
            {product.imageSrc ? (
              <div className="w-full aspect-[4/3] max-w-[260px] mx-auto rounded-2xl overflow-hidden border-2 border-pink-200 shadow-sm mb-3">
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover block"
                />
              </div>
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-3 sm:p-4 shadow-sm mb-3">
                <ProductIcon product={product} sizeBoxClass="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            )}
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-700">
              {product.category}
            </span>
            <h3 className="title-font text-xl sm:text-2xl font-bold text-purple-950 mt-2">
              {product.name}
            </h3>
            <p className="text-sm font-extrabold text-pink-600 mt-1">별사탕 {product.price}개</p>
          </div>

          <div className="space-y-2.5 text-xs leading-relaxed">
            <div className="bg-purple-50/80 p-3.5 rounded-2xl border border-purple-100">
              <h5 className="font-bold text-purple-900 mb-1 flex items-center">
                <i className="fa-solid fa-feather-pointed text-purple-600 mr-1.5" aria-hidden="true"></i> 상세
                설명
              </h5>
              <p className="text-purple-950 font-medium">{product.fullDesc}</p>
            </div>

            <div className="bg-pink-50/80 p-3.5 rounded-2xl border border-pink-100">
              <h5 className="font-bold text-pink-900 mb-1 flex items-center">
                <i className="fa-solid fa-flask text-pink-600 mr-1.5" aria-hidden="true"></i> 마법 배합 성분
              </h5>
              <p className="text-pink-950 font-medium">{product.ingredients}</p>
            </div>

            <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200">
              <h5 className="font-bold text-amber-900 mb-1 flex items-center">
                <i className="fa-solid fa-triangle-exclamation text-amber-600 mr-1.5" aria-hidden="true"></i>{' '}
                마법 부작용 유의사항
              </h5>
              <p className="text-amber-950 font-medium">{product.sideEffect}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product.id);
              onClose();
            }}
            className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white title-font text-sm rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer"
          >
            장바구니에 바로 쏙 넣기 🛍️
          </button>
        </div>
      </div>
    </div>
  );
}

interface CartModalProps {
  isOpen: boolean;
  cart: MagicProduct[];
  userStars: number;
  onClose: () => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartModal({
  isOpen,
  cart,
  userStars,
  onClose,
  onRemoveItem,
  onCheckout,
}: CartModalProps) {
  if (!isOpen) return null;

  const total = calculateCartTotal(cart);

  return (
    <div
      id="cart-modal"
      role="dialog"
      aria-modal="true"
      aria-label="마법 장바구니"
      data-modal-root="true"
      className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-modal-scroll="true"
        className="bg-white border-2 border-pink-200 rounded-3xl max-w-md w-full max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-6 relative shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="장바구니 닫기"
          className="absolute top-4 right-4 text-purple-400 hover:text-purple-700 text-xl transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <h3 className="title-font text-2xl font-bold text-purple-950 mb-4 flex items-center">
          <i className="fa-solid fa-cart-shopping text-pink-500 mr-2 text-xl" aria-hidden="true"></i> 마법
          장바구니
        </h3>

        <div
          id="cart-items-list"
          data-modal-scroll="true"
          className="space-y-3 max-h-56 overflow-y-auto overscroll-contain touch-pan-y mb-4 pr-1"
        >
          {cart.length === 0 ? (
            <p className="text-center text-xs text-purple-400 py-8 font-medium">
              장바구니가 아직 비어있습니다. 🪄
            </p>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex justify-between items-center bg-pink-50/50 p-2.5 rounded-2xl border border-pink-100 gap-2"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
                    <ProductIcon product={item} sizeBoxClass="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-purple-950 truncate">{item.name}</h5>
                    <span className="text-[11px] font-bold text-pink-600">별사탕 {item.price}개</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(idx)}
                  aria-label={`장바구니에서 ${item.name} 삭제`}
                  className="text-purple-300 hover:text-red-500 text-xs p-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  <i className="fa-solid fa-trash-can" aria-hidden="true"></i>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-dashed border-pink-200 pt-3 space-y-2 mb-4">
          <div className="flex justify-between items-center text-xs text-purple-800">
            <span>현재 내 보유 별사탕:</span>
            <span id="cart-my-stars" className="font-bold text-amber-600">
              {userStars}개
            </span>
          </div>
          <div className="flex justify-between items-center text-sm font-bold text-purple-950">
            <span>총 주문 별사탕:</span>
            <span id="cart-total-price" className="text-pink-600 text-base font-extrabold">
              별사탕 {total}개
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onCheckout}
          className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white title-font text-base rounded-2xl transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
        >
          <span>부엉이 배달 주문 확정하기</span>
          <span>🦉</span>
        </button>
      </div>
    </div>
  );
}

interface ReceiptModalProps {
  receipt: ReceiptSummary | null;
  onClose: () => void;
}

export function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  if (!receipt) return null;

  return (
    <div
      id="receipt-modal"
      role="dialog"
      aria-modal="true"
      aria-label="마법 주문 영수증"
      data-modal-root="true"
      className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-modal-scroll="true"
        className="bg-amber-50/95 border-2 border-dashed border-amber-300 rounded-3xl max-w-sm w-full max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-6 relative shadow-2xl text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="영수증 닫기"
          className="absolute top-4 right-4 text-amber-800/60 hover:text-amber-950 text-xl transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <div className="text-5xl mb-2 animate-bounce">🦉</div>
        <h3 className="title-font text-2xl font-bold text-amber-950 mb-1">마법 주문 영수증 발행!</h3>
        <p className="text-xs text-amber-800/80 mb-4 font-medium">
          훈련된 부엉이가 영수증과 보따리를 챙겨 출발했습니다.
        </p>

        <div className="bg-white/95 rounded-2xl p-4 text-left text-xs text-amber-950 mb-4 border border-amber-200/80 space-y-2.5">
          <div className="flex justify-between border-b border-amber-100 pb-2 font-bold">
            <span>영수증 일련번호</span>
            <span className="text-pink-600 font-mono tracking-wider" id="receipt-no">
              {receipt.receiptNo}
            </span>
          </div>

          <div id="receipt-items-summary" className="py-1">
            <table className="w-full border-collapse">
              <tbody>
                {receipt.items.map((item, idx) => (
                  <tr key={`${item.id}-${idx}`} className="border-b border-amber-100/60 last:border-b-0">
                    <td className="w-7 py-1.5 align-middle text-left pr-1">
                      <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                        <ProductIcon product={item} sizeBoxClass="w-5 h-5" />
                      </div>
                    </td>
                    <td className="py-1.5 align-middle text-left font-medium text-amber-950 truncate max-w-[175px] text-xs">
                      {item.name}
                    </td>
                    <td className="py-1.5 align-middle text-right font-bold text-amber-900 whitespace-nowrap pl-2 text-xs">
                      {item.price}개
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between border-t border-amber-100 pt-2 font-bold text-amber-900">
            <span>결제 별사탕 총합</span>
            <span id="receipt-total-cost" className="text-pink-600 font-extrabold text-sm">
              별사탕 {receipt.totalCost}개
            </span>
          </div>
          <div className="flex justify-between text-[11px] text-purple-700 pt-0.5">
            <span>배송지</span>
            <span>신청 고객의 침실 창가</span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-pink-100/70 text-[11px] text-pink-900 font-medium mb-4">
          &quot;부작용으로 인해 심장이 뛰거나 세상이 반짝여도 안심하세요! 💖&quot;
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-amber-400 hover:bg-amber-500 text-amber-950 title-font rounded-xl font-bold transition-all shadow-xs cursor-pointer"
        >
          영수증 보관 및 닫기
        </button>
      </div>
    </div>
  );
}

interface AlchemyModalProps {
  recipe: AlchemyRecipe | null;
  onClose: () => void;
}

export function AlchemyModal({ recipe, onClose }: AlchemyModalProps) {
  if (!recipe) return null;

  return (
    <div
      id="alchemy-modal"
      role="dialog"
      aria-modal="true"
      aria-label="연금술 물약 완성"
      data-modal-root="true"
      className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-modal-scroll="true"
        className="bg-white border-2 border-pink-300 rounded-3xl max-w-xs w-full max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-6 text-center relative shadow-2xl animate-[fadeIn_0.2s_ease-out]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="물약 모달 닫기"
          className="absolute top-4 right-4 text-purple-400 hover:text-purple-700 text-lg cursor-pointer"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <div id="potion-icon" className="text-5xl mb-2 animate-bounce">
          {recipe.icon}
        </div>
        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700" id="potion-tag">
          연성 완료!
        </span>
        <h4 id="potion-title" className="title-font text-xl font-bold text-purple-950 mt-2 mb-1">
          {recipe.title}
        </h4>

        <div className="bg-pink-50/70 p-3 rounded-2xl border border-pink-100 text-left text-xs my-3 space-y-2">
          <p id="potion-desc" className="text-purple-900 leading-relaxed font-medium">
            {recipe.desc}
          </p>
          <div className="p-2 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-[11px]">
            ⚠️ <strong id="potion-side">부작용: {recipe.side}</strong>
          </div>
        </div>

        <div className="bg-amber-100/80 text-amber-900 font-bold text-xs p-2 rounded-xl mb-4 flex items-center justify-center space-x-1">
          <span>🎁 마녀의 선물:</span>
          <span className="text-pink-600 font-extrabold">+ 별사탕 2개 적립!</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white title-font rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          포션 챙겨두기 🧪
        </button>
      </div>
    </div>
  );
}

export interface ToastData {
  visible: boolean;
  icon: string;
  title: string;
  msg: string;
}

export function Toast({ toast }: { toast: ToastData }) {
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 bg-white/95 border-2 border-pink-200 shadow-xl rounded-2xl px-4 py-3 flex items-center space-x-3 z-50 transition-all duration-300 transform pointer-events-none max-w-[calc(100vw-2rem)] ${
        toast.visible ? 'translate-y-0 opacity-100 visible' : 'translate-y-20 opacity-0 invisible'
      }`}
    >
      <span id="toast-icon" className="text-2xl shrink-0">
        {toast.icon}
      </span>
      <div className="truncate">
        <h4 id="toast-title" className="title-font text-sm text-purple-950">
          {toast.title}
        </h4>
        <p id="toast-msg" className="text-xs text-purple-800 truncate">
          {toast.msg}
        </p>
      </div>
    </div>
  );
}
