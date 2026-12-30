import { useState } from 'react';
import Split from '../components/Split';
import { Plus } from 'lucide-react';
import { FAQS } from '../content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="faq">
      <header>
        <h2><Split text="Before you buy in" /></h2>
      </header>
      <ul>
        {FAQS.map((f, i) => (
          <li key={f.q} className={open === i ? 'open' : ''}>
            <h3>
              <button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)}>
                {f.q}<Plus size={22} />
              </button>
            </h3>
            <div className="answer" id={`a${i}`} role="region" aria-labelledby={`q${i}`}>
              <div><p>{f.a}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
