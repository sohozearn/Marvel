/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState, type MouseEvent } from 'react';
import { getPosterKey, MARVEL_POSTERS } from './data/marvelPosters';
import {
  leftItems,
  RELATED_GROUPS,
  rightItems,
  type MarvelEntry,
} from './data/marvelTimeline';

const DEFAULT_STATUS =
  '✨ যেকোনো মুভি বা সিরিজে ক্লিক করলে ওই সিরিজের সব পার্ট ও সংযুক্ত মুভি/সিরিজ জ্বলজ্বল করবে';

const FINALE_ITEMS: MarvelEntry[] = [
  { main: 'DOOMSDAY', sub: 'AVENGERS', yr: '2026', st: 'st-doom', group: 'avengers' },
  { main: 'SECRET WARS', sub: 'AVENGERS', yr: '2027', st: 'st-avengers', group: 'avengers' },
];

interface SnakeNode extends MarvelEntry {
  arrowClass: string;
}

function buildSnakeRows(items: MarvelEntry[], cols = 5): SnakeNode[][] {
  const totalRows = Math.ceil(items.length / cols);
  const rows: SnakeNode[][] = [];

  for (let r = 0; r < totalRows; r++) {
    const isReversed = r % 2 === 1;
    const slice = items.slice(r * cols, r * cols + cols);
    const displayItems = isReversed ? [...slice].reverse() : slice;

    const rowNodes: SnakeNode[] = displayItems.map((item, idx) => {
      let arrowClass = '';
      if (!isReversed) {
        if (idx < displayItems.length - 1) arrowClass = 'arrow-right';
        else if (r < totalRows - 1) arrowClass = 'arrow-down';
      } else {
        if (idx > 0) arrowClass = 'arrow-left';
        else if (r < totalRows - 1) arrowClass = 'arrow-down';
      }
      return { ...item, arrowClass };
    });

    rows.push(rowNodes);
  }

  return rows;
}

export default function App() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const leftRows = useMemo(() => buildSnakeRows(leftItems), []);
  const rightRows = useMemo(() => buildSnakeRows(rightItems), []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const getHighlightState = (item: MarvelEntry): 'primary' | 'related' | 'none' => {
    if (normalizedQuery) {
      const fullText =
        `${item.sub ?? ''} ${item.main} ${item.part ?? ''} ${item.yr} ${item.keywords ?? ''}`.toLowerCase();
      if (fullText.includes(normalizedQuery)) return 'primary';
      if (activeGroup) {
        const grp = item.group || item.main;
        if (grp === activeGroup) return 'primary';
      }
      return 'none';
    }

    if (!activeGroup) return 'none';
    const grp = item.group || item.main;
    if (grp === activeGroup) return 'primary';

    const relatedGroupSet = new Set(RELATED_GROUPS[activeGroup] ?? []);
    if (relatedGroupSet.has(grp)) return 'related';
    if (item.tags?.includes(activeGroup)) return 'related';
    if (activeGroup === 'avengers' && item.tags && item.tags.length > 0) return 'none';

    return 'none';
  };

  const { primaryCount, relatedCount } = useMemo(() => {
    let primary = 0;
    let related = 0;
    for (const item of [...leftItems, ...rightItems, ...FINALE_ITEMS]) {
      const state = getHighlightState(item);
      if (state === 'primary') primary++;
      else if (state === 'related') related++;
    }
    return { primaryCount: primary, relatedCount: related };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGroup, normalizedQuery]);

  const hasSelection = Boolean(activeGroup || normalizedQuery);

  const handleNodeClick = (
    e: MouseEvent<HTMLDivElement>,
    group: string,
    label: string,
  ) => {
    e.stopPropagation();
    setSearchQuery('');
    if (!group || activeGroup === group) {
      setActiveGroup(null);
      setActiveLabel('');
      return;
    }
    setActiveGroup(group);
    setActiveLabel(label);
  };

  const handleClear = (e?: MouseEvent<HTMLButtonElement>) => {
    e?.stopPropagation();
    setActiveGroup(null);
    setActiveLabel('');
    setSearchQuery('');
  };

  let statusText = DEFAULT_STATUS;
  if (normalizedQuery) {
    statusText = `🔍 "${searchQuery.trim()}" — ${primaryCount}টি টাইটেল পাওয়া গেছে`;
  } else if (activeGroup) {
    statusText =
      relatedCount > 0
        ? `🔥 "${activeLabel || activeGroup.toUpperCase()}" — মূল ${primaryCount}টি + সংযুক্ত ${relatedCount}টি জ্বলজ্বল করছে`
        : `🔥 হাইলাইট চালু: "${activeLabel || activeGroup.toUpperCase()}" (${primaryCount}টি পার্ট জ্বলজ্বল করছে)`;
  }

  const renderSnakeGrid = (rows: SnakeNode[][], prefix: string) =>
    rows.map((row, rowIdx) => (
      <div className="snake-row" key={`${prefix}-row-${rowIdx}`}>
        {row.map((m, colIdx) => {
          const grp = m.group || m.main;
          const hlState = getHighlightState(m);
          const hlClass =
            hlState === 'primary'
              ? ' is-highlighted'
              : hlState === 'related'
                ? ' is-related'
                : '';
          const label = [m.main, m.part].filter(Boolean).join(' ').trim();
          const posterUrl = MARVEL_POSTERS[getPosterKey(m)];

          return (
            <div
              key={`${prefix}-${rowIdx}-${colIdx}-${m.main}-${m.yr}`}
              className={`logo-node ${m.arrowClass}${hlClass}`}
              data-group={grp}
              onClick={(e) => handleNodeClick(e, grp, label)}
            >
              {posterUrl && (
                <div className="poster-bg-wrap">
                  <img
                    src={posterUrl}
                    alt={`${label} poster`}
                    className="poster-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="poster-scrim" />
                </div>
              )}
              <div className={`m-logo ${m.st}`}>
                {m.sub && <span className="m-sub">{m.sub}</span>}
                <span className="m-main">
                  {m.main}
                  {m.part && <span className="part-num">{m.part}</span>}
                </span>
                {m.yr && <span className="yr-tag">{m.yr}</span>}
              </div>
            </div>
          );
        })}
      </div>
    ));

  return (
    <div className="marvel-page">
      <div className="toolbar">
        <span id="statusText">{statusText}</span>
        <div className="toolbar-actions">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 মুভি বা সিরিজ খুঁজুন..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim()) {
                setActiveGroup(null);
                setActiveLabel('');
              }
            }}
            aria-label="Search Marvel movies and series"
          />
          <button
            type="button"
            className="btn btn-clear"
            id="clearBtn"
            onClick={handleClear}
          >
            ✖ হাইলাইট বন্ধ
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => window.print()}
          >
            🖨️ PDF সেভ
          </button>
        </div>
      </div>

      <div
        className={`poster${hasSelection ? ' has-selection' : ''}`}
        id="posterBox"
        onClick={() => {
          if (hasSelection) handleClear();
        }}
      >
        <div className="poster-header">
          <div className="marvel-box">MARVEL</div>
          <div className="poster-title">
            ALL MARVEL MOVIES &amp; SERIES — COMPLETE CHRONOLOGY
          </div>
          <div className="poster-sub">
            1944 – 2026+ • CLICK ANY TITLE TO GLOW ALL PARTS
          </div>
        </div>

        <div className="columns-wrap">
          <div className="col-box">
            <div className="col-header">
              LEGACY • X-MEN • SONY • NETFLIX / ABC / FREEFORM SERIES
            </div>
            <div id="leftFlow">{renderSnakeGrid(leftRows, 'left')}</div>
          </div>

          <div className="col-box">
            <div className="col-header">
              MARVEL CINEMATIC UNIVERSE — MOVIES, SPECIALS &amp; DISNEY+ SERIES
            </div>
            <div id="rightFlow">{renderSnakeGrid(rightRows, 'right')}</div>
          </div>
        </div>

        <div className="finale-bar">
          <span className="finale-arrow-diag">↘</span>
          {FINALE_ITEMS.map((item, idx) => {
            const hlState = getHighlightState(item);
            const hlClass =
              hlState === 'primary'
                ? ' is-highlighted'
                : hlState === 'related'
                  ? ' is-related'
                  : '';
            const isSecretWars = item.main === 'SECRET WARS';
            const posterUrl = MARVEL_POSTERS[getPosterKey(item)];

            return (
              <div
                key={item.main}
                className="contents"
              >
                {idx === 1 && <span className="finale-arrow-mid">➔</span>}
                <div
                  className={`finale-node logo-node${hlClass}`}
                  data-group={item.group}
                  onClick={(e) => handleNodeClick(e, item.group, item.main)}
                >
                  {posterUrl && (
                    <div className="poster-bg-wrap">
                      <img
                        src={posterUrl}
                        alt={`${item.main} poster`}
                        className="poster-img"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <div className="poster-scrim" />
                    </div>
                  )}
                  <div className={`m-logo ${item.st}`}>
                    <span className="m-sub">{item.sub}</span>
                    <span
                      className={`m-main ${isSecretWars ? 'finale-secret-wars' : 'finale-main'}`}
                    >
                      {item.main}
                    </span>
                    <span className="yr-tag">{item.yr}</span>
                  </div>
                </div>
              </div>
            );
          })}
          <span className="finale-arrow-diag">↙</span>
        </div>
      </div>
    </div>
  );
}
