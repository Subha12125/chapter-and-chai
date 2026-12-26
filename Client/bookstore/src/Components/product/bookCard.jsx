import React, { useState, useEffect } from 'react';
import { useCart } from '../../Context/cartContext';
import toast from 'react-hot-toast';

const JACKET_PALETTES = {
  'sci-fi': 'from-[#162b33] via-[#1f3b47] to-[#0f1f26]',
  history: 'from-[#4a2b20] via-[#5e382a] to-[#321b13]',
  business: 'from-[#1c382b] via-[#254938] to-[#12241c]',
  'self-help': 'from-[#5c3d22] via-[#704b2b] to-[#3d2715]',
  classic: 'from-[#5a1f24] via-[#70282e] to-[#3d1418]',
  adventure: 'from-[#283f32] via-[#345241] to-[#1a2921]',
  fantasy: 'from-[#2d2442] via-[#3c3059] to-[#1c162b]',
  philosophy: 'from-[#2f2e2b] via-[#403e3a] to-[#1d1c1a]',
  psychology: 'from-[#283447] via-[#33435c] to-[#19212e]',
  finance: 'from-[#1f362c] via-[#284739] to-[#13221b]',
  biography: 'from-[#4f3224] via-[#66412f] to-[#342017]',
  technology: 'from-[#1d2d3a] via-[#263c4d] to-[#121c25]',
  contemporary: 'from-[#4a2c33] via-[#613a43] to-[#301c20]',
  'romance thriller': 'from-[#541f2b] via-[#6e2938] to-[#36131b]',
};

const getJacketGradient = (genre = '') =>
  JACKET_PALETTES[genre.toLowerCase()] || 'from-[#2a1710] via-[#3d2218] to-[#1a0e0a]';

export const BookCoverArt = ({ book, className = '', imgClassName = '' }) => {
  const [failed, setFailed] = useState(!book?.image);

  useEffect(() => {
    setFailed(!book?.image);
  }, [book?.image]);

  const handleLoad = (e) => {
    // OpenLibrary returns a 1x1 blank GIF when a cover is missing
    if (e.currentTarget.naturalWidth < 12 || e.currentTarget.naturalHeight < 12) {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${getJacketGradient(book?.genre)} flex flex-col justify-between p-4 text-[#f8f1e4] select-none ${className}`}
      >
        <div className="border-b border-[#d49a3d]/40 pb-2">
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#e5be76] block truncate">
            {book?.genre || 'Edition'}
          </span>
        </div>
        <div className="my-auto py-2">
          <p
            className="font-serif font-bold text-sm sm:text-base leading-snug line-clamp-4"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {book?.title}
          </p>
        </div>
        <div className="border-t border-[#d49a3d]/30 pt-2">
          <p className="text-[11px] italic text-[#e5d8c5] truncate" style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}>
            {book?.author || 'Chapter & Chai'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <img
        src={book.image}
        alt={book.title}
        onError={() => setFailed(true)}
        onLoad={handleLoad}
        className={`w-full h-full object-cover ${imgClassName}`}
        loading="lazy"
      />
      {/* Subtle physical spine crease & paper sheen */}
      <div
        className="absolute inset-y-0 left-0 w-3.5 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(15,8,4,0.34) 0%, rgba(255,255,255,0.16) 28%, rgba(0,0,0,0.08) 52%, transparent 100%)',
        }}
      />
    </>
  );
};

export const BookCard = ({ book, onClick, variant = 'grid', index = 0 }) => {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isOutOfStock = typeof book.stock === 'number' && book.stock <= 0;
  const isLowStock = typeof book.stock === 'number' && book.stock > 0 && book.stock <= 5;
  const hasRating = typeof book.rating === 'number' && book.rating > 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(book);
    setJustAdded(true);
    toast.success(`"${book.title}" added to your tote`);
    setTimeout(() => setJustAdded(false), 1400);
  };

  /* ──────────────────────────────────────────────────────────────
     EDITORIAL LIST / SHELF INDEX VIEW
     ────────────────────────────────────────────────────────────── */
  if (variant === 'list') {
    return (
      <article
        onClick={() => onClick(book)}
        style={{ animationDelay: `${Math.min(index * 35, 350)}ms` }}
        className="shelf-fade-up group cursor-pointer flex items-center gap-4 sm:gap-7 py-5 px-2 sm:px-4 border-b border-[#e5d5bf] hover:bg-[#f6efe4]/75 transition-colors duration-200 rounded-lg"
      >
        {/* Editorial index number */}
        <span
          className="hidden sm:block w-8 shrink-0 text-right text-lg italic text-[#b29980] group-hover:text-[#8b2e23] transition-colors tabular-nums"
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Miniature 3D Cover */}
        <div className="shrink-0 w-16 sm:w-[74px] aspect-[2/3] relative">
          <div className="book-3d-frame w-full h-full overflow-hidden bg-[#efe4d4]">
            <BookCoverArt book={book} />
          </div>
        </div>

        {/* Title, Author, Synopsis */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {book.genre && (
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b6b56]">
                {book.genre}
              </span>
            )}
            {hasRating && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9a6b1d]">
                <span className="text-[#d49a3d]">★</span>
                {book.rating.toFixed(1)}
              </span>
            )}
            {isLowStock && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9e471a]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9622a]" />
                Only {book.stock} left
              </span>
            )}
          </div>

          <h3
            className="text-base sm:text-xl font-bold text-[#24130d] group-hover:text-[#8b2e23] transition-colors leading-snug truncate"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {book.title}
          </h3>

          <p
            className="text-sm sm:text-base italic text-[#6d5446] leading-tight mt-0.5 truncate"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            {book.author || 'Unknown Author'}
          </p>

          {book.description && (
            <p className="hidden md:block text-xs text-[#7d6759] mt-1.5 line-clamp-1 font-light max-w-2xl">
              {book.description}
            </p>
          )}
        </div>

        {/* Price + Action */}
        <div className="shrink-0 flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-5">
          <span
            className="text-base sm:text-lg font-bold text-[#24130d] tabular-nums"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            ₹{book.price}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
              isOutOfStock
                ? 'bg-[#e8ddd0] text-[#9b897b] cursor-not-allowed'
                : justAdded
                ? 'bg-[#1c382b] text-[#fdfaf4] scale-95'
                : 'bg-[#2a1710] hover:bg-[#8b2e23] text-[#fdfaf4] shadow-sm'
            }`}
            aria-label={`Add ${book.title} to tote`}
          >
            {isOutOfStock ? (
              <span>Sold Out</span>
            ) : justAdded ? (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Added</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="hidden sm:inline">Add to Tote</span>
                <span className="sm:hidden">Add</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  }

  /* ──────────────────────────────────────────────────────────────
     BORDERLESS EDITORIAL GALLERY GRID VIEW
     ────────────────────────────────────────────────────────────── */
  return (
    <article
      onClick={() => onClick(book)}
      style={{ animationDelay: `${Math.min(index * 45, 400)}ms` }}
      className="shelf-fade-up group cursor-pointer flex flex-col"
    >
      {/* Pedestal Stage — soft cream gallery frame with NO hard outer card box */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[#f5eee4] to-[#ede2d2] px-7 sm:px-8 pt-8 pb-7 flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:from-[#efe5d7] group-hover:to-[#e6d7c1]">
        {/* Subtle decorative corner mark */}
        <span className="pointer-events-none absolute top-3.5 left-4 text-[10px] font-medium tracking-[0.2em] uppercase text-[#9b816c]/75">
          {book.genre || 'Shelf'}
        </span>

        {/* Quiet status indicator — only shown when meaningful */}
        {(hasRating || isLowStock || isOutOfStock) && (
          <span
            className={`absolute top-3 right-3.5 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm ${
              isOutOfStock
                ? 'bg-[#2a1710]/80 text-[#f8f1e6]'
                : isLowStock
                ? 'bg-[#fff8ee]/90 text-[#9c4518] border border-[#e9c89f]'
                : 'bg-[#fffdf9]/85 text-[#5c4318] border border-[#e5d5bc]'
            }`}
          >
            {isOutOfStock ? (
              'Sold Out'
            ) : isLowStock ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9622a]" />
                {book.stock} left
              </>
            ) : (
              <>
                <span className="text-[#d49a3d]">★</span>
                {book.rating.toFixed(1)}
              </>
            )}
          </span>
        )}

        {/* Tactile 3D Book Object */}
        <div className="relative w-full max-w-[168px] aspect-[2/3] z-10">
          <div className="book-3d-frame w-full h-full overflow-hidden bg-[#e8dccb]">
            <BookCoverArt book={book} />
          </div>
          {/* Soft grounded shadow ellipse */}
          <div className="book-stage-shadow mx-auto w-[84%] h-3 -mt-1 rounded-full pointer-events-none" />
        </div>
      </div>

      {/* Minimalist Editorial Metadata Below Stage */}
      <div className="pt-4 px-1 flex-1 flex flex-col justify-between">
        <div>
          <h3
            className="font-serif font-bold text-[17px] text-[#24130d] group-hover:text-[#8b2e23] transition-colors leading-snug line-clamp-1"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            title={book.title}
          >
            {book.title}
          </h3>

          <p
            className="text-[15px] italic text-[#73594a] mt-0.5 line-clamp-1"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            {book.author || 'Unknown Author'}
          </p>
        </div>

        {/* Hairline Price & Subtle Add Action */}
        <div className="mt-3 pt-2.5 border-t border-[#e7d9c5] flex items-center justify-between gap-2">
          <span
            className="text-base font-bold text-[#24130d] tabular-nums tracking-tight"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            ₹{book.price}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-200 ${
              isOutOfStock
                ? 'text-[#a39182] bg-[#efe6da] cursor-not-allowed'
                : justAdded
                ? 'bg-[#1c382b] text-[#fffdf9]'
                : 'text-[#2a1710] hover:text-[#fffdf9] bg-[#f3eadc] hover:bg-[#8b2e23]'
            }`}
            title={isOutOfStock ? 'Out of stock' : 'Add to tote'}
            aria-label={`Add ${book.title} to tote`}
          >
            {isOutOfStock ? (
              <span>Sold out</span>
            ) : justAdded ? (
              <>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Added</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
