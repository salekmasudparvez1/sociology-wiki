import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Pause, Play } from 'lucide-react';
import type { MarqueeNewsItem } from '../../shared/types.ts';
import { usePortal } from '../context/PortalContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';

function renderNewsContent(item: MarqueeNewsItem, langMode: 'bilingual' | 'en' | 'bn') {
  const headline = langMode === 'bn' && item.titleBn ? item.titleBn : item.title;
  const tagText = item.tag ? `${item.tag}: ` : '';

  const inner = (
    <span className="inline-flex items-center gap-1.5 text-xs text-stone-700 dark:text-stone-300 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors whitespace-nowrap font-bengali">
      {tagText && (
        <span className="font-semibold text-[#1E3A8A] dark:text-blue-400">{tagText}</span>
      )}
      <span>{headline}</span>
    </span>
  );

  if (item.linkUrl) {
    if (item.linkUrl.startsWith('/')) {
      return (
        <Link to={item.linkUrl} className="inline-flex items-center focus-visible:underline">
          {inner}
        </Link>
      );
    }
    if (item.linkUrl.startsWith('https://')) {
      return (
        <a
          href={item.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center focus-visible:underline"
        >
          {inner}
        </a>
      );
    }
  }
  return inner;
}

export function NewsMarquee() {
  const { activeNewsItems } = usePortal();
  const { langMode } = useReader();
  const [paused, setPaused] = useState(false);

  if (activeNewsItems.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Latest sociology updates and news feed"
      className="border-b border-stone-200 dark:border-zinc-800 bg-stone-100/80 dark:bg-[#17191E] text-stone-700 dark:text-stone-300"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center gap-3">
        <div className="inline-flex items-center gap-1.5 shrink-0 text-[11px] font-semibold tracking-wider uppercase text-[#1E3A8A] dark:text-blue-400 pr-2 border-r border-stone-300 dark:border-zinc-700">
          <Newspaper className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">
            {langMode === 'bn' ? (
              <span className="font-bengali normal-case tracking-normal">সংবাদ</span>
            ) : (
              'News Feed'
            )}
          </span>
        </div>

        <div className="marquee-container flex-1 min-w-0 overflow-hidden">
          <div className={`marquee-track items-center ${paused ? 'is-paused' : ''}`}>
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center gap-6 pr-6 shrink-0"
              >
                {activeNewsItems.map((item) => (
                  <div key={`${dupIdx}-${item.id}`} className="flex items-center gap-6 shrink-0">
                    {renderNewsContent(item, langMode)}
                    <span aria-hidden="true" className="text-stone-400 dark:text-zinc-600">
                      ·
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume news ticker' : 'Pause news ticker'}
          title={paused ? 'Resume news ticker' : 'Pause news ticker'}
          className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-200/70 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
