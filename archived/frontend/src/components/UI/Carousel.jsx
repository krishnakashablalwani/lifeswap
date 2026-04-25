import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carousel({ children, title, subtitle }) {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollAmount = container.clientWidth * 0.7;
    container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    setShowLeftArrow(container.scrollLeft > 10);
    setShowRightArrow(container.scrollLeft < container.scrollWidth - container.clientWidth - 10);
  };

  return (
    <div className="relative group/carousel mb-12 overflow-hidden">
      {/* Header */}
      {title && (
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {subtitle && <p className="text-text-dim text-xs mt-0.5">{subtitle}</p>}
          </div>
          <button className="text-text-dim text-[11px] hover:text-text-secondary transition-colors font-medium cursor-pointer tracking-wide">
            View All →
          </button>
        </div>
      )}

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-10 w-20 flex items-center justify-start pl-2 bg-gradient-to-r from-[#000000] via-[#000000]/80 to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/[0.15] transition-all shadow-2xl">
              <ChevronLeft size={20} className="text-white" />
            </div>
          </button>
        )}

        {/* Items */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
        >
          {children}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-10 w-20 flex items-center justify-end pr-2 bg-gradient-to-l from-[#000000] via-[#000000]/80 to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/[0.15] transition-all shadow-2xl">
              <ChevronRight size={20} className="text-white" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
