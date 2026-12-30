import { useState } from 'react';
import Split from '../components/Split';

/* A public practice puzzle. The answer is in the page on purpose; it scores nothing. */
const CIPHER = 'TEFLU0hZQXtidXlfdGhlX2RpcH0=';

export default function Warmup() {
  const [value, setValue] = useState('');
  const [state, setState] = useState<'idle' | 'wrong' | 'solved'>('idle');
  const [hint, setHint] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState(value.trim() === atob(CIPHER) ? 'solved' : 'wrong');
  };
  return (
    <section id="warmup" className={`warmup ${state}`}>
      <div className="warmup-copy">
        <p className="eyebrow">Practice round</p>
        <h2><Split text="Warm-up trade" /></h2>
        <p>Try one before the bell. Decode the order below and submit the flag. It is only for fun and scores nothing.</p>
      </div>
      <div className="terminal">
        <p className="term-bar"><span>order.txt</span><span>{state === 'solved' ? 'Filled' : 'Open'}</span></p>
        <code>{CIPHER}</code>
        <form onSubmit={submit}>
          <label htmlFor="flag">Flag</label>
          <input id="flag" value={value} placeholder="LAKSHYA{...}" autoComplete="off" spellCheck={false}
            onChange={(e) => { setValue(e.target.value); setState('idle'); }} />
          <button type="submit">Submit flag</button>
        </form>
        <p className="term-status" role="status">
          {state === 'solved' && 'Correct. Order filled. You are ready for the floor.'}
          {state === 'wrong' && 'That flag does not match. Check the spelling and braces, then try again.'}
        </p>
        <button type="button" className="term-hint" onClick={() => setHint(true)}>
          {hint ? 'The trailing = is a clue. Look up Base64.' : 'Show a hint'}
        </button>
      </div>
    </section>
  );
}
