import type { MagicProduct } from '../data/magicMarketData';

interface ProductIconProps {
  product: MagicProduct;
  sizeBoxClass?: string;
  preferImage?: boolean;
}

export function ProductIcon({
  product,
  sizeBoxClass = 'w-6 h-6',
  preferImage = false,
}: ProductIconProps) {
  if (preferImage && product.imageSrc) {
    return (
      <div className={`${sizeBoxClass} flex-shrink-0 overflow-hidden rounded-xl`}>
        <img
          src={product.imageSrc}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover block"
        />
      </div>
    );
  }
  if (product.iconType === 'pen') {
    return (
      <div className={`${sizeBoxClass} flex-shrink-0 flex items-center justify-center pointer-events-none`}>
        <svg viewBox="0 0 48 48" width="100%" height="100%" style={{ display: 'block' }} fill="none">
          <path d="M10 38 L14 34 L18 38 Z" fill="#fbbf24" />
          <path d="M10 38 L8 40" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 34 L30 18 L34 22 L18 38 Z" fill="#f472b6" />
          <path d="M17 31 L31 17" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <rect x="15" y="31" width="6" height="4" transform="rotate(-45 18 33)" fill="#fbcfe8" />
          <path
            d="M30 16 C28 12 33 8 36 12 C39 8 44 12 42 16 C40 20 36 23 36 23 C36 23 32 20 30 16 Z"
            fill="#ec4899"
          />
        </svg>
      </div>
    );
  }

  if (product.iconType === 'eraser') {
    return (
      <div className={`${sizeBoxClass} flex-shrink-0 flex items-center justify-center pointer-events-none`}>
        <svg viewBox="0 0 48 48" width="100%" height="100%" style={{ display: 'block' }} fill="none">
          <rect x="8" y="16" width="32" height="20" rx="3" transform="rotate(-10 24 26)" fill="#c084fc" />
          <rect
            x="18"
            y="16"
            width="22"
            height="20"
            rx="2"
            transform="rotate(-10 24 26)"
            fill="#fbcfe8"
            stroke="#a855f7"
            strokeWidth="1.5"
          />
          <circle cx="28" cy="25" r="2.5" fill="#fbbf24" />
        </svg>
      </div>
    );
  }

  if (product.iconType === 'necklace') {
    return (
      <div className={`${sizeBoxClass} flex-shrink-0 flex items-center justify-center pointer-events-none`}>
        <svg viewBox="0 0 48 48" width="100%" height="100%" style={{ display: 'block' }} fill="none">
          <path
            d="M12 10 Q24 28 36 10"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="2 2"
          />
          <path
            d="M24 24 C22 18 16 18 16 23 C16 28 24 35 24 35 C24 35 32 28 32 23 C32 18 26 18 24 24 Z"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="25" r="2.5" fill="#f43f5e" />
          <circle cx="24" cy="19" r="1.5" fill="none" stroke="#d97706" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${sizeBoxClass} flex-shrink-0 flex items-center justify-center text-xl sm:text-2xl leading-none select-none`}
      aria-hidden="true"
    >
      {product.emoji}
    </div>
  );
}
