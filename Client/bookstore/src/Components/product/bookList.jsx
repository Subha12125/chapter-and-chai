import React, { useMemo, useState } from 'react';
import { BookCard, BookCoverArt } from './bookCard';
import { useCart } from '../../Context/cartContext';
import toast from 'react-hot-toast';

export const BookList = ({
  books = [],
  allBooks,
  onBookSelect,
  selectedCategory = 'all',
  onCategoryChange,
  searchQuery = '',
}) => {
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const sourceBooks = allBooks && allBooks.length > 0 ? allBooks : books;

  // Dynamically derive genre pills with real counts from the catalog
  const genreOptions = useMemo(() => {
    const counts = {};
    sourceBooks.forEach((b) => {
      if (b.genre) {
        const key = b.genre.trim();
        counts[key] = (counts[key] || 0) + 1;
      }
    });

    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([label, count]) => ({
        id: label.toLowerCase(),
        label,
        count,
      }));

    return [{ id: 'all', label: 'All Titles', count: sourceBooks.length }, ...sorted];
  }, [sourceBooks]);

  // Sort displayed books
  const sortedBooks = useMemo(() => {
    const list = [...books];
    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price-desc':
        return list.sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'title-asc':
        return list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      default:
        return list.sort(
          (a, b) =>
            Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
            (b.rating || 0) - (a.rating || 0)
        );
    }
  }, [books, sortBy]);

  // Featured Editor's Spotlight (highest-rated / bestseller)
  const spotlightBook = useMemo(() => {
    if (!sourceBooks || sourceBooks.length === 0) return null;
    const ranked = [...sourceBooks].sort(
      (a, b) =>
        Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
        (b.rating || 0) - (a.rating || 0)
    );
    return ranked[0];
  }, [sourceBooks]);

  const showSpotlight =
    Boolean(spotlightBook) &&
    (!selectedCategory || selectedCategory.toLowerCase() === 'all') &&
    !searchQuery;

  const handleSpotlightAdd = (e) => {
    e.stopPropagation();
    if (!spotlightBook) return;
    addToCart(spotlightBook);
    toast.success(`"${spotlightBook.title}" added to your tote`);
  };

  return (
    <section id="catalog-section" className="py-14 sm:py-20">
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-[#e2d3bc]">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#8b2e23]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8b2e23]">
              Curated Shelves · {sourceBooks.length} Editions
            </span>
          </div>

          <h2
            className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#24130d] tracking-tight leading-[1.05]"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Bestselling{' '}
            <span
              className="italic font-normal text-[#8b2e23]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: '1.12em' }}
            >
              Books
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#6f584b] mt-3 max-w-xl font-light leading-relaxed">
            {searchQuery
              ? `Showing ${sortedBooks.length} ${sortedBooks.length === 1 ? 'edition' : 'editions'} matching “${searchQuery}”.`
              : 'Thoughtfully chosen paperbacks and collector editions — ready to pair with an evening cup of chai.'}
          </p>
        </div>

        {/* Sort & View Switcher */}
        <div className="flex items-center gap-2.5 self-start md:self-end shrink-0">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort books"
              className="appearance-none cursor-pointer pl-3.5 pr-9 py-2 rounded-full bg-[#fffdf9] border border-[#dfd0ba] hover:border-[#bfa786] text-xs font-medium text-[#2a1710] focus:outline-none focus:ring-2 focus:ring-[#8b2e23]/20 transition-colors"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Title: A–Z</option>
            </select>
            <svg
              className="w-3.5 h-3.5 text-[#7a6254] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Grid / List Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#efe5d7] border border-[#e0d0b8]">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Gallery grid view"
              title="Gallery view"
              className={`p-1.5 rounded-full transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-[#24130d] text-[#fdfaf5] shadow-sm'
                  : 'text-[#6e5749] hover:text-[#24130d]'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
                />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="Editorial list view"
              title="List view"
              className={`p-1.5 rounded-full transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-[#24130d] text-[#fdfaf5] shadow-sm'
                  : 'text-[#6e5749] hover:text-[#24130d]'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Single-Line Genre Filter Rail */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-5 mb-2">
        {genreOptions.map((cat) => {
          const isSelected = (selectedCategory || 'all').toLowerCase() === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange && onCategoryChange(cat.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                isSelected
                  ? 'bg-[#1c382b] text-[#fcf8f0] shadow-sm'
                  : 'bg-transparent text-[#574033] border border-[#dfcfba] hover:border-[#8b6b56] hover:bg-[#f4ece0]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] tabular-nums ${
                  isSelected ? 'text-[#e3c27e]' : 'text-[#9b816c]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editor's Spotlight Banner */}
      {showSpotlight && (
        <div
          onClick={() => onBookSelect(spotlightBook)}
          className="cursor-pointer relative overflow-hidden rounded-3xl bg-[#162d22] text-[#faf4e8] mb-12 px-7 py-9 sm:px-12 sm:py-11 border border-[#244435] shadow-[0_24px_50px_-24px_rgba(20,41,31,0.55)] group"
        >
          {/* Ambient warm lamplight glow */}
          <div
            className="pointer-events-none absolute -top-20 -right-10 w-80 h-80 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #d49a3d 0%, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #8b2e23 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Floating 3D Spotlight Book */}
            <div className="shrink-0 w-36 sm:w-44 md:w-48 aspect-[2/3]">
              <div className="book-3d-spotlight w-full h-full overflow-hidden bg-[#244233]">
                <BookCoverArt book={spotlightBook} />
              </div>
            </div>

            {/* Editorial Copy */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5be76] mb-3">
                <span className="h-px w-6 bg-[#e5be76]/70" />
                <span>Editor’s Spotlight</span>
                {spotlightBook.rating > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#faf4e8] bg-white/10 px-2 py-0.5 rounded-full tracking-normal">
                    <span className="text-[#e5be76]">★</span>
                    {spotlightBook.rating.toFixed(1)}
                  </span>
                )}
              </div>

              <h3
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {spotlightBook.title}
              </h3>

              <p
                className="text-lg sm:text-xl italic text-[#e3d4be] mt-1.5"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                by {spotlightBook.author}
              </p>

              {spotlightBook.description && (
                <p className="text-sm sm:text-[15px] text-[#cfd9d2] mt-4 max-w-xl leading-relaxed font-light line-clamp-2 mx-auto md:mx-0">
                  {spotlightBook.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  onClick={handleSpotlightAdd}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d49a3d] hover:bg-[#e1ab50] text-[#1c1109] text-xs sm:text-sm font-bold transition-all duration-200 shadow-lg shadow-black/20"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span>Add to Tote · ₹{spotlightBook.price}</span>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookSelect(spotlightBook);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#faf4e8]/30 hover:border-[#faf4e8]/70 hover:bg-white/5 text-[#faf4e8] text-xs sm:text-sm font-medium transition-all duration-200"
                >
                  <span>Inspect Edition</span>
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Book Catalog Display */}
      {sortedBooks.length > 0 ? (
        viewMode === 'grid' ? (
          <div
            key={`grid-${selectedCategory}-${sortBy}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-11"
          >
            {sortedBooks.map((book, idx) => (
              <BookCard
                key={book._id || book.id}
                book={book}
                onClick={onBookSelect}
                variant="grid"
                index={idx}
              />
            ))}
          </div>
        ) : (
          <div
            key={`list-${selectedCategory}-${sortBy}`}
            className="border-t border-[#e5d5bf]"
          >
            {sortedBooks.map((book, idx) => (
              <BookCard
                key={book._id || book.id}
                book={book}
                onClick={onBookSelect}
                variant="list"
                index={idx}
              />
            ))}
          </div>
        )
      ) : (
        <div className="rounded-3xl bg-[#f5eee3] border border-[#e3d3bc] p-12 text-center max-w-md mx-auto my-10">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#e9dcc9] flex items-center justify-center text-[#8b2e23]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
          </div>
          <h3
            className="text-xl font-bold text-[#24130d]"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Nothing on This Shelf Yet
          </h3>
          <p className="text-sm text-[#6f584b] mt-2 font-light leading-relaxed">
            No editions matched your current filter. Browse the full catalog to discover something new.
          </p>
          <button
            onClick={() => onCategoryChange && onCategoryChange('all')}
            className="mt-6 px-5 py-2.5 rounded-full bg-[#1c382b] hover:bg-[#254938] text-[#fdfaf5] text-xs font-semibold transition-colors"
          >
            View All {sourceBooks.length} Books
          </button>
        </div>
      )}
    </section>
  );
};
