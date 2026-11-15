/**
 * Kereshető szakszótár — React-sziget (client:load).
 * UI-szöveg az l10n rétegből (glossary.* kulcsok), AGENTS.md — propként érkezik,
 * így a teljes hu.arb nem kerül a böngészőbe.
 */
import { useMemo, useState } from 'react';


export interface GlossaryItem {
  term: string;
  def: string;
}

export interface GlossaryStrings {
  search_label: string;
  search_placeholder: string;
  empty: string;
}

export default function GlossarySearch({ items, s }: { items: GlossaryItem[]; s: GlossaryStrings }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('hu');
    if (!q) return items;
    return items.filter(
      (it) =>
        it.term.toLocaleLowerCase('hu').includes(q) ||
        it.def.toLocaleLowerCase('hu').includes(q),
    );
  }, [items, query]);

  return (
    <div className="glossary">
      <div className="glossary__search">
        <label htmlFor="glossary-q">{s.search_label}</label>
        <input
          id="glossary-q"
          type="search"
          placeholder={s.search_placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="glossary__empty">{s.empty}</p>
      ) : (
        <dl className="glossary__list">
          {filtered.map((item) => (
            <div className="glossary__item" key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.def}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
