import {
  ALCHEMY_RECIPES,
  DEFAULT_ALCHEMY_RECIPE,
  FORTUNES,
  PRODUCTS,
  type AlchemyIngredient,
  type AlchemyRecipe,
  type MagicProduct,
} from '../data/magicMarketData';

export interface ReceiptSummary {
  receiptNo: string;
  items: MagicProduct[];
  totalCost: number;
}

export type CheckoutResult =
  | { ok: true; nextStars: number; receipt: ReceiptSummary }
  | { ok: false; reason: 'empty' | 'insufficient'; shortage?: number };

export function findProductById(id: number): MagicProduct | undefined {
  return PRODUCTS.find((item) => item.id === id);
}

export function calculateCartTotal(cart: MagicProduct[]): number {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

export function processCheckout(
  cart: MagicProduct[],
  userStars: number,
  randomFn: () => number = Math.random
): CheckoutResult {
  if (cart.length === 0) {
    return { ok: false, reason: 'empty' };
  }

  const totalCost = calculateCartTotal(cart);
  if (userStars < totalCost) {
    return {
      ok: false,
      reason: 'insufficient',
      shortage: totalCost - userStars,
    };
  }

  const receiptDigits = Math.floor(1000 + randomFn() * 9000);
  return {
    ok: true,
    nextStars: userStars - totalCost,
    receipt: {
      receiptNo: `#OWL-${receiptDigits}`,
      items: [...cart],
      totalCost,
    },
  };
}

export function resolveAlchemyRecipe(ingredients: AlchemyIngredient[]): AlchemyRecipe {
  if (ingredients.length < 2) {
    return DEFAULT_ALCHEMY_RECIPE;
  }
  const key1 = `${ingredients[0].emoji}+${ingredients[1].emoji}`;
  const key2 = `${ingredients[1].emoji}+${ingredients[0].emoji}`;
  return ALCHEMY_RECIPES[key1] || ALCHEMY_RECIPES[key2] || DEFAULT_ALCHEMY_RECIPE;
}

export function pickRandomFortune(randomFn: () => number = Math.random): string {
  const index = Math.floor(randomFn() * FORTUNES.length);
  return FORTUNES[index] ?? FORTUNES[0];
}

export function getCauldronBgClass(lastEmoji?: string): string {
  if (lastEmoji === '🐸') {
    return 'w-18 h-18 rounded-3xl bg-gradient-to-b from-emerald-100 to-teal-200 flex items-center justify-center text-3xl shadow-inner relative transition-colors duration-500';
  }
  if (lastEmoji === '🪶') {
    return 'w-18 h-18 rounded-3xl bg-gradient-to-b from-blue-100 to-indigo-200 flex items-center justify-center text-3xl shadow-inner relative transition-colors duration-500';
  }
  if (lastEmoji === '🍄') {
    return 'w-18 h-18 rounded-3xl bg-gradient-to-b from-purple-200 to-rose-200 flex items-center justify-center text-3xl shadow-inner relative transition-colors duration-500';
  }
  if (lastEmoji === '⭐') {
    return 'w-18 h-18 rounded-3xl bg-gradient-to-b from-amber-100 to-pink-200 flex items-center justify-center text-3xl shadow-inner relative transition-colors duration-500';
  }
  return 'w-18 h-18 rounded-3xl bg-gradient-to-b from-purple-100 to-pink-100 flex items-center justify-center text-3xl shadow-inner relative transition-colors duration-500';
}

export function canElementScrollInDirection(
  scrollTop: number,
  clientHeight: number,
  scrollHeight: number,
  deltaY: number
): boolean {
  if (scrollHeight <= clientHeight + 1) {
    return false;
  }
  if (deltaY > 0) {
    return scrollTop > 0;
  }
  if (deltaY < 0) {
    return scrollTop + clientHeight < scrollHeight - 1;
  }
  return false;
}
