import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import {
  AlchemyModal,
  CartModal,
  DetailModal,
  ReceiptModal,
  Toast,
  type ToastData,
} from './components/Modals';
import { SideWings } from './components/SideWings';
import {
  HEART_PEN_IMAGE,
  HOURGLASS_IMAGE,
  INITIAL_USER_STARS,
  PRODUCTS,
  type AlchemyIngredient,
  type AlchemyRecipe,
  type MagicProduct,
} from './data/magicMarketData';
import {
  canElementScrollInDirection,
  findProductById,
  pickRandomFortune,
  processCheckout,
  resolveAlchemyRecipe,
  type ReceiptSummary,
} from './utils/magicMarketLogic';

export default function App() {
  const [userStars, setUserStars] = useState<number>(INITIAL_USER_STARS);
  const [cart, setCart] = useState<MagicProduct[]>([]);
  const [detailProduct, setDetailProduct] = useState<MagicProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<ReceiptSummary | null>(null);
  const [selectedIngredients, setSelectedIngredients] = useState<AlchemyIngredient[]>([]);
  const [isBrewing, setIsBrewing] = useState<boolean>(false);
  const [alchemyRecipe, setAlchemyRecipe] = useState<AlchemyRecipe | null>(null);
  const [fortuneText, setFortuneText] = useState<string>('수정구를 터치해 보세요!');
  const [toast, setToast] = useState<ToastData>({
    visible: false,
    icon: '✨',
    title: '알림',
    msg: '',
  });

  const toastTimerRef = useRef<number | null>(null);
  const brewTimerRef = useRef<number | null>(null);

  const hasOpenModal = Boolean(detailProduct || isCartOpen || receipt || alchemyRecipe);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (brewTimerRef.current) window.clearTimeout(brewTimerRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!hasOpenModal) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const headerEl = document.getElementById('site-header');
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - htmlEl.clientWidth;
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0;

    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevHtmlOverscroll = htmlEl.style.overscrollBehavior;
    const prevHtmlScrollBehavior = htmlEl.style.scrollBehavior;

    const prevBodyPosition = bodyEl.style.position;
    const prevBodyTop = bodyEl.style.top;
    const prevBodyLeft = bodyEl.style.left;
    const prevBodyRight = bodyEl.style.right;
    const prevBodyWidth = bodyEl.style.width;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyOverscroll = bodyEl.style.overscrollBehavior;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;
    const prevBodyPaddingTop = bodyEl.style.paddingTop;

    const prevHeaderPosition = headerEl?.style.position ?? '';
    const prevHeaderTop = headerEl?.style.top ?? '';
    const prevHeaderLeft = headerEl?.style.left ?? '';
    const prevHeaderRight = headerEl?.style.right ?? '';

    htmlEl.style.overflow = 'hidden';
    htmlEl.style.overscrollBehavior = 'none';

    bodyEl.style.position = 'fixed';
    bodyEl.style.top = `-${scrollY}px`;
    bodyEl.style.left = '0';
    bodyEl.style.right = '0';
    bodyEl.style.width = '100%';
    bodyEl.style.overflow = 'hidden';
    bodyEl.style.overscrollBehavior = 'none';

    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
    }

    if (headerEl && headerHeight > 0) {
      bodyEl.style.paddingTop = `${headerHeight}px`;
      headerEl.style.position = 'fixed';
      headerEl.style.top = '0';
      headerEl.style.left = '0';
      headerEl.style.right = scrollbarWidth > 0 ? `${scrollbarWidth}px` : '0';
    }

    let lastTouchY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;

      const currentY = e.touches[0].clientY;
      const deltaY = currentY - lastTouchY;
      lastTouchY = currentY;

      let node = e.target as HTMLElement | null;
      let canScroll = false;

      while (node && node !== document.body) {
        if (node.dataset?.modalScroll === 'true') {
          if (deltaY === 0 && node.scrollHeight > node.clientHeight + 1) {
            canScroll = true;
            break;
          }
          if (
            canElementScrollInDirection(
              node.scrollTop,
              node.clientHeight,
              node.scrollHeight,
              deltaY
            )
          ) {
            canScroll = true;
            break;
          }
        }
        if (node.dataset?.modalRoot === 'true') {
          break;
        }
        node = node.parentElement;
      }

      if (!canScroll) {
        e.preventDefault();
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);

      htmlEl.style.overflow = prevHtmlOverflow;
      htmlEl.style.overscrollBehavior = prevHtmlOverscroll;
      htmlEl.style.scrollBehavior = 'auto';

      bodyEl.style.position = prevBodyPosition;
      bodyEl.style.top = prevBodyTop;
      bodyEl.style.left = prevBodyLeft;
      bodyEl.style.right = prevBodyRight;
      bodyEl.style.width = prevBodyWidth;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.overscrollBehavior = prevBodyOverscroll;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      bodyEl.style.paddingTop = prevBodyPaddingTop;

      if (headerEl) {
        headerEl.style.position = prevHeaderPosition;
        headerEl.style.top = prevHeaderTop;
        headerEl.style.left = prevHeaderLeft;
        headerEl.style.right = prevHeaderRight;
      }

      window.scrollTo(0, scrollY);
      htmlEl.style.scrollBehavior = prevHtmlScrollBehavior;
    };
  }, [hasOpenModal]);

  const showToast = useCallback((icon: string, title: string, msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ visible: true, icon, title, msg });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);
  }, []);

  const handleOpenDetail = useCallback((id: number) => {
    const product = findProductById(id);
    if (product) {
      setDetailProduct(product);
    }
  }, []);

  const handleAddToCart = useCallback(
    (id: number) => {
      const product = findProductById(id);
      if (!product) return;
      setCart((prev) => [...prev, product]);
      showToast('🛍️', '소품 보관함 담김', `[${product.name}]이(가) 장바구니에 담겼어요!`);
    },
    [showToast]
  );

  const handleRemoveFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleCheckout = useCallback(() => {
    const result = processCheckout(cart, userStars);
    if (!result.ok) {
      if (result.reason === 'empty') {
        showToast('⚠️', '주문 불가', '장바구니가 비어있어요!');
      } else {
        showToast(
          '⭐',
          '별사탕 부족',
          `별사탕이 ${result.shortage}개 부족합니다! 충전소를 이용해주세요.`
        );
      }
      return;
    }

    setUserStars(result.nextStars);
    setCart([]);
    setIsCartOpen(false);
    setReceipt(result.receipt);
  }, [cart, userStars, showToast]);

  const handleChargeStars = useCallback(
    (amount: number, packageName: string) => {
      setUserStars((prev) => prev + amount);
      showToast('⭐', '충전 완료!', `[${packageName}]으로 별사탕 ${amount}개가 충전되었습니다.`);
    },
    [showToast]
  );

  const handleAddIngredient = useCallback(
    (ingredient: AlchemyIngredient) => {
      if (isBrewing) return;
      if (selectedIngredients.length >= 2) {
        showToast(
          '🍲',
          '가마솥 가득 참',
          '재료는 한 번에 2개까지만 넣을 수 있어요! 숟가락으로 저어보세요.'
        );
        return;
      }
      setSelectedIngredients((prev) => [...prev, ingredient]);
      showToast(ingredient.emoji, '재료 퐁당!', `[${ingredient.name}]이(가) 가마솥에 들어갔습니다!`);
    },
    [isBrewing, selectedIngredients.length, showToast]
  );

  const handleResetAlchemy = useCallback(
    (silent = false) => {
      setSelectedIngredients([]);
      if (!silent) {
        showToast('🍲', '가마솥 비우기', '가마솥을 깨끗이 씻어 비웠습니다.');
      }
    },
    [showToast]
  );

  const handleBrewPotion = useCallback(() => {
    if (isBrewing) return;
    if (selectedIngredients.length < 2) {
      showToast('⚠️', '재료 부족', '마법약을 완성하려면 재료 2개를 모두 넣어주세요!');
      return;
    }

    const currentIngredients = [...selectedIngredients];
    setIsBrewing(true);
    brewTimerRef.current = window.setTimeout(() => {
      const recipe = resolveAlchemyRecipe(currentIngredients);
      setIsBrewing(false);
      setUserStars((prev) => prev + 2);
      setAlchemyRecipe(recipe);
      setSelectedIngredients([]);
    }, 750);
  }, [isBrewing, selectedIngredients, showToast]);

  const handleDrawFortune = useCallback(() => {
    const nextFortune = pickRandomFortune();
    setFortuneText(nextFortune);
    showToast('🔮', '운세 확인', '오늘의 마법 운세가 도착했습니다!');
  }, [showToast]);

  return (
    <>
      <Header
        userStars={userStars}
        cartCount={cart.length}
        onToggleCart={() => setIsCartOpen((prev) => !prev)}
      />

      <SideWings
        selectedIngredients={selectedIngredients}
        isBrewing={isBrewing}
        fortuneText={fortuneText}
        onAddIngredient={handleAddIngredient}
        onResetAlchemy={() => handleResetAlchemy(false)}
        onBrewPotion={handleBrewPotion}
        onDrawFortune={handleDrawFortune}
      />

      {/* 3. 메인 콘텐츠 */}
      <main className="max-w-6xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-8 flex-grow space-y-10 sm:space-y-12 overflow-x-clip">
        {/* 히어로 섹션 */}
        <section className="rounded-3xl p-5 sm:p-10 bg-gradient-to-r from-pink-100 via-purple-100 to-amber-100 border border-pink-200/70 shadow-sm relative overflow-hidden w-full">
          <div
            aria-hidden="true"
            className="hidden sm:flex pointer-events-none select-none absolute -right-4 -bottom-4 items-end space-x-3 opacity-25 text-7xl"
          >
            <span>✨</span>
            <span>🪄</span>
          </div>
          <div className="max-w-2xl mx-auto sm:mx-0 relative z-10 min-w-0 text-center sm:text-left">
            <span className="bg-white/85 text-pink-700 text-xs font-bold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-pink-200 shadow-2xs inline-flex items-center space-x-1.5">
              <span>🪄</span>
              <span className="sm:hidden">당신의 운명을 바꿀 비밀 상점</span>
              <span className="hidden sm:inline">
                우연을 가장해 찾아온, 당신의 운명이 다시 숨 쉬는 곳
              </span>
            </span>

            <h2 className="title-font text-2xl sm:text-4xl font-bold text-purple-950 mt-3 sm:mt-3.5 mb-2.5 sm:mb-3 leading-snug">
              마녀의 비밀 레시피,
              <br />
              <span className="text-pink-600">당신의 세상을 바꿀 거대한 기적</span>을 선물해요!
            </h2>

            <div className="mb-5 sm:mb-6">
              <p className="sm:hidden text-purple-950 text-xs leading-relaxed font-medium">
                멈춰 있던 내일을 바꿀 거대한 기적.
                <br />
                <strong className="font-extrabold text-pink-600 bg-white/90 px-1.5 py-0.5 rounded-md border border-pink-200 inline-block mt-1">
                  진짜 마법을 마주할 준비가 되셨나요?
                </strong>
              </p>

              <p className="hidden sm:block text-purple-950/85 text-sm leading-relaxed font-medium">
                잿빛 일상 끝에 이곳의 문을 연 당신에게, 멈춰 있던 내일을 바꿀 거대한 기적을 건넵니다.
                <br />
                <strong className="font-extrabold text-pink-600 bg-white/90 px-2 py-0.5 rounded-lg border border-pink-200/80 shadow-2xs inline-block mt-0.5">
                  단, 기억하세요. 진짜 마법이 깨어나는 순간 당신의 심장은 이전으로 되돌아갈 수 없다는
                  것을.
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 sm:gap-3">
              <a
                href="#products"
                className="px-5 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all text-center"
              >
                <span className="sm:hidden">소품 8종 구경하기 🛍️</span>
                <span className="hidden sm:inline">운명을 바꿀 소품 8종 보기 🛍️</span>
              </a>
              <a
                href="#packages"
                className="px-5 py-2.5 bg-white/90 hover:bg-white text-purple-900 border border-purple-200 font-bold text-xs sm:text-sm rounded-full shadow-2xs transition-all text-center"
              >
                별사탕 보관소 가기 ⭐
              </a>
            </div>
          </div>
        </section>

        {/* 벤토그리드 하이라이트 */}
        <section id="bento-highlight" className="scroll-mt-28 w-full">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="title-font text-xl sm:text-2xl font-bold text-purple-950 flex items-center">
                <span className="mr-2">🍱</span> 이주의 마법 벤토 하이라이트
              </h3>
              <p className="text-xs text-purple-900/60 font-medium">
                가장 많은 이들의 운명을 흔들어 놓았던 대표 마법 도구
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full">
            {/* 벤토 1: 운명의 하트 볼펜 (커스텀 이미지 2) */}
            <div className="md:col-span-2 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 rounded-3xl p-5 sm:p-7 border border-pink-200 shadow-sm flex flex-col justify-between relative overflow-hidden group w-full">
              <span className="absolute top-4 right-4 z-10 bg-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-2xs">
                🔥 주문량 1위
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-4">
                <div className="sm:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-pink-200/80 shadow-xs aspect-[4/3] bg-white">
                    <img
                      src={HEART_PEN_IMAGE}
                      alt="운명의 하트 볼펜 일러스트"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <span className="text-xs font-bold text-pink-600 bg-pink-100/70 px-2.5 py-0.5 rounded-full">
                    인연 & 마음의 궤적
                  </span>
                  <h4 className="title-font text-2xl sm:text-3xl font-bold text-purple-900 mt-2 mb-2">
                    운명의 하트 볼펜
                  </h4>

                  <p className="sm:hidden text-xs text-purple-900 leading-relaxed font-medium mb-3">
                    이름을 적으면 사랑이 이루어지는 마법 볼펜.
                    <br />
                    상대방이 자꾸만 당신을 떠올리게 됩니다.
                  </p>
                  <p className="hidden sm:block text-sm text-purple-900/80 leading-relaxed font-medium mb-3">
                    좋아하는 사람의 이름을 적으면 붉은 실타래처럼 사랑이 이루어지는 마법 볼펜입니다.
                    <br />
                    상대방이 무심코 당신을 자꾸만 떠올리게 되는 은은하고 달콤한 기적을 선물합니다.
                  </p>

                  <div className="p-2.5 sm:p-3 bg-white/75 rounded-2xl border border-pink-200/60 text-xs text-purple-900 font-medium">
                    <span className="sm:hidden">
                      ⚠️ <strong>부작용:</strong> 상대방이 당신 생각에 밤잠을 설칠 수 있음!
                    </span>
                    <span className="hidden sm:inline">
                      ⚠️ <strong>부작용 경고:</strong> 너무 자주 적으면 상대방이 당신 생각에 밤잠을 설칠 수
                      있습니다!
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 gap-2 flex-wrap sm:flex-nowrap border-t border-pink-200/50">
                <span className="text-lg font-extrabold text-pink-600 title-font shrink-0">
                  별사탕 15개
                </span>
                <div className="flex space-x-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(1)}
                    className="px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white hover:bg-pink-50 text-purple-800 text-xs font-bold rounded-xl border border-pink-200 transition-all cursor-pointer"
                  >
                    상세보기
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(1)}
                    className="px-3.5 py-1.5 sm:px-4 sm:py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    장바구니 담기
                  </button>
                </div>
              </div>
            </div>

            {/* 벤토 2: 시간 모래시계 (커스텀 이미지 3) */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-5 sm:p-6 border border-amber-200 shadow-sm flex flex-col justify-between w-full group">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    시간 왜곡 마법
                  </span>
                  <span className="text-[10px] font-bold text-amber-700/80">⭐ 대표 소품</span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-amber-200/80 shadow-xs aspect-[4/3] bg-white mb-3">
                  <img
                    src={HOURGLASS_IMAGE}
                    alt="시간 모래시계 일러스트"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="title-font text-xl font-bold text-purple-900 mb-1">시간 모래시계</h4>
                <p className="text-xs text-purple-900/70 leading-relaxed mb-3">
                  <span className="sm:hidden">5분 동안 주변 시간을 느리게 흐르게 합니다.</span>
                  <span className="hidden sm:inline">
                    집중이 필요한 5분 동안 주변 세상의 흐름을 느리게 정지시킵니다.
                  </span>
                </p>
                <p className="text-[11px] text-amber-800 bg-amber-100/60 p-2 rounded-xl mb-3">
                  ⚠️ 부작용: 지나간 시간만큼 엄청난 배고픔 주의!
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 gap-2">
                <span className="font-bold text-amber-900 text-sm">별사탕 30개</span>
                <button
                  type="button"
                  onClick={() => handleAddToCart(8)}
                  aria-label="시간 모래시계 장바구니 담기"
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  담기
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 마법 소품 라인업 (8종) */}
        <section id="products" className="scroll-mt-28 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 pb-3 border-b border-pink-100 gap-3 w-full">
            <div className="w-full md:w-auto">
              <h3 className="title-font text-2xl font-bold text-purple-950 flex items-center">
                <i className="fa-solid fa-wand-magic-sparkles text-pink-500 mr-2" aria-hidden="true"></i>{' '}
                마법 소품 라인업 (8종)
              </h3>
              <p className="text-xs text-purple-900/60 font-medium mt-0.5">
                소품을 클릭해 마법 성분과 부작용을 확인해보세요!
              </p>

              <div className="mt-2.5 inline-flex items-center space-x-1.5 bg-purple-50/90 border border-purple-200/80 px-3 py-1.5 rounded-2xl text-[11px] text-purple-900 leading-snug shadow-2xs w-full sm:w-auto">
                <span className="text-sm shrink-0">📸</span>
                <div>
                  <span className="sm:hidden">
                    <strong>[마법 스튜디오 촬영]</strong> 마녀 공방의 소품 8종 실물 사진이 공개되었습니다.
                  </span>
                  <span className="hidden sm:inline">
                    <strong>[차원간 마력보안협정 특별 허가]</strong> 특수 마력 보호 필터를 적용해 마녀
                    공방 소품 8종의 실물 사진을 안전하게 담아냈습니다.
                  </span>
                </div>
              </div>
            </div>

            <span className="text-xs text-pink-600 font-bold bg-pink-50 px-3 py-1.5 rounded-full border border-pink-200 self-start md:self-auto shrink-0 shadow-2xs">
              부엉이 직배송 가능 📦
            </span>
          </div>

          <div id="product-grid" className="feature-grid">
            {PRODUCTS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-pink-100 rounded-3xl p-3.5 sm:p-4 flex flex-col justify-between cute-card shadow-xs group w-full"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item.id)}
                    aria-label={`${item.name} 상세 사진 및 정보 보기`}
                    className="block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-pink-100 bg-pink-50/40 mb-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-400"
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-600 border border-pink-100 truncate">
                      {item.category}
                    </span>
                    <span className="text-xs font-extrabold text-pink-600 shrink-0">
                      ⭐ 별사탕 {item.price}개
                    </span>
                  </div>
                  <h4 className="title-font text-lg font-bold text-purple-950 mb-1 group-hover:text-pink-600 transition-colors">
                    <button
                      type="button"
                      onClick={() => handleOpenDetail(item.id)}
                      className="text-left hover:text-pink-600 transition-colors cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </h4>

                  <p className="text-xs text-purple-900/70 leading-relaxed font-medium mb-3 sm:mb-4 line-clamp-2">
                    <span className="sm:hidden">{item.shortSummary}</span>
                    <span className="hidden sm:inline">{item.summary}</span>
                  </p>
                </div>

                <div className="space-y-1.5 sm:space-y-2 pt-2 border-t border-pink-50">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item.id)}
                    aria-label={`${item.name} 성분 & 부작용 보기`}
                    className="w-full py-1.5 sm:py-2 bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold rounded-xl transition-all border border-purple-100 flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <i className="fa-solid fa-sparkles text-pink-500" aria-hidden="true"></i>
                    <span>성분 & 부작용 보기</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(item.id)}
                    aria-label={`${item.name} 장바구니 담기`}
                    className="w-full py-2 sm:py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95 flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <i className="fa-solid fa-basket-shopping text-xs" aria-hidden="true"></i>
                    <span>장바구니 담기</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 별사탕 패키지 요금제 */}
        <section id="packages" className="scroll-mt-28 pt-4 w-full">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8 px-2">
            <span className="bg-purple-100 text-purple-800 font-bold text-xs px-3 py-1 rounded-full">
              ⭐ 별사탕 보관소
            </span>
            <h3 className="title-font text-2xl sm:text-3xl font-bold text-purple-950 mt-1.5 mb-1">
              별사탕 충전 패키지
            </h3>
            <p className="text-xs text-purple-900/70 font-medium">
              별사탕을 충전하여 원하는 마법 소품을 소장하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">
            {/* 1. 꼬마 요정 */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-pink-100 shadow-sm flex flex-col justify-between hover:border-pink-300 transition-all w-full">
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700">
                    입문용
                  </span>
                  <span className="text-2xl">🧚</span>
                </div>
                <h4 className="title-font text-xl font-bold text-purple-950">꼬마 요정 패키지</h4>
                <div className="my-2 sm:my-3">
                  <span className="text-2xl font-extrabold text-pink-600 title-font">별사탕 30개</span>
                </div>
                <p className="text-xs text-purple-900/70 leading-relaxed font-medium mb-3 sm:mb-4">
                  <span className="sm:hidden">소품 1~2개 구매 및 일반 부엉이 배달용</span>
                  <span className="hidden sm:inline">
                    간단한 소품 1~2개 구매 및 일반 부엉이 배달용으로 가볍게 마법을 체험해보고 싶은 분께
                    권장합니다.
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChargeStars(30, '꼬마 요정 패키지')}
                className="w-full py-2 bg-pink-50 hover:bg-pink-100 text-pink-700 title-font rounded-2xl border border-pink-200 transition-all text-xs font-bold cursor-pointer"
              >
                별사탕 30개 충전하기
              </button>
            </div>

            {/* 2. 대마법사 */}
            <div className="bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-3xl p-5 sm:p-6 border-2 border-amber-300 shadow-lg flex flex-col justify-between transform md:-translate-y-2 relative overflow-hidden w-full">
              <span className="absolute top-3 right-3 bg-amber-400 text-purple-950 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-xs">
                👑 가장 인기
              </span>
              <div>
                <div className="flex items-center space-x-2 mb-1 sm:mb-2">
                  <span className="text-2xl">🧙‍♂️</span>
                  <span className="text-xs font-bold text-amber-300">베스트셀러</span>
                </div>
                <h4 className="title-font text-2xl font-bold text-amber-300">대마법사 패키지</h4>
                <div className="my-2 sm:my-3">
                  <span className="text-3xl font-extrabold text-white title-font">별사탕 100개</span>
                </div>
                <p className="text-xs text-purple-200 leading-relaxed mb-3 sm:mb-4">
                  <span className="sm:hidden">전 품목 교환 가능 + VIP 부엉이 특급 배송</span>
                  <span className="hidden sm:inline">
                    모든 소품 및 한정판 교환 가능! 창문 앞으로 가장 빠르게 직행하는 VIP 부엉이 특급 배송
                    혜택이 즉시 적용됩니다.
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChargeStars(100, '대마법사 패키지')}
                className="w-full py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-purple-950 title-font rounded-2xl transition-all text-xs font-extrabold shadow-md cursor-pointer"
              >
                ⭐ 별사탕 100개 충전하기
              </button>
            </div>

            {/* 3. 달빛 수호자 */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-purple-100 shadow-sm flex flex-col justify-between hover:border-purple-300 transition-all w-full">
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    VIP 전용
                  </span>
                  <span className="text-2xl">🌙</span>
                </div>
                <h4 className="title-font text-xl font-bold text-purple-950">달빛 수호자 패키지</h4>
                <div className="my-2 sm:my-3">
                  <span className="text-2xl font-extrabold text-pink-600 title-font">별사탕 250개</span>
                </div>
                <p className="text-xs text-purple-900/70 leading-relaxed font-medium mb-3 sm:mb-4">
                  <span className="sm:hidden">커스텀 도구 제작 의뢰 + 명예 마법 뱃지</span>
                  <span className="hidden sm:inline">
                    단골 회원 전용 패키지로, 나만의 커스텀 마법 도구 제작 의뢰권과 최고급 명예 마법 뱃지가
                    수여됩니다.
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChargeStars(250, '달빛 수호자 패키지')}
                className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-800 title-font rounded-2xl border border-purple-200 transition-all text-xs font-bold cursor-pointer"
              >
                별사탕 250개 충전하기
              </button>
            </div>
          </div>
        </section>

        {/* 이용 가이드 */}
        <section
          id="guide"
          className="scroll-mt-28 bg-white/80 rounded-3xl p-4 sm:p-8 border border-pink-100 shadow-xs w-full"
        >
          <h3 className="title-font text-xl sm:text-2xl font-bold text-purple-950 mb-3 sm:mb-4 flex items-center">
            <i className="fa-solid fa-scroll text-pink-500 mr-2" aria-hidden="true"></i> 마법마켓 공식 이용
            가이드
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 text-xs sm:text-sm w-full">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 flex items-start space-x-3">
              <span className="text-2xl sm:text-3xl shrink-0">🦉</span>
              <div>
                <h4 className="font-bold text-amber-900 mb-0.5 sm:mb-1">부엉이 택배 배송 안내</h4>
                <p className="text-amber-900/80 leading-relaxed font-medium">
                  <span className="sm:hidden">
                    부엉이 기사님이 영수증과 함께 창가로 배달합니다.
                    <br />
                    <strong className="text-amber-800">창문을 살짝 열어두면 더 빨라요!</strong>
                  </span>
                  <span className="hidden sm:inline">
                    주문 확정 시 마법 훈련을 정식 이수한 부엉이 택배 기사님이 별사탕 영수증을 지참하고
                    고객님의 방 창가로 안전하게 배달해 드립니다.
                    <br />
                    <span className="block mt-1 text-amber-800 font-semibold">
                      창문을 살짝 열어두시면 더욱 빠르고 안전하게 도착합니다.
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-pink-50/70 border border-pink-200/60 flex items-start space-x-3">
              <span className="text-2xl sm:text-3xl shrink-0">⚠️</span>
              <div>
                <h4 className="font-bold text-pink-900 mb-0.5 sm:mb-1">부작용 사전 숙지 유의사항</h4>
                <p className="text-pink-900/80 leading-relaxed font-medium">
                  <span className="sm:hidden">
                    모든 소품엔 고유의 부작용이 포함되어 있습니다.
                    <br />
                    <strong className="text-pink-800">설렘으로 인한 교환·환불은 불가합니다!</strong>
                  </span>
                  <span className="hidden sm:inline">
                    모든 마법 소품에는 고유의 마법 부작용이 포함되어 있으니 구매 전 상세 설명을 반드시
                    확인해 주세요.
                    <br />
                    <span className="block mt-1 text-pink-800 font-semibold">
                      마법으로 인한 심장 두근거림이나 과도한 설렘은 교환 및 환불 사유가 되지 않습니다.
                    </span>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Credits (AI 사용 및 출처) */}
        <section
          id="credits"
          aria-label="Credits 및 출처 안내"
          className="scroll-mt-28 bg-purple-50/70 rounded-3xl p-4 sm:p-6 border border-purple-200/80 shadow-2xs w-full"
        >
          <h3 className="title-font text-lg sm:text-xl font-bold text-purple-950 mb-3 flex items-center">
            <i className="fa-solid fa-sparkles text-pink-500 mr-2" aria-hidden="true"></i> Credits (AI 사용
            및 출처)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-purple-900/85">
            <div className="bg-white/85 rounded-2xl p-3.5 border border-purple-100">
              <h4 className="font-bold text-purple-950 mb-1">🎨 AI 생성 이미지 (8점)</h4>
              <p className="leading-relaxed">
                마법 소품 라인업 8종(운명의 하트 볼펜, 별똥별 지우개, 구름 젤리, 비밀의 오르골 목걸이,
                햇살 한 모금 머그컵, 비밀의 귓속말 편지지, 새벽빛 수면 안대, 시간 모래시계)의 소품 사진은
                Gemini AI 이미지 생성 도구를 활용해 제작했습니다.
              </p>
            </div>
            <div className="bg-white/85 rounded-2xl p-3.5 border border-purple-100">
              <h4 className="font-bold text-purple-950 mb-1">✒️ 그래픽 · 폰트 · 아이콘 출처</h4>
              <p className="leading-relaxed">
                마녀 가마솥 로고 및 소품 도안은 자체 제작 SVG이며, 서체는 Google Fonts(Jua, Noto Sans
                KR), UI 아이콘은 FontAwesome 6를 사용했습니다.
              </p>
            </div>
            <div className="bg-white/85 rounded-2xl p-3.5 border border-purple-100">
              <h4 className="font-bold text-purple-950 mb-1">⚙️ 제작 및 구현</h4>
              <p className="leading-relaxed">
                React · Vite · Tailwind CSS 기반으로 마법마켓 스토어프론트 및 비밀 연금술 인터랙션을
                구성했습니다.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="border-t border-pink-100 py-6 sm:py-8 text-center text-xs text-purple-900/50 bg-white/40 space-y-3 sm:space-y-4 w-full">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center space-y-1 sm:space-y-2">
          <div className="flex items-center space-x-2 font-bold text-purple-800">
            <span>🪄 마법마켓 (Magic Market)</span>
            <span>•</span>
            <span>달빛 아래 숨겨진 비밀 소품점</span>
          </div>
          <p>© 2026 Magic Market. 모든 마법 소품은 당신의 운명을 바꿀 진심으로 빚어집니다. 🌸</p>
        </div>

        <div className="max-w-md w-full mx-auto px-4">
          <div className="py-2.5 px-3 sm:py-3 sm:px-4 rounded-2xl bg-purple-950/5 border border-purple-900/15 text-[11px] sm:text-xs text-purple-900 font-mono hover:bg-purple-950/10 transition-colors text-center shadow-2xs flex flex-col items-center justify-center space-y-1">
            <div className="flex items-center justify-center space-x-1.5">
              <span>⚠️</span>
              <strong className="text-purple-950 font-bold tracking-wider">
                [RESTRICTED · 가상 이메일 예시]
              </strong>
            </div>
            <p className="text-purple-900/80 leading-normal">
              더 강력하고 위험한 주술적 거래를 원한다면 연락해라:
            </p>
            <span className="text-pink-600 font-bold tracking-tight">
              witch.secret.market@gmail.com (예시)
            </span>
            <p className="text-[10px] text-purple-800/70 font-sans">
              ※ 실제 개인 이메일이 아닌 마법 상점 세계관 연출용 가상 예시 주소입니다.
            </p>
          </div>
        </div>
      </footer>

      <DetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartModal
        isOpen={isCartOpen}
        cart={cart}
        userStars={userStars}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />

      <AlchemyModal recipe={alchemyRecipe} onClose={() => setAlchemyRecipe(null)} />

      <Toast toast={toast} />
    </>
  );
}
