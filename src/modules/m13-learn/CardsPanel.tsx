import { useState } from 'react';
import { DownloadLinks } from '../../components/media/AssetViewer';
import { useLoaded } from '../../components/media/useLoaded';
import { NamedRef } from '../../components/ui/NamedRef';
import { loadAssetJson } from '../../data/assets';
import { useLearnStore } from '../../stores/learnStore';
import { dueCards } from './practice';

interface Card { cardId: string; front: string; back: string; hint?: string; entityId?: string }
interface Deck { cards: Card[] }

/** Flashcards that come back after 1, 3, 7, 16 and 35 days. */
export function CardsPanel({ topic }: { topic: string }) {
  const { data, error } = useLoaded(`deck:${topic}`, () => loadAssetJson<Deck>(`flashcards/json/deck-${topic}.json`));
  const states = useLearnStore((s) => s.cards), rate = useLearnStore((s) => s.rateCard);
  const [open, setOpen] = useState(false), [again, setAgain] = useState<string[]>([]), [seen, setSeen] = useState(0), [all, setAll] = useState<string[] | null>(null);
  if (error) return <p className="cx-banner cx-banner-rose" role="alert">{error}</p>;
  if (!data) return <p className="cx-note">Loading the cards…</p>;
  const ids = data.cards.map((c) => c.cardId), known = ids.filter((id) => (states[id]?.box ?? 0) >= 3).length;
  // Cards that were not known return at the end of this round. "All cards" goes through the deck once, whatever the dates say.
  const queue = all ?? [...dueCards(ids, states, new Date()).filter((id) => !again.includes(id)), ...again];
  const card = data.cards.find((c) => c.cardId === queue[0]);
  const answer = (yes: boolean) => {
    if (!card) return;
    rate(card.cardId, yes); setOpen(false); setSeen(seen + 1);
    if (all) setAll([...all.slice(1), ...(yes ? [] : [card.cardId])]);
    else setAgain(yes ? again.filter((id) => id !== card.cardId) : [...again.filter((id) => id !== card.cardId), card.cardId]);
  };
  const next = ids.map((id) => states[id]?.due).filter((d): d is string => Boolean(d)).sort()[0];
  return (
    <section className="cx-card cx-learn-panel" aria-label="Flashcards">
      <p className="cx-note">{queue.length} {queue.length === 1 ? 'card' : 'cards'} left in this round. {known} of {ids.length} cards are well known.</p>
      {card ? (
        <>
          <div className="cx-flashcard" data-open={open}>
            <h2>{card.front}</h2>
            {open ? <div aria-live="polite"><p>{card.back}</p>{card.hint && <p className="cx-note">{card.hint}</p>}{card.entityId && <NamedRef id={card.entityId} />}</div>
              : <button type="button" className="cx-btn cx-btn-primary" onClick={() => setOpen(true)}>Show the answer</button>}
          </div>
          {open && (
            <div className="cx-library-groups" role="group" aria-label="Did you know it?">
              <button type="button" className="cx-btn" onClick={() => answer(false)}>Not yet, show it again</button>
              <button type="button" className="cx-btn cx-btn-primary" onClick={() => answer(true)}>I knew it</button>
            </div>
          )}
        </>
      ) : (
        <div className="cx-flashcard">
          <h2>{seen ? 'Done for today' : 'Nothing to repeat today'}</h2>
          {next && <p>The next card returns on {next}.</p>}
          <button type="button" className="cx-btn" onClick={() => { setSeen(0); setAll(ids); }}>Go through all cards</button>
        </div>
      )}
      <p className="cx-note">Your progress stays in this browser. The deck also works in Anki: import the TSV file.</p>
      <DownloadLinks files={[`flashcards/anki-tsv/deck-${topic}.tsv`]} />
    </section>
  );
}
